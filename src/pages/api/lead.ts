import type { APIRoute } from 'astro';
import { z } from 'zod';
import { Resend } from 'resend';

// Endpoint on-demand (el resto del sitio es estático).
export const prerender = false;

const LeadSchema = z.object({
  nombre: z.string().trim().min(2, 'El nombre es obligatorio.').max(120),
  rancho: z.string().trim().max(160).optional().default(''),
  whatsapp: z
    .string()
    .trim()
    .min(7, 'El WhatsApp es obligatorio.')
    .max(30)
    .regex(/^[+\d][\d\s()-]{6,}$/, 'Número de WhatsApp inválido.'),
  cabezas: z.string().trim().max(40).optional().default(''),
});

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

export const POST: APIRoute = async ({ request }) => {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ error: 'Cuerpo de la petición inválido.' }, 400);
  }

  const parsed = LeadSchema.safeParse(payload);
  if (!parsed.success) {
    const first = parsed.error.issues[0]?.message ?? 'Datos inválidos.';
    return json({ error: first }, 400);
  }

  const lead = parsed.data;

  // --- Notificación por email (Resend) ---
  const apiKey = import.meta.env.RESEND_API_KEY;
  const from = import.meta.env.LEAD_FROM_EMAIL;
  const to = import.meta.env.LEAD_TO_EMAIL;

  if (!apiKey || !from || !to) {
    console.error('Faltan variables de entorno de email (RESEND_API_KEY / LEAD_FROM_EMAIL / LEAD_TO_EMAIL).');
    return json({ error: 'El formulario no está configurado. Contacta al administrador.' }, 500);
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: undefined,
      subject: `Nuevo lead — ${lead.nombre}${lead.rancho ? ` (${lead.rancho})` : ''}`,
      text: [
        'Nuevo solicitante de demo desde la landing:',
        '',
        `Nombre:   ${lead.nombre}`,
        `Rancho:   ${lead.rancho || '—'}`,
        `WhatsApp: ${lead.whatsapp}`,
        `Cabezas:  ${lead.cabezas || '—'}`,
      ].join('\n'),
    });

    if (error) {
      console.error('Error de Resend:', error);
      return json({ error: 'No se pudo enviar. Intenta de nuevo en un momento.' }, 502);
    }
  } catch (err) {
    console.error('Fallo enviando el lead:', err);
    return json({ error: 'No se pudo enviar. Intenta de nuevo en un momento.' }, 502);
  }

  // --- WhatsApp Cloud API (opcional) ---
  // Cuando tengas cuenta de negocio, descomenta y usa WHATSAPP_TOKEN / WHATSAPP_PHONE_ID / WHATSAPP_TO.
  // await notifyWhatsApp(lead);

  return json({ ok: true });
};
