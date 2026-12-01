import React, { useState } from 'react';
import { ResilientImage } from '../components/PayFacilLogo';
import { MerchantProfile, ViewRoute } from '../types/payfacil';

interface RegistroEnviadoViewProps {
  merchant: MerchantProfile;
  onNavigate: (route: ViewRoute) => void;
}

export const RegistroEnviadoView: React.FC<RegistroEnviadoViewProps> = ({
  merchant,
  onNavigate,
}) => {
  const [copiedFolio, setCopiedFolio] = useState(false);

  const handleCopyFolio = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(merchant.folioSolicitud);
    }
    setCopiedFolio(true);
    setTimeout(() => setCopiedFolio(false), 2000);
  };

  return (
    <div className="relative w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="absolute -top-12 -left-10 w-96 h-96 bg-primary-fixed/30 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 -right-12 w-80 h-80 bg-secondary-container/30 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Stepper Context Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-secondary text-on-secondary text-[11px] font-bold">
            ✓
          </span>
          <span className="text-[11px] text-on-surface-variant font-medium">Paso 1: Formulario</span>
          <span className="w-8 h-0.5 bg-secondary" />
          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary text-on-primary text-[11px] font-bold">
            2
          </span>
          <span className="text-[11px] text-primary font-bold">
            Confirmación &amp; Validación SII
          </span>
          <span className="w-8 h-0.5 bg-surface-container-highest" />
          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-surface-container-high text-on-surface-variant text-[11px] font-semibold">
            3
          </span>
          <span className="hidden sm:inline text-[11px] text-on-surface-variant">
            Activación POS NFC
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-surface-container-high rounded-full">
          <span className="material-symbols-outlined text-[16px] text-primary">verified_user</span>
          <span className="text-[11px] text-primary font-semibold">Garantía Cumplimiento SII</span>
        </div>
      </div>

      {/* Primary Hero Alert Banner */}
      <div className="bg-surface-container-lowest rounded-xl shadow-sm p-6 sm:p-10 mb-8 relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-5">
            <div className="relative shrink-0">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary-fixed flex items-center justify-center text-primary shadow-inner">
                <span className="material-symbols-outlined material-symbols-filled text-[36px] sm:text-[42px]">
                  hourglass_top
                </span>
              </div>
              <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container shadow-sm">
                <span className="material-symbols-outlined text-[18px]">check</span>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="px-3 py-0.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[11px] font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-secondary" />
                  Recepción Confirmada
                </span>
                <button
                  type="button"
                  onClick={handleCopyFolio}
                  className="px-3 py-0.5 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-on-surface-variant text-[11px] font-mono transition-colors cursor-pointer"
                  title="Copiar Folio"
                >
                  {copiedFolio ? '¡Folio Copiado!' : `Folio: ${merchant.folioSolicitud}`}
                </button>
              </div>
              <h1 className="font-display text-[26px] sm:text-[28px] leading-[36px] text-primary tracking-tight font-bold">
                ¡Solicitud de registro enviada con éxito!
              </h1>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[14px] text-on-surface-variant">Estado actual:</span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[13px] font-bold">
                  <span className="material-symbols-outlined text-[16px] text-tertiary">
                    pending
                  </span>
                  Pendiente de activación
                </span>
              </div>
            </div>
          </div>

          <div className="w-full md:w-auto bg-surface-container-low rounded-xl p-4 flex md:flex-col items-center md:items-end justify-between gap-2 min-w-[200px]">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-[20px]">pace</span>
              <span className="text-[11px] text-on-surface-variant font-semibold">
                Plazo estimado
              </span>
            </div>
            <span className="font-display text-[28px] leading-[36px] text-primary font-extrabold tabular-nums">
              24 a 48 hrs
            </span>
            <span className="text-[11px] text-secondary font-medium">Revisión en curso</span>
          </div>
        </div>
      </div>

      {/* Main Content Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="bg-surface-container-lowest rounded-xl shadow-sm p-6 sm:p-8">
            <div className="flex items-center justify-between pb-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[24px]">storefront</span>
                </div>
                <div>
                  <h2 className="font-display text-[18px] text-on-surface font-bold">
                    Resumen de Antecedentes Enviados
                  </h2>
                  <p className="text-[12px] text-on-surface-variant">
                    Información recepcionada para verificación tributaria y bancaria
                  </p>
                </div>
              </div>
              <span
                className="material-symbols-outlined text-on-surface-variant text-[20px]"
                title="Datos protegidos por cifrado bancario"
              >
                lock
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-surface-container-low flex flex-col gap-1">
                <span className="text-[11px] text-on-surface-variant font-semibold uppercase tracking-wider">
                  Razón Social / Nombre Comercial
                </span>
                <span className="text-[16px] text-on-surface font-bold">{merchant.razonSocial}</span>
                <span className="text-[12px] text-secondary flex items-center gap-1 mt-0.5">
                  <span className="material-symbols-outlined text-[14px]">check_circle</span>
                  Giro: {merchant.giro}
                </span>
              </div>

              <div className="p-4 rounded-lg bg-surface-container-low flex flex-col gap-1">
                <span className="text-[11px] text-on-surface-variant font-semibold uppercase tracking-wider">
                  RUT de la Empresa
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-[18px] text-primary font-mono font-bold tracking-tight">
                    {merchant.rut}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-primary-fixed text-on-primary-fixed text-[11px] font-semibold">
                    1ª Cat. SII
                  </span>
                </div>
                <span className="text-[12px] text-on-surface-variant">Régimen Pro Pyme General</span>
              </div>

              <div className="p-4 rounded-lg bg-surface-container-low flex flex-col gap-1">
                <span className="text-[11px] text-on-surface-variant font-semibold uppercase tracking-wider">
                  Correo Notificaciones Transaccionales
                </span>
                <span
                  className="text-[14px] text-on-surface font-semibold truncate"
                  title={merchant.email}
                >
                  {merchant.email}
                </span>
                <span className="text-[12px] text-on-surface-variant flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">mail</span>
                  Copia enviada al buzón del representante
                </span>
              </div>

              <div className="p-4 rounded-lg bg-surface-container-low flex flex-col gap-1">
                <span className="text-[11px] text-on-surface-variant font-semibold uppercase tracking-wider">
                  Identificador Único (Folio)
                </span>
                <span className="text-[18px] text-on-surface font-mono font-bold">
                  {merchant.folioSolicitud}
                </span>
                <span className="text-[12px] text-on-surface-variant">
                  Registrado el {merchant.fechaRegistro}
                </span>
              </div>
            </div>

            <div className="mt-6 pt-6">
              <div className="relative rounded-xl overflow-hidden shadow-sm h-48 sm:h-52 w-full">
                <ResilientImage
                  src="/src/assets/images/pending_almacen_santiago_1796158761663.jpg"
                  alt="Almacén chileno en Santiago operando con pago digital"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent flex flex-col justify-end p-5 text-on-primary">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="material-symbols-outlined text-secondary-fixed text-[18px]">
                      verified
                    </span>
                    <span className="text-[11px] text-secondary-fixed font-bold tracking-wide uppercase">
                      Alianza Pyme Local
                    </span>
                  </div>
                  <p className="text-[12px] text-on-primary/90">
                    Habilitando cobros con débito Redcompra y crédito sin arriendos abusivos de máquinas POS.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Workflow Agreement Box */}
          <div className="bg-surface-container-high rounded-xl p-6 sm:p-7 relative overflow-hidden">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-on-primary shrink-0 mt-0.5">
                <span className="material-symbols-outlined text-[22px]">account_balance</span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-[18px] text-primary font-bold">
                  ¿Cómo funciona la activación? (Flujo Oficial Sprint 1)
                </h3>
                <p className="text-[14px] text-on-surface-variant leading-relaxed">
                  Conforme al protocolo técnico acordado en el{' '}
                  <strong className="text-on-surface">Daily Scrum Día 1</strong>, toda cuenta comercial requiere una inspección de antecedentes comerciales y validación de vigencia del RUT ante el{' '}
                  <strong className="text-on-surface">Servicio de Impuestos Internos (SII)</strong> y cámaras de comercio locales.
                </p>
                <div className="flex flex-wrap items-center gap-4 mt-2 pt-2 text-on-surface-variant text-[11px] font-medium">
                  <span className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-primary text-[16px]">
                      schedule
                    </span>
                    Revisión analista: 24 a 48 horas hábiles
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-primary text-[16px]">
                      mark_email_read
                    </span>
                    Notificación por correo al aprobar
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Next Steps Roadmap & Action Launcher */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-surface-container-lowest rounded-xl shadow-sm p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6 pb-2">
              <div>
                <span className="text-[11px] text-primary font-bold tracking-widest uppercase">
                  Hoja de Ruta
                </span>
                <h2 className="font-display text-[18px] text-on-surface font-bold">
                  Pasos siguientes del comercio
                </h2>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface text-[11px] font-semibold">
                1 de 3 Completado
              </span>
            </div>

            <div className="space-y-6 relative before:absolute before:inset-0 before:left-4 before:h-full before:w-0.5 before:bg-surface-container-highest">
              <div className="relative flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-on-primary ring-4 ring-surface-container-lowest shrink-0 z-10 shadow-sm">
                  <span className="text-[11px] font-bold">1</span>
                </div>
                <div className="flex flex-col gap-1 pt-0.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[14px] text-primary font-bold">
                      Verificación de correo y RUT comercial
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-tertiary-fixed text-on-tertiary-fixed">
                      EN REVISIÓN
                    </span>
                  </div>
                  <p className="text-[12px] text-on-surface-variant">
                    Nuestro equipo de Cumplimiento PayFácil coteja los estatutos sociales y la representación legal en el Registro de Empresas y Sociedades (RES).
                  </p>
                </div>
              </div>

              <div className="relative flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant ring-4 ring-surface-container-lowest shrink-0 z-10">
                  <span className="text-[11px] font-bold">2</span>
                </div>
                <div className="flex flex-col gap-1 pt-0.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[14px] text-on-surface font-bold">
                      Configuración de cuenta bancaria
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-surface-container-highest text-on-surface-variant">
                      SIGUIENTE PASO
                    </span>
                  </div>
                  <p className="text-[12px] text-on-surface-variant">
                    Registra tu Cuenta Corriente o Cuenta Vista (BancoEstado, Santander, Bci, etc.) para recibir los abonos automáticos de tus ventas diarias a las 09:00 AM.
                  </p>
                </div>
              </div>

              <div className="relative flex items-start gap-4">
                <div className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant ring-4 ring-surface-container-lowest shrink-0 z-10">
                  <span className="text-[11px] font-bold">3</span>
                </div>
                <div className="flex flex-col gap-1 pt-0.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[14px] text-on-surface font-bold">
                      Cobros con smartphone NFC
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-secondary-fixed text-on-secondary-fixed">
                      SPRINT 2
                    </span>
                  </div>
                  <p className="text-[12px] text-on-surface-variant">
                    Convierte tu teléfono Android con chip NFC en un terminal POS portátil sin costo de arriendo para cobrar tarjetas físicas y billeteras Apple Pay/Google Pay.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 rounded-xl bg-surface-container-low flex items-center gap-3">
              <span className="material-symbols-outlined text-secondary text-[24px]">
                support_agent
              </span>
              <div className="flex flex-col">
                <span className="text-[11px] text-on-surface font-bold">
                  ¿Necesitas acelerar la validación?
                </span>
                <span className="text-[12px] text-on-surface-variant">
                  Escribe con tu folio {merchant.folioSolicitud} a{' '}
                  <a
                    className="text-primary font-semibold hover:underline"
                    href="mailto:validacion@payfacil.cl"
                  >
                    validacion@payfacil.cl
                  </a>
                </span>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-xl shadow-sm p-6 flex flex-col gap-3">
            <span className="text-[11px] text-on-surface-variant font-semibold uppercase tracking-wider mb-1">
              Acciones Disponibles
            </span>
            <button
              type="button"
              onClick={() => onNavigate('panel-principal')}
              className="w-full py-3.5 px-6 rounded-lg bg-primary hover:bg-primary-container text-on-primary text-[14px] font-bold flex items-center justify-center gap-2 shadow-sm transition-all duration-200 active:scale-[0.98] cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">dashboard</span>
              <span>Ir al Panel Inicial (Modo Demo de Acceso)</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('login')}
              className="w-full py-3 px-6 rounded-lg bg-surface-container-high hover:bg-surface-container-highest text-on-surface text-[14px] font-semibold flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">arrow_back</span>
              <span>Volver al Inicio de Sesión</span>
            </button>
            <p className="text-center text-[12px] text-on-surface-variant pt-2">
              El modo demo te permite familiarizarte con la interfaz de cobro y el simulador de boletas mientras activamos tus pagos reales.
            </p>
          </div>
        </div>
      </div>

      {/* Institutional Badge Section */}
      <div className="mt-12 p-6 rounded-xl bg-surface-container-lowest shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed shrink-0">
            <span className="material-symbols-outlined text-[24px]">verified</span>
          </div>
          <div>
            <h4 className="font-display text-[18px] text-on-surface font-bold">
              Emisión Directa de Boletas Electrónicas
            </h4>
            <p className="text-[12px] text-on-surface-variant">
              Conectividad homologada según Resolución Exenta SII N° 74. Tu negocio operará 100% legal desde el día 1.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-6 opacity-80">
          <span className="text-[12px] text-on-surface-variant font-mono font-semibold">
            REDCOMPRA CERTIFIED
          </span>
          <span className="text-[12px] text-on-surface-variant font-mono font-semibold">
            SII CHILE COMPLIANT
          </span>
        </div>
      </div>
    </div>
  );
};
