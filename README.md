# Menu Digital Chilao

![App Screenshot](./public/screenshot1.png)

Sistema completo de gestión de menú digital para bar/restaurante, compuesto por tres módulos:

- Backend (API REST con Node.js, Express, SQLite)

- Admin Frontend (panel de administración para CRUD de categorías y productos)

- Client Frontend (visualización pública del menú)

![App Screenshot](./public/screenshot2.png)

## 🖥 Admin Frontend

Panel de administración para gestionar categorías y productos.

## 🛠 Tecnologías

- React 19 + TypeScript

- Tailwind CSS v4

- React Hook Form + Zod (validaciones)

- Zustand (estado global)

- Axios

- React Router

- @dnd-kit (drag & drop para reordenar)

## 🚀 Instalación y uso

Clonar el repositorio y acceder a la carpeta admin-frontend.

Instalar dependencias:

`npm install`

Crear archivo .env con la URL del backend:

`VITE_API_URL=http://localhost:5000/api`

Iniciar en modo desarrollo:

`npm run dev`

Construir para producción:

`npm run build`

## 🔧 Funcionalidades

Categorías: listado, creación, edición, eliminación y reordenamiento por drag & drop.

Productos: listado, filtro por categoría, creación, edición y eliminación.

Notificaciones: feedback visual con react-toastify.

Validaciones: formularios con Zod y React Hook Form.
