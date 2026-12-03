// Hoja de aduana «¿Le dejo mi saldo?»: 7 preguntas de sí/no para una billetera virtual.
// clave = si la respuesta es «no», la billetera no pasa.
export const PREGUNTAS = [
  { id: 'q1', clave: true, t: '¿Sabes qué empresa guarda tu saldo y la encontraste en el registro oficial de tu país?', no: 'Busca el nombre legal en las condiciones de uso y después en el listado del supervisor financiero o del banco central.' },
  { id: 'q2', clave: true, t: '¿Sabes si tu saldo tiene seguro o garantía, y hasta dónde llega?', no: 'Pregúntale a la billetera por escrito qué protección tiene tu saldo y compáralo con lo que informa el supervisor.' },
  { id: 'q3', clave: false, t: '¿Sabes cuánto cuesta cargar saldo y cuánto cuesta retirarlo?', no: 'Abre la tabla de comisiones completa: cargar, retirar, transferir y mantener.' },
  { id: 'q4', clave: false, t: '¿Sabes si tu saldo rinde o no, y si rinde, quién lo invierte y con qué riesgo?', no: 'Si ofrece rendimiento, pide en qué se invierte y si su valor puede bajar.' },
  { id: 'q5', clave: true, t: '¿Sabes cómo bloquear la cuenta si pierdes el celular?', no: 'Busca en la ayuda de la app cómo se bloquea desde otro teléfono o la web, y anótalo hoy.' },
  { id: 'q6', clave: false, t: '¿Pide huella, cara o PIN en cada pago, no solo al abrir la app?', no: 'Revisa los ajustes de seguridad y actívalo antes de cargar saldo.' },
  { id: 'q7', clave: false, t: '¿Sabes a dónde reclamar si un cargo sale mal?', no: 'Anota el canal de reclamos de la billetera y el de la autoridad de protección al consumidor de tu país.' },
];
// Ejemplo lleno: «Billetera A» (ficticia).
export const EJEMPLO = { nombre: 'Billetera A', r: [true, true, false, true, true, true, false] };
export type Veredicto = { sello: 'PASA' | 'PASA CON CUIDADO' | 'NO PASA'; si: number; clavesNo: number; pendientes: number[] };
// r[i]: true = sí, false = no, null = sin responder (cuenta como no).
export function veredicto(r: (boolean | null)[]): Veredicto {
  const pendientes = PREGUNTAS.map((_, i) => i).filter((i) => r[i] !== true);
  const clavesNo = pendientes.filter((i) => PREGUNTAS[i].clave).length;
  const si = PREGUNTAS.length - pendientes.length;
  const sello = clavesNo > 0 ? 'NO PASA' : pendientes.length === 0 ? 'PASA' : 'PASA CON CUIDADO';
  return { sello, si, clavesNo, pendientes };
}
