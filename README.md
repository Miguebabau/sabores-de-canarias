# Sabores de Canarias

SPA académica de Desarrollo de Aplicaciones en Red con doce recetas tradicionales canarias. Permite buscar por nombre o ingrediente, combinar categorías y favoritos, consultar cada preparación y ajustar las cantidades de 1 a 12 comensales. Las favoritas se guardan en el navegador mediante localStorage.

## Entorno y ejecución

Se ha comprobado con Node.js 24.13.1, npm 11.8.0, Angular 21.2.28, Angular CLI 21.2.34 y TypeScript 5.9.3. Desde la carpeta del proyecto, en PowerShell:

```powershell
npm.cmd ci
npm.cmd start
```

Abre http://localhost:4200/. Pulsa una tarjeta para leer la receta y la imagen para ampliarla. Las flechas izquierda y derecha recorren los resultados filtrados. Escape cierra la ventana activa.

## Compilación y pruebas

```powershell
npm.cmd run build -- --base-href /sabores-de-canarias/
npm.cmd test -- --watch=false
npm.cmd run test:browser
npm.cmd audit --omit=dev
npm.cmd audit
```

La prueba de navegador utiliza Playwright y Chrome instalado en Windows. Ejecuta primero la compilación. La salida de producción se encuentra en `dist/sabores-de-canarias/browser`.

La aplicación está publicada en GitHub Pages mediante angular-cli-ghpages, utilizando la ruta base `/sabores-de-canarias/`.

Aplicación disponible en: [https://miguebabau.github.io/sabores-de-canarias/](https://miguebabau.github.io/sabores-de-canarias/)

## Organización

- `src/app/app.ts` coordina la navegación y la vista de favoritas.
- `src/app/components` contiene la cabecera, la galería, los filtros, las tarjetas, el detalle y el pie.
- `src/app/models` define los tipos y `src/app/data` reúne las recetas.
- `src/app/services` gestiona la persistencia de favoritas.
- `public/images` contiene siete fotografías de Wikimedia Commons y cinco ilustraciones generadas con ChatGPT. [Créditos y fuentes](public/creditos.html) recoge la procedencia, las licencias de las fotografías y las referencias gastronómicas.

Durante el desarrollo del proyecto se han utilizado herramientas de inteligencia artificial como apoyo a la programación, la redacción de contenidos y la validación técnica de la aplicación.
