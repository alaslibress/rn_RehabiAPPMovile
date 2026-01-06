import { Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { MaterialIcons } from '@expo/vector-icons';
import { colores, globalStyles } from '../styles/GlobalStyles';

type PictogramaProps = {
  icono: keyof typeof MaterialIcons.glyphMap;
  texto: string;
  colorFondo: string;
  colorIcono: string;
  onPress: () => void;
};

export default function Pictograma({ icono, texto, colorFondo, colorIcono, onPress }: PictogramaProps) {
  return (
    <Pressable style={styles.contenedor} onPress={onPress}>
      <View style={[styles.circulo, { backgroundColor: colorFondo }]}>
        <MaterialIcons name={icono} size={40} color={colorIcono} />
      </View>
      <Text style={styles.texto}>{texto}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    width: '48%',
    alignItems: 'center',
    padding: 15,
    backgroundColor: colores.blanco,
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  circulo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  texto: {
    fontSize: 16,
    fontWeight: '600',
    color: colores.texto,
    textAlign: 'center',
  },
});