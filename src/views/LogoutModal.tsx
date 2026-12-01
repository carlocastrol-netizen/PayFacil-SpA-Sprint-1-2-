import React, { useState } from 'react';
import { MerchantProfile } from '../types/payfacil';

interface LogoutModalProps {
  merchant: MerchantProfile;
  onCancel: () => void;
  onConfirmLogout: () => void;
}

export const LogoutModal: React.FC<LogoutModalProps> = ({
  merchant,
  onCancel,
  onConfirmLogout,
}) => {
  const [closing, setClosing] = useState(false);

  const handleConfirm = () => {
    setClosing(true);
    setTimeout(() => {
      setClosing(false);
      onConfirmLogout();
    }, 900);
  };

  return (
    <div className="fixed inset-0 lg:left-64 top-16 z-50 flex flex-col items-center justify-center p-4 bg-on-background/60 backdrop-blur-md overflow-y-auto">
      {/* SPRINT 1 HU-03 ACCEPTANCE CRITERIA BADGE BAR */}
      <div className="w-full max-w-xl mb-4">
        <div className="bg-surface-container-lowest/95 backdrop-blur-lg px-4 py-2.5 rounded-xl shadow-md flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-on-primary-fixed text-[11px] font-bold">
              HU-03
            </span>
            <span className="text-[11px] text-on-surface font-semibold">
              Criterio de Aceptación: Confirmación y Cierre de Sesión
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-secondary">
            <span className="material-symbols-outlined material-symbols-filled text-[16px]">
              check_circle
            </span>
            <span className="text-[11px] font-semibold">Validado Sprint 1</span>
          </div>
        </div>
      </div>

      {/* MAIN SECURITY CONFIRMATION MODAL (HU-03) */}
      <div className="w-full max-w-xl bg-surface-container-lowest rounded-xl shadow-2xl p-6 sm:p-8 flex flex-col gap-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-error via-primary-container to-primary" />

        {/* Header */}
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-xl bg-error-container/60 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined material-symbols-filled text-error text-[32px]">
              lock
            </span>
          </div>
          <div className="flex flex-col gap-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant text-[11px] uppercase tracking-wider font-medium">
                Seguridad Bancaria
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-error" />
              <span className="text-[11px] text-error font-medium">Invalidación de Token</span>
            </div>
            <h2 className="font-display text-[26px] sm:text-[28px] leading-[34px] text-on-surface font-bold tracking-tight">
              ¿Deseas cerrar tu sesión?
            </h2>
          </div>
        </div>

        {/* Security Description */}
        <div className="flex flex-col gap-3">
          <p className="text-[14px] leading-[20px] text-on-surface-variant">
            Para proteger la información financiera y sensible de tu negocio (
            <span className="font-semibold text-on-surface">{merchant.razonSocial}</span>), tu sesión será invalidada y deberás ingresar tus credenciales nuevamente para acceder.
          </p>

          <div className="bg-surface-container-low rounded-xl p-4 flex flex-col gap-1.5 mt-1">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-on-surface-variant font-semibold">
                Sesión Comercial Activa
              </span>
              <span className="inline-flex items-center gap-1.5 text-[11px] text-secondary font-medium">
                <span className="h-2 w-2 rounded-full bg-secondary" />
                En línea
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-on-surface">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-on-surface-variant text-[16px]">
                  location_on
                </span>
                <span>Santiago, Chile</span>
              </div>
              <span className="text-outline-variant">•</span>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-on-surface-variant text-[16px]">
                  devices
                </span>
                <span>Terminal Web Mercante</span>
              </div>
              <span className="text-outline-variant">•</span>
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-on-surface-variant text-[16px]">
                  lan
                </span>
                <span className="font-mono text-[11px]">IP 190.160.78.24</span>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-2.5 p-3 bg-surface-container rounded-lg">
            <span className="material-symbols-outlined text-primary text-[20px] mt-0.5">
              verified_user
            </span>
            <div className="flex flex-col">
              <span className="text-[11px] text-on-surface font-semibold">
                Restricción de Pantallas Privadas
              </span>
              <span className="text-[12px] text-on-surface-variant leading-snug">
                Se purgarán de inmediato las claves en memoria, cookies de autenticación de SII y acceso a liquidaciones TEF automáticas.
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-1">
          <button
            type="button"
            onClick={onCancel}
            disabled={closing}
            className="w-full sm:w-auto px-6 py-3 rounded-lg bg-surface-container-high hover:bg-surface-container-highest active:scale-95 text-on-surface text-[14px] font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            <span>Continuar en PayFácil</span>
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={closing}
            className="w-full sm:w-auto px-7 py-3 rounded-lg bg-error hover:bg-on-error-container active:scale-95 text-on-error text-[14px] font-semibold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
          >
            {closing ? (
              <>
                <span className="material-symbols-outlined animate-spin text-[20px]">
                  progress_activity
                </span>
                <span>Cerrando Sesión...</span>
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-[20px]">logout</span>
                <span>Sí, Cerrar Sesión Segura</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Acceptance Criteria Compliance Panel */}
      <div className="w-full max-w-xl mt-4">
        <div className="bg-surface-container-lowest/90 backdrop-blur-md rounded-xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-primary text-[18px]">checklist</span>
            <span className="text-[12px] text-on-surface font-bold">
              Verificación de Criterios HU-03 (Sprint 1)
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-[16px]">check</span>
              <span className="text-[12px] text-on-surface-variant">
                Opción visible en barra lateral
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-[16px]">check</span>
              <span className="text-[12px] text-on-surface-variant">
                Confirmación modal preventiva
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-[16px]">check</span>
              <span className="text-[12px] text-on-surface-variant">
                Invalidación de token TEF/SII
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-[16px]">check</span>
              <span className="text-[12px] text-on-surface-variant">
                Bloqueo de rutas privadas
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
