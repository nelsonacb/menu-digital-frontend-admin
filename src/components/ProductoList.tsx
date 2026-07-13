import { PencilIcon, TrashIcon, PlusIcon } from '@heroicons/react/24/outline';
import type { Producto } from '../interfaces';
import { Button } from './ui/Button';

interface Props {
  productos: Producto[];
  onEdit: (producto: Producto) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
  categoriasMap: Record<string, string>;
}

export const ProductoList = ({
  productos,
  onEdit,
  onDelete,
  onAdd,
  categoriasMap,
}: Props) => {
  return (
    <div>
      <div className='flex justify-between items-center mb-4'>
        <h2 className='text-2xl font-bold'>Productos</h2>
        <Button
          onClick={onAdd}
          variant='primary'
          size='sm'
        >
          <PlusIcon className='w-5 h-5 inline mr-1' /> Nuevo
        </Button>
      </div>
      <div className='bg-white rounded shadow overflow-x-auto'>
        <table className='min-w-full divide-y divide-gray-200'>
          <thead className='bg-gray-50'>
            <tr>
              <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Nombre
              </th>
              <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Categoría
              </th>
              <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Precio CUP
              </th>
              <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Precio USD
              </th>
              <th className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Subcategoría
              </th>
              <th className='px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider'>
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className='bg-white divide-y divide-gray-200'>
            {productos.map((prod) => (
              <tr key={prod.id}>
                <td className='px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900'>
                  {prod.nombre}
                </td>
                <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-500'>
                  {categoriasMap[prod.categoriaId] || 'Sin categoría'}
                </td>
                <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-500'>
                  {prod.precio}
                </td>
                <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-500'>
                  {prod.precioUSD}
                </td>
                <td className='px-6 py-4 whitespace-nowrap text-sm text-gray-500'>
                  {prod.subcategoria || '-'}
                </td>
                <td className='px-6 py-4 whitespace-nowrap text-right text-sm font-medium'>
                  <button
                    onClick={() => onEdit(prod)}
                    className='text-indigo-600 hover:text-indigo-900 mr-3'
                  >
                    <PencilIcon className='w-5 h-5 inline' />
                  </button>
                  <button
                    onClick={() => onDelete(prod.id)}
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
