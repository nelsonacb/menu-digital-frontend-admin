import { useEffect, useState } from 'react';
import { useCategoriaStore } from '../store/categoriaStore';
import { CategoriaSortableList } from '../components/CategoriaSortableList';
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

  const handleReorder = async (ids: string[]) => {
    try {
      await reordenar(ids);
      success('Orden actualizado');
    } catch (err: any) {
      toastError(err.response?.data?.error || 'Error al reordenar');
    }
  };

  return (
    <div>
      <CategoriaSortableList
        categorias={categorias}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onAdd={handleAdd}
        onReorder={handleReorder}
      />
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
