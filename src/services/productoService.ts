import api from './api';
import type { Producto } from '../interfaces';

export const getProductos = (params?: { categoriaId?: string }) =>
  api.get<Producto[]>('/productos', { params });
export const getProducto = (id: string) =>
  api.get<Producto>(`/productos/${id}`);
export const createProducto = (data: Omit<Producto, 'id'>) =>
  api.post<Producto>('/productos', data);
export const updateProducto = (id: string, data: Partial<Producto>) =>
  api.put<Producto>(`/productos/${id}`, data);
export const deleteProducto = (id: string) => api.delete(`/productos/${id}`);
