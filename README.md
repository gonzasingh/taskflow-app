# TaskFlow

**TaskFlow** es una aplicación móvil de gestión de tareas desarrollada con **React Native** y **Expo** como proyecto final del curso de Coderhouse.

## Requisitos

- [Node.js](https://nodejs.org/) (versión LTS)
- La app **Expo Go** instalada en tu celular (Android / iOS), o un emulador de Android Studio / simulador de iOS.


## Estructura del proyecto

```
taskflow-app/
├── App.js                  # Punto de entrada: renderiza la pantalla de bienvenida
├── index.js                # Registro del componente raíz (generado por Expo)
├── app.json                # Configuración de Expo
├── package.json
└── src/
    ├── components/         # Piezas reutilizables de UI (ej. StatusBadge)
    ├── screens/            # Vistas principales de la app (ej. WelcomeScreen)
    ├── services/           # Lógica de datos / APIs (se usará con Firebase)
    ├── theme/              # Colores, espaciados y tipografías globales
    └── assets/
        ├── images/         # Imágenes e íconos locales
        └── fonts/          # Fuentes locales
```

## Tecnologías

- React Native
- Expo (Managed Workflow)
- JavaScript
