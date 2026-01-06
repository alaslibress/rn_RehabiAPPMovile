# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**RehabiAPP** is a React Native mobile application for physical rehabilitation management built with Expo. It allows patients to track their rehabilitation progress through video games, appointments, and treatment sessions. The app uses a JSON Server backend for data persistence.

## Development Commands

### Running the Application
- `npm start` - Start Expo development server
- `npm run android` - Run on Android emulator/device
- `npm run ios` - Run on iOS simulator/device
- `npm run web` - Run in web browser

### Backend Server
The app requires a JSON Server running on port 3000:
- Navigate to project root
- Run: `npx json-server --watch db.json --port 3000`
- The server must be running for the app to function correctly

### Platform-Specific API Connection
- **Android Emulator**: Uses IP `10.0.2.2` to connect to localhost
- **iOS Simulator/Physical Devices**: Uses `localhost`
- Configuration is handled automatically in [utils/Api.ts](utils/Api.ts) using `Platform.OS`

## Architecture

### Application Flow
1. **Entry Point**: [index.ts](index.ts) registers the root component
2. **Session Management**: [App.tsx](App.tsx) checks AsyncStorage for active session and renders either LoginScreen or HomeScreen
3. **Authentication**: Simple DNI-based login (no password) - validates against `/pacientes` endpoint
4. **State Persistence**: Session and user data stored in AsyncStorage

### Directory Structure
- `screens/` - Main screen components (Login, Home, Juegos)
- `components/` - Reusable UI components and modals
- `model/` - TypeScript type definitions
- `utils/` - API utilities and helper functions
- `styles/` - Global styles and color definitions
- `assets/` - Images and static resources
- `db.json` - Mock database for json-server

### Key Components

#### Screens
- **LoginScreen**: DNI-based authentication, stores session in AsyncStorage
- **HomeScreen**: Main dashboard with pictogram navigation to modals
- **JuegosScreen**: Video game selection interface

#### Modal Components
All modals follow the pattern `Modal{Feature}` and accept a `salirPulsado` callback:
- **ModalCitas**: Displays patient appointments
- **ModalPerfil**: Shows and edits patient profile (including photo selection)
- **ModalOpciones**: App settings and logout
- **ModalAvance**: Treatment progress visualization
- **ModalJuegos**: Video game catalog
- **ModalResultados**: Results CRUD (Create, Read, Update, Delete)

#### Reusable Components
- **Pictograma**: Icon-based navigation button
- **Boton**: Standardized button component
- **Fab**: Floating action button (used for edit/delete actions)
- **BarraProgreso**: Progress bar for treatments
- **ItemJuego**: Game list item
- **DetalleJuego**: Game detail view
- **EditorResultado**: Form for editing/creating results
- **SelectorFoto**: Image picker component using expo-image-picker

### Data Model ([model/Tipos.ts](model/Tipos.ts))

#### Core Types
- `Paciente`: Patient information (dni, nombre, apellidos, edad, telefono, email, foto, protesis)
- `Juego`: Rehabilitation games (extremidad: 'piernas'|'brazos'|'manos'|'antebrazo')
- `Cita`: Appointments (estado: 'pendiente'|'completada')
- `Resultado`: Game session results (movimientos_correctos, movimientos_incorrectos, puntuacion, tiempo_segundos)
- `Tratamiento`: Treatment plans (sesiones_realizadas, sesiones_totales, objetivo)

### API Layer ([utils/Api.ts](utils/Api.ts))

All API functions use axios and follow RESTful patterns:
- **Patients**: `cargarPaciente(dni)`, `actualizarPaciente(dni, datos)`
- **Games**: `cargarJuegos()`
- **Appointments**: `cargarCitas(dni)`
- **Results**: `cargarResultados(dni)`, `crearResultado(resultado)`, `actualizarResultado(id, resultado)`, `eliminarResultado(id)`
- **Treatments**: `cargarTratamientos(dni)`

### Styling System ([styles/GlobalStyles.ts](styles/GlobalStyles.ts))

Uses a centralized color palette and reusable styles:
- **Color Scheme**: Defines semantic colors (primario, secundario, acento) and extremity-specific colors
- **Global Styles**: Common patterns (contenedor, titulo, subtitulo, card, foto)
- Import as: `import { colores, globalStyles } from '../styles/GlobalStyles'`

### State Management

- **Session State**: AsyncStorage for persistence ('session', 'dni', 'nombre')
- **Component State**: Local useState hooks for modals and data loading
- **Data Loading Pattern**: useEffect on mount → fetch from API → update local state
- **Error Handling**: Alert.alert() for user-facing errors

## Important Notes

### Current Limitations
- CRUD operations are only fully implemented for `resultados` (others are read-only)
- Authentication is DNI-only (no password validation)
- Image uploads use local file URIs (not server-persisted)
- The app uses React Native's new architecture (`"newArchEnabled": true`)

### Common Patterns
1. **Modal Management**: Use boolean state + Modal component with `animationType="slide"`
2. **Data Fetching**: Always wrap API calls in try/catch with Alert.alert error handling
3. **DNI Retrieval**: Most data operations require retrieving DNI from AsyncStorage first
4. **Styling**: Combine globalStyles with local StyleSheet.create()

### Testing Credentials
- Test DNI: `12345678A` (see LoginScreen.tsx:85)
- This DNI has associated citas, resultados, and tratamientos in db.json

## Technology Stack
- React Native 0.81.5
- Expo SDK 54
- TypeScript 5.9.2
- React Navigation (Stack & Bottom Tabs)
- Axios for HTTP requests
- AsyncStorage for local persistence
- MaterialIcons via @expo/vector-icons
- expo-image-picker for photo selection
