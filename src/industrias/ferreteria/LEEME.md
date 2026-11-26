# Ferretería

Para trabajar con esta industria:

```
npm run industria ferreteria
npm run probar
```

## Los datos

**`productos.json`** — el catálogo (15 productos)

| Campo | Qué es |
| --- | --- |
| `id` | Identificador del producto |
| `nombre`, `categoria`, `precio` | Datos generales |
| `stock` | Piezas en existencia. |
| `etiquetas` | Palabras clave para buscar |

**`ventas.json`** — ventas de la última semana

| Campo | Qué es |
| --- | --- |
| `id` | Identificador |
| `producto_id` | A qué producto corresponde |
| `cantidad` | Piezas vendidas |
| `fecha`, `hora` | Cuándo ocurrió (`AAAA-MM-DD`, `HH:MM`) |
| `total` | Importe en pesos |

Todo se consulta desde `datos.ts`: `productos`, `ventas()`, `ventasConProducto()`, `productoPorId(id)`, `stockDisponible(producto)` y `guardarVenta(...)`.

## Capa 2 · Tool de lectura

`tools/ventas_del_dia.ts` resume las ventas por fecha, con el día de la semana,
el número de ventas, las piezas vendidas y el ingreso total. Pruébala con:

```
npm run probar ventas_del_dia fecha=2026/11/21
```

La fecha también puede escribirse como `AAAA-MM-DD`. Si no hay ventas en esa
fecha, la tool regresa ceros.

## Capa 3 · Tool de escritura

`tools/registrar_venta.ts` registra una venta y valida que haya suficiente stock.
Es el equivalente a `registrar_pedido` de la cafetería.

## Capa 4 · Para probar con Claude

- "¿Qué debería resurtir esta semana y por qué?"
- "Véndeme 3 cintas de aislar y dime cuántas quedan."
- "¿Hay algún día de la semana que se comporte distinto a los demás? ¿En qué?"
