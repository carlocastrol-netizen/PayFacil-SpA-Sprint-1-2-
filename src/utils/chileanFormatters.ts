export function formatCLP(amount: number): string {
  return Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function validateChileanRut(rutCompleto: string): boolean {
  if (!rutCompleto || rutCompleto.length < 8) return false;
  const clean = rutCompleto.replace(/[^0-9kK]/g, '').toUpperCase();
  if (clean.length < 2) return false;

  const cuerpo = clean.slice(0, -1);
  const dv = clean.slice(-1);

  if (!/^\d+$/.test(cuerpo)) return false;

  let suma = 0;
  let multiplo = 2;
  for (let i = 1; i <= cuerpo.length; i++) {
    const digit = parseInt(cuerpo.charAt(cuerpo.length - i), 10);
    suma += multiplo * digit;
    multiplo = multiplo < 7 ? multiplo + 1 : 2;
  }

  const dvEsperado = 11 - (suma % 11);
  let dvFinal = '';
  if (dvEsperado === 11) dvFinal = '0';
  else if (dvEsperado === 10) dvFinal = 'K';
  else dvFinal = dvEsperado.toString();

  return dvFinal === dv;
}

export function formatChileanRut(rawValue: string): string {
  const clean = rawValue.replace(/[^0-9kK]/g, '').toUpperCase();
  if (!clean) return '';
  if (clean.length === 1) return clean;
  const cuerpo = clean.slice(0, -1).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const dv = clean.slice(-1);
  return `${cuerpo}-${dv}`;
}

export function getChileanTimestamp(): string {
  try {
    const now = new Date();
    const formatted = now.toLocaleDateString('es-CL', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'America/Santiago',
    });
    return formatted.charAt(0).toUpperCase() + formatted.slice(1) + ' hrs';
  } catch {
    return 'Hoy, 15:42 hrs';
  }
}

export function getChileanTimeOnly(): string {
  try {
    const now = new Date();
    return (
      now.toLocaleTimeString('es-CL', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZone: 'America/Santiago',
      }) + ' CLT'
    );
  } catch {
    return '15:42:19 CLT';
  }
}

export function generatePseudoHash(seed: string): string {
  const hexChars = '0123456789abcdef';
  let hash = '';
  let acc = 0;
  for (let i = 0; i < seed.length; i++) {
    acc = (acc * 31 + seed.charCodeAt(i)) >>> 0;
  }
  for (let i = 0; i < 64; i++) {
    acc = (acc * 1664525 + 1013904223) >>> 0;
    hash += hexChars[(acc >>> 24) % 16];
  }
  return hash;
}

export const RUBRO_LABELS: Record<string, string> = {
  almacen: 'Almacén de Barrio / Minimarket / Botillería',
  gastronomia: 'Gastronomía / Cafetería / Foodtruck',
  servicios: 'Servicios Profesionales / Consultoría Técnica',
  ferreteria: 'Ferretería / Construcción / Repuestos',
  vestuario: 'Vestuario, Calzado y Retail Menor',
  salud: 'Belleza, Estética y Salud Independiente',
  otro: 'Comercio Minorista General',
};
