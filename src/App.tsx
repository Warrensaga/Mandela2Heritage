import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import CartDrawer from "./components/CartDrawer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import AnnouncementBar from "./components/AnnouncementBar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import CategoryPage from "./pages/CategoryPage";
import Contact from "./pages/Contact";
import DeliveryInfo from "./pages/DeliveryInfo";

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        {/* Universal Top scroll helper ticker */}
        <AnnouncementBar />
        
        {/* Translucent fixed header navigation */}
        <Navbar />
        
        {/* Overlay interactive drawer components */}
        <CartDrawer />
        <FloatingWhatsApp />
        
        {/* Core application page routes */}
        <main className="min-h-[70vh] flex flex-col justify-between w-full">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/category/:slug" element={<CategoryPage />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/delivery" element={<DeliveryInfo />} />
          </Routes>
        </main>
        
        {/* Brand identity footer column panels */}
        <Footer />
      </BrowserRouter>
    </CartProvider>
  );
}
