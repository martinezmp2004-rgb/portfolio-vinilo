# Portfolio — Mike

Portfolio interactivo con temática de vinilo: 5 proyectos ("surcos"), navegados arrastrando la aguja del tocadiscos hasta la zona correspondiente.

## Estado actual

Esqueleto funcional mínimo:
- Estructura HTML semántica (disco, brazo, aguja, 5 surcos)
- Interacción de arrastre básica (sin diseño final ni assets)
- Sin contenido real de proyectos todavía

## Próximos pasos

1. Diseño en Figma del sistema visual completo (disco, brazo, tipografía, paleta)
2. Exportar assets desde Illustrator (a decidir: SVG vs PNG, piezas sueltas vs sprite)
3. Sustituir los placeholders de `styles.css` por los tokens de diseño reales
4. Refinar la física del arrastre del brazo según las medidas reales del disco
5. Contenido de cada proyecto (los 5 "temas" del EP)

## Estructura

```
portfolio-vinilo/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Desarrollo local

Al no depender de build tools, basta con abrir `index.html` en el navegador, o servir la carpeta con cualquier servidor estático (por ejemplo, la extensión "Live Server" de VS Code).
