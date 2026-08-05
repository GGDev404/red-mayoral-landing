# Deploy — Red Mayoral Landing (Vercel CLI)

## 1. Login (una sola vez)

En la terminal de Claude Code, escribe:

```
! npx vercel login
```

Sigue el enlace/código para autenticarte con tu cuenta de Vercel.

## 2. Primer deploy (preview)

```
! npx vercel
```

La CLI detecta Astro automáticamente. Responde las preguntas:
- **Set up and deploy?** → `y`
- **Which scope?** → tu cuenta
- **Link to existing project?** → `n`
- **Project name** → `red-mayoral-landing` (o el que quieras)
- **Directory** → `./` (Enter)
- Deja que detecte los settings de Astro (Enter).

Te da una URL `*.vercel.app` de preview.

## 3. Variables de entorno (necesarias para que el formulario envíe)

El endpoint `/api/lead` necesita estas 3 variables. Añádelas para los 3 entornos
(Production, Preview, Development):

```
! npx vercel env add RESEND_API_KEY
! npx vercel env add LEAD_FROM_EMAIL
! npx vercel env add LEAD_TO_EMAIL
```

O más cómodo desde el dashboard: **Project → Settings → Environment Variables**.

Valores:
| Variable          | Valor                                                        |
|-------------------|--------------------------------------------------------------|
| `RESEND_API_KEY`  | Una key **nueva** de resend.com (rota la que se expuso)      |
| `LEAD_FROM_EMAIL` | Remitente de un **dominio verificado** en Resend             |
| `LEAD_TO_EMAIL`   | Correo donde quieres recibir los leads                       |

> ⚠️ Con el sender de pruebas `onboarding@resend.dev` Resend solo entrega a tu
> propio correo. Para recibir leads de clientes, verifica un dominio en Resend
> (Domains → Add Domain) y usa un remitente de ese dominio en `LEAD_FROM_EMAIL`.

## 4. Deploy a producción

```
! npx vercel --prod
```

## 5. Dominio propio (opcional)

Dashboard → **Project → Settings → Domains** → añade tu dominio y sigue las
instrucciones de DNS.

---

### Checklist final antes de producción
- [ ] Key de Resend **rotada** (la anterior quedó expuesta)
- [ ] Dominio verificado en Resend + `LEAD_FROM_EMAIL` de ese dominio
- [ ] Las 3 env vars configuradas en Vercel (Production)
- [ ] Probar el formulario en la URL de producción y confirmar que llega el email
- [ ] Revisar licencias de las fotos de Pexels (son libres, sin atribución, pero conviene confirmar cada una)
