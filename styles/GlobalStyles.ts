import { StyleSheet } from "react-native";

export const colores = {
  primario: '#539cd0ff',
  secundario: '#4CAF50',
  acento: '#FF9800',
  fondo: '#F5F5F5',
  blanco: '#FFFFFF',
  texto: '#333333',
  textoClaro: '#666666',
  borde: '#E0E0E0',
  error: '#F44336',
  piernas: '#2196F3',
  brazos: '#4CAF50',
  manos: '#FF9800',
  antebrazo: '#9C27B0',
};

export const globalStyles = StyleSheet.create({
  contenedor: {
    flex: 1,
    padding: 20,
  },
  
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colores.texto,
    marginBottom: 16,
  },
  
  subtitulo: {
    fontSize: 20,
    fontWeight: '600',
    color: colores.texto,
    marginBottom: 12,
  },
  
  texto: {
    fontSize: 16,
    color: colores.texto,
  },
  
  textoClaro: {
    fontSize: 16,
    color: colores.textoClaro,
  },
  
  card: {
    backgroundColor: colores.blanco,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  
  foto: {
    width: '100%',
    height: 200,
    borderRadius: 12,
  },
  
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  columna: {
    flexDirection: 'column',
  },
});