import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Inicio from "./pages/Inicio";
import Header from "./components/Header";
import Hero from "./components/Hero";
import VideoSection from "./components/VideoSection";
import Footer from "./pages/Footer";
import TrabajaConNosotrosPage from "./pages/TrabajaConNosotrosPage";
import NosotrosPage from "./pages/NosotrosPage";
import SolucionesPage from "./pages/Soluciones";
import ProjectsPage from "./pages/ProjectsPage";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import PublicacionesPage from "./pages/PublicacionesPage";
import PublicacionDetallePage from "./pages/PublicacionDetallePage"; // 👉 nuevo
import ContactoPage from "./pages/ContactoPage";
import ObrasPorSolucion from "./pages/ObrasPorSolucion";
import LineaEtica from "./pages/LineaEtica";
import ScrollToTop from "./pages/ScrollToTop";
import "./App.css";

function HomePage() {
  return (
    <>
      <Hero />
      <VideoSection />
    </>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  // Las páginas de obras (/soluciones/...) comparten la misma "llave"
  // para que al cambiar de tipo no se recargue toda la página
  const pageKey = location.pathname.startsWith("/soluciones/")
    ? "/soluciones-obras"
    : location.pathname;

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pageKey}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
      >
        <Routes location={location}>
          <Route path="/" element={<Inicio />} />
          <Route path="/nosotros" element={<NosotrosPage />} />
          <Route path="/soluciones" element={<SolucionesPage />} />
          <Route path="/soluciones/:slug" element={<ObrasPorSolucion />} />
          <Route path="/proyectos" element={<ProjectsPage />} />
          <Route path="/proyectos/:slug" element={<ProjectDetailPage />} />
          <Route path="/publicaciones" element={<PublicacionesPage />} />
          <Route path="/publicaciones/:slug" element={<PublicacionDetallePage />} /> {/* 👉 nuevo */}
          <Route path="/contactanos" element={<ContactoPage />} />
          <Route path="/linea-etica" element={<LineaEtica />} />
          <Route path="/trabaja-con-nosotros" element={<TrabajaConNosotrosPage />} />
          <Route
            path="*"
            element={
              <main style={{ padding: "100px 8%" }}>
                <h1>Página no encontrada</h1>
                <a href="/">Volver al inicio</a>
              </main>
            }
          />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  return (
    <BrowserRouter>
    <ScrollToTop />

      <Header />
      <AnimatedRoutes />
      <Footer />
    </BrowserRouter>
  );
}

export default App;