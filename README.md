# TaskFlow

TaskFlow es una aplicación móvil desarrollada con React Native y Expo como proyecto del curso de Desarrollo Mobile de Coderhouse.

La aplicación presenta una estructura escalable basada en componentes reutilizables, pantallas independientes y constantes de diseño compartidas.

## Funcionalidades actuales

- Visualización del perfil del usuario.
- Componente reutilizable `ProfileCard` con nombre, rol y fotografía.
- Fallback automático con las iniciales del usuario si no puede cargar una imagen.
- Pantalla de tareas con estados completados y pendientes.
- Listado de integrantes del equipo.
- Pantalla de bienvenida como estructura inicial.
- Diseño adaptable a Android, iOS y web.

## Tecnologías

- React Native 0.88
- Expo SDK 58
- React 19
- JavaScript
- Expo Status Bar

## Requisitos previos

- Node.js 18 o superior.
- npm.
- Expo Go, disponible para Android e iOS.
- Opcionalmente, Android Studio o Xcode para usar emuladores.

## Instalación

Desde la carpeta del proyecto:

```bash
npm install
```

## Ejecución

Inicia el servidor de desarrollo:

```bash
npm start
```

También puedes iniciar una plataforma específica:

```bash
npm run android
npm run ios
npm run web
```

Con Expo Go abierto, escanea el código QR mostrado en la terminal o en Expo Dev Tools.

## Pantallas

| Pantalla | Descripción |
| --- | --- |
| `ProfileScreen` | Pantalla que se renderiza actualmente al iniciar la aplicación. Muestra el perfil de usuario con `ProfileCard`. |
| `HomeScreen` | Presenta una lista de tareas y las tarjetas de los integrantes del equipo. |
| `WelcomeScreen` | Pantalla de bienvenida de la primera etapa del proyecto. |

## Componentes principales

- `ProfileCard`: recibe `name`, `role` e `image` como props. Muestra una imagen local o remota y presenta las iniciales del nombre como respaldo.
- `StatusBadge`: muestra una etiqueta con el estilo visual secundario de la aplicación.

## Estructura del proyecto

```text
taskflow-app/
├── App.js                  # Punto de entrada de la aplicación
├── index.js                # Registro del componente raíz
├── app.json                # Configuración de Expo
├── package.json            # Dependencias y scripts
└── src/
    ├── assets/
    │   ├── fonts/          # Fuentes locales
    │   └── images/         # Imágenes e íconos
    ├── components/         # Componentes reutilizables
    ├── constants/          # Colores, espaciado, radios y tipografía
    ├── screens/            # Pantallas de la aplicación
    └── services/           # Preparado para lógica de datos o servicios externos
```

## Punto de entrada

Actualmente, `App.js` renderiza `ProfileScreen`:

```jsx
import ProfileScreen from './src/screens/ProfileScreen';

export default function App() {
  return <ProfileScreen />;
}
```

## Personalización

Los estilos compartidos están centralizados en:

- `src/constants/colors.js`
- `src/constants/theme.js`
- `src/constants/index.js`

Esto permite modificar la paleta, el espaciado y la tipografía desde un único lugar.

## Autor

Gonza Singh
