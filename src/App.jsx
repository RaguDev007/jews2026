import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import MetalRates from './pages/MetalRates';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';

import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';
import AdminProductList from './pages/admin/AdminProductList';
import AdminAddProduct from './pages/admin/AdminAddProduct';
import AdminCategories from './pages/admin/AdminCategories';
import AdminRates from './pages/admin/AdminRates';

/**
 * ================================================================
 * ROOT — App
 * ----------------------------------------------------------------
 * Two route "families":
 *   1) Public storefront -> wrapped in Navbar + Footer
 *   2) /admin/*           -> its own layout (AdminLayout has the
 *                             sidebar + login guard, no public nav)
 * ================================================================
 */
export default function App() {
  return (
    <Routes>
      {/* ---- Admin area (separate shell, no public navbar/footer) ---- */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/dashboard" element={<AdminLayout />}>
        <Route index element={<AdminProductList />} />
        <Route path="add-product" element={<AdminAddProduct />} />
        <Route path="categories" element={<AdminCategories />} />
        <Route path="rates" element={<AdminRates />} />
      </Route>

      {/* ---- Public storefront ---- */}
      <Route
        path="/*"
        element={
          <>
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:slug" element={<ProductDetail />} />
              <Route path="/rates" element={<MetalRates />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/contact" element={<ContactUs />} />
            </Routes>
            <Footer />
          </>
        }
      />
    </Routes>
  );
}
