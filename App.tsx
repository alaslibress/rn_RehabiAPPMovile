import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LoginScreen from './screens/LoginScreen'
import HomeScreen from './screens/HomeScreen';

export default function App() {
  const [cargando, setCargando] = useState(true);
  const [sesionActiva, setSesionActiva] = useState(false);

  useEffect(() => {
    verificarSesion();
  }, []);

  async function verificarSesion() {
    try {
      const session = await AsyncStorage.getItem('session');
      setSesionActiva(session === 'true');
    } catch (error) {
      console.error('Error verificando sesión:', error);
    } finally {
      setCargando(false);
    }
  }

  function accionLogin() {
    setSesionActiva(true);
  }

  function accionCerrarSesion() {
    setSesionActiva(false);
  }

  if (cargando) {
    return null;
  }

  return sesionActiva ? (
    <HomeScreen onCerrarSesion={accionCerrarSesion} />
  ) : (
    <LoginScreen onLogin={accionLogin} />
  );
}