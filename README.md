# TaskFlow

**TaskFlow** es una aplicación móvil de gestión de tareas desarrollada con **React Native** y **Expo** como proyecto final del curso de Coderhouse.

## Requisitos

- [Node.js](https://nodejs.org/) (versión LTS)
- La app **Expo Go** instalada en tu celular (Android / iOS), o un emulador de Android Studio / simulador de iOS.

## Cómo ejecutarlo

1. Clonar el repo: `git clone https://github.com/gonzasingh/taskflow-app.git`
2. Instalar las dependencias: `npm install`
3. Iniciar el proyecto: `npx expo start`
4. Escanear el QR con Expo Go.

## Pantallas

- **AddTaskScreen**: es la que se ve al abrir la app. Formulario para crear tareas (título, descripción y categoría) con validación de campos.
- **ProfileScreen**: muestra el componente `ProfileCard` con nombre, rol y foto.
- **HomeScreen**: estructura de la pantalla de tareas, con tareas de ejemplo y varias `ProfileCard` con datos distintos.
- **WelcomeScreen**: pantalla de bienvenida de la pre-entrega 1.

`ProfileCard` recibe `name`, `role` e `image` por props.

## Estructura del proyecto

```
taskflow-app/
├── App.js                  # Punto de entrada: renderiza la AddTaskScreen
├── index.js                # Registro del componente raíz (generado por Expo)
├── app.json                # Configuración de Expo
├── package.json
└── src/
    ├── components/         # Piezas reutilizables de UI (ProfileCard, FormInput, CategorySelector, StatusBadge)
    ├── screens/            # Vistas principales de la app (AddTaskScreen, ProfileScreen, HomeScreen, WelcomeScreen)
    ├── services/           # Lógica de datos / APIs (se usará con Firebase)
    ├── constants/          # Colores, espaciados y tipografías globales
    └── assets/
        ├── images/         # Imágenes e íconos locales
        └── fonts/          # Fuentes locales
```

## Tecnologías

- React Native
- Expo (Managed Workflow)
- JavaScript
