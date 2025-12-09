# Sistema de Gestión de Gases Medicinales - MSPBS

Sistema web para el control y gestión de gases medicinales en hospitales del Ministerio de Salud Pública y Bienestar Social de Paraguay.

## 🚀 Características

- **Gestión de Consumos**: Registro y control de consumo de gases medicinales
- **Reportes**: Generación de reportes detallados en PDF y Excel
- **Administración**: Gestión de hospitales, usuarios y tipos de gases
- **Auditoría**: Seguimiento completo de todas las acciones del sistema
- **Dashboard**: Visualización de estadísticas y métricas en tiempo real

## 🛠️ Tecnologías

- **Frontend**: React 18 + Vite
- **Estilos**: Tailwind CSS
- **Routing**: React Router DOM
- **Notificaciones**: React Hot Toast
- **Iconos**: Lucide React

## 📦 Instalación

### Requisitos Previos

- Node.js 18 o superior
- npm o yarn

### Pasos de Instalación

1. Clona el repositorio:
```bash
git clone https://github.com/tu-usuario/sistema-gases-mspbs.git
cd sistema-gases-mspbs
```

2. Instala las dependencias:
```bash
npm install
```

3. Configura las variables de entorno:
```bash
cp .env.example .env
```

Edita el archivo `.env` y configura la URL de tu backend:
```
VITE_API_URL=https://tu-backend.onrender.com
```

4. Inicia el servidor de desarrollo:
```bash
npm run dev
```

El sistema estará disponible en `http://localhost:5173`

## 🚀 Despliegue en Vercel

### Opción 1: Desde la interfaz de Vercel

1. Ve a [vercel.com](https://vercel.com)
2. Haz clic en "New Project"
3. Importa tu repositorio de GitHub
4. Configura las siguientes opciones:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Agrega la variable de entorno:
   - `VITE_API_URL`: URL de tu backend
6. Haz clic en "Deploy"

### Opción 2: Usando Vercel CLI

```bash
npm install -g vercel
vercel login
vercel
```

## 🔐 Usuarios de Prueba

**Administrador:**
- Email: admin@mspbs.gov.py
- Password: admin123

**Usuario Hospital:**
- Email: hospital@mspbs.gov.py
- Password: hospital123

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── shared/
│   │   ├── Layout.jsx
│   │   └── ProtectedRoute.jsx
│   └── admin/
├── pages/
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── Consumos.jsx
│   ├── Reportes.jsx
│   └── admin/
│       ├── Usuarios.jsx
│       ├── Hospitales.jsx
│       ├── Gases.jsx
│       └── Auditoria.jsx
├── context/
│   └── AuthContext.jsx
├── services/
│   └── api.js
├── App.jsx
└── main.jsx
```

## 🔧 Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Genera la versión de producción
- `npm run preview` - Previsualiza la versión de producción

## 📝 Licencia

Este proyecto es propiedad del Ministerio de Salud Pública y Bienestar Social de Paraguay.

## 👥 Soporte

Para soporte técnico, contactar a:
- Email: soporte@mspbs.gov.py
- Tel: (021) 123-456

---

Desarrollado por ONYX INGENIERÍA para el MSPBS Paraguay © 2024
