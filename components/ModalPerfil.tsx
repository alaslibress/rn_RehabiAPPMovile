import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Image } from 'expo-image';
import { MaterialIcons } from '@expo/vector-icons';
import { Paciente } from '../model/Tipos';
import { colores, globalStyles } from '../styles/GlobalStyles';
import Boton from './Boton';
import SelectorFoto from './SelectorFoto';
import { cargarPaciente } from '../utils/Api';

type ModalPerfilProps = {
  salirPulsado: () => void;
};

export default function ModalPerfil({ salirPulsado }: ModalPerfilProps) {
  const [paciente, setPaciente] = useState<Paciente | null>(null);
  const [fotoLocal, setFotoLocal] = useState<string | null>(null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    accionCargarPerfil();
    accionCargarFotoLocal();
  }, []);

  async function accionCargarPerfil() {
    try {
      const dni = await AsyncStorage.getItem('dni');
      if (!dni) return;

      const datosPaciente = await cargarPaciente(dni);
      setPaciente(datosPaciente);
    } catch (error) {
      mostrarError('No se pudo cargar el perfil');
    } finally {
      setCargando(false);
    }
  }

  async function accionCargarFotoLocal() {
    try {
      const dni = await AsyncStorage.getItem('dni');
      if (!dni) return;

      const fotoGuardada = await AsyncStorage.getItem(`foto_perfil_${dni}`);
      if (fotoGuardada) {
        setFotoLocal(fotoGuardada);
      }
    } catch (error) {
      console.error('Error cargando foto local:', error);
    }
  }

  async function accionFotoSeleccionada(uri: string) {
    try {
      const dni = await AsyncStorage.getItem('dni');
      if (!dni) return;

      //Guardar en AsyncStorage
      await AsyncStorage.setItem(`foto_perfil_${dni}`, uri);
      
      //Actualizar estado local
      setFotoLocal(uri);
      
      Alert.alert('Éxito', 'Foto de perfil actualizada correctamente');
    } catch (error) {
      mostrarError('No se pudo guardar la foto');
    }
  }

  function mostrarError(mensaje: string) {
    Alert.alert('Error', mensaje);
  }

  if (cargando) {
    return (
      <View style={[styles.contenedor, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={globalStyles.textoClaro}>Cargando perfil...</Text>
      </View>
    );
  }

  if (!paciente) {
    return (
      <View style={[styles.contenedor, { justifyContent: 'center', alignItems: 'center' }]}>
        <Text style={globalStyles.textoClaro}>No se pudo cargar el perfil</Text>
        <Boton texto="Salir" onPress={salirPulsado} />
      </View>
    );
  }

  return (
    <View style={styles.contenedor}>
      <ScrollView>
        <Text style={globalStyles.titulo}>Mi Perfil</Text>

        <View style={styles.fotoContainer}>
          <Image
            source={fotoLocal || paciente.foto || '../assets/user'}
            style={styles.fotoPerfil}
            contentFit="cover"
          />
        </View>

        {/* Selector de foto */}
        <View style={{ marginBottom: 24 }}>
          <SelectorFoto onFotoSeleccionada={accionFotoSeleccionada} />
        </View>

        <View style={globalStyles.card}>
          <Text style={globalStyles.subtitulo}>Información Personal</Text>

          <View style={styles.infoCampo}>
            <MaterialIcons name="person" size={20} color={colores.primario} />
            <Text style={globalStyles.texto}>
              {paciente.nombre} {paciente.apellidos}
            </Text>
          </View>

          <View style={styles.infoCampo}>
            <MaterialIcons name="badge" size={20} color={colores.primario} />
            <Text style={globalStyles.texto}>DNI: {paciente.dni}</Text>
          </View>

          <View style={styles.infoCampo}>
            <MaterialIcons name="cake" size={20} color={colores.primario} />
            <Text style={globalStyles.texto}>{paciente.edad} años</Text>
          </View>

          <View style={styles.infoCampo}>
            <MaterialIcons name="phone" size={20} color={colores.primario} />
            <Text style={globalStyles.texto}>{paciente.telefono}</Text>
          </View>

          <View style={styles.infoCampo}>
            <MaterialIcons name="email" size={20} color={colores.primario} />
            <Text style={globalStyles.texto}>{paciente.email}</Text>
          </View>
        </View>

        <View style={globalStyles.card}>
          <Text style={globalStyles.subtitulo}>Información Médica</Text>

          <View style={styles.infoCampo}>
            <MaterialIcons name="medical-services" size={20} color={colores.secundario} />
            <Text style={globalStyles.texto}>Discapacidad: Motora</Text>
          </View>

          <View style={styles.infoCampo}>
            <MaterialIcons 
              name={paciente.protesis ? 'check-circle' : 'cancel'} 
              size={20} 
              color={paciente.protesis ? colores.primario : colores.error} 
            />
            <Text style={globalStyles.texto}>
              {paciente.protesis ? 'Con prótesis' : 'Sin prótesis'}
            </Text>
          </View>
        </View>

        <Boton texto="Salir" onPress={salirPulsado} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    ...globalStyles.contenedor,
    backgroundColor: colores.fondo,
  },
  fotoContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  fotoPerfil: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: colores.primario,
  },
  infoCampo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
});