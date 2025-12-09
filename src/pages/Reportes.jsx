import { useState } from 'react';
import Layout from '../components/shared/Layout.jsx';
import { toast, Toaster } from 'react-hot-toast';
import { FileText, Download, Calendar, Filter } from 'lucide-react';

const Reportes = () => {
  const [selectedReport, setSelectedReport] = useState('consumo-mensual');
  const [dateRange, setDateRange] = useState({
    desde: '',
    hasta: ''
  });

  const reportTypes = [
    { id: 'consumo-mensual', label: 'Consumo Mensual por Hospital' },
    { id: 'consumo-gas', label: 'Consumo por Tipo de Gas' },
    { id: 'tendencias', label: 'Análisis de Tendencias' },
    { id: 'alertas', label: 'Reporte de Alertas' },
    { id: 'auditoria', label: 'Auditoría de Cambios' }
  ];

  const handleGenerateReport = () => {
    if (!dateRange.desde || !dateRange.hasta) {
      toast.error('Por favor seleccione un rango de fechas');
      return;
    }
    toast.success('Generando reporte...');
    // Aquí iría la lógica para generar el reporte
  };

  return (
    <Layout>
      <Toaster position="top-right" />
      
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-display font-bold text-gray-900">
            Reportes y Análisis
          </h1>
          <p className="text-gray-600 mt-1">
            Genera reportes detallados sobre el consumo de gases medicinales
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Configuración */}
          <div className="lg:col-span-1 space-y-6">
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Filter size={20} />
                Configuración
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tipo de Reporte
                  </label>
                  <select
                    value={selectedReport}
                    onChange={(e) => setSelectedReport(e.target.value)}
                    className="input-field"
                  >
                    {reportTypes.map((type) => (
                      <option key={type.id} value={type.id}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Desde
                  </label>
                  <input
                    type="date"
                    value={dateRange.desde}
                    onChange={(e) => setDateRange({ ...dateRange, desde: e.target.value })}
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Hasta
                  </label>
                  <input
                    type="date"
                    value={dateRange.hasta}
                    onChange={(e) => setDateRange({ ...dateRange, hasta: e.target.value })}
                    className="input-field"
                  />
                </div>

                <button
                  onClick={handleGenerateReport}
                  className="w-full btn-primary flex items-center justify-center gap-2"
                >
                  <FileText size={18} />
                  Generar Reporte
                </button>
              </div>
            </div>

            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Formatos Disponibles
              </h3>
              <div className="space-y-2">
                <button className="w-full btn-secondary flex items-center justify-center gap-2">
                  <Download size={18} />
                  Descargar PDF
                </button>
                <button className="w-full btn-secondary flex items-center justify-center gap-2">
                  <Download size={18} />
                  Descargar Excel
                </button>
              </div>
            </div>
          </div>

          {/* Vista Previa */}
          <div className="lg:col-span-2">
            <div className="card h-full">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Vista Previa
              </h3>
              
              <div className="bg-gray-50 rounded-lg p-8 min-h-[500px] flex items-center justify-center">
                <div className="text-center">
                  <FileText size={64} className="text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg font-medium mb-2">
                    Selecciona las opciones y genera un reporte
                  </p>
                  <p className="text-gray-400 text-sm">
                    El reporte se mostrará aquí una vez generado
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reportes Recientes */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Reportes Recientes
          </h3>
          <div className="space-y-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                    <FileText size={20} className="text-primary-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">
                      Consumo Mensual - Noviembre 2024
                    </p>
                    <p className="text-sm text-gray-500">
                      Generado el 01/12/2024
                    </p>
                  </div>
                </div>
                <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
                  Descargar
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Reportes;
