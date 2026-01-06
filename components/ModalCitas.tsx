import { Alert, FlatList, ScrollView, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MaterialIcons } from '@expo/vector-icons';
import { Cita, Citas } from '../model/Tipos';
import { colores, globalStyles } from '../styles/GlobalStyles';
import Boton from './Boton';
import { cargarCitas } from '../utils/Api';

type ModalCitasProps = {
  salirPulsado: () => void;
};

export default function ModalCitas({ salirPulsado }: ModalCitasProps) {
  const [citas, setCitas] = useState<Citas>([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    accionCargarCitas();
  }, []);

  async function accionCargarCitas() {
    try {
      const dni = await AsyncStorage.getItem('dni');
      if (!dni) return;

      const listaCitas = await cargarCitas(dni);
      setCitas(listaCitas);
    } catch (error) {
      mostrarError('No se pudieron cargar las citas');
    } finally {
      setCargando(false);
    }
  }

  function mostrarError(mensaje: string) {
    Alert.alert('Error', mensaje);
  }

  function getItemCita(cita: Cita): React.ReactElement {
    const esPendiente = cita.estado === 'pendiente';
    const colorEstado = esPendiente ? colores.acento : colores.primario;

    return (
      <View style={globalStyles.card}>
        <View style={styles.encabezadoCita}>
          <View style={styles.fechaCita}>
            <MaterialIcons name="event" size={20} color={colores.secundario} />
            <Text style={styles.textoFecha}>{cita.fecha}</Text>
          </View>
          <View style={[styles.badgeEstado, { backgroundColor: colorEstado }]}>
            <Text style={styles.textoBadge}>
              {esPendiente ? 'Pendiente' : 'Completada'}
            </Text>
          </View>
        </View>

        <View style={styles.infoCita}>
          <MaterialIcons name="access-time" size={18} color={colores.textoClaro} />
          <Text style={globalStyles.texto}>{cita.hora}</Text>
        </View>

        <View style={styles.infoCita}>
          <MaterialIcons name="description" size={18} color={colores.textoClaro} />
          <Text style={globalStyles.texto}>{cita.motivo}</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.contenedor}>
      <Text style={globalStyles.titulo}>Mis Citas</Text>

      {cargando ? (
        <View style={styles.centrado}>
          <Text style={globalStyles.textoClaro}>Cargando citas...</Text>
        </View>
      ) : citas.length === 0 ? (
        <View style={styles.centrado}>
          <MaterialIcons name="event-busy" size={64} color={colores.textoClaro} />
          <Text style={[globalStyles.texto, { marginTop: 16, textAlign: 'center' }]}>
            No tienes citas programadas
          </Text>
        </View>
      ) : (
        <FlatList
          data={citas}
          keyExtractor={(cita) => cita.id.toString()}
          renderItem={({ item }) => getItemCita(item)}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}

      {/* Información de contacto */}
      <View style={globalStyles.card}>
        <Text style={globalStyles.subtitulo}>Contacto Hospital</Text>
        <View style={styles.contacto}>
          <MaterialIcons name="phone" size={20} color={colores.primario} />
          <Text style={globalStyles.texto}>958 123 456</Text>
        </View>
        <View style={styles.contacto}>
          <MaterialIcons name="email" size={20} color={colores.primario} />
          <Text style={globalStyles.texto}>citas@hospital.es</Text>
        </View>
      </View>

      <Boton texto="Salir" onPress={salirPulsado} />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    ...globalStyles.contenedor,
    backgroundColor: colores.fondo,
  },
  centrado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  encabezadoCita: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  fechaCita: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  textoFecha: {
    fontSize: 16,
    fontWeight: '600',
    color: colores.texto,
  },
  badgeEstado: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  textoBadge: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  infoCita: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  contacto: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
});