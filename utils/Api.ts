import axios from "axios";
import { Platform } from "react-native";
import { Paciente, Juegos, Citas, Resultados, Tratamientos, Resultado } from "../model/Tipos";

const IP = Platform.OS === "android" ? "10.0.2.2" : "localhost";
const BASE_URL = `http://${IP}:3000`;

//Pacientes
export async function cargarPaciente(dni: string): Promise<Paciente> {
  const url = `${BASE_URL}/pacientes?dni=${dni}`;
  const respuesta = await axios.get(url);
  return respuesta.data[0];
}

//Citas
export async function cargarCitas(dni: string): Promise<Citas> {
  const url = `${BASE_URL}/citas?dni_paciente=${dni}`;
  const respuesta = await axios.get(url);
  return respuesta.data;
}

//Juegos
export async function cargarJuegos(): Promise<Juegos>{
  const url = `${BASE_URL}/videojuegos`;
  const respuesta = await axios.get(url);
  return respuesta.data;
}

//Resultados (CRUD)
export async function cargarResultados(dni: string): Promise<Resultados>{
  const url = `${BASE_URL}/resultados?dni_paciente=${dni}`;
  const respuesta = await axios.get(url);
  return respuesta.data;
}

export async function crearResultado(resultado: Omit<Resultado, 'id'>): Promise<Resultado>{
  const url = `${BASE_URL}/resultados`;
  const respuesta = await axios.post(url, resultado);
  return respuesta.data;
}

export async function actualizarResultado(id: number, resultado: Partial<Resultado>): Promise<Resultado>{
  const url = `${BASE_URL}/resultados/${id}`;
  const respuesta = await axios.put(url, resultado);
  return respuesta.data;
}

export async function eliminarResultado(id: number): Promise<void> {
  const url = `${BASE_URL}/resultados/${id}`;
  await axios.delete(url);
}

//Tratamientos
export async function cargarTratamientos(dni: string): Promise<Tratamientos>{
  const url = `${BASE_URL}/tratamientos?dni_paciente=${dni}`;
  const respuesta = await axios.get(url);
  return respuesta.data;
}

//ACTUALIZAR PACIENTE
export async function actualizarPaciente(dni: string, datos: Partial<Paciente>): Promise<Paciente> {
  //Primero obtener el paciente para saber su ID en la base de datos
  const url = `${BASE_URL}/pacientes?dni=${dni}`;
  const respuesta = await axios.get(url);
  const paciente = respuesta.data[0];
  
  if (!paciente) {
    throw new Error('Paciente no encontrado');
  }
  
  //Actualizar el paciente con PATCH (solo los campos que cambien)
  const urlUpdate = `${BASE_URL}/pacientes/${paciente.id}`;
  const respuestaUpdate = await axios.patch(urlUpdate, datos);
  return respuestaUpdate.data;
}