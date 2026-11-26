// CAPA 3 · ESCRIBIR en la ferretería.
//
// Es la misma idea que registrar_pedido en la cafetería, ahora con tus datos.
// Regla de oro: el modelo solo manda QUÉ quiere. El total, la fecha y el id los decide tu código.
//
//   Pruébala:  npm run probar registrar_venta producto_id=1 cantidad=1
//              npm run probar registrar_venta producto_id=99 cantidad=1 (debe fallar)
//   Para borrar lo que registraste:  npm run reiniciar

import * as z from 'zod';
import { definirTool, ErrorDeTool } from '../../../lib/tool.ts';
import { guardarVenta, productoPorId, stockDisponible } from '../datos.ts';

export default definirTool({
  nombre: 'registrar_venta',
  descripcion:
    'Registra una venta nueva en la ferretería y descuenta las piezas disponibles. ' +
    'Necesita el id del producto: si solo tienes el nombre, primero usa buscar_producto.',

  entrada: z.object({
    producto_id: z.number().int().describe('Id del producto, tal como lo regresa buscar_producto.'),
    cantidad: z.number().int().min(1).max(10).describe('Piezas a vender, de 1 a 10.'),
  }),
  soloLectura: false,

  ejecutar({ producto_id, cantidad }) {
    const producto = productoPorId(producto_id);

    if (!producto) {
      throw new ErrorDeTool(
        `No existe un producto con id ${producto_id}. Usa buscar_producto para encontrar el id correcto.`,
      );
    }

    const disponibles = stockDisponible(producto);
    if (cantidad > disponibles) {
      throw new ErrorDeTool(
        `No alcanza: de "${producto.nombre}" quedan ${disponibles} piezas y se solicitaron ${cantidad}. ` +
          'Ofrece una cantidad menor u otro producto.',
      );
    }

    const venta = guardarVenta(producto, cantidad);
    return {
      mensaje: `Venta #${venta.id} registrada: ${cantidad} × ${producto.nombre} por $${venta.total}.`,
      venta,
      piezas_restantes: disponibles - cantidad,
    };
  },
});
