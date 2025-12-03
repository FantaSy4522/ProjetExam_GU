import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import {
  LayoutDashboard,
  Users,
  BookOpen,
  Calendar,
  UserPlus,
  UserCheck,
  FileText,
  User as UserIcon,
} from 'lucide-react';

export const Sidebar = () => {
  const { user } = useAuth();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
      isActive
        ? 'bg-blue-50 text-blue-600 font-medium'
        : 'text-gray-700 hover:bg-gray-100'
    }`;

  return (
    <aside className="w-64 bg-white border-r border-gray-200 min-h-screen">
      <div className="p-6">
        <nav className="space-y-2">
          {/* Dashboard - Pour tous */}
          <NavLink to="/dashboard" className={navLinkClass}>
            <LayoutDashboard className="w-5 h-5" />
            <span>Dashboard</span>
          </NavLink>

          {/* Menu Admin */}
          {user?.role === 'ADMIN' && (
            <>
              <div className="pt-4 pb-2">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-4">
                  Administration
                </p>
              </div>

              <NavLink to="/admin/users" className={navLinkClass}>
                <Users className="w-5 h-5" />
                <span>Utilisateurs</span>
              </NavLink>

              <NavLink to="/admin/courses" className={navLinkClass}>
                <BookOpen className="w-5 h-5" />
                <span>Cours</span>
              </NavLink>

              <NavLink to="/admin/sessions" className={navLinkClass}>
                <Calendar className="w-5 h-5" />
                <span>Sessions</span>
              </NavLink>

              <NavLink to="/admin/enrollments" className={navLinkClass}>
                <UserPlus className="w-5 h-5" />
                <span>Inscriptions</span>
              </NavLink>

              <NavLink to="/admin/assignments" className={navLinkClass}>
                <UserCheck className="w-5 h-5" />
                <span>Assignations</span>
              </NavLink>
            </>
          )}

          {/* Menu Teacher */}
          {user?.role === 'TEACHER' && (
            <>
              <div className="pt-4 pb-2">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-4">
                  Enseignement
                </p>
              </div>

              <NavLink to="/teacher/exams" className={navLinkClass}>
                <FileText className="w-5 h-5" />
                <span>Mes Examens</span>
              </NavLink>
            </>
          )}

          {/* Menu Student */}
          {user?.role === 'STUDENT' && (
            <>
              <div className="pt-4 pb-2">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-4">
                  Mes Examens
                </p>
              </div>

              <NavLink to="/student/exams" className={navLinkClass}>
                <FileText className="w-5 h-5" />
                <span>Examens disponibles</span>
              </NavLink>
            </>
          )}

          {/* Profil - Pour tous */}
          <div className="pt-4">
            <NavLink to="/profile" className={navLinkClass}>
              <UserIcon className="w-5 h-5" />
              <span>Mon Profil</span>
            </NavLink>
          </div>
        </nav>
      </div>
    </aside>
  );
};
