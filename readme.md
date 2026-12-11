# BRINDA

Licorería con delivery en Lima. Catálogo público, carrito local y pedido que se cierra por WhatsApp con pago Yape/Plin. Libro de Reclamaciones virtual y panel de administración para la dueña (por ahora solo la sección de reclamos; el resto está pendiente).

- **Backend:** Spring Boot 3.4.5 / Java 21 (`backend/`), PostgreSQL 16 en Docker (`brinda-db/`), migraciones en `database/migrations/` (V1–V10; el seed de desarrollo en `database/seed-dev/`), que el build copia al classpath.
- **Frontend:** Angular 21 (`frontend/`): landing, catálogo, carrito, checkout (formulario), avisos legales y panel `/admin` (solo reclamos).
- **Estado y decisiones:** `avances.md`, `CONTEXTO-BRINDA.md` (secciones 18 y 19), `PRODUCT.md`, `DESIGN.md`.
- **Retomar con Claude Code:** pegar el prompt de `PROMPT-INICIO-SESION.md`.

## Levantar todo en local (VS Code, Windows)

Abre la carpeta `BRINDA` en VS Code y usa tres terminales (`Ctrl+Ñ`, botón `+`, PowerShell). **Respeta el orden.**

### 0. Docker Desktop
Ábrelo y espera a que diga "Engine running" (ícono verde). Sin esto, `docker` falla con "cannot find the file specified".

### 1. Base de datos (terminal 1)
```powershell
cd brinda-db
docker compose up -d
```
Si el contenedor ya existe, también sirve `docker start brinda-db`. Queda en `127.0.0.1:5433` (base `brinda`). Los datos viven en un volumen y se conservan al apagarla.

Comprobar: `docker ps` debe listar `brinda-db` como `Up`.

### 2. Backend (terminal 2)
```powershell
cd backend
$env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-21.0.12.101-hotspot"
mvn spring-boot:run "-Dspring-boot.run.profiles=local"
```
Espera la línea `Started BrindaApplication` (unos 10 s). Escucha en el puerto 8080. Lee su configuración de `backend/.env` (ignorado por git; no lo compartas ni lo imprimas). El perfil `local` carga el seed de desarrollo (5 productos, categorías, 20 distritos).

Comprobar: abre http://localhost:8080/api/v1/catalog/categories (debe devolver JSON).

> Usa JDK 21. Con Java 25, Lombok no compila. Ajusta la ruta de `JAVA_HOME` si tu versión del JDK es distinta.

### 3. Frontend (terminal 3)
```powershell
cd frontend
npm install        # solo la primera vez o si falta node_modules
npx ng serve --host 0.0.0.0
```
Abre http://localhost:4200. El proxy `frontend/proxy.conf.json` reenvía `/api` al backend (8080), así que no hay problemas de CORS.

La primera carga después de instalar dependencias nuevas puede recargarse sola una vez (comportamiento de Vite).

### Probar desde el celular
Mismo Wi‑Fi que la PC. Averigua la IP con `ipconfig` (IPv4) y abre `http://<esa-IP>:4200`. Si no abre, permite el puerto 4200 en el Firewall de Windows.

## Apagar
1. `Ctrl+C` en la terminal del frontend y en la del backend.
2. `docker stop brinda-db` (o `cd brinda-db; docker compose stop`). No borra datos. **No uses `docker compose down -v`**: eso borra el volumen.
3. Cierra Docker Desktop si necesitas la memoria. Con poca RAM, apaga primero el backend y el frontend.

