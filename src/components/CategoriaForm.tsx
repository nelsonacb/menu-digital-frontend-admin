import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  categoriaSchema,
  type CategoriaFormValues,
} from '../validations/categoriaSchema';
import type { Categoria } from '../interfaces';
import { Button } from './ui/Button';
import { XMarkIcon } from '@heroicons/react/24/outline';

interface Props {
  categoria?: Categoria | null;
  onSave: (data: CategoriaFormValues) => void;
  onCancel: () => void;
}

export const CategoriaForm = ({ categoria, onSave, onCancel }: Props) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CategoriaFormValues>({
    resolver: zodResolver(categoriaSchema),
    defaultValues: { nombre: '' },
  });

  useEffect(() => {
    if (categoria) {
      reset({ nombre: categoria.nombre });
    } else {
      reset({ nombre: '' });
    }
  }, [categoria, reset]);

  const onSubmit = (data: CategoriaFormValues) => {
    onSave(data);
  };

  return (
    <div className='fixed inset-0 bg-white/70 backdrop-blur-sm flex items-center justify-center p-4 z-50'>
      <div className='bg-white rounded-lg shadow-xl max-w-md w-full p-6'>
        <div className='flex justify-between items-center mb-4'>
          <h3 className='text-lg font-semibold'>
            {categoria ? 'Editar categoría' : 'Nueva categoría'}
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
