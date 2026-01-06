import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MaterialIcons } from '@expo/vector-icons';
import { colores, globalStyles } from '../styles/GlobalStyles';
import Boton from './Boton';
import BarraProgreso from './BarraProgreso';
import { cargarTratamientos, cargarResultados } from '../utils/Api';
import { Tratamiento, Tratamientos, Resultados } from '../model/Tipos';

type ModalAvanceProps = {
  salirPulsado: () => void;
};

export default function ModalAvance({ salirPulsado }: ModalAvanceProps) {
  const [tratamientos, setTratamientos] = useState<Tratamientos>([]);
  const [resultados, setResultados] = useState<Resultados>([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    accionCargarDatos();
  }, []);

  async function accionCargarDatos() {
    try {
      const dni = await AsyncStorage.getItem('dni');
      if (!dni) return;

      const listaTratamientos = await cargarTratamientos(dni);
      const listaResultados = await cargarResultados(dni);
      
      setTratamientos(listaTratamientos);
      setResultados(listaResultados);
    } catch (error) {
      mostrarError('No se pudieron cargar los datos');
    } finally {
      setCargando(false);
    }
  }

  function mostrarError(mensaje: string) {
    Alert.alert('Error', mensaje);
  }

  function calcularPorcentaje(tratamiento: Tratamiento): number {
    if (tratamiento.sesiones_totales === 0) return 0;
    return Math.round((tratamiento.sesiones_realizadas / tratamiento.sesiones_totales) * 100);
  }

  return (
    <View style={styles.contenedor}>
      <ScrollView>
        <Text style={globalStyles.titulo}>Mi Avance</Text>

        {cargando ? (
          <View style={styles.centrado}>
            <Text style={globalStyles.textoClaro}>Cargando datos...</Text>
          </View>
        ) : tratamientos.length === 0 ? (
          <View style={styles.centrado}>
            <MaterialIcons name="fitness-center" size={64} color={colores.textoClaro} />
            <Text style={[globalStyles.texto, { marginTop: 16, textAlign: 'center' }]}>
              No tienes tratamientos asignados
            </Text>
          </View>
        ) : (
          <>
            {tratamientos.map((tratamiento) => (
              <View key={tratamiento.id} style={globalStyles.card}>
                <Text style={globalStyles.subtitulo}>Tratamiento #{tratamiento.id}</Text>
                
                <Text style={globalStyles.texto}>{tratamiento.objetivo}</Text>
                
                <View style={{ marginTop: 16 }}>
                  <BarraProgreso porcentaje={calcularPorcentaje(tratamiento)} />
                </View>

                <View style={styles.estadisticas}>
                  <View style={styles.estadistica}>
                    <MaterialIcons name="check-circle" size={20} color={colores.primario} />
                    <Text style={globalStyles.textoClaro}>
                      Realizadas: {tratamiento.sesiones_realizadas}
                    </Text>
                  </View>
                  <View style={styles.estadistica}>
                    <MaterialIcons name="flag" size={20} color={colores.secundario} />
                    <Text style={globalStyles.textoClaro}>
                      Total: {tratamiento.sesiones_totales}
                    </Text>
                  </View>
                </View>
              </View>
            ))}

            {/* Estadísticas generales */}
            <View style={globalStyles.card}>
              <Text style={globalStyles.subtitulo}>Estadísticas Generales</Text>
              <View style={styles.estadistica}>
                <MaterialIcons name="videogame-asset" size={24} color={colores.acento} />
                <Text style={globalStyles.texto}>
                  Partidas jugadas: {resultados.length}
                </Text>
              </View>
            </View>
          </>
        )}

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
  centrado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 60,
  },
  estadisticas: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 12,
  },
  estadistica: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
});