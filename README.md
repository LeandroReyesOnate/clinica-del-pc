# Clínica del PC - Prototipo (INACAP • Ing. de Software)

Prototipo interactivo en React + Vite listo para publicarse automáticamente en **GitHub Pages** mediante **GitHub Actions**.

## Cómo publicarlo en GitHub Pages (link directo al prototipo)

1. Crea un repositorio **público** nuevo en GitHub (por ejemplo: `clinica-del-pc`).
2. Sube **todo el contenido** de esta carpeta (incluyendo la carpeta oculta `.github`, `src`, `public`, `index.html`, `package.json`, `package-lock.json` y `vite.config.js`). **No subas `node_modules`.**
3. En tu repositorio de GitHub, ve a **Settings → Pages**.
4. En **Build and deployment → Source**, selecciona **GitHub Actions**.
5. Ve a la pestaña **Actions** → **Publicar Prototipo en GitHub Pages**. Si no se ejecutó automáticamente, presiona **Run workflow** → **Run workflow**.
6. Espera ~1 minuto hasta que aparezca el check verde y abre el enlace que te entrega GitHub:
   `https://TU-USUARIO.github.io/TU-REPOSITORIO/`

## Credenciales de prueba incluidas en el prototipo

- **Portal de Clientes (RUT):** `21044735-0` (María González) o `19123456-7` (Juan Pérez)
- **Módulo Recepción:** Acceso directo (puedes buscar los mismos RUTs)
- **Panel Técnico:** Usuario `l.reyes1` / Contraseña `1234`
- **Panel Docente / Admin:** Usuario `pesce` o `usuario` / Contraseña `1234`

## Ejecutar en tu computador (opcional)

```bash
npm install
npm run dev
```
