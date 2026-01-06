import { Alert, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import React, { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MaterialIcons } from '@expo/vector-icons';
import { colores, globalStyles } from '../styles/GlobalStyles';
import Boton from './Boton';

type ModalOpcionesProps = {
  salirPulsado: () => void;
  onCerrarSesion: () => void;
};

export default function ModalOpciones({ salirPulsado, onCerrarSesion }: ModalOpcionesProps) {
  const [notificacionesActivas, setNotificacionesActivas] = useState(true);

  async function accionCambiarNotificaciones(valor: boolean) {
    setNotificacionesActivas(valor);
    try {
      await AsyncStorage.setItem('notificaciones', valor.toString());
      Alert.alert(
        'Notificaciones',
        valor ? 'Notificaciones activadas' : 'Notificaciones desactivadas'
      );
    } catch (error) {
      console.error('Error guardando configuración:', error);
    }
  }

  async function accionCerrarSesion() {
    Alert.alert(
      'Cerrar Sesión',
      '¿Estás seguro de que quieres cerrar sesión?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Cerrar Sesión',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.removeItem('session');
              await AsyncStorage.removeItem('dni');
              await AsyncStorage.removeItem('nombre');
              salirPulsado();
              onCerrarSesion();
            } catch (error) {
              console.error('Error cerrando sesión:', error);
            }
          },
        },
      ]
    );
  }

  return (
    <View style={styles.contenedor}>
      <ScrollView>
        <Text style={globalStyles.titulo}>Opciones</Text>

        {/* Notificaciones */}
        <View style={globalStyles.card}>
          <View style={styles.opcion}>
            <View style={styles.opcionInfo}>
              <MaterialIcons name="notifications" size={24} color={colores.primario} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={[globalStyles.texto, { fontWeight: '600' }]}>
                  Notificaciones
                </Text>
                <Text style={globalStyles.textoClaro}>
                  Recordatorios de ejercicios y citas
                </Text>
              </View>
            </View>
            <Switch
              value={notificacionesActivas}
              onValueChange={accionCambiarNotificaciones}
              trackColor={{ false: colores.borde, true: colores.primario }}
              thumbColor="white"
            />
          </View>
        </View>

        {/* Información de la app */}
        <View style={globalStyles.card}>
          <Text style={globalStyles.subtitulo}>Acerca de</Text>
          <Text style={globalStyles.texto}>RehabiAPP</Text>
          <Text style={globalStyles.textoClaro}>Versión 1.0.0</Text>
          <Text style={[globalStyles.textoClaro, { marginTop: 12 }]}>
            Aplicación de rehabilitación inteligente para recuperación de movilidad. "Recuperate a tu ritmo"
          </Text>
        </View>

        {/* Botón cerrar sesión */}
        <View style={{ marginTop: 20 }}>
          <Boton
            texto="Cerrar Sesión"
            onPress={accionCerrarSesion}
            color={colores.error}
          />
        </View>

        <View style={{ marginTop: 12 }}>
          <Boton texto="Salir" onPress={salirPulsado} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    ...globalStyles.contenedor,
    backgroundColor: colores.fondo,
  },
  opcion: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  opcionInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
});