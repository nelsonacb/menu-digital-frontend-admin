import { useEffect, useState } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Categoria } from '../interfaces';
import {
  PencilIcon,
  TrashIcon,
  PlusIcon,
  Bars3Icon,
} from '@heroicons/react/24/outline';
import { Button } from './ui/Button';

interface SortableItemProps {
  categoria: Categoria;
  onEdit: (categoria: Categoria) => void;
  onDelete: (id: string) => void;
}

const SortableItem = ({ categoria, onEdit, onDelete }: SortableItemProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: categoria.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center justify-between p-3 bg-white rounded-lg shadow-sm border border-gray-200 ${
        isDragging ? 'shadow-lg' : ''
      }`}
    >
      <div className='flex items-center gap-3 flex-1'>
        <button
          {...attributes}
          {...listeners}
          className='cursor-grab text-gray-400 hover:text-gray-600 touch-none'
        >
          <Bars3Icon className='w-5 h-5' />
        </button>
        <span className='font-medium text-primary'>{categoria.nombre}</span>
        {/* <span className='text-xs text-gray-400'>
          (orden: {categoria.orden})
        </span> */}
      </div>
      <div className='flex items-center gap-2'>
        <button
          onClick={() => onEdit(categoria)}
          className='text-indigo-600 hover:text-indigo-900'
        >
          <PencilIcon className='w-5 h-5' />
        </button>
        <button
          onClick={() => onDelete(categoria.id)}
          className='text-red-600 hover:text-red-900'
        >
          <TrashIcon className='w-5 h-5' />
        </button>
      </div>
    </div>
  );
};

interface Props {
  categorias: Categoria[];
  onEdit: (categoria: Categoria) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
  onReorder: (ids: string[]) => Promise<void>;
}

export const CategoriaSortableList = ({
  categorias,
  onEdit,
  onDelete,
  onAdd,
  onReorder,
}: Props) => {
  // Estado local para mantener el orden actual de los IDs
  const [items, setItems] = useState<string[]>([]);

  // Sincronizar items con las categorías cuando cambien desde fuera
  useEffect(() => {
    setItems(categorias.map((c) => c.id));
  }, [categorias]);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;
    if (active.id !== over.id) {
      // Guardar el estado anterior para poder revertir en caso de error
      const oldItems = [...items];
      const oldIndex = oldItems.indexOf(active.id as string);
      const newIndex = oldItems.indexOf(over.id as string);
      const newItems = arrayMove(oldItems, oldIndex, newIndex);

      // Actualizar optimistamente el estado local
      setItems(newItems);

      try {
        // Llamar al backend para guardar el nuevo orden
        await onReorder(newItems);
      } catch (error) {
        // Si falla, revertir al estado anterior
        setItems(oldItems);
        // Mostrar mensaje de error (puedes usar el hook useToast aquí)
        console.error('Error al reordenar:', error);
        // Si tienes un toast, puedes mostrarlo
        // toast.error('Error al reordenar. Intenta de nuevo.');
      }
    }
  };

  return (
    <div>
      <div className='flex justify-between items-center mb-4'>
        <h2 className='text-2xl font-bold'>Categorías</h2>
        <Button
          onClick={onAdd}
          variant='primary'
          size='sm'
        >
          <PlusIcon className='w-5 h-5 inline mr-1' /> Nueva
        </Button>
      </div>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={items}
          strategy={verticalListSortingStrategy}
        >
          <div className='space-y-2'>
            {items.map((id) => {
              const cat = categorias.find((c) => c.id === id);
              if (!cat) return null;
              return (
                <SortableItem
                  key={cat.id}
                  categoria={cat}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              );
            })}
          </div>
        </SortableContext>
      </DndContext>
      {categorias.length === 0 && (
        <p className='text-center text-gray-500 mt-8'>
          No hay categorías creadas.
        </p>
      )}
    </div>
  );
};
