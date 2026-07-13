import { create } from 'zustand';
import type { Categoria } from '../interfaces';
import * as categoriaService from '../services/categoriaService';

interface CategoriaState {
  categorias: Categoria[];
  loading: boolean;
  fetchCategorias: () => Promise<void>;
  addCategoria: (nombre: string) => Promise<void>;
  updateCategoria: (id: string, nombre: string) => Promise<void>;
  deleteCategoria: (id: string) => Promise<void>;
  reordenar: (ids: string[]) => Promise<void>;
}

export const useCategoriaStore = create<CategoriaState>((set, get) => ({
  categorias: [],
  loading: false,

  fetchCategorias: async () => {
    set({ loading: true });
    try {
      const res = await categoriaService.getCategorias();
      set({ categorias: res.data, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  addCategoria: async (nombre: string) => {
    const res = await categoriaService.createCategoria({ nombre });
    set((state) => ({ categorias: [...state.categorias, res.data] }));
  },

  updateCategoria: async (id: string, nombre: string) => {
    const res = await categoriaService.updateCategoria(id, { nombre });
    set((state) => ({
      categorias: state.categorias.map((c) => (c.id === id ? res.data : c)),
    }));
  },

  deleteCategoria: async (id: string) => {
    await categoriaService.deleteCategoria(id);
    set((state) => ({
      categorias: state.categorias.filter((c) => c.id !== id),
    }));
  },

  reordenar: async (ids: string[]) => {
    const res = await categoriaService.reordenarCategorias(ids);
    set({ categorias: res.data });
  },
}));
