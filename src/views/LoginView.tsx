import React, { useState } from 'react';
import { ResilientImage } from '../components/PayFacilLogo';
import { ViewRoute } from '../types/payfacil';

interface LoginViewProps {
  onLoginSuccess: (email: string) => void;
  onNavigate: (route: ViewRoute) => void;
  onNotify: (title: string, message: string, variant?: 'success' | 'error' | 'info') => void;
}

export const LoginView: React.FC<LoginViewProps> = ({
  onLoginSuccess,
  onNavigate,
  onNotify,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberSession, setRememberSession] = useState(true);
  const [errorVisible, setErrorVisible] = useState(false);
  const [emailInvalid, setEmailInvalid] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [recoveryOpen, setRecoveryOpen] = useState(false);
  const [recoveryEmail, setRecoveryEmail] = useState('');

  const fillDemoCredentials = () => {
    setEmail('comerciante@almacendonjuan.cl');
    setPassword('PymeSegura2025!');
    setErrorVisible(false);
    setEmailInvalid(false);
  };

  const triggerSuccessSimulation = (targetEmail?: string) => {
    const finalEmail = targetEmail || email || 'comerciante@almacendonjuan.cl';
    if (!email) {
      setEmail('comerciante@almacendonjuan.cl');
      setPassword('PymeSegura2025!');
    }
    setErrorVisible(false);
    setEmailInvalid(false);
    setIsAuthenticating(true);
    setTimeout(() => {
      setIsAuthenticating(false);
      onLoginSuccess(finalEmail);
    }, 650);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!validEmail) {
      setEmailInvalid(true);
      setErrorVisible(true);
      return;
    }
    setEmailInvalid(false);

    if (
      (trimmedEmail === 'comerciante@almacendonjuan.cl' || trimmedEmail.length > 5) &&
      password.length >= 6
    ) {
      triggerSuccessSimulation(trimmedEmail);
    } else {
      setErrorVisible(true);
    }
  };

  const handleSendRecovery = (e: React.FormEvent) => {
    e.preventDefault();
    const target = recoveryEmail.trim() || email.trim() || 'comerciante@almacendonjuan.cl';
    setRecoveryOpen(false);
    onNotify(
      'Recuperación de Contraseña',
      `Hemos enviado un enlace seguro de restablecimiento a ${target}.`,
      'info'
    );
  };

  return (
    <div className="relative w-full overflow-hidden py-10 px-4 sm:px-6 lg:px-12 flex items-center justify-center">
      {/* Ambient backdrops */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-primary-fixed/40 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-secondary-fixed/40 blur-3xl pointer-events-none" />

      <div className="w-full max-w-6xl flex flex-col lg:flex-row gap-8 items-stretch relative z-10">
        {/* Left Column: Primary Access Form (HU-01) */}
        <div className="w-full lg:w-7/12 flex flex-col">
          <div className="bg-surface-container-lowest rounded-xl shadow-xl p-6 sm:p-10 flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-primary text-[12px] font-semibold">
                  <span className="material-symbols-outlined text-[16px]">verified_user</span>
                  Portal Transaccional Pyme
                </span>
                <span className="text-[11px] font-medium text-on-surface-variant flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-secondary" />
                  SII En Línea
                </span>
              </div>

              <div className="mb-8">
                <h1 className="font-display text-[28px] leading-[36px] tracking-tight text-on-surface font-bold">
                  Acceso a Comerciantes
                </h1>
                <p className="text-[14px] leading-[20px] text-on-surface-variant mt-1">
                  Ingresa con tu cuenta comercial para gestionar ventas, terminales POS y emisión de boletas.
                </p>
              </div>

              {/* Error Banner */}
              {errorVisible && (
                <div className="mb-6 p-4 rounded-lg bg-error-container text-on-error-container transition-all">
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-error text-[20px] mt-0.5">
                      error
                    </span>
                    <div className="flex-1">
                      <p className="text-[14px] font-semibold text-error">Credenciales inválidas</p>
                      <p className="text-[12px] text-on-error-container mt-0.5">
                        Correo electrónico o contraseña incorrectos (mínimo 6 caracteres). Por favor verifique sus datos ingresados.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setErrorVisible(false)}
                      className="text-on-error-container hover:opacity-70 transition-opacity cursor-pointer"
                      aria-label="Cerrar error"
                    >
                      <span className="material-symbols-outlined text-[18px]">close</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Demo Pre-filled Helper */}
              <div className="mb-6 p-3.5 rounded-lg bg-surface-container-low flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-primary text-[20px]">
                    smart_toy
                  </span>
                  <div>
                    <p className="text-[11px] text-on-surface font-semibold">
                      Credenciales Demo de Prueba
                    </p>
                    <p className="text-[12px] text-on-surface-variant">
                      Almacén Don Juan (SpA Registrada)
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={fillDemoCredentials}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-fixed text-on-primary-fixed hover:bg-primary hover:text-on-primary text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Cargar Datos</span>
                  <span className="material-symbols-outlined text-[16px]">touch_app</span>
                </button>
              </div>

              {/* Authentication Form */}
              <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                <div className="space-y-1.5">
                  <label
                    className="block text-[14px] font-semibold text-on-surface"
                    htmlFor="merchant-email"
                  >
                    Correo Electrónico Comercial
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-on-surface-variant">
                      <span className="material-symbols-outlined text-[20px]">mail</span>
                    </div>
                    <input
                      id="merchant-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (emailInvalid) setEmailInvalid(false);
                      }}
                      placeholder="ejemplo@comercio.cl"
                      required
                      className="w-full h-12 pl-11 pr-4 bg-surface rounded-lg text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/30 transition-all"
                    />
                  </div>
                  {emailInvalid && (
                    <p className="text-[12px] text-error mt-1">
                      Por favor ingrese un correo válido.
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      className="block text-[14px] font-semibold text-on-surface"
                      htmlFor="merchant-password"
                    >
                      Contraseña
                    </label>
                    <button
                      type="button"
                      onClick={() => setRecoveryOpen((prev) => !prev)}
                      className="text-[12px] font-semibold text-primary hover:underline cursor-pointer"
                    >
                      ¿Olvidaste tu contraseña?
                    </button>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-on-surface-variant">
                      <span className="material-symbols-outlined text-[20px]">lock</span>
                    </div>
                    <input
                      id="merchant-password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      required
                      className="w-full h-12 pl-11 pr-12 bg-surface rounded-lg text-[14px] text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/30 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer"
                      aria-label={showPassword ? 'Ocultar contraseña' : 'Ver contraseña'}
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        {showPassword ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberSession}
                      onChange={(e) => setRememberSession(e.target.checked)}
                      className="w-4 h-4 rounded accent-primary text-primary focus:ring-primary"
                    />
                    <span className="text-[14px] text-on-surface-variant select-none">
                      Recordar esta terminal de trabajo
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isAuthenticating}
                  className="w-full h-12 bg-primary hover:bg-primary-container text-on-primary text-[14px] font-semibold rounded-lg shadow-md transition-all active:scale-[0.99] flex items-center justify-center gap-2 mt-4 cursor-pointer disabled:opacity-75"
                >
                  {isAuthenticating ? (
                    <>
                      <span className="material-symbols-outlined animate-spin text-[20px]">
                        progress_activity
                      </span>
                      <span>Autenticando...</span>
                    </>
                  ) : (
                    <>
                      <span>Iniciar Sesión</span>
                      <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                    </>
                  )}
                </button>

                {/* State Toggle for Testing & Evaluation */}
                <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
                  <span className="text-[11px] font-medium text-on-surface-variant">
                    Probar Estado HU-01:
                  </span>
                  <button
                    type="button"
                    onClick={() => setErrorVisible(true)}
                    className="text-[11px] px-2.5 py-1 rounded bg-error-container text-on-error-container hover:opacity-90 font-medium transition-opacity cursor-pointer"
                  >
                    Simular Error
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerSuccessSimulation('comerciante@almacendonjuan.cl')}
                    className="text-[11px] px-2.5 py-1 rounded bg-secondary-container text-on-secondary-container hover:opacity-90 font-medium transition-opacity cursor-pointer"
                  >
                    Simular Éxito
                  </button>
                </div>
              </form>

              {/* Inline Password Recovery Drawer */}
              {recoveryOpen && (
                <form
                  onSubmit={handleSendRecovery}
                  className="mt-5 p-4 rounded-xl bg-surface-container-low flex flex-col gap-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-bold text-primary">
                      Recuperar Acceso Comercial
                    </span>
                    <button
                      type="button"
                      onClick={() => setRecoveryOpen(false)}
                      className="text-on-surface-variant hover:text-on-surface cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">close</span>
                    </button>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="email"
                      value={recoveryEmail}
                      onChange={(e) => setRecoveryEmail(e.target.value)}
                      placeholder="correo@tucomercio.cl"
                      className="flex-1 h-10 px-3 rounded-lg bg-surface-container-lowest text-[13px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />
                    <button
                      type="submit"
                      className="h-10 px-4 rounded-lg bg-primary text-on-primary text-[12px] font-semibold hover:bg-primary-container transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Enviar Enlace
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Bottom Switch to Register */}
            <div className="mt-8 bg-surface-container-low rounded-lg p-4 text-center">
              <p className="text-[14px] text-on-surface">
                ¿Aún no tienes cuenta para tu negocio?
              </p>
              <button
                type="button"
                onClick={() => onNavigate('registro')}
                className="inline-flex items-center gap-1.5 mt-1 text-[14px] font-semibold text-primary hover:underline cursor-pointer"
              >
                <span>Registra tu comercio o almacén aquí</span>
                <span className="material-symbols-outlined text-[18px]">storefront</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Institutional Trust, Sprint Scope & Merchant Context */}
        <div className="w-full lg:w-5/12 flex flex-col justify-between gap-6">
          <div className="bg-primary text-on-primary rounded-xl shadow-lg p-6 lg:p-8 relative overflow-hidden">
            <div className="absolute -right-8 -bottom-8 w-44 h-44 rounded-full bg-primary-container/60 pointer-events-none" />
            <div className="flex items-center gap-2 mb-3">
              <span className="px-2.5 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed text-[11px] font-bold uppercase tracking-wider">
                Sprint 1 Entregable
              </span>
              <span className="text-on-primary/75 text-[11px] font-medium">Fase MVP</span>
            </div>
            <h2 className="font-display text-[22px] leading-[28px] font-bold mb-2">
              Habilitar el Acceso del Comerciante
            </h2>
            <p className="text-[14px] leading-[20px] text-on-primary-container mb-6">
              Módulo base de seguridad transaccional y enrolamiento legal tributario para pymes chilenas.
            </p>
            <div className="space-y-3 text-[12px]">
              <div className="flex items-start gap-3 bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                <span className="material-symbols-outlined material-symbols-filled text-secondary-fixed text-[20px] mt-0.5">
                  check_circle
                </span>
                <div>
                  <strong className="text-[12px] font-semibold text-on-primary block">
                    HU-01: Inicio de Sesión
                  </strong>
                  <p className="text-on-primary/80 text-[12px]">
                    Validación segura, hashing y control de credenciales de almacén.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                <span className="material-symbols-outlined text-secondary-fixed text-[20px] mt-0.5">
                  app_registration
                </span>
                <div>
                  <strong className="text-[12px] font-semibold text-on-primary block">
                    HU-02: Registro de Comercio
                  </strong>
                  <p className="text-on-primary/80 text-[12px]">
                    Ingreso de RUT empresa, giro comercial y cuenta bancaria TEF.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-white/10 p-3 rounded-lg backdrop-blur-sm">
                <span className="material-symbols-outlined text-secondary-fixed text-[20px] mt-0.5">
                  logout
                </span>
                <div>
                  <strong className="text-[12px] font-semibold text-on-primary block">
                    HU-03: Cierre de Sesión
                  </strong>
                  <p className="text-on-primary/80 text-[12px]">
                    Invalidación inmediata de tokens de caja POS en terminales físicas.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm flex flex-col gap-5">
            <div className="relative h-44 w-full rounded-lg overflow-hidden">
              <ResilientImage
                src="/src/assets/images/login_merchant_counter_1796158760645.jpg"
                alt="Comerciante chilena en almacén cobrando con terminal sin contacto"
                fallbackTitle="Más de 4.200 pymes en Chile"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent flex items-end p-4">
                <span className="text-white text-[12px] font-semibold drop-shadow">
                  Más de 4.200 pymes cobrando diariamente en Chile
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-surface-container-low flex items-center gap-2.5">
                <span className="material-symbols-outlined text-secondary text-[22px]">lock</span>
                <div>
                  <p className="text-[11px] text-on-surface font-semibold">Cifrado TLS 1.3</p>
                  <p className="text-[11px] text-on-surface-variant">Bancario 256-bit</p>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-surface-container-low flex items-center gap-2.5">
                <span className="material-symbols-outlined text-primary text-[22px]">
                  receipt_long
                </span>
                <div>
                  <p className="text-[11px] text-on-surface font-semibold">Boleta SII</p>
                  <p className="text-[11px] text-on-surface-variant">Emisión Automática</p>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-surface-container-low flex items-center gap-2.5">
                <span className="material-symbols-outlined text-secondary text-[22px]">
                  credit_card
                </span>
                <div>
                  <p className="text-[11px] text-on-surface font-semibold">Redcompra &amp; POS</p>
                  <p className="text-[11px] text-on-surface-variant">Compatibilidad Total</p>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-surface-container-low flex items-center gap-2.5">
                <span className="material-symbols-outlined text-primary text-[22px]">shield</span>
                <div>
                  <p className="text-[11px] text-on-surface font-semibold">PCI-DSS Nivel 1</p>
                  <p className="text-[11px] text-on-surface-variant">Pasarela Certificada</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
