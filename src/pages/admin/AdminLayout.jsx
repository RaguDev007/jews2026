import { NavLink, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

/**
 * COMPONENT — AdminLayout
 * Shared sidebar shell for every /admin/* screen. Redirects to the
 * login page if there's no valid session — this is the frontend's
 * first line of defence; the backend's JWT check is the real one.
 */
export default function AdminLayout() {
  const { isLoggedIn, admin, logout } = useAuth();

  if (!isLoggedIn) return <Navigate to="/admin/login" replace />;

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <p className="eyebrow" style={{ color: 'var(--color-gold-300)', marginBottom: 20 }}>
          Welcome, {admin?.fullName}
        </p>
        <NavLink to="/admin/dashboard" end>Products</NavLink>
        <NavLink to="/admin/dashboard/add-product">Add Product</NavLink>
        <NavLink to="/admin/dashboard/categories">Categories</NavLink>
        <NavLink to="/admin/dashboard/rates">Metal Rates</NavLink>
        <button className="btn btn-outline" style={{ marginTop: 20, width: '100%', color: '#fff', borderColor: 'rgba(255,255,255,0.4)' }} onClick={logout}>
          Log Out
        </button>
      </aside>
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}
