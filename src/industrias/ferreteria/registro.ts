// La lista de tools que el servidor ofrece para la ferretería.
// Cuando tu equipo termine una tool: quita las // de su import y de su línea en la lista.

import buscar_producto from './tools/buscar_producto.ts';
import ventas_del_dia from './tools/ventas_del_dia.ts';
import registrar_venta from './tools/registrar_venta.ts';
import type { ToolCualquiera } from '../../lib/tool.ts';

export const tools: ToolCualquiera[] = [
  buscar_producto,
  ventas_del_dia,
  registrar_venta,
];
