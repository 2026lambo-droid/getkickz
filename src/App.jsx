import Aos from "aos";
import { Route, Routes, useLocation, Navigate } from "react-router-dom";
import { useEffect } from "react";
import Layout from "./Layout/Layout";
import HomePage from "./Pages/HomePage/HomePage";
import AboutPage from "./Pages/AboutPage";
import ShopPage from "./Pages/ShopPage";
import DropsPage from "./Pages/DropsPage";
import ContactPage from "./Pages/ContactPage";
import FaqPage from "./Pages/FaqPage";
import Layout1 from "./Layout/Layout1";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import ForgotPassword from "./Pages/ForgotPassword";
import Error404 from "./Pages/Error404";

function App() {
  Aos.init({
    duration: 1200,
    delay: 0.2,
    disable: "mobile",
    once: true,
  });
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Routes>
        <Route path="/" element={<Layout1 />}>
          <Route index element={<HomePage />} />
          <Route path="shop" element={<ShopPage />} />
          <Route path="drops" element={<DropsPage />} />
        </Route>

        <Route path="/" element={<Layout />}>
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="faq" element={<FaqPage />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/services" element={<Navigate to="/shop" replace />} />
        <Route path="/services/:serviceId" element={<Navigate to="/shop" replace />} />
        <Route path="/projects" element={<Navigate to="/drops" replace />} />
        <Route path="/projects/:projectId" element={<Navigate to="/drops" replace />} />
        <Route path="/gallery" element={<Navigate to="/shop" replace />} />
        <Route path="/blog" element={<Navigate to="/shop" replace />} />
        <Route path="/blog/:blogId" element={<Navigate to="/shop" replace />} />
        <Route path="*" element={<Error404 />} />
      </Routes>
    </>
  );
}

export default App;
