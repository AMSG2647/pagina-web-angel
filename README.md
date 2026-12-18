# Página web de Angel Serrano

Portafolio personal: [developerangel.dev](https://developerangel.dev)

Hecho con Astro 5 y Tailwind CSS 4. Página en español (`/`) e inglés (`/en/`).

## Comandos

```bash
npm install      # instalar dependencias
npm run dev      # servidor local en http://localhost:4321
npm run build    # genera la web estática en dist/
npm run preview  # ver la versión compilada
```

## Editar contenido

Todo el texto está en `src/data/content.ts` (ES y EN).
El CV descargable está en `public/cv/AngelSerrano_CV.pdf`, así que basta con reemplazar ese archivo.

## Publicar (Vercel, gratis)

1. Subir el proyecto a un repositorio de GitHub.
2. En vercel.com → "Add New Project" → importar el repo (detecta Astro solo).
3. En Settings → Domains → agregar tu dominio y copiar los registros DNS
   que indica Vercel en el panel de tu proveedor de dominio.

## Publicar en tu propio servidor (Docker)

Requisitos en el servidor: Docker + Docker Compose, y los puertos 80 y 443 libres.

1. Apunta el DNS de tu dominio a la IP del servidor:
   - Registro `A` para `@` → IP del servidor
   - Registro `A` para `www` → IP del servidor
2. Copia el proyecto al servidor (con `git clone` o `scp`).
3. Crea el archivo `.env`:
   ```bash
   cp .env.example .env   # y edita DOMAIN=tudominio.com
   ```
4. Levanta todo:
   ```bash
   docker compose up -d --build
   ```
   Caddy obtiene el certificado HTTPS solo (tarda unos segundos la primera vez).

Para actualizar la web después de un cambio:
```bash
git pull && docker compose up -d --build
```

Ver logs: `docker compose logs -f`

### Despliegue automático con GitHub Actions

El workflow `.github/workflows/deploy.yml` hace dos cosas:

- **En cada push y pull request:** instala dependencias, compila la web y construye la imagen Docker. Si algo está roto, falla y no se despliega.
- **En cada push a `main`:** entra por SSH al servidor, corre `git pull` + `docker compose up -d --build` y comprueba que https://developerangel.dev responde.

También se puede lanzar a mano desde la pestaña **Actions → CI/CD → Run workflow**.

Configuración (una sola vez):

1. En tu computadora, crea una clave solo para los despliegues:
   ```bash
   ssh-keygen -t ed25519 -f ~/.ssh/angelweb_deploy -C "github-actions" -N ""
   ```
2. Agrega la clave pública al servidor:
   ```bash
   ssh-copy-id -i ~/.ssh/angelweb_deploy.pub usuario@IP_DEL_SERVIDOR
   ```
   Ese usuario debe poder usar Docker (estar en el grupo `docker`) y hacer `git pull` en la carpeta del proyecto.
3. Obtén la huella del servidor:
   ```bash
   ssh-keyscan -p 22 IP_DEL_SERVIDOR
   ```
4. En GitHub → **Settings → Secrets and variables → Actions**:

   | Tipo | Nombre | Valor |
   |---|---|---|
   | Secret | `SSH_HOST` | IP o dominio del servidor |
   | Secret | `SSH_USER` | usuario SSH |
   | Secret | `SSH_KEY` | contenido de `~/.ssh/angelweb_deploy` (la clave **privada**) |
   | Secret | `SSH_KNOWN_HOSTS` | la salida del paso 3 |
   | Secret (opcional) | `SSH_PORT` | puerto SSH si no es 22 |
   | Variable | `DEPLOY_PATH` | carpeta del proyecto en el servidor, ej. `/home/angel/angelweb` |
   | Variable (opcional) | `COMPOSE_FILE` | `docker-compose.web.yml` si usas tu propio proxy (por defecto `docker-compose.yml`) |

El servidor hace `git pull --ff-only`: si alguien editó archivos directamente en el servidor, el despliegue falla en vez de pisar esos cambios.

### Si tu servidor ya tiene Caddy u otro proxy en los puertos 80/443

Levanta solo la web (queda en `127.0.0.1:8080`):
```bash
docker compose -f docker-compose.web.yml up -d --build
```
Agrega el bloque de `docker/Caddyfile.snippet` al Caddyfile del servidor y recarga Caddy.
Con Cloudflare en modo proxy, usa SSL/TLS en **Full (strict)**.