## Pruebas
```powershell
cd frontend
npx ng test --no-watch     # 106 tests (Vitest), no necesita servidores (si se cae por memoria, apaga ng serve o córrelos por carpeta con --include "src/app/pages/**/*.spec.ts")
npx ng build               # build de producción (debe salir sin avisos)

cd ../backend
mvn test                   # 80 tests unitarios (con JAVA_HOME en JDK 21)
```
Verificaciones en navegador (Playwright, en `frontend/`, con los servidores arriba; guardan capturas en `frontend/capturas/`, ignorada por git):
```powershell
node scripts/catalogo-api.mjs   # catálogo contra la API real (necesita backend; abre todas las tandas de "Ver más")
node scripts/pedido.mjs         # formulario del checkout: distritos reales y catálogo del fixture (necesita backend; no crea pedidos)
node scripts/pedido-real.mjs    # pedido real: crea 3 pedidos de prueba y agota el límite de 5/min (espera 1 min para repetir)
node scripts/pedido-creado.mjs  # "Cómo pedir" de la landing y /pedido/:codigo (paso de WhatsApp, contraste, recarga, reduced-motion); catálogo del fixture, simula el POST, no crea pedidos
node scripts/reclamos-publico.mjs # formulario del Libro de Reclamaciones: CREA 3 reclamos reales y descarga sus PDF (límite 3/min: espera 1 min para repetir)
node scripts/catalogo.mjs       # catálogo con el fixture de ejemplo (scripts/fixtures/catalogo.json; solo ng serve)
node scripts/carrito.mjs        # carrito con el fixture de ejemplo (solo ng serve)
node scripts/legal.mjs          # control de edad, pie legal y /libro-de-reclamaciones (solo ng serve)
node scripts/admin-productos.mjs # panel de productos, fotos, combos, categorías y zonas (simulado sin clave; con $env:ADMIN_PASSWORD, solo lectura real)
node scripts/admin-pedidos.mjs  # panel de pedidos (API real con $env:ADMIN_PASSWORD; sin clave corre en modo simulado)
node scripts/admin.mjs          # panel de reclamos contra la API real (backend + ng serve; clave en $env:ADMIN_PASSWORD)
```
Newman (colección en `postman/`, ver `postman/README.md`): crea sus propios datos "QA Newman" y solo corre contra localhost. Desde PowerShell 5.1 los nombres de carpeta con tildes se rompen en `--folder`: lánzalo desde Git Bash.

Sin navegador de Playwright descargado, usa el Chrome instalado: `$env:PW_CHANNEL='chrome'; node scripts/legal.mjs`.
En PowerShell, ejecútalas con `node`; Git Bash convierte `/` en rutas.

## Panel de administración
Entra en http://localhost:4200/admin/login con el usuario `admin`. La clave vigente de desarrollo la define cada desarrollador: tras recrear la BD vuelve la clave inicial del seed (V3) y el primer ingreso obliga a cambiarla. Los scripts la toman de `$env:ADMIN_PASSWORD` (defínela con `Read-Host`) o, si existe, de la variable opcional `POSTMAN_ADMIN_NEW_PASSWORD` en `backend/.env` (hoy no está definida); no la compartas ni la imprimas. La cuenta se bloquea 15 minutos tras 5 fallos (se desbloquea con `UPDATE users SET locked_until = NULL, failed_attempts = 0 WHERE username = 'admin';`). Por ahora solo existe la sección **Reclamos**.

Variable opcional del backend: `COMPLAINTS_OWNER_EMAIL` (aviso a la dueña por cada reclamo nuevo). El servicio de correo aún no está conectado: los correos quedan `PENDING`.

## Problemas comunes
| Síntoma | Causa y solución |
|---|---|
| El catálogo dice "No pudimos cargar el catálogo" | El backend o la base están apagados. Levanta primero la base y luego el backend. |
| El carrito dice "Ya no está disponible" en productos viejos | Ya no existen o no tienen stock en la base; usa "Quitar" o "Vaciar carrito". |
| "Finalizar compra" dice "demasiados intentos" | Límite de 5 pedidos por minuto por IP (lo agota `pedido-real.mjs`). Espera un minuto. |
| `docker` no conecta | Docker Desktop no está abierto del todo. |
| El panel dice "El servidor no responde" o "No se pudo ingresar" | El backend (8080) está apagado: `ng serve` solo no basta. Levanta la base y luego el backend. |
| El puerto 5433 está ocupado | Hay otro Postgres. El contenedor viejo `intellimarket-postgres-1` (apagado) usa el mismo puerto: no lo inicies. |
| El backend no arranca por Flyway o credenciales | Revisa que `brinda-db` esté `Up` y que existan `backend/.env` y `brinda-db/.env` (no se suben a git). |
| `mvn` no encuentra Java 21 | Define `$env:JAVA_HOME` como arriba en esa terminal. |

## Reglas del repo
- Sin commits ni push sin pedirlo. Nunca subir `.env`, `DNI_ENCRYPTION_KEY`, JWT ni contraseñas.
- No ejecutar nada destructivo sobre la base sin confirmación.
- Detalle de reglas de trabajo y diseño: `CLAUDE.md`.
