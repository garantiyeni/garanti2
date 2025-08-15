import React from 'react';

const Footer = () => {
  const helpCenter = () => {
    alert('Yardım Merkezi açılıyor');
  };

  const findATM = () => {
    alert('En yakın ATM/Şube bulunuyor');
  };

  const marketInfo = () => {
    alert('Piyasa bilgileri açılıyor');
  };

  const calculator = () => {
    alert('Hesaplama araçları açılıyor');
  };

  const promoOffer = () => {
    alert('Yakın getirme kampanyası detayları');
  };

  return (
    <div>
      <div className="promo-banner" onClick={promoOffer}>
        <div className="promo-icon">
          <img src="/bonus.png" alt="Bonus" />
        </div>
        <div className="promo-text">Yakınlarını getirene 20.000 TL'ye varan bonus!</div>
      </div>

      <div className="bottom-section">
        <div className="service-box" onClick={helpCenter}>
          <div className="service-icon">
            <i className="fas fa-life-ring"></i>
          </div>
          <div className="service-text">
            <div className="top">Yardım</div>
            <div className="bottom">Merkezi</div>
          </div>
        </div>

        <div className="service-box" onClick={findATM}>
          <div className="service-icon">
            <i className="fas fa-university"></i>
          </div>
          <div className="service-text">
            <div className="top">En Yakın</div>
            <div className="bottom">ATM/Şube</div>
          </div>
        </div>

        <div className="service-box" onClick={marketInfo}>
          <div className="service-icon">
            <i className="fas fa-chart-line"></i>
          </div>
          <div className="service-text">
            <div className="top">Piyasa</div>
            <div className="bottom">Bilgileri</div>
          </div>
        </div>

        <div className="service-box" onClick={calculator}>
          <div className="service-icon">
            <i className="fas fa-calculator"></i>
          </div>
          <div className="service-text">
            <div className="top">Hesaplama</div>
            <div className="bottom">Yap</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;