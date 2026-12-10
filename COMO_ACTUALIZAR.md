# Cómo actualizar la web de Pérez Abogados

La web no necesita rediseño para crecer: se rellenan datos y el diseño se genera solo.
Lo que esté vacío no se publica. Para ver los huecos marcados como [POR COMPLETAR]: `npm run dev`.

## Fotos de los abogados
1. Guardar la foto en `public/equipo/` (vertical 4:5, mínimo 1200×1500 px, formato .webp o .jpg).
2. En `src/data/team.ts`, poner la ruta en `photo` (p. ej. `photo: '/equipo/darwin.webp'`).
3. Foto conjunta (horizontal 3:2): `teamPhoto` en el mismo archivo.

## Biografía, formación y trayectoria
Todo está en `src/data/team.ts`, con un campo para cada cosa: `bio`, `degrees`, `postgraduate`,
`specializations`, `career`, `institutional`, `litigation`, `publications`, `academic`,
`recognitions`, `languages` y `areas` (qué áreas dirige). Cada bloque aparece en la página del abogado
en cuanto tiene un elemento.

## Nueva publicación jurídica
1. Copiar `src/content/publicaciones/plantilla-publicacion.md` con un nombre nuevo (será su dirección).
2. Rellenar título, autor, fechas, materia, tipo, resumen, normativa citada y fuentes oficiales.
3. Escribir el texto debajo de la línea `---` y poner `draft: false`.
La primera publicación activa sola el Observatorio de la portada, el menú y la página /publicaciones/.

## Nuevo caso (Experiencia)
1. Copiar `src/content/experiencia/plantilla-caso.md`.
2. Rellenar todos los campos sin datos que identifiquen al cliente.
3. Solo con autorización del cliente: `authorized: true` y `draft: false`.

## Nuevas áreas o servicios
Áreas, servicios, situaciones, etapas y preguntas: `src/data/areas.ts`.
Normas con enlace oficial: `src/data/normas.ts` (solo direcciones comprobadas).

## WhatsApp
En `src/data/content.ts`, poner el número en `whatsapp` (con prefijo 593, sin espacios). Aparecen
los botones con un mensaje adaptado al área que esté viendo el visitante.

## Publicar
`npm run build` y subir la carpeta `dist` (o el zip de `entrega/`) a Netlify.

## Versión demo (datos ficticios)

Para enseñar cómo quedará la web terminada existe una tercera versión con datos y fotos **ficticios**:

- Ver en local: `npm run build:demo` y abrir `dist-demo/` (o `npm run dev:demo`, puerto 4323).
- Datos ficticios: `src/data/demo.ts` (abogados, foto conjunta, WhatsApp) y los archivos `demo-*.md` de `src/content/` (llevan `demo: true`).
- Lleva siempre la franja «Demostración · Datos y fotografías ficticios». **No se publica nunca**: la web real (`npm run build`) ignora todo lo marcado como demo.

## Demo publicada en GitHub Pages

- Enlace: https://gabrielperezteran-dotcom.github.io/perez-abogados-web/
- Cada `git push` a `main` vuelve a publicar la demo solo (`.github/workflows/demo.yml`). Tarda 1-2 minutos.
- En GitHub Pages el formulario de consulta no envía nada: para eso hace falta Netlify (la web real).
