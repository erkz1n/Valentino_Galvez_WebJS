# APEX / F1

Proyecto web educativo desarrollado con HTML, CSS y JavaScript sin frameworks. Presenta una revista digital de Fórmula 1 con noticias dinámicas, clasificación de pilotos y constructores, filtros, favoritos, tema oscuro, formulario validado y animaciones accesibles.

## Páginas

- `index.html`: portada, noticias y formulario.
- `campeonato.html`: tablas dinámicas y comparación de puntos.
- `diseno.html`: memoria razonada del proyecto.

## Funcionalidades

- Contenido generado desde arrays de objetos con `createElement`.
- Búsqueda y filtros combinados.
- Favoritos y tema guardados con `localStorage`.
- Menú móvil accesible mediante `aria-expanded`.
- Formulario con validación propia y mensajes junto a cada campo.
- Tablas de pilotos y constructores con búsqueda.
- Animaciones mediante `IntersectionObserver` y respeto a `prefers-reduced-motion`.

## Ejecutar el proyecto

Se puede abrir `index.html` directamente. Para una experiencia equivalente a GitHub Pages, se recomienda utilizar Live Server en Visual Studio Code.

## Fuentes

Las clasificaciones corresponden a Formula1.com y se consultaron el 27 de noviembre de 2026. Las imágenes proceden de Unsplash y sus créditos se detallan en `diseno.html`. Proyecto independiente, sin afiliación con Formula 1®.

## Publicación

1. Crear un repositorio público en GitHub.
2. Subir el contenido de esta carpeta a la rama `main`.
3. Activar GitHub Pages desde Settings → Pages → Deploy from a branch.
4. Añadir la URL publicada, la del repositorio y la del portfolio en la entrega.
