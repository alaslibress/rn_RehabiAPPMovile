import { Alert, FlatList, Modal, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { colores, globalStyles } from '../styles/GlobalStyles';
import { Juego, Juegos } from '../model/Tipos';
import { cargarJuegos } from '../utils/Api';
import ItemJuego from '../components/ItemJuego';
import DetalleJuego from '../components/DetalleJuego';

export default function JuegosScreen() {
  const [listaJuegos, setListaJuegos] = useState<Juegos>([]);
  const [juegoSeleccionado, setJuegoSeleccionado] = useState<Juego | undefined>(undefined);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    accionCargarJuegos();
  }, []);

  async function accionCargarJuegos() {
    try {
      const juegos = await cargarJuegos();
      setListaJuegos(juegos);
    } catch (error) {
      mostrarError('No se pudieron cargar los juegos');
    } finally {
      setCargando(false);
    }
  }

  function accionAbrirDetalleJuego(juego: Juego) {
    setJuegoSeleccionado(juego);
  }

  function accionCerrarDetalleJuego() {
    setJuegoSeleccionado(undefined);
  }

  function mostrarError(mensaje: string) {
    Alert.alert('Error', mensaje);
  }

  function getItemJuego(juego: Juego): React.ReactElement {
    return <ItemJuego item={juego} accionAbrirDetalleJuego={accionAbrirDetalleJuego} />;
  }

  return (
    <View style={styles.contenedor}>
      {/*Header*/}
      <View style={styles.header}>
        <Text style={globalStyles.titulo}>Videojuegos</Text>
        <Text style={globalStyles.textoClaro}>
          Elige un juego para comenzar tu rehabilitación
        </Text>
      </View>

      {/*Lista de juegos*/}
      {cargando ? (
        <View style={[globalStyles.contenedor, { justifyContent: 'center', alignItems: 'center' }]}>
          <Text style={globalStyles.textoClaro}>Cargando juegos...</Text>
        </View>
      ) : listaJuegos.length === 0 ? (
        <View style={[globalStyles.contenedor, { justifyContent: 'center', alignItems: 'center' }]}>
          <Text style={globalStyles.textoClaro}>No hay juegos disponibles</Text>
        </View>
      ) : (
        <FlatList
          data={listaJuegos}
          keyExtractor={(juego) => juego.id.toString()}
          renderItem={({ item }) => getItemJuego(item)}
          contentContainerStyle={styles.lista}
        />
      )}

      {/*Modal de detalle*/}
      {juegoSeleccionado !== undefined && (
        <Modal animationType="slide" transparent={false}>
          <DetalleJuego
            juegoSeleccionado={juegoSeleccionado}
            salirPulsado={accionCerrarDetalleJuego}
          />
        </Modal>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: colores.fondo,
  },
  header: {
    backgroundColor: colores.blanco,
    padding: 20,
    paddingTop: 50,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  lista: {
    padding: 20,
  },
});