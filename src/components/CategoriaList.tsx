import { PencilIcon, TrashIcon, PlusIcon } from '@heroicons/react/24/outline';
import type { Categoria } from '../interfaces';
import { Button } from './ui/Button';

interface Props {
  categorias: Categoria[];
  onEdit: (categoria: Categoria) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
}

export const CategoriaList = ({
  categorias,
  onEdit,
  onDelete,
  onAdd,
}: Props) => {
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
      <div className='bg-white rounded shadow overflow-hidden'>
        <table className='min-w-full divide-y divide-gray-200'>
          <thead className='bg-gray-50'>
            <tr>
              <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Nombre
              </th>
              <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Orden
              </th>
              <th className='px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className='bg-white divide-y divide-gray-200'>
            {categorias.map((cat) => (
              <tr key={cat.id}>
                <td className='px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900'>
                  {cat.nombre}
                </td>
                <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-500'>
                  {cat.orden}
                </td>
                <td className='px-6 py-4 whitespace-nowrap text-right text-sm font-medium'>
                  <button
                    onClick={() => onEdit(cat)}
                    className='text-indigo-600 hover:text-indigo-900 mr-3'
                  >
                    <PencilIcon className='w-5 h-5 inline' />
                  </button>
                  <button
                    onClick={() => onDelete(cat.id)}
                    className='text-red-600 hover:text-red-900'
                  >
                    <TrashIcon className='w-5 h-5 inline' />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
