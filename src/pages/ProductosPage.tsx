import { useEffect, useState } from 'react';
import { useProductoStore } from '../store/productoStore';
import { useCategoriaStore } from '../store/categoriaStore';
import { ProductoList } from '../components/ProductoList';
import { ProductoForm } from '../components/ProductoForm';
import { useToast } from '../hooks/useToast';
import type { Producto } from '../interfaces';

export const ProductosPage = () => {
  const {
    productos,
    loading,
    fetchProductos,
    addProducto,
    updateProducto,
    deleteProducto,
  } = useProductoStore();
  const { categorias, fetchCategorias } = useCategoriaStore();
  const { success, error: toastError } = useToast();
  const [editing, setEditing] = useState<Producto | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [filtroCategoria, setFiltroCategoria] = useState<string>('');

  useEffect(() => {
    fetchCategorias();
    fetchProductos(filtroCategoria || undefined).catch((err) =>
      toastError('Error al cargar productos: ' + err.message),
    );
  }, [filtroCategoria]);

  const handleSave = async (data: any) => {
    try {
      if (editing) {
        await updateProducto(editing.id, data);
        success('Producto actualizado');
      } else {
        await addProducto(data);
        success('Producto creado');
      }
      setShowForm(false);
      setEditing(null);
    } catch (err: any) {
      toastError(err.response?.data?.error || 'Error al guardar');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('¿Eliminar este producto?')) return;
    try {
      await deleteProducto(id);
      success('Producto eliminado');
    } catch (err: any) {
      toastError(err.response?.data?.error || 'Error al eliminar');
    }
  };

  const handleEdit = (prod: Producto) => {
    setEditing(prod);
    setShowForm(true);
  };

  const handleAdd = () => {
    setEditing(null);
    setShowForm(true);
  };

  const categoriasMap = categorias.reduce(
    (acc, cat) => ({ ...acc, [cat.id]: cat.nombre }),
    {} as Record<string, string>,
  );

  return (
    <div>
      <div className='mb-4 flex items-center space-x-4'>
        <label className='font-medium'>Filtrar por categoría:</label>
        <select
          value={filtroCategoria}
          onChange={(e) => setFiltroCategoria(e.target.value)}
          className='border border-gray-300 rounded px-3 py-2'
        >
          <option value=''>Todas</option>
          {categorias.map((cat) => (
            <option
              key={cat.id}
              value={cat.id}
            >
              {cat.nombre}
            </option>
          ))}
        </select>
      </div>
      <ProductoList
        productos={productos}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onAdd={handleAdd}
        categoriasMap={categoriasMap}
      />
      {showForm && (
        <ProductoForm
          producto={editing}
          categorias={categorias}
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false);
            setEditing(null);
          }}
        />
      )}
    </div>
  );
};
