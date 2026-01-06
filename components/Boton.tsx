import { Pressable, StyleSheet, Text } from 'react-native';
import React from 'react';

type BotonProps = {
  texto: string;
  onPress: () => void;
  color?: string;
};

export default function Boton({ texto, onPress, color = '#539cd0ff' }: BotonProps) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.boton,
        { backgroundColor: pressed ? '#356f99ff' : color }
      ]}
      onPress={onPress}
    >
      <Text style={styles.texto}>{texto}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  boton: {
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  texto: {
    color: 'white',
    margin: 'auto',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});