import { Alert, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import React, { useState } from 'react';
import { Resultado } from '../model/Tipos';
import { colores, globalStyles } from '../styles/GlobalStyles';
import Boton from './Boton';
import { actualizarResultado } from '../utils/Api';

type EditorResultadoProps = {
  resultadoSeleccionado: Resultado;
  salirPulsado: () => void;
};

export default function EditorResultado({ resultadoSeleccionado, salirPulsado }: EditorResultadoProps) {
  const [movimientosCorrectos, setMovimientosCorrectos] = useState(
    resultadoSeleccionado.movimientos_correctos.toString()
  );
  const [movimientosIncorrectos, setMovimientosIncorrectos] = useState(
    resultadoSeleccionado.movimientos_incorrectos.toString()
  );
  const [puntuacion, setPuntuacion] = useState(
    resultadoSeleccionado.puntuacion.toString()
  );
  const [tiempoSegundos, setTiempoSegundos] = useState(
    resultadoSeleccionado.tiempo_segundos.toString()
  );
  const [cargando, setCargando] = useState(false);

  async function accionGuardar() {
    if (!movimientosCorrectos || !movimientosIncorrectos || !puntuacion || !tiempoSegundos) {
      Alert.alert('Error', 'Por favor completa todos los campos');
      return;
    }

    setCargando(true);
    try {
      const datosActualizados: Partial<Resultado> = {
        movimientos_correctos: parseInt(movimientosCorrectos),
        movimientos_incorrectos: parseInt(movimientosIncorrectos),
        puntuacion: parseInt(puntuacion),
        tiempo_segundos: parseInt(tiempoSegundos),
      };

      await actualizarResultado(resultadoSeleccionado.id, datosActualizados);
      Alert.alert('Éxito', 'Resultado actualizado correctamente');
      salirPulsado();
    } catch (error) {
      Alert.alert('Error', 'No se pudo actualizar el resultado');
    } finally {
      setCargando(false);
    }
  }

  return (
    <View style={styles.contenedor}>
      <ScrollView>
        <Text style={globalStyles.titulo}>Editar Resultado</Text>

        <View style={globalStyles.card}>
          <Text style={globalStyles.textoClaro}>Fecha: {resultadoSeleccionado.fecha}</Text>
        </View>

        {/* Movimientos Correctos */}
        <View style={globalStyles.card}>
          <Text style={styles.label}>Movimientos Correctos</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={movimientosCorrectos}
              onChangeText={setMovimientosCorrectos}
              keyboardType="numeric"
              placeholder="0"
            />
          </View>
        </View>

        {/* Movimientos Incorrectos */}
        <View style={globalStyles.card}>
          <Text style={styles.label}>Movimientos Incorrectos</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={movimientosIncorrectos}
              onChangeText={setMovimientosIncorrectos}
              keyboardType="numeric"
              placeholder="0"
            />
          </View>
        </View>

        {/* Puntuación */}
        <View style={globalStyles.card}>
          <Text style={styles.label}>Puntuación</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={puntuacion}
              onChangeText={setPuntuacion}
              keyboardType="numeric"
              placeholder="0"
            />
          </View>
        </View>

        {/* Tiempo */}
        <View style={globalStyles.card}>
          <Text style={styles.label}>Tiempo (segundos)</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={tiempoSegundos}
              onChangeText={setTiempoSegundos}
              keyboardType="numeric"
              placeholder="0"
            />
          </View>
        </View>

        <Boton
          texto={cargando ? 'Guardando...' : 'Guardar Cambios'}
          onPress={accionGuardar}
          color={colores.primario}
        />

        <View style={{ marginTop: 12 }}>
          <Boton texto="Cancelar" onPress={salirPulsado} color={colores.textoClaro} />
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
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colores.texto,
    marginBottom: 8,
  },
  inputContainer: {
    backgroundColor: colores.blanco,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colores.borde,
  },
  input: {
    padding: 12,
    fontSize: 16,
    color: colores.texto,
  },
});