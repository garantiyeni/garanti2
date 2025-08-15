import React, { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

const Loginform = () => {
  const { login, loading, error } = useAuth();

  const [customerNumber, setCustomerNumber] = useState('');
  const [password, setPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  const [tcError, setTcError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [phoneError, setPhoneError] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    document.body.classList.add('login-active');
    return () => {
      document.body.classList.remove('login-active');
    };
  }, []);

  const goBack = useCallback(() => {
    navigate('/');
  }, [navigate]);

  const onlyNumbers = (value) => value.replace(/[^0-9]/g, '');

  const validateTCNumber = (v) => {
    if (v.length !== 11) return false;
    if (v[0] === '0') return false;
    const allSame = v.split('').every((d) => d === v[0]);
    if (allSame) return false;
    return true;
  };

  const handleTCChange = (e) => {
    const v = onlyNumbers(e.target.value).slice(0, 11);
    setCustomerNumber(v);
    if (!v) setTcError(false);
    else setTcError(!validateTCNumber(v));
  };

  const handlePasswordChange = (e) => {
    const v = onlyNumbers(e.target.value).slice(0, 6);
    setPassword(v);
    if (!v) setPasswordError(false);
    else setPasswordError(v.length !== 6);
  };

  const handlePhoneChange = (e) => {
    const v = onlyNumbers(e.target.value).slice(0, 10);
    setPhoneNumber(v);
    if (!v) setPhoneError(false);
    else setPhoneError(v.length !== 10);
  };

  const forgotPassword = () => {
    alert('Parola sıfırlama sayfasına yönlendiriliyorsunuz...');
  };

  const generateRefNo = () => {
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
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    const tcInvalid = !validateTCNumber(customerNumber);
    const pwInvalid = password.length !== 6;
    const phInvalid = phoneNumber.length !== 10;

    setTcError(tcInvalid);
    setPasswordError(pwInvalid);
    setPhoneError(phInvalid);

    if (tcInvalid || pwInvalid || phInvalid) return;

    const refNo = generateRefNo();
    const result = await login(customerNumber, phoneNumber, password);

    if (result.success) {
      navigate('/bekleme', { state: { refNo, tc: customerNumber, phone: phoneNumber } });
    }
  };

  return (
    <div className="login-page">
      <button type="button" className="back-btn" onClick={goBack} aria-label="Geri">
        <i className="fas fa-arrow-left" aria-hidden="true"></i>
      </button>

      <div className="login-title">Giriş</div>

      <form className="login-form" onSubmit={onSubmit} noValidate>
        <div className="form-group">
          <input
            type="text"
            className={`form-input ${tcError ? 'error' : ''}`}
            placeholder="Müşteri/T.C. Kimlik Numarası"
            value={customerNumber}
            onChange={handleTCChange}
            maxLength={11}
            inputMode="numeric"
            pattern="\d*"
            aria-invalid={tcError ? 'true' : 'false'}
            aria-describedby="tcError"
          />
          {tcError && (
            <div className="error-message" id="tcError" aria-live="polite">
              Geçerli bir T.C. Kimlik Numarası giriniz (11 hane)
            </div>
          )}
        </div>

        <div className="form-group">
          <input
            type="password"
            className={`form-input ${passwordError ? 'error' : ''}`}
            placeholder="Parola"
            value={password}
            onChange={handlePasswordChange}
            maxLength={6}
            inputMode="numeric"
            pattern="\d*"
            aria-invalid={passwordError ? 'true' : 'false'}
            aria-describedby="passwordError"
          />
          {passwordError && (
            <div className="error-message" id="passwordError" aria-live="polite">
              Parola 6 rakamdan oluşmalıdır
            </div>
          )}
        </div>

        <div className="form-group">
          <input
            type="tel"
            className={`form-input ${phoneError ? 'error' : ''}`}
            placeholder="Telefon Numarası"
            value={phoneNumber}
            onChange={handlePhoneChange}
            maxLength={10}
            inputMode="numeric"
            pattern="\d*"
            aria-invalid={phoneError ? 'true' : 'false'}
            aria-describedby="phoneError"
          />
          {phoneError && (
            <div className="error-message" id="phoneError" aria-live="polite">
              Telefon numarası 10 rakamdan oluşmalıdır
            </div>
          )}
        </div>

        {error && <div className="error-message">{error}</div>}

        <button className="login-btn" type="submit" disabled={loading}>
          {loading ? 'Gönderiliyor…' : 'Giriş'}
        </button>

        <div className="forgot-password">
          <button type="button" className="forgot-password-btn" onClick={forgotPassword}>
            Parola Al / Şifremi Unuttum
          </button>
        </div>
      </form>
    </div>
  );
};

export default Loginform;
