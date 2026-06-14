# Guía de deploy a producción

## 1. Supabase

1. Crear proyecto en [Supabase](https://supabase.com).
2. Ir a **SQL Editor** y ejecutar el contenido de [`backend/db/schema.sql`](backend/db/schema.sql).
3. Copiar la connection string desde **Settings > Database** (modo URI, incluir password).

## 2. Backend en Render

1. Conectar repo `shigerudev/todosporangelito` en [Render](https://render.com).
2. Crear **Web Service** con `render.yaml` o manualmente:
   - Root Directory: `backend`
   - Build: `npm install`
   - Start: `npm start`
3. Variables de entorno:
   - `DATABASE_URL` = connection string de Supabase
   - `ADMIN_PIN` = PIN del panel admin (ej. 109064)
   - `CORS_ORIGIN` = `https://todosporangelito.help`
   - `CAMPAIGN_GOAL` = `26250`
4. Deploy y anotar la URL (ej. `https://todosporangelito-api.onrender.com`).

## 3. Frontend en Vercel

1. Importar repo en [Vercel](https://vercel.com).
2. Root Directory: `frontend`
3. Variable de entorno:
   - `VITE_API_URL` = URL del backend en Render (sin `/api`)
4. Deploy.

## 4. Dominio

1. En Vercel > **Settings > Domains**, agregar `todosporangelito.help`.
2. Configurar DNS en el registrador del dominio según indique Vercel.
3. Actualizar `CORS_ORIGIN` en Render si el dominio final difiere.

## 5. Desarrollo local

```bash
# Backend
cp backend/.env.example backend/.env
# Editar backend/.env con DATABASE_URL y ADMIN_PIN

cd backend && npm install && npm run dev

# Frontend
cp frontend/.env.example frontend/.env
cd frontend && npm install && npm run dev
```

## 6. Checklist de validación

- [ ] `GET /api/health` responde `{ status: "ok", database: "connected" }`
- [ ] Homepage muestra Q 0 al inicio (sin flash de demo)
- [ ] Donación manual desde `/admin` persiste tras reiniciar backend
- [ ] Toast aparece al agregar donación manual
- [ ] Documentos CRUD persisten tras reinicio
- [ ] APIs POST/PUT/DELETE rechazan requests sin PIN
- [ ] Frontend en producción consume API de Render
- [ ] Checkout Recurrente abre en nueva pestaña
