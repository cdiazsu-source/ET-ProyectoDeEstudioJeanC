# Banco de Datos Abiertos de Colombia para la docencia de la FCE

SPA interactiva del proyecto **Modelado de Datos – Banco de datos abiertos de Colombia para la docencia de la FCE** (UIFCE – Universidad Nacional de Colombia, 2026-II).

- **Monitor Máster:** Cesar Steven Diaz Suarez
- **Monitor Junior:** Jean Carlos Baquero Garcia
- Contacto: uniic_bog@unal.edu.co · 3165000 Ext. 12301

## Stack
React 18 (Vite) · React Router (HashRouter) · Tailwind CSS 4 · Framer Motion · Recharts · Lucide.

## Ejecutar en local
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera dist/
```

## Vistas
| Ruta | Contenido |
|---|---|
| `#/inicio` | Propósito, equipo, tracker interactivo de Cortes 1–4 |
| `#/entidades` | Explorador de entidades (MinCIT, DANE, Banco de la República, datos sintéticos): ficha, dashboard e inspector de tabla |
| `#/dax-lab` | Librería DAX con copiar y simulación, tipos de contenido y laboratorios |
| `#/microtaller` | Microtaller y formulario simulado de sugerencia de fuentes |

## Datos: pendiente de reemplazar
Todo el contenido vive en `src/data/projectData.js`. Las series de MinCIT, DANE y Banco de la República son **valores de muestra aproximados para demostración**, no los datasets curados del proyecto. Reemplazarlos por los CSV oficiales antes de presentar cifras como definitivas. Las fórmulas de las fichas DAX-R01 a R05 son una propuesta inicial a contrastar con la guía.
