// src/Home.js
import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  const selectType = (type) => {
    // Her iki tip de login akışına gidiyor (istenirse ayrı rotalar verilebilir)
    if (type === 'individual') {
      navigate('/login');
    } else if (type === 'corporate') {
      navigate('/login');
    }
  };

  const signUp = () => {
    // Şimdilik demo davranışı; gerçek akış eklenecekse buradan yönlendirebiliriz
    alert('Müşteri olma işlemi başlatılıyor');
    // Örn: navigate('/signup');
  };

  return (
    <div className="welcome-section">
      <h1 className="welcome-title">Hoş Geldiniz</h1>

      <div className="button-row">
        <button className="type-btn" onClick={() => selectType('individual')}>
          Bireysel
        </button>
        <button className="type-btn" onClick={() => selectType('corporate')}>
          Kurumsal
        </button>
      </div>

      <button className="signup-btn" onClick={signUp}>
        Müşteri Ol
      </button>
    </div>
  );
}
