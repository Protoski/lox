import { useState, useEffect } from 'react';
import Layout from '../../components/shared/Layout.jsx';
import api from '../../services/api.js';
import { toast, Toaster } from 'react-hot-toast';
import { Shield, Search, Filter, Calendar } from 'lucide-react';

const Auditoria = () => {
  const [registros, setRegistros] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterAccion, setFilterAccion] = useState('todas');

  useEffect(() => {
    loadRegistros();
  }, []);

  const loadRegistros = async () => {
    try {
      // Datos de ejemplo - reemplazar con API real
      setRegistros([
        {
          id: 1,
          usuario: 'Juan Pérez',
          accion: 'crear',
          entidad: 'hospital',
          descripcion: 'Creó el hospital "Hospital Central"',
          fecha: '2024-12-08T14:30:00',
          ip: '192.168.1.100'
        },
        {
          id: 2,
          usuario: 'María González',
          accion: 'editar',
          entidad: 'consumo',
          descripcion: 'Actualizó consumo del mes de noviembre',
          fecha: '2024-12-08T13:15:00',
          ip: '192.168.1.101'
        },
        {
          id: 3,
          usuario: 'Carlos Rodríguez',
          accion: 'eliminar',
          entidad: 'usuario',
          descripcion: 'Eliminó el usuario "Pedro López"',
          fecha: '2024-12-07T16:45:00',
          ip: '192.168.1.102'
        },
        {
          id: 4,
          usuario: 'Juan Pérez',
          accion: 'crear',
          entidad: 'usuario',
          descripcion: 'Creó nuevo usuario "Ana Martínez"',
          fecha: '2024-12-07T10:20:00',
          ip: '192.168.1.100'
        }
      ]);
    } catch (error) {
      toast.error('Error al cargar registros de auditoría');
    } finally {
      setLoading(false);
    }
  };

  const getAccionBadge = (accion) => {
    const styles = {
      crear: 'bg-health-100 text-health-700',
      editar: 'bg-blue-100 text-blue-700',
      eliminar: 'bg-red-100 text-red-700',
    };
    return styles[accion] || 'bg-gray-100 text-gray-700';
  };

  const getAccionLabel = (accion) => {
    const labels = {
      crear: 'Creación',
      editar: 'Edición',
      eliminar: 'Eliminación',
    };
    return labels[accion] || accion;
  };

  const filteredRegistros = registros.filter(registro => {
    const matchesSearch = registro.usuario.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          registro.descripcion.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterAccion === 'todas' || registro.accion === filterAccion;
    return matchesSearch && matchesFilter;
  });

  return (
    <Layout>
      <Toaster position="top-right" />
      
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-display font-bold text-gray-900">
            Registro de Auditoría
          </h1>
          <p className="text-gray-600 mt-1">
            Seguimiento de todas las acciones realizadas en el sistema
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="card">
            <p className="text-sm text-gray-600 mb-1">Total Registros</p>
            <p className="text-3xl font-bold text-gray-900">{registros.length}</p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-600 mb-1">Creaciones</p>
            <p className="text-3xl font-bold text-health-600">
              {registros.filter(r => r.accion === 'crear').length}
            </p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-600 mb-1">Ediciones</p>
            <p className="text-3xl font-bold text-blue-600">
              {registros.filter(r => r.accion === 'editar').length}
            </p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-600 mb-1">Eliminaciones</p>
            <p className="text-3xl font-bold text-red-600">
              {registros.filter(r => r.accion === 'eliminar').length}
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="card">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Buscar por usuario o descripción..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
            <select
              value={filterAccion}
              onChange={(e) => setFilterAccion(e.target.value)}
              className="input-field w-full sm:w-48"
            >
              <option value="todas">Todas las acciones</option>
              <option value="crear">Creaciones</option>
              <option value="editar">Ediciones</option>
              <option value="eliminar">Eliminaciones</option>
            </select>
          </div>
        </div>

        {/* Timeline */}
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          <div className="card">
            <div className="space-y-4">
              {filteredRegistros.map((registro, index) => (
                <div key={registro.id} className="flex gap-4 pb-4 border-b border-gray-200 last:border-0">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                      <Shield size={20} className="text-primary-600" />
                    </div>
                    {index < filteredRegistros.length - 1 && (
                      <div className="w-px h-full bg-gray-200 mt-2"></div>
                    )}
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getAccionBadge(registro.accion)}`}>
                        {getAccionLabel(registro.accion)}
                      </span>
                      <span className="text-sm text-gray-500">
                        {new Date(registro.fecha).toLocaleString('es-PY')}
                      </span>
                    </div>
                    
                    <p className="text-gray-900 font-medium mb-1">
                      {registro.usuario}
                    </p>
                    
                    <p className="text-sm text-gray-600 mb-2">
                      {registro.descripcion}
                    </p>

                    <div className="flex flex-wrap gap-3 text-xs text-gray-500">
                      <span>IP: {registro.ip}</span>
                      <span>Entidad: {registro.entidad}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredRegistros.length === 0 && (
              <div className="text-center py-12">
                <Shield size={48} className="text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No se encontraron registros</p>
              </div>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Auditoria;
