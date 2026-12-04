# Encuesta de la clase · Laboratorio 2

Interfaz de la encuesta de la clase construida con React y Vite usando componentes funcionales, `props`, `children`, manejo de eventos (`onChange`, `onClick`), estado en `App` con `useState` (actualizaciones inmutables con spread), progreso derivado en `Header` con `aria-live="polite"`, `Panel` reutilizable con `useId` y atributos de accesibilidad (`label` + `htmlFor`, `fieldset` + `legend`, `aria-labelledby`, `aria-describedby`).

## Cómo ejecutar

1. Instalar las dependencias:

```bash
npm install
```

2. Iniciar el servidor de desarrollo:

```bash
npm run dev
```

## Declaración de uso de IA

- **Qué se pidió:** Implementar en el proyecto del Laboratorio 1 los requisitos del Laboratorio 2 (eventos `onChange` y `onClick`, estado `answers` en `App` con `useState` y spread, cálculo de progreso en `Header`, botón para borrar respuestas y `useId` en `Panel`), limitándose exclusivamente a las características y funcionalidades aplicadas en clases
- **Qué se cambió o verificó:** Se revisaron `App.jsx`, `Header.jsx`, `Panel.jsx`, `ChoiceOption.jsx`, `TextAnswer.jsx` y `index.css`, comprobando que el estado viva únicamente en `App`, que no existan mutaciones ni llamadas a manejadores durante el render, que no haya `id` fijos en `Panel` ni `aria-labelledby` rotos, y que `npm run lint` y `npm run build` finalicen sin errores.
