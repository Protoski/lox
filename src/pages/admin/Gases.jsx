import { useState, useEffect } from 'react';
import Layout from '../../components/shared/Layout.jsx';
import api from '../../services/api.js';
import { toast, Toaster } from 'react-hot-toast';
import { Plus, Edit, Trash2, Flame } from 'lucide-react';

const Gases = () => {
  const [gases, setGases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadGases();
  }, []);

  const loadGases = async () => {
    try {
      // Datos de ejemplo - reemplazar con API real
      setGases([
        {
          id: 1,
          nombre: 'Oxígeno Medicinal',
          codigo: 'O2',
          unidad: 'm³',
          costo_unitario: 15000,
          activo: true
        },
        {
          id: 2,
          nombre: 'Nitrógeno Medicinal',
          codigo: 'N2',
          unidad: 'm³',
          costo_unitario: 8000,
          activo: true
        },
        {
          id: 3,
          nombre: 'Aire Medicinal',
          codigo: 'AIR',
          unidad: 'm³',
          costo_unitario: 5000,
          activo: true
        },
        {
          id: 4,
          nombre: 'CO2 Medicinal',
          codigo: 'CO2',
          unidad: 'm³',
          costo_unitario: 12000,
          activo: false
        }
      ]);
    } catch (error) {
      toast.error('Error al cargar gases');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <Toaster position="top-right" />
      
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-gray-900">
              Gestión de Gases Medicinales
            </h1>
            <p className="text-gray-600 mt-1">
              Administra los tipos de gases y sus costos
            </p>
          </div>
          <button className="btn-primary flex items-center gap-2">
            <Plus size={20} />
            Nuevo Gas
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="card">
            <p className="text-sm text-gray-600 mb-1">Total Tipos de Gases</p>
            <p className="text-3xl font-bold text-gray-900">{gases.length}</p>
          </div>
          <div className="card">
            <p className="text-sm text-gray-600 mb-1">Gases Activos</p>
            <p className="text-3xl font-bold text-health-600">
              {gases.filter(g => g.activo).length}
            </p>
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gases.map((gas) => (
              <div key={gas.id} className="card hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg flex items-center justify-center">
                      <Flame size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {gas.nombre}
                      </h3>
                      <span className="text-sm text-gray-500 font-mono">
                        {gas.codigo}
                      </span>
                    </div>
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

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Unidad de medida:</span>
                    <span className="text-sm font-semibold text-gray-900">{gas.unidad}</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Costo unitario:</span>
                    <span className="text-sm font-semibold text-gray-900">
                      ₲ {gas.costo_unitario.toLocaleString()}
                    </span>
                  </div>

                  <div className="pt-3 border-t border-gray-200">
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                      gas.activo 
                        ? 'bg-health-100 text-health-700' 
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {gas.activo ? 'Activo' : 'Inactivo'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {gases.length === 0 && !loading && (
          <div className="text-center py-12">
            <Flame size={48} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No hay gases registrados</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Gases;
