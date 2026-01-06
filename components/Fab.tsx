import { ColorValue, Pressable, StyleSheet } from 'react-native';
import React from 'react';
import { MaterialIcons } from '@expo/vector-icons';

type FabProps = {
  icono: keyof typeof MaterialIcons.glyphMap;
  onPress: () => void;
  bgColor: ColorValue;
};

export default function Fab({ icono, onPress, bgColor }: FabProps) {
  return (
    <Pressable style={[styles.fab, { backgroundColor: bgColor }]} onPress={onPress}>
      <MaterialIcons name={icono} style={styles.iconoFab} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fab: {
    width: 46,
    height: 46,
    borderRadius: 23,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 7,
  },
  iconoFab: {
    fontSize: 24,
    color: 'white',
  },
});