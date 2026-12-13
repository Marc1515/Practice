# Laboratorio React + TypeScript

Aplicación de práctica creada con la [plantilla oficial `react-ts` de Vite](https://vite.dev/guide/). Incluye React, TypeScript y las herramientas de desarrollo de la plantilla, sin bibliotecas de routing, estado global ni consultas HTTP adicionales.

## Ejecutar

Desde la raíz de Practice:

```sh
cd React/laboratorio-react
npm install
npm run dev
```

Abrir la dirección local que indique Vite. `npm install` solo es necesario al preparar una copia nueva o después de cambiar dependencias; ya se ha ejecutado durante la preparación inicial.

En este equipo, el lanzador `npm` de PowerShell falla al localizar `npm-cli.js`, mientras que `npm.cmd` funciona. Si ocurre, utilizar `npm.cmd run dev` (y `npm.cmd install` / `npm.cmd run build`) o ejecutar los comandos desde CMD. No se ha modificado la instalación global de Node ni npm.

## Comprobar

```sh
npm run build
npm run lint
```

`build` comprueba TypeScript y genera la aplicación en `dist/`. `npm run preview` permite servir esa compilación localmente. Se conservan las configuraciones de Vite y TypeScript de la plantilla y las versiones resueltas en `package-lock.json`.

## Trabajar con los ejercicios

- [src/main.tsx](src/main.tsx) monta React y carga [src/App.tsx](src/App.tsx).
- `App.tsx` es el punto de composición: importar desde él el componente del ejercicio activo y renderizarlo con los datos de prueba solicitados.
- Guardar los ejercicios del Bloque 1 en [src/bloques/01-componentes-y-renderizado](src/bloques/01-componentes-y-renderizado/).
- La carpeta del bloque solo contiene `.gitkeep` para conservarla vacía. `UserCard.tsx` todavía no está creado.
- Al cambiar de ejercicio, ajustar la importación y el contenido de `App.tsx`; no hace falta un router, un registro de ejercicios ni otra capa de arquitectura.

La pantalla inicial solo confirma que el entorno está preparado; no es un ejercicio resuelto.

## Documentación

- [Progreso React](../PROGRESO_REACT.md).
- [Contexto del Bloque 1](../BLOQUE_1_COMPONENTES_PROPS_Y_RENDERIZADO_CONTEXT.md).
- [Progreso general](../../PROGRESO_PRACTICE.md).
- [Roadmap Full Stack](../../ROADMAP_FULLSTACK.md).

No implementar soluciones de ejercicios salvo petición explícita del alumno: "dame la respuesta".
