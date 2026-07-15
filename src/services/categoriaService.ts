import api from './api';
import type { Categoria } from '../interfaces';

export const getCategorias = () => api.get<Categoria[]>('/categorias');
export const getCategoria = (id: string) =>
  api.get<Categoria>(`/categorias/${id}`);
export const createCategoria = (data: { nombre: string }) =>
  api.post<Categoria>('/categorias', data);
export const updateCategoria = (id: string, data: { nombre: string }) =>
  api.put<Categoria>(`/categorias/${id}`, data);
export const deleteCategoria = (id: string) => api.delete(`/categorias/${id}`);
export const reordenarCategorias = (ids: string[]) =>
  api.post<Categoria[]>('/categorias/reordenar', { ids });
