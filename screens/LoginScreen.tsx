import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import React, { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MaterialIcons } from '@expo/vector-icons';
import { colores, globalStyles } from '../styles/GlobalStyles';
import { cargarPaciente } from '../utils/Api';
import { Image } from 'expo-image';

type LoginScreenProps = {
  onLogin: () => void;
};

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [dni, setDni] = useState('');
  const [cargando, setCargando] = useState(false);

  async function accionLogin() {
    if (!dni.trim()) {
      mostrarError('Por favor ingresa tu DNI');
      return;
    }

    setCargando(true);
    try {
      const paciente = await cargarPaciente(dni);
      
      if (!paciente) {
        mostrarError('DNI no encontrado');
        return;
      }

      await AsyncStorage.setItem('session', 'true');
      await AsyncStorage.setItem('dni', dni);
      await AsyncStorage.setItem('nombre', paciente.nombre);
      
      onLogin();
    } catch (error) {
      mostrarError('No se pudo conectar con el servidor');
    } finally {
      setCargando(false);
    }
  }

  function mostrarError(mensaje: string) {
    Alert.alert('Error', mensaje);
  }

  return (
    <View style={styles.contenedor}>
      <View style={styles.contenido}>
        {/* Logo */}
        <View style={styles.logoContainer}>
          <Image
            source={require('../assets/logo.png')}
            style={styles.logo}
          />
          <Text style={styles.titulo}>RehabiAPP</Text>
          <Text style={styles.subtitulo}>Recuperate a tu ritmo</Text>
        </View>

        {/* Formulario */}
        <View style={styles.formulario}>
          <View style={styles.inputContainer}>
            <MaterialIcons name="badge" size={24} color={colores.textoClaro} />
            <TextInput
              style={styles.input}
              placeholder="DNI"
              value={dni}
              onChangeText={setDni}
              autoCapitalize="characters"
              maxLength={9}
            />
          </View>

          <Pressable
            style={({ pressed }) => [
              styles.boton,
              pressed && styles.botonPresionado,
              cargando && styles.botonDeshabilitado
            ]}
            onPress={accionLogin}
            disabled={cargando}
          >
            <Text style={styles.textoBoton}>
              {cargando ? 'Iniciando...' : 'Iniciar Sesión'}
            </Text>
          </Pressable>

          <Text style={styles.textoAyuda}>Prueba con DNI: 12345678A</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: colores.fondo,
  },
  contenido: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 60,
  },
  titulo: {
    fontSize: 36,
    fontWeight: 'bold',
    color: colores.primario,
    marginTop: 16,
  },
  subtitulo: {
    fontSize: 16,
    color: colores.textoClaro,
    marginTop: 8,
  },
  formulario: {
    width: '100%',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colores.blanco,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
    height: 55,
    borderWidth: 1,
    borderColor: colores.borde,
  },
  input: {
    flex: 1,
    fontSize: 16,
    marginLeft: 12,
    color: colores.texto,
  },
  boton: {
    backgroundColor: colores.primario,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  botonPresionado: {
    backgroundColor: '#45a049',
  },
  botonDeshabilitado: {
    backgroundColor: colores.borde,
  },
  textoBoton: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  textoAyuda: {
    textAlign: 'center',
    color: colores.textoClaro,
    marginTop: 20,
    fontSize: 14,
  },
  logo: {
    width: 100, 
    height: 100,  
    marginBottom: 10,
  },
});