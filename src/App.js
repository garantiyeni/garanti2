// src/App.js
import React from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Loginform from './LoginForm';
import Home from './Home';
import Bekleme from './Bekleme';
import './App.css';
import { AuthProvider } from './context/AuthContext'; // ✅ AuthContext eklendi

const App = () => {
  const location = useLocation();

  // login ve bekleme sayfalarında header/footer gizle
  const hideChrome = location.pathname === '/login' || location.pathname === '/bekleme';

  return (
    <div className="app-container">
      {!hideChrome && <Header />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Loginform />} />
        <Route path="/bekleme" element={<Bekleme />} />
      </Routes>
      {!hideChrome && <Footer />}
    </div>
  );
};

const AppWithRouter = () => (
  <Router>
    <AuthProvider>
      <App />
    </AuthProvider>
  </Router>
);

export default AppWithRouter;
