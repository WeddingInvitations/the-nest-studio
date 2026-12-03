# The Nest Studio — Web

Web del estudio de **Pilates máquina (Reformer) y Barre** The Nest Studio.
Construida con [Astro](https://astro.build) + [Tailwind CSS](https://tailwindcss.com).

## Ramas

| Rama      | Entorno           | Uso                                                    |
|-----------|-------------------|--------------------------------------------------------|
| `main`    | Producción (pro)  | Solo recibe cambios ya probados, mediante PR desde `develop`. |
| `develop` | Pruebas           | Rama de trabajo. Las nuevas funcionalidades se integran aquí. |

Flujo: `feature/*` → `develop` (pruebas) → `main` (producción).

## Desarrollo local

Requiere Node.js 22 o superior (ver `.nvmrc`).

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # genera ./dist
npm run preview  # previsualiza el build
```

## Editar contenido

Los datos del negocio (teléfono, dirección, horarios, clases, tarifas, opiniones) están en
[`src/data/site.ts`](src/data/site.ts). Los valores marcados con `TODO` son provisionales.

## Estructura

```
src/
  components/   Secciones de la página (Hero, Clases, Tarifas, Contacto…)
  data/site.ts  Contenido editable del negocio
  layouts/      Plantilla HTML base (SEO, fuentes)
  pages/        Rutas de la web
  styles/       Tema de Tailwind (colores y tipografías)
```
