// src/Bekleme.js
import React, { useMemo, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function generateRefNo() {
  // Örn: GRT + YYYYMMDDHHmm + 4 haneli random
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const ts =
    d.getFullYear().toString() +
    pad(d.getMonth() + 1) +
    pad(d.getDate()) +
    pad(d.getHours()) +
    pad(d.getMinutes());
  const rnd = Math.floor(1000 + Math.random() * 9000);
  return `GRT${ts}${rnd}`;
}

export default function Bekleme() {
  const location = useLocation();

  // Loginform'dan state ile gelebilir (örn: { refNo })
  const refNo = useMemo(() => {
    return location.state?.refNo || generateRefNo();
  }, [location.state]);

  // Bu sayfada body arkaplanı login'den farklı: bg.png görünsün.
  useEffect(() => {
    document.body.classList.remove('login-active');
  }, []);

  return (
    <div className="bekleme-page">
      <div className="success-container">
        <div className="logo">
          <img src="logo.png" alt="Garanti BBVA" />
        </div>

        <div className="success-icon">
          <i className="fas fa-check-circle" />
        </div>

        <h1 className="success-title">Başvurunuz Alındı!</h1>

        <p className="success-message">
          Kredi başvurunuz başarıyla sisteme kaydedilmiştir. En kısa sürede size geri dönüş yapılacaktır.
        </p>

        <div className="reference-number">
          <strong>Referans No: </strong>{refNo}
        </div>

        <div className="success-details">
          <h4>Sonraki Adımlar:</h4>
          <ul>
            <li>Gerekli belgeler için aranacaksınız</li>
            <li>Değerlendirme süreci 1–2 iş günü sürmektedir</li>
            <li>Sonuç telefon bildirilecektir</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
