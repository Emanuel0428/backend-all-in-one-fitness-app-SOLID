## Backend All-in-One Fitness App

Este repositorio contiene un backend Node.js/Express para una aplicación de fitness todo-en-uno. El proyecto a partir de una base existente fue reorganizado y mejorado siguiendo principios SOLID y patrones de arquitectura (Repository, Strategy, State, Dependency Injection parcial, entre otros) para mantener el código modular, testeable y fácil de extender.

## Objetivo

Proveer una API RESTful para gestionar usuarios, alimentos, entrenamientos, rutinas, suscripciones, notificaciones, chat y análisis de imágenes/IA relacionados con alimentos.

## Arquitectura y decisiones importantes

- Principios SOLID aplicados de forma práctica: separación de responsabilidades (Controladores vs Servicios), inversión de dependencias mediante interfaces en `src/interfaces`, y responsabilidades bien delimitadas en `src/repositories`, `src/services` y `src/controllers`.
- Patrones utilizados:
  - Repository: persistencia y acceso a datos centralizado en `src/repositories`.
  - Strategy: servicios con implementaciones intercambiables (por ejemplo, proveedores de IA o APIs externas) en `src/services` y `src/interfaces`.
  - State (donde aplica): manejo de estados en servicios que requieren transiciones (por ejemplo procesos de autenticación o flujos multi-step).
  - Dependency Injection (DI) ligera: los controladores consumen servicios a través de contratos (interfaces) y se inyectan en los puntos de arranque o factories.

Estos patrones permiten sustituir implementaciones (por ejemplo, cambiar el proveedor IA) sin tocar la lógica de negocio.

## Estructura destacada del proyecto

- `src/server.js` — Punto de entrada del servidor (configuración de Express, CORS, middlewares y subida de Swagger).
- `src/config/` — Configuración e inicialización de clientes externos (p.ej. `supabaseClient.js`).
- `src/routes/` — Definición de rutas por dominio (auth, food, profile, water, exercise, routine, rm, recipe, dashboard, subscription, chat, etc.).
- `src/controllers/` — Controladores que reciben la petición y delegan en servicios/validators.
- `src/services/` — Lógica de negocio, interacción con APIs externas y orquestación.
- `src/repositories/` — Acceso a la base de datos (a través de Supabase en este proyecto).
- `src/interfaces/` — Definiciones de interfaces/contratos para servicios y proveedores (facilita pruebas y DI).
- `src/utils/` — Utilidades, manejo de errores y helpers.
- `swagger/` — Configuración de Swagger (`swagger.js`, `swagger.yml`) y documentación de la API.

## Requisitos

- Node.js 18+ (recomendado)
- npm o yarn
- Cuenta y credenciales de Supabase si quieres usar la persistencia real
- (Opcional) claves para integraciones externas: OpenAI, RapidAPI, FatSecret, etc.

## Variables de entorno

El proyecto utiliza variables de entorno para conectar servicios externos. Crea un archivo `.env` en la raíz con, como mínimo, las siguientes variables (ejemplo):

```env
PORT=5000
FRONTEND_URL=http://localhost:3000
SUPABASE_URL=https://tu-supabase-url.supabase.co
SUPABASE_SERVICE_KEY=tu-supabase-key
OPENAI_API_KEY=tu-openai-api-key
RAPIDAPI_KEY=tu-rapidapi-key
FATSECRET_CONSUMER_KEY=...
FATSECRET_CONSUMER_SECRET=...
```

## Instalación

Desde la raíz del proyecto:

```bash
npm install
```

## Scripts útiles

- `npm start` — Inicia el servidor en modo producción (ejecuta `node src/server.js`).
- `npm run dev` — Inicia el servidor en modo desarrollo con `nodemon`.

Ejemplo (PowerShell / CMD / Bash):

```bash
npm run dev
```

## Endpoints y documentación

- Swagger UI disponible en: `http://localhost:5000/api-docs` (configurado en `src/server.js` y `swagger/swagger.js`).
- Endpoint de salud: `GET /health` — retorna `{ status: "ok" }`.

Ejemplo simple con curl:

```bash
curl http://localhost:5000/health
```

Ejemplo de petición POST (registro de usuario) — adaptarlo según tu ruta real en `src/routes/auth`:

```bash
curl -X POST http://localhost:5000/api/register \
  -H "Content-Type: application/json" \
  -d '{"email":"usuario@example.com","password":"MiPassword123"}'
```

Si usas PowerShell, reemplaza las comillas o usa Invoke-RestMethod:

```powershell
Invoke-RestMethod -Uri http://localhost:5000/health -Method Get
```

## Contrato básico

- Entradas: Requests JSON para endpoints REST (`application/json`) y multipart/form-data donde aplica (por ejemplo uploads con `multer`).
- Salidas: JSON con payloads, y códigos HTTP adecuados (200/201/400/401/403/404/500).
- Modos de error: errores tipados en `src/utils/errors.js` (ValidationError, NotFoundError, ForbiddenError) y fallback a 500 en errores no esperados.

## Casos límite y consideraciones

- Peticiones sin auth: rutas públicas vs privadas deben validar token/SESION con Supabase o el proveedor elegido.
- Datos faltantes o inválidos: los controladores validan y lanzan `ValidationError`.
- Límite de rate o coste de APIs externas: controla y centraliza llamadas externas en `src/services`.
- Archivos grandes: `multer` ya está incluido; configurar límites si recibes uploads grandes.

## Despliegue

- Puedes desplegar en cualquier proveedor que soporte Node.js (Render, Vercel serverless/alternativas, Heroku, etc.). Hay un `render.yaml` incluido para despliegues en Render.
- Asegúrate de configurar las variables de entorno en el panel del servicio y de proteger la `SUPABASE_SERVICE_KEY`.

## Buenas prácticas sugeridas

- Mantener la separación: no mezclar lógica de negocio en controladores.
- Exponer interfaces en `src/interfaces` y programar contra esas interfaces para facilitar tests y cambios.
- Añadir validaciones explícitas y transformar errores en respuestas claras.

## Contribuir

1. Haz fork del repositorio.
2. Crea una rama con la feature/bugfix: `git checkout -b feature/mi-feature`.
3. Asegúrate de agregar tests cuando sea apropiado.
4. Abre un Pull Request explicando los cambios.

## Recursos y referencias

- Swagger: `swagger/swagger.js`, `swagger/swagger.yml`.
- Entrada principal: `src/server.js`.
- Cliente Supabase: `src/config/supabaseClient.js`.
