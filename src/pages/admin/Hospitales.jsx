import { useState, useEffect } from 'react';
import Layout from '../../components/shared/Layout.jsx';
import api from '../../services/api.js';
import { toast, Toaster } from 'react-hot-toast';
import { Plus, Search, Edit, Trash2, Building2, MapPin } from 'lucide-react';

const Hospitales = () => {
  const [hospitales, setHospitales] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadHospitales();
  }, []);

  const loadHospitales = async () => {
    try {
      // Datos de ejemplo - reemplazar con API real
      setHospitales([
        {
          id: 1,
          nombre: 'Hospital Central',
          ciudad: 'Asunción',
          direccion: 'Av. Venezuela 1234',
          telefono: '(021) 123-456',
          capacidad: 500,
          activo: true
        },
        {
          id: 2,
          nombre: 'Hospital Materno Infantil',
          ciudad: 'Asunción',
          direccion: 'Av. Mariscal López 567',
          telefono: '(021) 234-567',
          capacidad: 300,
          activo: true
        },
        {
          id: 3,
          nombre: 'Hospital de Clínicas',
          ciudad: 'San Lorenzo',
          direccion: 'Ruta 2 Km 15',
          telefono: '(021) 345-678',
          capacidad: 800,
          activo: true
        }
      ]);
    } catch (error) {
      toast.error('Error al cargar hospitales');
    } finally {
      setLoading(false);
    }
  };

  const filteredHospitales = hospitales.filter(hospital =>
    hospital.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    hospital.ciudad.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout>
      <Toaster position="top-right" />
      
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-gray-900">
              Gestión de Hospitales
            </h1>
            <p className="text-gray-600 mt-1">
              Administra los hospitales del sistema
            </p>
          </div>
          <button className="btn-primary flex items-center gap-2">
            <Plus size={20} />
            Nuevo Hospital
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="card">
            <p className="text-sm text-gray-600 mb-1">Total Hospitales</p>
            <p className="text-3xl font-bold text-gray-900">{hospitales.length}</p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-600 mb-1">Capacidad Total</p>
            <p className="text-3xl font-bold text-gray-900">
              {hospitales.reduce((sum, h) => sum + h.capacidad, 0)} camas
            </p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-600 mb-1">Activos</p>
            <p className="text-3xl font-bold text-health-600">
              {hospitales.filter(h => h.activo).length}
            </p>
          </div>
        </div>

        {/* Search */}
        <div className="card">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Buscar hospitales por nombre o ciudad..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHospitales.map((hospital) => (
              <div key={hospital.id} className="card hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <Building2 size={24} className="text-primary-600" />
                  </div>
                  <div className="flex gap-2">
                    <button className="text-primary-600 hover:text-primary-900">
                      <Edit size={18} />
                    </button>
                    <button className="text-red-600 hover:text-red-900">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {hospital.nombre}
                </h3>

                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <MapPin size={16} />
                    <span>{hospital.ciudad}</span>
                  </div>
                  <p>{hospital.direccion}</p>
                  <p>{hospital.telefono}</p>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200 flex justify-between items-center">
                  <span className="text-sm text-gray-600">
                    Capacidad: <span className="font-semibold text-gray-900">{hospital.capacidad}</span> camas
                  </span>
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    hospital.activo 
                      ? 'bg-health-100 text-health-700' 
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    {hospital.activo ? 'Activo' : 'Inactivo'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredHospitales.length === 0 && !loading && (
          <div className="text-center py-12">
            <Building2 size={48} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No se encontraron hospitales</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Hospitales;
