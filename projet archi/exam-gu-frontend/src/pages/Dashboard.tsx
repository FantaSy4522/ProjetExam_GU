import { useAuth } from '../hooks/useAuth';
import { Users, BookOpen, Calendar, FileText, TrendingUp } from 'lucide-react';

export const Dashboard = () => {
  const { user } = useAuth();

  const stats = [
    {
      name: 'Utilisateurs',
      value: '156',
      icon: Users,
      color: 'bg-blue-500',
      change: '+12%',
    },
    {
      name: 'Cours',
      value: '24',
      icon: BookOpen,
      color: 'bg-green-500',
      change: '+3%',
    },
    {
      name: 'Sessions',
      value: '8',
      icon: Calendar,
      color: 'bg-purple-500',
      change: '+2',
    },
    {
      name: 'Examens',
      value: '42',
      icon: FileText,
      color: 'bg-orange-500',
      change: '+8%',
    },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Bienvenue, {user?.firstName} {user?.lastName}
        </h1>
        <p className="text-gray-600 mt-2">
          Voici un aperçu de votre tableau de bord
        </p>
      </div>

      {/* Stats Grid - Seulement pour Admin */}
      {user?.role === 'ADMIN' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat) => (
            <div key={stat.name} className="card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  <div className="flex items-center mt-2 text-sm">
                    <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                    <span className="text-green-600 font-medium">{stat.change}</span>
                    <span className="text-gray-500 ml-1">ce mois</span>
                  </div>
                </div>
                <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Quick Actions */}
      <div className="card">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Actions rapides</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {user?.role === 'ADMIN' && (
            <>
              <a
                href="/admin/users"
                className="p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-md transition-all"
              >
                <Users className="w-8 h-8 text-blue-600 mb-2" />
                <h3 className="font-semibold text-gray-900">Gérer les utilisateurs</h3>
                <p className="text-sm text-gray-600 mt-1">Créer, modifier ou supprimer des utilisateurs</p>
              </a>
              <a
                href="/admin/courses"
                className="p-4 border border-gray-200 rounded-lg hover:border-green-500 hover:shadow-md transition-all"
              >
                <BookOpen className="w-8 h-8 text-green-600 mb-2" />
                <h3 className="font-semibold text-gray-900">Gérer les cours</h3>
                <p className="text-sm text-gray-600 mt-1">Créer et organiser les cours</p>
              </a>
              <a
                href="/admin/sessions"
                className="p-4 border border-gray-200 rounded-lg hover:border-purple-500 hover:shadow-md transition-all"
              >
                <Calendar className="w-8 h-8 text-purple-600 mb-2" />
                <h3 className="font-semibold text-gray-900">Gérer les sessions</h3>
                <p className="text-sm text-gray-600 mt-1">Planifier les sessions de cours</p>
              </a>
            </>
          )}

          {user?.role === 'TEACHER' && (
            <div className="p-4 border border-gray-200 rounded-lg">
              <FileText className="w-8 h-8 text-blue-600 mb-2" />
              <h3 className="font-semibold text-gray-900">Mes examens</h3>
              <p className="text-sm text-gray-600 mt-1">À venir prochainement</p>
            </div>
          )}

          {user?.role === 'STUDENT' && (
            <div className="p-4 border border-gray-200 rounded-lg">
              <FileText className="w-8 h-8 text-green-600 mb-2" />
              <h3 className="font-semibold text-gray-900">Examens disponibles</h3>
              <p className="text-sm text-gray-600 mt-1">À venir prochainement</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
