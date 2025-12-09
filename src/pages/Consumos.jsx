import { useState, useEffect } from 'react';
import Layout from '../components/shared/Layout.jsx';
import api from '../services/api.js';
import { toast, Toaster } from 'react-hot-toast';
import { Plus, Search, Calendar, Building2 } from 'lucide-react';

const Consumos = () => {
  const [consumos, setConsumos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadConsumos();
  }, []);

  const loadConsumos = async () => {
    try {
      // Datos de ejemplo - reemplazar con API real
      setConsumos([
        {
          id: 1,
          hospital: 'Hospital Central',
          fecha: '2024-12-08',
          oxigeno: 1200,
          nitrogeno: 450,
          aire_medicinal: 320
        },
        {
          id: 2,
          hospital: 'Hospital Materno Infantil',
          fecha: '2024-12-08',
          oxigeno: 850,
          nitrogeno: 280,
          aire_medicinal: 190
        },
        {
          id: 3,
          hospital: 'Hospital de Clínicas',
          fecha: '2024-12-07',
          oxigeno: 1500,
          nitrogeno: 520,
          aire_medicinal: 400
        }
      ]);
    } catch (error) {
      toast.error('Error al cargar consumos');
    } finally {
      setLoading(false);
    }
  };

  const filteredConsumos = consumos.filter(consumo =>
    consumo.hospital.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout>
      <Toaster position="top-right" />
      
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-gray-900">
              Gestión de Consumos
            </h1>
            <p className="text-gray-600 mt-1">
              Registro y control de consumo de gases medicinales
            </p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={20} />
            Nuevo Registro
          </button>
        </div>

        {/* Filters */}
        <div className="card">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Buscar por hospital..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>
            <div className="flex gap-2">
              <button className="btn-secondary flex items-center gap-2">
                <Calendar size={18} />
                Filtrar por fecha
              </button>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="card overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Hospital
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Fecha
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Oxígeno (m³)
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Nitrógeno (m³)
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Aire Medicinal (m³)
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredConsumos.map((consumo) => {
                    const total = consumo.oxigeno + consumo.nitrogeno + consumo.aire_medicinal;
                    return (
                      <tr key={consumo.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <Building2 size={16} className="text-gray-400" />
                            <span className="text-sm font-medium text-gray-900">
                              {consumo.hospital}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {new Date(consumo.fecha).toLocaleDateString('es-PY')}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-900">
                          {consumo.oxigeno.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-900">
                          {consumo.nitrogeno.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-900">
                          {consumo.aire_medicinal.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-semibold text-gray-900">
                          {total.toLocaleString()}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              
              {filteredConsumos.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500">No se encontraron registros</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Consumos;
