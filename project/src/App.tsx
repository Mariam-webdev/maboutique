import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./contexts/CartContext";
import { AuthProvider } from "./contexts/AuthContext";
import ErrorBoundary from "./components/ErrorBoundary";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AdminLayout from "./components/AdminLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import Contact from "./pages/Contact";
import Register from "./pages/Register"; // ✅ nouvelle page
import Login from "./pages/Login";       // ✅ nouvelle page
import AdminDashboard from "./pages/admin/AdminDashboard";
import ProductManagement from "./pages/admin/ProductManagement";
import OrderManagement from "./pages/admin/OrderManagement";
import ContactManagement from "./pages/admin/ContactManagement";
import UserManagement from "./pages/admin/UserManagement";
import ImageTest from "./pages/ImageTest";
import AuthTest from "./pages/AuthTest";
import AdminTest from "./pages/AdminTest";
import ProductTest from "./pages/ProductTest";
import Gallery from "./pages/Gallery";

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <CartProvider>
          <Router>
            <div className="min-h-screen flex flex-col">
              <Navbar />
              <main className="flex-1">
                <ErrorBoundary fallback={
                  <div className="min-h-[400px] flex items-center justify-center">
                    <div className="text-center p-8">
                      <h2 className="text-xl font-semibold text-gray-800 mb-2">Erreur de chargement</h2>
                      <p className="text-gray-600">Cette section n'a pas pu se charger correctement.</p>
                    </div>
                  </div>
                }>
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/boutique" element={<Shop />} />
                    <Route path="/panier" element={<Cart />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/register" element={<Register />} /> {/* ✅ inscription */}
                    <Route path="/login" element={<Login />} />       {/* ✅ connexion */}
                    <Route path="/galerie" element={<Gallery />} />  {/* 🖼️ galerie photos */}
                    <Route path="/test-images" element={<ImageTest />} /> {/* 🖼️ test images */}
                    <Route path="/test-auth" element={<AuthTest />} /> {/* 🧪 test auth */}
                    <Route path="/test-admin" element={<AdminTest />} /> {/* 🔥 test admin */}
                    <Route path="/test-product" element={<ProductTest />} /> {/* 🧪 test products */}
                    
                    {/* Admin Routes */}
                    <Route path="/admin" element={
                      <ProtectedRoute requireAdmin>
                        <AdminLayout />
                      </ProtectedRoute>
                    }>
                      <Route index element={<AdminDashboard />} />
                      <Route path="products" element={<ProductManagement />} />
                      <Route path="orders" element={<OrderManagement />} />
                      <Route path="contacts" element={<ContactManagement />} />
                      <Route path="users" element={<UserManagement />} />
                    </Route>
                  </Routes>
                </ErrorBoundary>
              </main>
              <Footer />
            </div>
          </Router>
        </CartProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
