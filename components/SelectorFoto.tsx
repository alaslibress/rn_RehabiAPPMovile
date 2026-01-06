import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { MaterialIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { colores } from '../styles/GlobalStyles';

type SelectorFotoProps = {
  onFotoSeleccionada: (uri: string) => void;
};

export default function SelectorFoto({ onFotoSeleccionada }: SelectorFotoProps) {
  
  async function accionTomarFoto() {
    //Pedir permisos
    const permiso = await ImagePicker.requestCameraPermissionsAsync();
    
    if (!permiso.granted) {
      Alert.alert('Permiso denegado', 'Necesitamos acceso a la cámara');
      return;
    }

    //Abrir cámara
    const resultado = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!resultado.canceled) {
      onFotoSeleccionada(resultado.assets[0].uri);
    }
  }

  async function accionSeleccionarGaleria() {
    //Pedir permisos
    const permiso = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (!permiso.granted) {
      Alert.alert('Permiso denegado', 'Necesitamos acceso a la galería');
      return;
    }

    //Abrir galería
    const resultado = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!resultado.canceled) {
      onFotoSeleccionada(resultado.assets[0].uri);
    }
  }

  function mostrarOpciones() {
    Alert.alert(
      'Seleccionar Foto',
      'Elige una opción',
      [
        {
          text: 'Tomar Foto',
          onPress: accionTomarFoto,
        },
        {
          text: 'Elegir de Galería',
          onPress: accionSeleccionarGaleria,
        },
        {
          text: 'Cancelar',
          style: 'cancel',
        },
      ]
    );
  }

  return (
    <Pressable style={styles.contenedor} onPress={mostrarOpciones}>
      <MaterialIcons name="add-a-photo" size={24} color={colores.primario} />
      <Text style={styles.texto}>Cambiar Foto</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colores.blanco,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colores.primario,
  },
  texto: {
    fontSize: 16,
    fontWeight: '600',
    color: colores.primario,
  },
});