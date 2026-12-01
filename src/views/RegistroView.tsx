import React, { useState } from 'react';
import { ResilientImage } from '../components/PayFacilLogo';
import { MerchantProfile, ViewRoute } from '../types/payfacil';
import {
  formatChileanRut,
  RUBRO_LABELS,
  validateChileanRut,
} from '../utils/chileanFormatters';

interface RegistroViewProps {
  onRegisterSuccess: (newMerchant: Partial<MerchantProfile>) => void;
  onNavigate: (route: ViewRoute) => void;
  onNotify: (title: string, message: string, variant?: 'success' | 'error' | 'info') => void;
}

export const RegistroView: React.FC<RegistroViewProps> = ({
  onRegisterSuccess,
  onNavigate,
  onNotify,
}) => {
  const [razonSocial, setRazonSocial] = useState('');
  const [rut, setRut] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [rubro, setRubro] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [terminos, setTerminos] = useState(false);

  const cleanRutLen = rut.replace(/[^0-9kK]/g, '').length;
  const rutIsEvaluated = cleanRutLen >= 8;
  const rutIsValid = rutIsEvaluated && validateChileanRut(rut);
  const passwordMismatch = confirmPassword.length > 0 && password !== confirmPassword;

  const handleRutChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRut(formatChileanRut(e.target.value));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!razonSocial.trim()) {
      onNotify('Campo requerido', 'Ingresa el nombre comercial o razón social.', 'error');
      return;
    }
    if (!validateChileanRut(rut)) {
      onNotify(
        'RUT inválido',
        'El dígito verificador no coincide con la fórmula del SII (Módulo 11).',
        'error'
      );
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      onNotify('Correo inválido', 'Ingresa un correo electrónico comercial válido.', 'error');
      return;
    }
    if (!rubro) {
      onNotify('Rubro requerido', 'Selecciona la actividad económica de tu comercio.', 'error');
      return;
    }
    if (password.length < 8) {
      onNotify('Contraseña débil', 'La contraseña maestra debe tener al menos 8 caracteres.', 'error');
      return;
    }
    if (password !== confirmPassword) {
      onNotify('Contraseñas distintas', 'Las contraseñas ingresadas no coinciden.', 'error');
      return;
    }
    if (!terminos) {
      onNotify(
        'Aceptación requerida',
        'Debes aceptar los Términos del Servicio y verificación SII.',
        'error'
      );
      return;
    }

    const folioNum = Math.floor(1000 + Math.random() * 8999);
    onRegisterSuccess({
      razonSocial: razonSocial.trim(),
      rut,
      email: email.trim(),
      telefono: telefono.trim() || '87654321',
      rubroCode: rubro,
      giro: RUBRO_LABELS[rubro] || 'Comercio Minorista',
      folioSolicitud: `#PF-2026-${folioNum}`,
    });
  };

  return (
    <div className="relative w-full max-w-7xl mx-auto px-6 lg:px-12 pt-8 pb-16">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary-fixed/20 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-24 left-10 w-80 h-80 bg-secondary-fixed/30 rounded-full blur-2xl pointer-events-none -z-10" />

      {/* Micro Breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-on-surface-variant text-[11px] font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
          HU-02: Alta y Onboarding de Comercio
        </span>
        <span className="text-on-surface-variant text-[11px]">/</span>
        <span className="text-[11px] font-semibold text-primary">Inscripción Pymes Chile</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: Registration Form (7 cols) */}
        <section className="lg:col-span-7 bg-surface-container-lowest rounded-xl p-6 sm:p-8 lg:p-10 shadow-sm relative overflow-hidden">
          <div className="mb-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="text-[11px] text-primary uppercase tracking-wider font-semibold">
                Paso 01 de 02 • Datos Principales
              </span>
              <span className="inline-flex items-center gap-1 text-secondary text-[11px] bg-secondary-fixed/20 px-2.5 py-0.5 rounded font-semibold">
                <span className="material-symbols-outlined text-[14px]">verified_user</span>
                Validación SII • En línea
              </span>
            </div>
            <h1 className="font-display text-[28px] leading-[36px] text-on-surface mt-2 tracking-tight font-bold">
              Crea la cuenta de tu comercio
            </h1>
            <p className="text-[14px] leading-[20px] text-on-surface-variant mt-1">
              Comienza a aceptar pagos con tarjeta de débito, crédito y billeteras en minutos. Sin contratos forzosos.
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit} noValidate>
            {/* Razón Social */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-[14px] font-semibold text-on-surface" htmlFor="razonSocial">
                  Nombre Comercial o Razón Social
                </label>
                <span className="text-[11px] text-on-surface-variant">Obligatorio</span>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-on-surface-variant">
                  <span className="material-symbols-outlined text-[20px]">store</span>
                </div>
                <input
                  id="razonSocial"
                  type="text"
                  value={razonSocial}
                  onChange={(e) => setRazonSocial(e.target.value)}
                  placeholder="Ej: Almacén Don Juan SpA o Comercializadora Silva"
                  required
                  className="w-full h-12 pl-11 pr-4 rounded-lg bg-surface-container-low text-on-surface placeholder:text-outline text-[14px] transition-all focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none"
                />
              </div>
            </div>

            {/* RUT con Validador Modulo 11 */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-[14px] font-semibold text-on-surface" htmlFor="rutInput">
                  RUT de la Empresa o Persona Natural
                </label>
                {rutIsEvaluated && (
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded font-bold ${
                      rutIsValid
                        ? 'bg-secondary-fixed/40 text-secondary'
                        : 'bg-error-container text-on-error-container'
                    }`}
                  >
                    {rutIsValid ? 'RUT Válido' : 'RUT Inválido'}
                  </span>
                )}
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="px-2 py-0.5 bg-surface-container text-on-surface text-[11px] rounded font-bold">
                    RUT
                  </span>
                </div>
                <input
                  id="rutInput"
                  type="text"
                  maxLength={12}
                  value={rut}
                  onChange={handleRutChange}
                  placeholder="76.432.198-K"
                  required
                  className="w-full h-12 pl-16 pr-10 rounded-lg bg-surface-container-low text-on-surface placeholder:text-outline text-[14px] transition-all focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none font-mono"
                />
                {rutIsEvaluated && rutIsValid && (
                  <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-secondary">
                    <span className="material-symbols-outlined material-symbols-filled text-[22px]">
                      check_circle
                    </span>
                  </div>
                )}
                {rutIsEvaluated && !rutIsValid && (
                  <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-error">
                    <span className="material-symbols-outlined text-[22px]">error</span>
                  </div>
                )}
              </div>
              {rutIsEvaluated && !rutIsValid && (
                <p className="text-[12px] text-error mt-1 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">info</span>
                  El dígito verificador no coincide con la fórmula del SII.
                </p>
              )}
            </div>

            {/* Correo y Teléfono */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  className="block text-[14px] font-semibold text-on-surface mb-1.5"
                  htmlFor="emailComercio"
                >
                  Correo Electrónico Titular
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-on-surface-variant">
                    <span className="material-symbols-outlined text-[20px]">mail</span>
                  </div>
                  <input
                    id="emailComercio"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@minegocio.cl"
                    required
                    className="w-full h-12 pl-11 pr-4 rounded-lg bg-surface-container-low text-on-surface placeholder:text-outline text-[14px] transition-all focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label
                  className="block text-[14px] font-semibold text-on-surface mb-1.5"
                  htmlFor="telefonoComercio"
                >
                  Teléfono Móvil (WhatsApp)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-on-surface-variant text-[12px] font-semibold">
                    +56 9
                  </div>
                  <input
                    id="telefonoComercio"
                    type="tel"
                    maxLength={9}
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value.replace(/[^0-9\s]/g, ''))}
                    placeholder="8765 4321"
                    required
                    className="w-full h-12 pl-16 pr-4 rounded-lg bg-surface-container-low text-on-surface placeholder:text-outline text-[14px] transition-all focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Rubro Comercial */}
            <div>
              <label
                className="block text-[14px] font-semibold text-on-surface mb-1.5"
                htmlFor="rubroSelect"
              >
                Rubro Comercial Principal
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-on-surface-variant">
                  <span className="material-symbols-outlined text-[20px]">category</span>
                </div>
                <select
                  id="rubroSelect"
                  value={rubro}
                  onChange={(e) => setRubro(e.target.value)}
                  required
                  className="w-full h-12 pl-11 pr-10 rounded-lg bg-surface-container-low text-on-surface text-[14px] appearance-none transition-all focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none cursor-pointer"
                >
                  <option value="" disabled>
                    Selecciona tu actividad económica...
                  </option>
                  <option value="almacen">Almacén de Barrio / Minimarket / Botillería</option>
                  <option value="gastronomia">Gastronomía / Cafetería / Foodtruck</option>
                  <option value="servicios">Servicios Profesionales / Consultoría Técnica</option>
                  <option value="ferreteria">Ferretería / Construcción / Repuestos</option>
                  <option value="vestuario">Vestuario, Calzado y Retail Menor</option>
                  <option value="salud">Belleza, Estética y Salud Independiente</option>
                  <option value="otro">Otro rubro comercial (Venta directa)</option>
                </select>
                <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-on-surface-variant">
                  <span className="material-symbols-outlined text-[20px]">expand_more</span>
                </div>
              </div>
              <p className="text-[12px] text-on-surface-variant mt-1.5">
                Configuraremos automáticamente los perfiles de Boleta Electrónica SII para este rubro.
              </p>
            </div>

            {/* Contraseña & Confirmación */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  className="block text-[14px] font-semibold text-on-surface mb-1.5"
                  htmlFor="passInput"
                >
                  Contraseña Maestra
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-on-surface-variant">
                    <span className="material-symbols-outlined text-[20px]">lock</span>
                  </div>
                  <input
                    id="passInput"
                    type={showPass ? 'text' : 'password'}
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Mínimo 8 caracteres"
                    required
                    className="w-full h-12 pl-11 pr-10 rounded-lg bg-surface-container-low text-on-surface placeholder:text-outline text-[14px] transition-all focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((p) => !p)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-on-surface-variant hover:text-on-surface cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {showPass ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>
              <div>
                <label
                  className="block text-[14px] font-semibold text-on-surface mb-1.5"
                  htmlFor="confirmPassInput"
                >
                  Confirmar Contraseña
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-on-surface-variant">
                    <span className="material-symbols-outlined text-[20px]">lock_reset</span>
                  </div>
                  <input
                    id="confirmPassInput"
                    type={showConfirmPass ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repite la contraseña"
                    required
                    className="w-full h-12 pl-11 pr-10 rounded-lg bg-surface-container-low text-on-surface placeholder:text-outline text-[14px] transition-all focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPass((p) => !p)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-on-surface-variant hover:text-on-surface cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {showConfirmPass ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {passwordMismatch && (
              <div className="text-error text-[12px] flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px]">cancel</span>
                Las contraseñas ingresadas no coinciden.
              </div>
            )}

            {/* Términos */}
            <div className="pt-2">
              <label className="flex items-start gap-3 cursor-pointer group select-none">
                <input
                  type="checkbox"
                  checked={terminos}
                  onChange={(e) => setTerminos(e.target.checked)}
                  required
                  className="mt-1 w-5 h-5 rounded bg-surface-container-low text-primary focus:ring-primary cursor-pointer accent-primary shrink-0"
                />
                <span className="text-[12px] text-on-surface-variant group-hover:text-on-surface leading-snug">
                  Acepto los{' '}
                  <span className="text-primary font-semibold underline underline-offset-2">
                    Términos del Servicio
                  </span>
                  , el{' '}
                  <span className="text-primary font-semibold underline underline-offset-2">
                    Contrato de Adhesión PayFácil SpA
                  </span>{' '}
                  y autorizo la verificación de antecedentes comerciales con el Servicio de Impuestos Internos (SII).
                </span>
              </label>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                type="submit"
                className="w-full sm:w-auto flex-1 h-12 px-8 bg-primary hover:bg-primary-container text-on-primary text-[14px] font-semibold rounded-xl shadow-md transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Enviar Solicitud de Registro</span>
                <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
              </button>
            </div>

            <div className="pt-2 text-center">
              <span className="text-[14px] text-on-surface-variant">¿Ya tienes cuenta activa?</span>
              <button
                type="button"
                onClick={() => onNavigate('login')}
                className="text-[14px] text-primary font-semibold hover:underline ml-1.5 cursor-pointer"
              >
                Inicia sesión aquí
              </button>
            </div>
          </form>
        </section>

        {/* RIGHT COLUMN: Side Panel with Value Props & Trust Badges (5 cols) */}
        <aside className="lg:col-span-5 flex flex-col gap-6">
          <div className="relative rounded-xl overflow-hidden bg-primary text-on-primary p-6 shadow-md">
            <div className="absolute inset-0 opacity-20 mix-blend-overlay">
              <ResilientImage
                src="/src/assets/images/register_store_owner_1796158760612.jpg"
                alt="Dueño de almacén chileno con terminal móvil"
              />
            </div>
            <div className="relative z-10 flex flex-col justify-between min-h-[180px]">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1 bg-surface/20 backdrop-blur-md px-3 py-1 rounded-full text-on-primary text-[11px] font-semibold">
                  <span className="material-symbols-outlined text-[14px]">bolt</span> Activación Instantánea
                </span>
                <span className="text-[11px] text-primary-fixed uppercase tracking-wider font-mono">
                  CLP • Redcompra
                </span>
              </div>
              <div className="mt-6">
                <p className="font-display text-[18px] font-bold text-on-primary leading-snug">
                  Diseñado para el comercio independiente de Chile
                </p>
                <p className="text-[12px] text-primary-fixed mt-1">
                  La plataforma que transparenta cada peso de tu negocio con liquidación garantizada.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm flex items-start gap-4 transition-all hover:shadow-md">
            <div className="w-12 h-12 rounded-xl bg-secondary-fixed/40 shrink-0 flex items-center justify-center text-secondary">
              <span className="material-symbols-outlined material-symbols-filled text-[28px]">
                price_check
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-display text-[18px] font-semibold text-on-surface">
                  50% Ahorro en POS Físico
                </h3>
                <span className="px-2 py-0.5 rounded text-secondary text-[11px] bg-secondary-fixed/40 font-bold">
                  RN-1
                </span>
              </div>
              <p className="text-[14px] text-on-surface-variant mt-1.5 leading-relaxed">
                Dile adiós a los arriendos abusivos de máquinas POS. Accede a terminales Smart Android al costo o utiliza nuestro software sin cargo fijo mensual.
              </p>
              <div className="mt-3 flex items-center gap-2 text-secondary text-[11px] font-semibold">
                <span className="material-symbols-outlined text-[16px]">check</span>
                Comisión preferencial desde 1,19% + IVA
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm flex items-start gap-4 transition-all hover:shadow-md">
            <div className="w-12 h-12 rounded-xl bg-primary-fixed/50 shrink-0 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined material-symbols-filled text-[28px]">
                contactless
              </span>
            </div>
            <div>
              <h3 className="font-display text-[18px] font-semibold text-on-surface">
                Cobro Móvil NFC y Enlaces
              </h3>
              <p className="text-[14px] text-on-surface-variant mt-1.5 leading-relaxed">
                Transforma tu smartphone Android en un terminal de pago con <em>Tap-to-Phone</em> o envía botones de cobro por WhatsApp para ventas a distancia.
              </p>
              <div className="mt-3 flex items-center gap-3">
                <span className="inline-flex items-center gap-1 text-[11px] bg-surface-container px-2 py-1 rounded text-on-surface font-medium">
                  <span className="material-symbols-outlined text-[14px]">link</span> Links Webpay
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] bg-surface-container px-2 py-1 rounded text-on-surface font-medium">
                  <span className="material-symbols-outlined text-[14px]">qr_code_2</span> Códigos QR
                </span>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm flex items-start gap-4 transition-all hover:shadow-md">
            <div className="w-12 h-12 rounded-xl bg-surface-container shrink-0 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined material-symbols-filled text-[28px]">
                schedule_send
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-display text-[18px] font-semibold text-on-surface">
                  Acreditación en 24h Hábiles
                </h3>
                <span className="px-2 py-0.5 rounded text-primary text-[11px] bg-primary-fixed font-bold">
                  RN-3
                </span>
              </div>
              <p className="text-[14px] text-on-surface-variant mt-1.5 leading-relaxed">
                Liquidez real para tu almacén o negocio. Depositamos directo en tu Cuenta Corriente, CuentaRUT BancoEstado o Cuenta Vista sin retrasos de fin de semana.
              </p>
              <div className="mt-3 flex items-center gap-2 text-on-surface text-[11px] font-medium">
                <span className="material-symbols-outlined text-[16px] text-secondary">
                  flash_on
                </span>
                Transferencia TEF automática diaria
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-surface-container-low flex items-center gap-4">
            <div className="p-2 rounded-lg bg-surface-container-lowest shadow-xs text-primary">
              <span className="material-symbols-outlined text-[24px]">verified</span>
            </div>
            <div>
              <span className="text-[12px] text-on-surface font-semibold block">
                Emisor Electrónico Autorizado
              </span>
              <span className="text-[12px] text-on-surface-variant">
                Conexión directa vía API con Servicio de Impuestos Internos (Resolución Exenta Nº 74).
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
