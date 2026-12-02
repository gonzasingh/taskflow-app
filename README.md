# TaskFlow

**TaskFlow** es una aplicación móvil de gestión de tareas desarrollada con **React Native** y **Expo** como proyecto final del curso de Coderhouse.

Este repositorio corresponde al **Checkpoint 1: Estructura Base**. Incluye la estructura de carpetas profesional del proyecto y una pantalla de bienvenida que confirma que todo el entorno funciona correctamente. Las pantallas reales (lista de tareas, detalle, formularios, navegación, estado global y Firebase) se irán sumando en los próximos módulos.

## Requisitos

- [Node.js](https://nodejs.org/) (versión LTS)
- La app **Expo Go** instalada en tu celular (Android / iOS), o un emulador de Android Studio / simulador de iOS.

## Cómo ejecutarlo localmente

1. Clonar el repositorio e ingresar a la carpeta:

   ```bash
   git clone https://github.com/<tu-usuario>/taskflow-app.git
   cd taskflow-app
   ```

2. Instalar las dependencias:

   ```bash
   npm install
   ```

3. Iniciar el servidor de desarrollo:

   ```bash
   npx expo start
   ```

4. Abrir la app:
   - **Celular:** escanear el código QR que aparece en la terminal con Expo Go (Android) o con la cámara (iOS). El celular y la computadora deben estar en la misma red Wi-Fi.
   - **Emulador Android:** presionar la tecla `a` en la terminal.
   - **Simulador iOS (solo macOS):** presionar la tecla `i`.

> Si la app no abre en Expo Go, verificá que tengas la versión de Expo Go más reciente instalada.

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

## Autor

<!-- Reemplazá con tu nombre -->
Proyecto realizado por **<tu nombre>** para el curso de React Native de Coderhouse.
