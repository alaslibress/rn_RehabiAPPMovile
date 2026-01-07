import { Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { Juego } from '../model/Tipos';
import { Image } from 'expo-image';
import { colores } from '../styles/GlobalStyles';
import { MaterialIcons } from '@expo/vector-icons';

//MAPEO DE IMÁGENES
const IMAGENES_VIDEOJUEGOS: { [key: number]: any } = {
  1: require('../assets/piernas.jpg'),
  2: require('../assets/brazos.jpg'),
  3: require('../assets/manos.avif'),
  4: require('../assets/antebrazo.jpeg'),
};

const IMAGEN_DEFAULT = require('../assets/default.jpg'); //Imagen por defecto

type ItemJuegoProps = {
  item: Juego;
  accionAbrirDetalleJuego: (juego: Juego) => void;
};

export default function ItemJuego({ item, accionAbrirDetalleJuego }: ItemJuegoProps) {
  const getColorExtremidad = (extremidad: string) => {
    const coloresMap: any = {
      piernas: colores.piernas,
      brazos: colores.brazos,
      manos: colores.manos,
      antebrazo: colores.antebrazo,
    };
    return coloresMap[extremidad] || colores.secundario;
  };

  const getIconoExtremidad = (extremidad: string) => {
    const iconosMap: any = {
      piernas: 'directions-run',
      brazos: 'fitness-center',
      manos: 'back-hand',
      antebrazo: 'sports-martial-arts',
    };
    return iconosMap[extremidad] || 'gamepad';
  };

  //Obtener la imagen correcta según el ID
  const getImagenJuego = () => {
    const imagenId = typeof item.imagen === 'number' ? item.imagen : parseInt(item.imagen);
    return IMAGENES_VIDEOJUEGOS[imagenId] || IMAGEN_DEFAULT;
  };

  return (
    <Pressable style={styles.contenedor} onPress={() => accionAbrirDetalleJuego(item)}>
      <Image 
        source={getImagenJuego()} 
        style={styles.imagen} 
        contentFit="cover" 
      />
      <View style={styles.info}>
        <View style={styles.encabezado}>
          <Text style={styles.nombre}>{item.nombre}</Text>
          <View style={[styles.badge, { backgroundColor: getColorExtremidad(item.extremidad) }]}>
            <MaterialIcons name={getIconoExtremidad(item.extremidad)} size={16} color="white" />
            <Text style={styles.textoBadge}>{item.extremidad}</Text>
          </View>
        </View>
        <Text style={styles.descripcion} numberOfLines={2}>
          {item.descripcion}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flexDirection: 'row',
    backgroundColor: colores.blanco,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  imagen: {
    width: 100,
    height: 100,
  },
  info: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  encabezado: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  nombre: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colores.texto,
    flex: 1,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  textoBadge: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  descripcion: {
    fontSize: 14,
    color: colores.textoClaro,
  },
});