import { create } from 'zustand';
import type { Producto } from '../interfaces';
import * as productoService from '../services/productoService';

interface ProductoState {
  productos: Producto[];
  loading: boolean;
  fetchProductos: (categoriaId?: string) => Promise<void>;
  addProducto: (data: Omit<Producto, 'id'>) => Promise<void>;
  updateProducto: (id: string, data: Partial<Producto>) => Promise<void>;
  deleteProducto: (id: string) => Promise<void>;
}

export const useProductoStore = create<ProductoState>((set) => ({
  productos: [],
  loading: false,

  fetchProductos: async (categoriaId?: string) => {
    set({ loading: true });
    try {
      const res = await productoService.getProductos({ categoriaId });
      set({ productos: res.data, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  addProducto: async (data) => {
    const res = await productoService.createProducto(data);
    set((state) => ({ productos: [...state.productos, res.data] }));
  },

  updateProducto: async (id, data) => {
    const res = await productoService.updateProducto(id, data);
    set((state) => ({
      productos: state.productos.map((p) => (p.id === id ? res.data : p)),
    }));
  },

  deleteProducto: async (id) => {
    await productoService.deleteProducto(id);
    set((state) => ({
      productos: state.productos.filter((p) => p.id !== id),
    }));
  },
}));
