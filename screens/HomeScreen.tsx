import { Modal, ScrollView, StyleSheet, Text, View } from 'react-native';
import React, { useState } from 'react';
import { colores, globalStyles } from '../styles/GlobalStyles';
import Pictograma from '../components/Pictograma';
import ModalCitas from '../components/ModalCitas';
import ModalPerfil from '../components/ModalPerfil';
import ModalOpciones from '../components/ModalOpciones';
import ModalAvance from '../components/ModalAvance';
import ModalJuegos from '../components/ModalJuegos';
import ModalResultados from '../components/ModalResultados'; // NUEVO

type HomeScreenProps = {
  onCerrarSesion: () => void;
};

export default function HomeScreen({ onCerrarSesion }: HomeScreenProps) {
  const [modalCitasVisible, setModalCitasVisible] = useState(false);
  const [modalPerfilVisible, setModalPerfilVisible] = useState(false);
  const [modalOpcionesVisible, setModalOpcionesVisible] = useState(false);
  const [modalAvanceVisible, setModalAvanceVisible] = useState(false);
  const [modalJuegosVisible, setModalJuegosVisible] = useState(false);
  const [modalResultadosVisible, setModalResultadosVisible] = useState(false); // NUEVO

  return (
    <View style={styles.contenedor}>
      <View style={styles.header}>
        <Text style={globalStyles.titulo}>RehabiAPP</Text>
        <Text style={globalStyles.textoClaro}>Bienvenido a tu rehabilitación</Text>
      </View>

      <ScrollView contentContainerStyle={styles.contenido}>
        
        {/* Sección: Juegos */}
        <Text style={globalStyles.subtitulo}>Juegos de Rehabilitación</Text>
        <View style={styles.pictogramaGrande}>
          <Pictograma
            icono="sports-esports"
            texto="Videojuegos"
            colorFondo="#E8F5E9"
            colorIcono={colores.primario}
            onPress={() => setModalJuegosVisible(true)}
          />
        </View>

        <Text style={[globalStyles.subtitulo, { marginTop: 20 }]}>Accesos Rápidos</Text>
        
        <View style={styles.gridPictogramas}>
          <Pictograma
            icono="calendar-today"
            texto="Citas"
            colorFondo="#E3F2FD"
            colorIcono={colores.secundario}
            onPress={() => setModalCitasVisible(true)}
          />

          <Pictograma
            icono="person"
            texto="Perfil"
            colorFondo="#F3E5F5"
            colorIcono="#9C27B0"
            onPress={() => setModalPerfilVisible(true)}
          />

          <Pictograma
            icono="show-chart"
            texto="Avance"
            colorFondo="#FFF3E0"
            colorIcono={colores.acento}
            onPress={() => setModalAvanceVisible(true)}
          />
          <Pictograma
            icono="bar-chart"
            texto="Resultados"
            colorFondo="#E1F5FE"
            colorIcono="#0288D1"
            onPress={() => setModalResultadosVisible(true)}
          />

          <Pictograma
            icono="settings"
            texto="Opciones"
            colorFondo="#FFEBEE"
            colorIcono={colores.error}
            onPress={() => setModalOpcionesVisible(true)}
          />
        </View>
      </ScrollView>

      {/* Modales */}
      {modalJuegosVisible && (
        <Modal animationType="slide" transparent={false}>
          <ModalJuegos salirPulsado={() => setModalJuegosVisible(false)} />
        </Modal>
      )}

      {modalCitasVisible && (
        <Modal animationType="slide" transparent={false}>
          <ModalCitas salirPulsado={() => setModalCitasVisible(false)} />
        </Modal>
      )}

      {modalPerfilVisible && (
        <Modal animationType="slide" transparent={false}>
          <ModalPerfil salirPulsado={() => setModalPerfilVisible(false)} />
        </Modal>
      )}

      {modalOpcionesVisible && (
        <Modal animationType="slide" transparent={false}>
          <ModalOpciones 
            salirPulsado={() => setModalOpcionesVisible(false)}
            onCerrarSesion={onCerrarSesion}
          />
        </Modal>
      )}

      {modalAvanceVisible && (
        <Modal animationType="slide" transparent={false}>
          <ModalAvance salirPulsado={() => setModalAvanceVisible(false)} />
        </Modal>
      )}

      {modalResultadosVisible && (
        <Modal animationType="slide" transparent={false}>
          <ModalResultados salirPulsado={() => setModalResultadosVisible(false)} />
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
  contenido: {
    padding: 20,
  },
  pictogramaGrande: {
    width: '100%',
  },
  gridPictogramas: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
});