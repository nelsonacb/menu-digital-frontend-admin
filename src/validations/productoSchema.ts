import { z } from 'zod';

export const productoSchema = z.object({
  nombre: z.string().min(1, 'Nombre requerido'),
  descripcion: z.string().optional(),
  precio: z.number().positive('Debe ser mayor a 0'),
  precioUSD: z.number().positive('Debe ser mayor a 0'),
  categoriaId: z.string().min(1, 'Selecciona una categoría'),
  subcategoria: z.string().optional(),
});

export type ProductoFormValues = z.infer<typeof productoSchema>;
