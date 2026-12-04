import { NavLink, Outlet } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  ClipboardCheck,
  Megaphone,
  GraduationCap,
  LogOut,
  Menu,
  X,
  Bell,
  ChevronDown,
} from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

const navigation = [
  { title: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  {
    title: 'Employees',
    path: '/employees',
    icon: Users,
    roles: ['HR', 'Manager'],
  },
  { title: 'Leave Management', path: '/leaves', icon: CalendarDays },
  { title: 'Attendance', path: '/attendance', icon: ClipboardCheck },
  { title: 'Announcements', path: '/announcements', icon: Megaphone },
  { title: 'Training', path: '/trainings', icon: GraduationCap },
]

export default function DashboardLayout() {
  const { user, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)

  const visibleNavigation = navigation.filter(
    (item) => !item.roles || item.roles.includes(user?.role)
  )

  const initials = (user?.name || 'User')
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="app-shell">
      {menuOpen && (
        <button
          className="sidebar-overlay"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <aside className={`app-sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark">
            <Users size={22} />
          </div>
          <div>
            <strong>StaffSync</strong>
            <span>PEOPLE MANAGEMENT</span>
          </div>
          <button
            className="mobile-close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="nav-caption">WORKSPACE</div>

        <nav className="app-navigation">
          {visibleNavigation.map(({ title, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'nav-link-active' : ''}`
              }
            >
              <Icon size={19} strokeWidth={1.8} />
              <span>{title}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <div className="help-icon">?</div>
            <div>
              <strong>Need help?</strong>
              <span>Contact your administrator</span>
            </div>
          </div>
          <button className="sidebar-logout" onClick={logout}>
            <LogOut size={18} />
            <span>Sign out</span>
          </button>
        </div>
      </aside>

      <div className="app-main">
        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation"
          >
            <Menu size={22} />
          </button>

          <div className="topbar-context">
            <span>STAFFSYNC</span>
            <span className="context-divider">/</span>
            <strong>Workspace</strong>
          </div>

          <div className="topbar-actions">
            <button className="notification-button" aria-label="Notifications">
              <Bell size={19} />
              <span />
            </button>

            <div className="topbar-profile">
              <div className="profile-avatar">{initials}</div>
              <div className="profile-details">
                <strong>{user?.name || 'User'}</strong>
                <span>{user?.role || 'Employee'}</span>
              </div>
              <ChevronDown size={16} />
            </div>
          </div>
        </header>

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
