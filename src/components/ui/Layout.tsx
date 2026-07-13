import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router';

interface Props {
  children: ReactNode;
}

const Layout = ({ children }: Props) => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <div className='min-h-screen bg-[#DFCEBC] text-[#425340]'>
      <header className='bg-[#425340] text-white shadow-md'>
        <div className='container mx-auto px-4 py-4 flex justify-between items-center'>
          <h1 className='text-2xl font-bold'>Panel Administrativo</h1>
          <nav className='space-x-4'>
            <Link
              to='/categorias'
              className={`hover:underline ${isActive('/categorias') ? 'underline font-semibold' : ''}`}
            >
              Categorías
            </Link>
            <Link
              to='/productos'
              className={`hover:underline ${isActive('/productos') ? 'underline font-semibold' : ''}`}
            >
              Productos
            </Link>
          </nav>
        </div>
      </header>
      <main className='container mx-auto px-4 py-8'>{children}</main>
    </div>
  );
};

export default Layout;
