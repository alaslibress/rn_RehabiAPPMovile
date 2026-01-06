import { Alert, Linking, ScrollView, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Image } from 'expo-image';
import { MaterialIcons } from '@expo/vector-icons';
import { Juego, Resultado, Resultados } from '../model/Tipos';
import { colores, globalStyles } from '../styles/GlobalStyles';
import Boton from './Boton';
import { cargarResultados, crearResultado } from '../utils/Api';

type DetalleJuegoProps = {
  juegoSeleccionado: Juego;
  salirPulsado: () => void;
};

export default function DetalleJuego({ juegoSeleccionado, salirPulsado }: DetalleJuegoProps) {
  const [resultados, setResultados] = useState<Resultados>([]);
  const [mejorPuntuacion, setMejorPuntuacion] = useState(0);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    accionCargarResultados();
  }, []);

  async function accionCargarResultados() {
    try {
      const dni = await AsyncStorage.getItem('dni');
      if (!dni) return;

      const todosResultados = await cargarResultados(dni);
      const resultadosJuego = todosResultados.filter(r => r.id_videojuego === juegoSeleccionado.id);
      setResultados(resultadosJuego);

      if (resultadosJuego.length > 0) {
        const mejor = Math.max(...resultadosJuego.map(r => r.puntuacion));
        setMejorPuntuacion(mejor);
      }
    } catch (error) {
      console.error('Error cargando resultados:', error);
    }
  }

  async function accionJugar() {
    setCargando(true);
    
    // Abrir URL del juego (o simularlo si no existe)
    if (juegoSeleccionado.url) {
      try {
        await Linking.openURL(juegoSeleccionado.url);
        
        // Simular que después de jugar se obtienen resultados
        setTimeout(() => {
          accionGuardarResultadoDemo();
        }, 2000);
      } catch (error) {
        Alert.alert('Error', 'No se pudo abrir el juego');
        setCargando(false);
      }
    } else {
      // Si no hay URL, simular juego con resultados aleatorios
      accionGuardarResultadoDemo();
    }
  }

  async function accionGuardarResultadoDemo() {
    try {
      const dni = await AsyncStorage.getItem('dni');
      if (!dni) return;

      // Generar resultado aleatorio demo
      const nuevoResultado: Omit<Resultado, 'id'> = {
        dni_paciente: dni,
        id_videojuego: juegoSeleccionado.id,
        fecha: new Date().toISOString().split('T')[0],
        tiempo_segundos: Math.floor(Math.random() * 300) + 60,
        movimientos_correctos: Math.floor(Math.random() * 50) + 10,
        movimientos_incorrectos: Math.floor(Math.random() * 10),
        puntuacion: Math.floor(Math.random() * 1000) + 100,
      };

      await crearResultado(nuevoResultado);
      
      Alert.alert(
        '¡Partida Completada!',
        `Puntuación: ${nuevoResultado.puntuacion}\nMovimientos correctos: ${nuevoResultado.movimientos_correctos}`,
        [
          {
            text: 'Ver Resultados',
            onPress: () => accionCargarResultados(),
          },
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'No se pudo guardar el resultado');
    } finally {
      setCargando(false);
    }
  }

  const getColorExtremidad = () => {
    const coloresMap: any = {
      piernas: colores.piernas,
      brazos: colores.brazos,
      manos: colores.manos,
      antebrazo: colores.antebrazo,
    };
    return coloresMap[juegoSeleccionado.extremidad] || colores.secundario;
  };

  return (
    <View style={styles.contenedor}>
      <ScrollView>
        <Text style={globalStyles.titulo}>{juegoSeleccionado.nombre}</Text>

        <Image
          source={juegoSeleccionado.imagen}
          style={globalStyles.foto}
          contentFit="cover"
        />

        <View style={[styles.badge, { backgroundColor: getColorExtremidad() }]}>
          <MaterialIcons name="fitness-center" size={20} color="white" />
          <Text style={styles.textoBadge}>
            Enfocado en: {juegoSeleccionado.extremidad}
          </Text>
        </View>

        <Text style={styles.descripcion}>{juegoSeleccionado.descripcion}</Text>

        {/* Estadísticas */}
        {resultados.length > 0 && (
          <View style={globalStyles.card}>
            <Text style={globalStyles.subtitulo}>Tus Estadísticas</Text>
            <View style={styles.estadistica}>
              <MaterialIcons name="emoji-events" size={24} color={colores.acento} />
              <Text style={globalStyles.texto}>
                Mejor Puntuación: {mejorPuntuacion}
              </Text>
            </View>
            <View style={styles.estadistica}>
              <MaterialIcons name="play-circle-outline" size={24} color={colores.primario} />
              <Text style={globalStyles.texto}>
                Partidas Jugadas: {resultados.length}
              </Text>
            </View>
          </View>
        )}

        <Boton
          texto={cargando ? 'Jugando...' : '🎮 Jugar'}
          onPress={accionJugar}
          color={colores.primario}
        />

        <View style={{ marginTop: 12 }}>
          <Boton texto="Salir" onPress={salirPulsado} color={colores.textoClaro} />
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
  descripcion: {
    ...globalStyles.texto,
    color: colores.textoClaro,
    marginVertical: 16,
    lineHeight: 22,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 12,
    gap: 8,
  },
  textoBadge: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  estadistica: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
});