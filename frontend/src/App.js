 
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import AdminDashboard from "./admin/AdminDashboard";
import ShippingPage from "./pages/ShippingPage";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";


 function App() {
  return (
     
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header />
        <main className="flex-1">
          <Routes>
             {/* Admin Routes */}
           <Route path="/admin/*" element={<AdminDashboard />} />



            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />}  />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/shipping" element={<ShippingPage />} /> 
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

 

          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
};


export default App;
