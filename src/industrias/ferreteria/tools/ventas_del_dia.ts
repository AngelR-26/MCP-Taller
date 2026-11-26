import * as z from 'zod';
import { definirTool } from '../../../lib/tool.ts';
import { ventas } from '../datos.ts';

const diasDeLaSemana = new Intl.DateTimeFormat('es-MX', {
  weekday: 'long',
  timeZone: 'UTC',
});

export default definirTool({
  nombre: 'ventas_del_dia',
  descripcion:
    'Consulta las ventas de una fecha específica. Regresa el día de la semana, cuántas ventas hubo, ' +
    'cuántas piezas se vendieron y el ingreso total. Acepta fechas como AAAA/MM/DD o AAAA-MM-DD.',
  entrada: z.object({
    fecha: z
      .string()
      .regex(/^\d{4}[/-]\d{2}[/-]\d{2}$/, 'Usa el formato AAAA/MM/DD o AAAA-MM-DD.')
      .transform((valor) => valor.replaceAll('/', '-'))
      .refine((valor) => {
        const fecha = new Date(`${valor}T00:00:00Z`);
        return Number.isFinite(fecha.getTime()) && fecha.toISOString().slice(0, 10) === valor;
      }, 'La fecha no existe en el calendario.')
      .describe('Fecha que quieres consultar, por ejemplo 2026/05/26.'),
  }),
  soloLectura: true,

  ejecutar({ fecha }) {
    const ventasDelDia = ventas().filter((venta) => venta.fecha === fecha);
    return {
      fecha,
      dia_semana: diasDeLaSemana.format(new Date(`${fecha}T00:00:00Z`)),
      ventas: ventasDelDia.length,
      piezas: ventasDelDia.reduce((total, venta) => total + venta.cantidad, 0),
      ingreso: ventasDelDia.reduce((total, venta) => total + venta.total, 0),
    };
  },
});
