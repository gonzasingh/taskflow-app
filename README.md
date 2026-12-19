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

- **HomeScreen**: es la que se ve al abrir la app. Muestra el `ProfileCard`, el formulario para crear tareas (título, descripción y categoría, con validación de campos) y la lista de tareas. Mientras no haya tareas se muestra el `EmptyState`. El estado `tasks` y el estado `selectedTask` viven acá.
- **TaskDetailScreen**: se abre al tocar una tarea de la lista. Muestra título, estado, categoría, descripción y fecha de creación. El botón "Volver" regresa a la lista.

Todavía no se usa React Navigation: cuando `selectedTask` tiene una tarea, `HomeScreen` renderiza el detalle en lugar de la lista y el formulario.

Cada tarea se guarda con este formato: `id`, `title`, `description`, `category`, `completed` y `createdAt`.

## Estructura del proyecto

```
taskflow-app/
├── App.js                  # Punto de entrada: renderiza la HomeScreen
├── index.js                # Registro del componente raíz (generado por Expo)
├── app.json                # Configuración de Expo
├── eslint.config.js        # Configuración de ESLint
├── package.json
└── src/
    ├── components/         # Piezas reutilizables de UI (TopAppBar, ProfileCard, TaskForm, FormInput, CategorySelector, TaskItem, EmptyState, InfoChip, Button)
    ├── screens/            # Pantallas de la app (HomeScreen, TaskDetailScreen)
    ├── services/           # Lógica de datos / APIs (se usará con Firebase)
    ├── constants/          # Colores, espaciados, tipografías y categorías
    ├── utils/              # Funciones auxiliares (formatDate)
    └── assets/
        ├── images/         # Imágenes e íconos locales
        └── fonts/          # Fuentes locales
```

## Tecnologías

- React Native
- Expo (Managed Workflow)
- JavaScript
- Material Design 3 (estilos propios con StyleSheet)
- @expo/vector-icons
- ESLint (`npm run lint`)
