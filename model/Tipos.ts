export type Paciente = {
  id?: number;
  dni: string;
  nombre: string;
  apellidos: string;
  edad: number;
  telefono: string;
  email: string;
  foto: string;
  protesis: boolean;
};

export type Juego = {
  id: number;
  nombre: string;
  descripcion: string;
  extremidad: 'piernas'|'brazos'|'manos'|'antebrazo';
  url: string;
  imagen: string;
};

export type Juegos = Array<Juego>;

export type Cita = {
  id: number;
  dni_paciente: string;
  fecha: string;
  hora: string;
  motivo: string;
  estado: 'pendiente' |'completada';
};

export type Citas = Array<Cita>;

export type Resultado = {
  id: number;
  dni_paciente: string;
  id_videojuego: number;
  fecha: string;
  tiempo_segundos: number;
  movimientos_correctos: number;
  movimientos_incorrectos: number;
  puntuacion: number;
};

export type Resultados = Array<Resultado>;

export type Tratamiento = {
  id: number;
  dni_paciente: string;
  id_videojuego: number;
  sesiones_realizadas: number;
  sesiones_totales: number;
  objetivo: string;
};

export type Tratamientos = Array<Tratamiento>;