import { useState, useEffect } from 'react';
import Layout from '../components/shared/Layout.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../services/api.js';
import { Activity, Building2, TrendingUp, AlertCircle } from 'lucide-react';
import { toast, Toaster } from 'react-hot-toast';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalHospitales: 0,
    consumoMensual: 0,
    alertas: 0,
    tendencia: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      // Aquí cargarías los datos reales desde la API
      // Por ahora usamos datos de ejemplo
      setStats({
        totalHospitales: 42,
        consumoMensual: 15420,
        alertas: 3,
        tendencia: 12.5
      });
    } catch (error) {
      toast.error('Error al cargar datos del dashboard');
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      label: 'Hospitales Activos',
      value: stats.totalHospitales,
      icon: Building2,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600'
    },
    {
      label: 'Consumo Mensual (m³)',
      value: stats.consumoMensual.toLocaleString(),
      icon: Activity,
      color: 'from-primary-500 to-primary-600',
      bgColor: 'bg-primary-50',
      textColor: 'text-primary-600'
    },
    {
      label: 'Tendencia',
      value: `+${stats.tendencia}%`,
      icon: TrendingUp,
      color: 'from-health-500 to-health-600',
      bgColor: 'bg-health-50',
      textColor: 'text-health-600'
    },
    {
      label: 'Alertas',
      value: stats.alertas,
      icon: AlertCircle,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      textColor: 'text-orange-600'
    },
  ];

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <Toaster position="top-right" />
      
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-display font-bold text-gray-900">
            Dashboard
          </h1>
          <p className="text-gray-600 mt-1">
            Bienvenido, {user?.nombre}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="card hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`${stat.bgColor} p-3 rounded-lg`}>
                    <Icon className={stat.textColor} size={24} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Actividad Reciente
            </h3>
            <div className="space-y-4">
              {[1, 2, 3].map((item) => (
                <div key={item} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">
                      Registro de consumo actualizado
                    </p>
                    <p className="text-xs text-gray-500">Hace {item} hora(s)</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Alertas y Notificaciones
            </h3>
            <div className="space-y-4">
              {stats.alertas > 0 ? (
                Array.from({ length: stats.alertas }).map((_, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg border border-orange-200">
                    <AlertCircle className="text-orange-600 mt-0.5" size={20} />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">
                        Consumo elevado detectado
                      </p>
                      <p className="text-xs text-gray-600 mt-1">
                        Hospital requiere revisión
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500 text-center py-8">
                  No hay alertas pendientes
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
