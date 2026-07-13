import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  productoSchema,
  type ProductoFormValues,
} from '../validations/productoSchema';
import type { Producto, Categoria } from '../interfaces';
import { Button } from './ui/Button';
import { XMarkIcon } from '@heroicons/react/24/outline';

interface Props {
  producto?: Producto | null;
  categorias: Categoria[];
  onSave: (data: ProductoFormValues) => void;
  onCancel: () => void;
}

export const ProductoForm = ({
  producto,
  categorias,
  onSave,
  onCancel,
}: Props) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProductoFormValues>({
    resolver: zodResolver(productoSchema),
    defaultValues: {
      nombre: '',
      descripcion: '',
      precio: 0,
      precioUSD: 0,
      categoriaId: '',
      subcategoria: '',
    },
  });

  useEffect(() => {
    if (producto) {
      reset({
        nombre: producto.nombre,
        descripcion: producto.descripcion || '',
        precio: producto.precio,
        precioUSD: producto.precioUSD,
        categoriaId: producto.categoriaId,
        subcategoria: producto.subcategoria || '',
      });
    } else {
      reset({
        nombre: '',
        descripcion: '',
        precio: 0,
        precioUSD: 0,
        categoriaId: '',
        subcategoria: '',
      });
    }
  }, [producto, reset]);

  const onSubmit = (data: ProductoFormValues) => {
    onSave(data);
  };

  return (
    <div className='fixed inset-0 bg-white/70 backdrop-blur-sm flex items-center justify-center p-4 z-50'>
      <div className='bg-white rounded-lg shadow-xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto'>
        <div className='flex justify-between items-center mb-4'>
          <h3 className='text-lg font-semibold'>
            {producto ? 'Editar producto' : 'Nuevo producto'}
          </h3>
          <button
            onClick={onCancel}
            className='text-gray-500 hover:text-gray-700'
          >
            <XMarkIcon className='w-6 h-6' />
          </button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className='mb-4'>
            <label className='block text-sm font-medium text-gray-700'>
              Nombre
            </label>
            <input
              {...register('nombre')}
              className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#425340] focus:border-[#425340]'
            />
            {errors.nombre && (
              <p className='text-red-500 text-sm mt-1'>
                {errors.nombre.message}
              </p>
            )}
          </div>

          <div className='mb-4'>
            <label className='block text-sm font-medium text-gray-700'>
              Descripción (opcional)
            </label>
            <input
              {...register('descripcion')}
              className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#425340] focus:border-[#425340]'
            />
            {errors.descripcion && (
              <p className='text-red-500 text-sm mt-1'>
                {errors.descripcion.message}
              </p>
            )}
          </div>

          <div className='mb-4'>
            <label className='block text-sm font-medium text-gray-700'>
              Precio CUP
            </label>
            <input
              type='number'
              step='0.01'
              {...register('precio', { valueAsNumber: true })}
              className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#425340] focus:border-[#425340]'
            />
            {errors.precio && (
              <p className='text-red-500 text-sm mt-1'>
                {errors.precio.message}
              </p>
            )}
          </div>

          <div className='mb-4'>
            <label className='block text-sm font-medium text-gray-700'>
              Precio USD
            </label>
            <input
              type='number'
              step='0.01'
              {...register('precioUSD', { valueAsNumber: true })}
              className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#425340] focus:border-[#425340]'
            />
            {errors.precioUSD && (
              <p className='text-red-500 text-sm mt-1'>
                {errors.precioUSD.message}
              </p>
            )}
          </div>

          <div className='mb-4'>
            <label className='block text-sm font-medium text-gray-700'>
              Categoría
            </label>
            <select
              {...register('categoriaId')}
              className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#425340] focus:border-[#425340]'
            >
              <option value=''>Selecciona una categoría</option>
              {categorias.map((cat) => (
                <option
                  key={cat.id}
                  value={cat.id}
                >
                  {cat.nombre}
                </option>
              ))}
            </select>
            {errors.categoriaId && (
              <p className='text-red-500 text-sm mt-1'>
                {errors.categoriaId.message}
              </p>
            )}
          </div>

          <div className='mb-4'>
            <label className='block text-sm font-medium text-gray-700'>
              Subcategoría (opcional)
            </label>
            <input
              {...register('subcategoria')}
              className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-[#425340] focus:border-[#425340]'
            />
            {errors.subcategoria && (
              <p className='text-red-500 text-sm mt-1'>
                {errors.subcategoria.message}
              </p>
            )}
          </div>

          <div className='flex justify-end space-x-3'>
            <Button
              variant='secondary'
              onClick={onCancel}
              type='button'
            >
              Cancelar
            </Button>
            <Button
              type='submit'
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Guardando...' : 'Guardar'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
