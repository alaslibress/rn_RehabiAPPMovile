import { Alert, FlatList, Modal, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MaterialIcons } from '@expo/vector-icons';
import { Resultado, Resultados } from '../model/Tipos';
import { colores, globalStyles } from '../styles/GlobalStyles';
import Boton from './Boton';
import Fab from './Fab';
import { cargarResultados, eliminarResultado } from '../utils/Api';
import EditorResultado from './EditorResultado';

type ModalResultadosProps = {
  salirPulsado: () => void;
};

export default function ModalResultados({ salirPulsado }: ModalResultadosProps) {
  const [resultados, setResultados] = useState<Resultados>([]);
  const [resultadoSeleccionado, setResultadoSeleccionado] = useState<Resultado | undefined>(undefined);
  const [modalEditorVisible, setModalEditorVisible] = useState(false);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    accionCargarResultados();
  }, []);

  async function accionCargarResultados() {
    try {
      const dni = await AsyncStorage.getItem('dni');
      if (!dni) return;

      const listaResultados = await cargarResultados(dni);
      setResultados(listaResultados);
    } catch (error) {
      mostrarError('No se pudieron cargar los resultados');
    } finally {
      setCargando(false);
    }
  }

  function accionAbrirEditor(resultado: Resultado) {
    setResultadoSeleccionado(resultado);
    setModalEditorVisible(true);
  }

  function accionCerrarEditor() {
    setResultadoSeleccionado(undefined);
    setModalEditorVisible(false);
    accionCargarResultados(); //Recargar después de editar
  }

  function accionEliminar(resultado: Resultado) {
    Alert.alert(
      'Eliminar Resultado',
      '¿Estás seguro de que quieres eliminar este resultado?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => confirmarEliminacion(resultado.id),
        },
      ]
    );
  }

  async function confirmarEliminacion(id: number) {
    try {
      await eliminarResultado(id);
      Alert.alert('Éxito', 'Resultado eliminado correctamente');
      accionCargarResultados();
    } catch (error) {
      mostrarError('No se pudo eliminar el resultado');
    }
  }

  function mostrarError(mensaje: string) {
    Alert.alert('Error', mensaje);
  }

  function getItemResultado(resultado: Resultado): React.ReactElement {
    const precision = Math.round(
      (resultado.movimientos_correctos / 
      (resultado.movimientos_correctos + resultado.movimientos_incorrectos)) * 100
    );

    return (
      <View style={globalStyles.card}>
        <View style={styles.encabezado}>
          <Text style={styles.fecha}>{resultado.fecha}</Text>
          <View style={[styles.badge, { backgroundColor: colores.primario }]}>
            <Text style={styles.textoBadge}>{resultado.puntuacion} pts</Text>
          </View>
        </View>

        <View style={styles.detalles}>
          <View style={styles.detalle}>
            <MaterialIcons name="check-circle" size={18} color={colores.primario} />
            <Text style={globalStyles.textoClaro}>
              Correctos: {resultado.movimientos_correctos}
            </Text>
          </View>
          <View style={styles.detalle}>
            <MaterialIcons name="cancel" size={18} color={colores.error} />
            <Text style={globalStyles.textoClaro}>
              Incorrectos: {resultado.movimientos_incorrectos}
            </Text>
          </View>
          <View style={styles.detalle}>
            <MaterialIcons name="speed" size={18} color={colores.acento} />
            <Text style={globalStyles.textoClaro}>
              Precisión: {precision}%
            </Text>
          </View>
        </View>

        <View style={styles.acciones}>
          <Fab
            icono="edit"
            bgColor={colores.secundario}
            onPress={() => accionAbrirEditor(resultado)}
          />
          <Fab
            icono="delete"
            bgColor={colores.error}
            onPress={() => accionEliminar(resultado)}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.contenedor}>
      <Text style={globalStyles.titulo}>Mis Resultados</Text>

      {cargando ? (
        <View style={styles.centrado}>
          <Text style={globalStyles.textoClaro}>Cargando resultados...</Text>
        </View>
      ) : resultados.length === 0 ? (
        <View style={styles.centrado}>
          <MaterialIcons name="bar-chart" size={64} color={colores.textoClaro} />
          <Text style={[globalStyles.texto, { marginTop: 16, textAlign: 'center' }]}>
            No tienes resultados guardados
          </Text>
        </View>
      ) : (
        <FlatList
          data={resultados}
          keyExtractor={(resultado) => resultado.id.toString()}
          renderItem={({ item }) => getItemResultado(item)}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}

      <Boton texto="Salir" onPress={salirPulsado} />

      {/* Modal Editor */}
      {modalEditorVisible && resultadoSeleccionado && (
        <Modal animationType="slide" transparent={false}>
          <EditorResultado
            resultadoSeleccionado={resultadoSeleccionado}
            salirPulsado={accionCerrarEditor}
          />
        </Modal>
      )}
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
  encabezado: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  fecha: {
    fontSize: 16,
    fontWeight: '600',
    color: colores.texto,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  textoBadge: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  detalles: {
    gap: 8,
    marginBottom: 12,
  },
  detalle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  acciones: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
});