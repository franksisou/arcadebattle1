Design spec extracted from `Informe_ProyectoIntegrado_Eva2.pdf`

## Resumen objetivo

Este documento resume las decisiones visuales a aplicar en la web para alinear su apariencia con el informe entregado. Contiene paleta, tipografías, escalas de espaciado y recomendaciones de layout.

1. Paleta principal

- Fondo primario: #0f1724 (muy oscuro)
- Superficie / cards: rgba(255,255,255,0.02)
- Primario (acento): #2563eb (azul)
- Secundario (acento 2): #06b6d4 (teal)
- Texto principal: #e6eef8 (blanco suave)
- Texto secundario: #94a3b8 (gris azul)
- Éxito: #10b981
- Peligro: #ef4444

2. Tipografía

- Fuente principal: `Inter`, sans-serif (usar pesos 400 / 600 / 700)
- Tamaños sugeridos: h1 36px, h2 24px, body 16px

3. Espaciado y layout

- Contenedor principal: max-width 1100px, centrado
- Grid de juegos: 3 columnas en desktop, 2 en tablet, 1 en móvil
- Sistema de espaciado: [4,8,12,16,24,32,48]

4. Componentes clave

- Navbar: fondo oscuro, logo a la izquierda, acciones a la derecha. Altura 64px.
- Hero/Home: título grande, CTA principal en azul primario.
- Cards: leves bordes redondeados, sombra sutil y fondo de superficie.
- GamePlay: canvas grande a la izquierda, panel de información a la derecha en pantallas anchas.

5. Accesibilidad

- Contraste de texto >= AA sobre el fondo principal.
- Estados de foco visibles (outline suave con el color primario).

6. Pasos siguientes

1) Aplicar variables CSS y cargar la fuente `Inter` en `src/index.css`.
2) Refactorizar `Navbar.jsx` y el `Home.jsx` para usar las variables y layout.
3) Ajustar `GameCard.jsx` y `GamePlay.jsx` a las reglas de espacio y tipografía.
4) Revisar visualmente y ajustar tonos según sea necesario (iteración con capturas).

Notas

- Los valores anteriores se basan en la estética observada en el informe; si querés que use exactamente otros hexes o una tipografía distinta, pasámelos y lo ajusto.
