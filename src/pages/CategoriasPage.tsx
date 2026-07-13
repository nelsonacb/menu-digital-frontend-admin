import { useEffect, useState } from 'react';
import { useCategoriaStore } from '../store/categoriaStore';
import { CategoriaList } from '../components/CategoriaList';
import { CategoriaForm } from '../components/CategoriaForm';
import { useToast } from '../hooks/useToast';
import type { Categoria } from '../interfaces';

export const CategoriasPage = () => {
  const {
    categorias,
    loading,
    fetchCategorias,
    addCategoria,
    updateCategoria,
    deleteCategoria,
    reordenar,
  } = useCategoriaStore();
  const { success, error: toastError } = useToast();
  const [editing, setEditing] = useState<Categoria | null>(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchCategorias().catch((err) =>
      toastError('Error al cargar categorías: ' + err.message),
    );
  }, []);

  const handleSave = async (data: { nombre: string }) => {
    try {
      if (editing) {
        await updateCategoria(editing.id, data.nombre);
        success('Categoría actualizada');
      } else {
        await addCategoria(data.nombre);
        success('Categoría creada');
      }
      setShowForm(false);
      setEditing(null);
    } catch (err: any) {
      toastError(err.response?.data?.error || 'Error al guardar');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('¿Eliminar esta categoría?')) return;
    try {
      await deleteCategoria(id);
      success('Categoría eliminada');
    } catch (err: any) {
      toastError(err.response?.data?.error || 'Error al eliminar');
    }
  };

  const handleEdit = (cat: Categoria) => {
    setEditing(cat);
    setShowForm(true);
  };

  const handleAdd = () => {
    setEditing(null);
    setShowForm(true);
  };

  // Reordenar por arrastre (simplificado: botón para ordenar alfabéticamente)
  // const handleReorder = async () => {
  //   const sorted = [...categorias].sort((a, b) =>
  //     a.nombre.localeCompare(b.nombre),
  //   );
  //   await reordenar(sorted.map((c) => c.id));
  //   success('Categorías reordenadas');
  // };

  return (
    <div>
      <CategoriaList
        categorias={categorias}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onAdd={handleAdd}
      />
      {/* <div className='mt-4'>
        <button
          onClick={handleReorder}
          className='bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600'
        >
          Reordenar alfabéticamente
        </button>
      </div> */}
      {showForm && (
        <CategoriaForm
          categoria={editing}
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
