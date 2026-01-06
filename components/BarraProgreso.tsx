import { StyleSheet, View, Text } from 'react-native';
import React from 'react';
import { colores } from '../styles/GlobalStyles';

type BarraProgresoProps = {
  porcentaje: number;
  color?: string;
  mostrarTexto?: boolean;
};

export default function BarraProgreso({ porcentaje, color = colores.primario, mostrarTexto = true }: BarraProgresoProps) {
  return (
    <View>
      {mostrarTexto && (
        <Text style={styles.texto}>{Math.round(porcentaje)}%</Text>
      )}
      <View style={styles.barra}>
        <View style={[styles.relleno, { width: `${porcentaje}%`, backgroundColor: color }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  barra: {
    height: 10,
    backgroundColor: colores.borde,
    borderRadius: 5,
    overflow: 'hidden',
  },
  relleno: {
    height: '100%',
    borderRadius: 5,
  },
  texto: {
    fontSize: 14,
    fontWeight: '600',
    color: colores.texto,
    marginBottom: 4,
    textAlign: 'right',
  },
});