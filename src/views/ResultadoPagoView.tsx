import React, { useState } from 'react';
import { ResilientImage } from '../components/PayFacilLogo';
import {
  MerchantProfile,
  TransactionRecord,
  TransactionStatus,
  ViewRoute,
} from '../types/payfacil';
import { formatCLP } from '../utils/chileanFormatters';

interface ResultadoPagoViewProps {
  merchant: MerchantProfile;
  transaction: TransactionRecord;
  approvedCount: number;
  approvedTotal: number;
  onNavigate: (route: ViewRoute) => void;
  onUpdateStatus: (status: TransactionStatus) => void;
}

export const ResultadoPagoView: React.FC<ResultadoPagoViewProps> = ({
  merchant,
  transaction,
  approvedCount,
  approvedTotal,
  onNavigate,
  onUpdateStatus,
}) => {
  const [viewState, setViewState] = useState<TransactionStatus>(transaction.status);

  const handleSwitchState = (state: TransactionStatus) => {
    setViewState(state);
    onUpdateStatus(state);
  };

  return (
    <div className="max-w-[1280px] w-full mx-auto px-4 md:px-6 lg:px-8 py-4 flex flex-col gap-6">
      {/* Top Meta Context Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-surface-container-lowest p-4 rounded-xl shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-[12px] font-semibold">
            <span className="material-symbols-outlined text-[16px]">verified</span>
            HU-04.2: Consulta y Despliegue de Respuesta de Pasarela
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-container-high text-on-surface-variant text-[11px]">
            <span className="material-symbols-outlined text-[14px]">terminal</span>
            Entorno: Pasarela Transbank POS Móvil v2.4.1
          </span>
        </div>

        {/* State Evaluator Switcher */}
        <div className="flex items-center gap-1.5 bg-surface-container-low p-1.5 rounded-lg flex-wrap">
          <span className="text-[11px] text-on-surface-variant px-2 hidden sm:inline">
            Simular Estado:
          </span>
          <button
            type="button"
            onClick={() => handleSwitchState('approved')}
            className={`px-3 py-1.5 rounded text-[11px] transition-all duration-200 flex items-center gap-1 cursor-pointer ${
              viewState === 'approved'
                ? 'bg-secondary text-on-secondary font-semibold shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high font-medium'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">check_circle</span>
            Aprobado
          </button>
          <button
            type="button"
            onClick={() => handleSwitchState('rejected')}
            className={`px-3 py-1.5 rounded text-[11px] transition-all duration-200 flex items-center gap-1 cursor-pointer ${
              viewState === 'rejected'
                ? 'bg-error text-on-error font-semibold shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high font-medium'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">cancel</span>
            Rechazado
          </button>
          <button
            type="button"
            onClick={() => handleSwitchState('timeout')}
            className={`px-3 py-1.5 rounded text-[11px] transition-all duration-200 flex items-center gap-1 cursor-pointer ${
              viewState === 'timeout'
                ? 'bg-primary-container text-on-primary font-semibold shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high font-medium'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">wifi_off</span>
            Error Red / Timeout
          </button>
        </div>
      </div>

      {/* Main Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="bg-surface-container-lowest rounded-xl shadow-md overflow-hidden relative transition-all duration-300">
            {/* STATE A: PAGO APROBADO */}
            {viewState === 'approved' && (
              <div className="flex flex-col">
                <div className="relative bg-secondary p-6 text-on-secondary overflow-hidden">
                  <div className="absolute -right-8 -bottom-8 w-44 h-44 rounded-full bg-secondary-fixed opacity-15 pointer-events-none" />
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full bg-on-secondary/15 backdrop-blur-md flex items-center justify-center shadow-inner">
                        <span className="material-symbols-outlined material-symbols-filled text-on-secondary text-[36px]">
                          check_circle
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[11px] uppercase tracking-wider text-secondary-fixed opacity-90">
                            Transacción Exitosa
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[11px] font-bold">
                            Código 00 (Aprobado)
                          </span>
                        </div>
                        <h2 className="font-display text-[28px] leading-[36px] font-bold text-on-secondary tracking-tight">
                          PAGO APROBADO
                        </h2>
                      </div>
                    </div>

                    <div className="text-left sm:text-right flex flex-col">
                      <span className="text-[11px] text-secondary-fixed">Monto Autorizado</span>
                      <div className="font-display text-[36px] leading-none font-extrabold text-on-secondary tabular-nums">
                        ${formatCLP(transaction.amount)}{' '}
                        <span className="text-[12px] font-semibold text-secondary-fixed">CLP</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Vital Keypoints */}
                <div className="grid grid-cols-2 sm:grid-cols-4 bg-surface-container-low px-6 py-4 gap-3 text-on-surface">
                  <div className="flex flex-col">
                    <span className="text-[11px] text-on-surface-variant">Autorización</span>
                    <span className="text-[14px] font-bold text-primary font-mono tracking-wider">
                      #{transaction.authCode}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] text-on-surface-variant">Medio de Pago</span>
                    <span className="text-[14px] font-semibold flex items-center gap-1">
                      <span className="material-symbols-outlined text-[16px] text-primary">
                        credit_card
                      </span>
                      {transaction.cardBrand}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] text-on-surface-variant">Tarjeta</span>
                    <span className="text-[14px] font-mono font-medium">
                      **** {transaction.cardLast4}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] text-on-surface-variant">Hora Autorizada</span>
                    <span className="text-[14px] font-mono">{transaction.timestamp}</span>
                  </div>
                </div>

                {/* Breakdown */}
                <div className="p-6 flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-[18px] font-semibold text-on-surface flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-[20px]">
                        receipt_long
                      </span>
                      Desglose Operativo HU-04.2
                    </h3>
                    <span className="px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface-variant font-mono text-[11px]">
                      ID: #{transaction.id}
                    </span>
                  </div>

                  <div className="bg-surface-container-lowest rounded-lg p-4 flex flex-col gap-2">
                    <div className="flex items-center justify-between text-on-surface-variant text-[14px]">
                      <span>Monto Neto ({transaction.description})</span>
                      <span className="font-mono font-medium text-on-surface tabular-nums">
                        ${formatCLP(transaction.neto)} CLP
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-on-surface-variant text-[14px]">
                      <span className="flex items-center gap-1">
                        {transaction.isExenta
                          ? 'Operación Exenta de IVA'
                          : 'IVA Estimado (19% D.L. 825)'}
                        <span
                          className="material-symbols-outlined text-on-surface-variant text-[14px]"
                          title="Cálculo referencial para Boleta Electrónica SII"
                        >
                          info
                        </span>
                      </span>
                      <span className="font-mono font-medium text-on-surface tabular-nums">
                        ${formatCLP(transaction.iva)} CLP
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-2 text-on-surface font-display text-[18px] font-bold bg-surface-container-low px-3 py-2 rounded">
                      <span>Monto Total Cobrado</span>
                      <span className="font-display text-primary tabular-nums">
                        ${formatCLP(transaction.amount)} CLP
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-on-surface">
                    <div className="bg-surface-container-low p-3 rounded-lg flex flex-col gap-1">
                      <span className="text-[11px] text-on-surface-variant flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">contactless</span>
                        Canal de Captura
                      </span>
                      <span className="text-[12px] font-semibold">
                        NFC Contactless (Chip EMV Smartphone)
                      </span>
                      <span className="text-[12px] text-on-surface-variant">
                        Lector POS PayFácil ID #PF-SCL-819
                      </span>
                    </div>
                    <div className="bg-surface-container-low p-3 rounded-lg flex flex-col gap-1">
                      <span className="text-[11px] text-on-surface-variant flex items-center gap-1">
                        <span className="material-symbols-outlined text-[14px]">hub</span>
                        Pasarela Financiera
                      </span>
                      <span className="text-[12px] font-semibold">
                        Transbank Redcompra Switch POS Virtual
                      </span>
                      <span className="text-[12px] text-on-surface-variant font-mono truncate">
                        Cod. Comercio TBK: 597029384711
                      </span>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-surface-container-highest/60 flex flex-col gap-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-on-surface-variant font-semibold">
                        Hash de Integridad Criptográfica (SHA-256)
                      </span>
                      <span className="text-[11px] text-secondary font-medium flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
                        Validado por HSM Bancario
                      </span>
                    </div>
                    <div className="font-mono text-[11px] text-on-surface-variant break-all leading-tight bg-surface-container-lowest p-2 rounded">
                      {transaction.sha256Hash}
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('comprobante-digital')}
                      className="w-full sm:flex-1 py-3 px-4 rounded-lg bg-primary-container text-on-primary text-[14px] font-semibold flex items-center justify-center gap-2 hover:bg-primary transition-all duration-150 shadow-sm active:scale-[0.99] cursor-pointer"
                    >
                      <span>Generar y Emitir Comprobante (HU-05)</span>
                      <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('cobro-nfc')}
                      className="w-full sm:w-auto py-3 px-6 rounded-lg bg-surface-container-high text-on-surface text-[14px] font-medium flex items-center justify-center gap-2 hover:bg-surface-container-highest transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">add_circle</span>
                      <span>Nuevo Cobro NFC</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* STATE B: PAGO RECHAZADO */}
            {viewState === 'rejected' && (
              <div className="flex flex-col">
                <div className="relative bg-error p-6 text-on-error overflow-hidden">
                  <div className="absolute -right-8 -bottom-8 w-44 h-44 rounded-full bg-error-container opacity-15 pointer-events-none" />
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full bg-on-error/15 backdrop-blur-md flex items-center justify-center shadow-inner">
                        <span className="material-symbols-outlined material-symbols-filled text-on-error text-[36px]">
                          error
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] uppercase tracking-wider text-error-container">
                            Transacción Denegada
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-error-container text-on-error-container text-[11px] font-bold">
                            Código 51 (Rechazo)
                          </span>
                        </div>
                        <h2 className="font-display text-[28px] leading-[36px] font-bold text-on-error tracking-tight">
                          PAGO RECHAZADO
                        </h2>
                      </div>
                    </div>

                    <div className="text-left sm:text-right flex flex-col">
                      <span className="text-[11px] text-error-container">Intento de Cobro</span>
                      <div className="font-display text-[36px] leading-none font-extrabold text-on-error tabular-nums">
                        ${formatCLP(transaction.amount)}{' '}
                        <span className="text-[12px] font-semibold text-error-container">CLP</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 flex flex-col gap-4">
                  <div className="p-4 rounded-xl bg-error-container/60 text-on-error-container flex items-start gap-4">
                    <span className="material-symbols-outlined text-error text-[28px] mt-0.5">
                      sentiment_dissatisfied
                    </span>
                    <div className="flex flex-col gap-1">
                      <span className="font-display text-[18px] font-bold text-on-error-container">
                        Fondos insuficientes en la cuenta del cliente
                      </span>
                      <p className="text-[14px] text-on-error-container">
                        La entidad emisora de la tarjeta bancaria ha denegado la operación por saldo no disponible. No se ha debitado ningún importe al cliente ni se ha acreditado saldo al comercio.
                      </p>
                    </div>
                  </div>

                  <div className="bg-surface-container-low p-4 rounded-xl flex flex-col gap-2">
                    <span className="text-[14px] font-semibold text-on-surface">
                      Recomendaciones para el Almacén / Caja:
                    </span>
                    <ul className="flex flex-col gap-2 text-[14px] text-on-surface-variant">
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px]">
                          autorenew
                        </span>
                        Solicitar al comprador otra tarjeta bancaria (Débito/Crédito) u otro medio de pago.
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px]">
                          sync_alt
                        </span>
                        Ofrecer pago alternativo mediante Transferencia Bancaria Electrónica (TEF).
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-[18px]">
                          verified_user
                        </span>
                        Esta denegación queda auditada sin cargos de comisión para {merchant.razonSocial}. Emisión de Boleta SII bloqueada por regla HU-05.
                      </li>
                    </ul>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 bg-surface-container-low px-4 py-2.5 rounded-lg gap-3 text-on-surface text-[12px]">
                    <div>
                      <span className="text-on-surface-variant">ID Intento:</span>{' '}
                      <span className="font-mono font-semibold">#{transaction.id}</span>
                    </div>
                    <div>
                      <span className="text-on-surface-variant">Tarjeta:</span>{' '}
                      <span className="font-mono font-semibold">**** {transaction.cardLast4}</span>
                    </div>
                    <div>
                      <span className="text-on-surface-variant">Respuesta Emisor:</span>{' '}
                      <span className="font-semibold text-error">DECLINED_051</span>
                    </div>
                    <div>
                      <span className="text-on-surface-variant">Timestamp:</span>{' '}
                      <span className="font-mono">{transaction.timestamp}</span>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('cobro-nfc')}
                      className="w-full sm:flex-1 py-3 px-4 rounded-lg bg-primary-container text-on-primary text-[14px] font-semibold flex items-center justify-center gap-2 hover:bg-primary transition-all duration-150 shadow-sm cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">contactless</span>
                      <span>Reintentar Cobro NFC (${formatCLP(transaction.amount)})</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('panel-principal')}
                      className="w-full sm:w-auto py-3 px-6 rounded-lg bg-surface-container-high text-on-surface text-[14px] font-medium flex items-center justify-center gap-2 hover:bg-surface-container-highest transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">dashboard</span>
                      <span>Volver al Panel</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* STATE C: ERROR DE COMUNICACIÓN / TIMEOUT */}
            {viewState === 'timeout' && (
              <div className="flex flex-col">
                <div className="relative bg-surface-container-highest p-6 text-on-surface overflow-hidden">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full bg-outline-variant/40 flex items-center justify-center">
                        <span className="material-symbols-outlined text-error text-[36px]">
                          signal_disconnected
                        </span>
                      </div>
                      <div className="flex flex-col">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[11px] uppercase tracking-wider text-on-surface-variant">
                            Falla de Red Bancaria
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-surface-container-high text-on-surface text-[11px] font-bold">
                            Error HTTP 504 (Gateway Timeout)
                          </span>
                        </div>
                        <h2 className="font-display text-[28px] leading-[36px] font-bold text-on-surface tracking-tight">
                          ERROR DE COMUNICACIÓN
                        </h2>
                      </div>
                    </div>

                    <div className="text-left sm:text-right flex flex-col">
                      <span className="text-[11px] text-on-surface-variant">Monto Retenido</span>
                      <div className="font-display text-[36px] leading-none font-extrabold text-on-surface tabular-nums">
                        $0 <span className="text-[12px] font-semibold text-on-surface-variant">CLP</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 flex flex-col gap-4">
                  <div className="p-4 rounded-xl bg-surface-container text-on-surface flex items-start gap-4">
                    <span className="material-symbols-outlined text-primary text-[28px] mt-0.5">
                      timer_off
                    </span>
                    <div className="flex flex-col gap-1">
                      <span className="font-display text-[18px] font-bold">
                        Tiempo de espera agotado con la pasarela bancaria
                      </span>
                      <p className="text-[14px] text-on-surface-variant">
                        No fue posible confirmar la autorización en el switch de Transbank tras 15 segundos.{' '}
                        <strong className="text-on-surface font-semibold">
                          Tranquilidad garantizada:
                        </strong>{' '}
                        El sistema ejecutó un Rollback automático para evitar cualquier cobro duplicado en la cuenta del cliente.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-surface-container-low flex flex-col gap-2">
                    <div className="text-[12px] font-semibold text-on-surface flex items-center justify-between flex-wrap gap-2">
                      <span>Diagnóstico de Conectividad POS Móvil</span>
                      <span className="text-secondary font-mono text-[12px] flex items-center gap-1">
                        <span className="h-2 w-2 rounded-full bg-secondary" />
                        4G LTE Estable (Entel 28 Mbps)
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
                      <div className="bg-surface-container-lowest p-2.5 rounded-lg flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary text-[20px]">
                          check_circle
                        </span>
                        <span className="text-[11px]">Teléfono &amp; NFC: OK</span>
                      </div>
                      <div className="bg-surface-container-lowest p-2.5 rounded-lg flex items-center gap-2">
                        <span className="material-symbols-outlined text-secondary text-[20px]">
                          check_circle
                        </span>
                        <span className="text-[11px]">Servidor PayFácil: OK</span>
                      </div>
                      <div className="bg-surface-container-lowest p-2.5 rounded-lg flex items-center gap-2">
                        <span className="material-symbols-outlined text-error text-[20px]">
                          cancel
                        </span>
                        <span className="text-[11px] text-error font-semibold">
                          Switch Transbank: Timeout
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleSwitchState('approved')}
                      className="w-full sm:flex-1 py-3 px-4 rounded-lg bg-primary-container text-on-primary text-[14px] font-semibold flex items-center justify-center gap-2 hover:bg-primary transition-all duration-150 shadow-sm cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">replay</span>
                      <span>Reintentar Comunicación Segura</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('panel-principal')}
                      className="w-full sm:w-auto py-3 px-6 rounded-lg bg-surface-container-high text-on-surface text-[14px] font-medium flex items-center justify-center gap-2 hover:bg-surface-container-highest transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">cancel</span>
                      <span>Cancelar Transacción</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 rounded-xl bg-surface-container flex items-center justify-between gap-4 text-on-surface">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-[24px]">security</span>
              <div className="flex flex-col">
                <span className="text-[12px] font-semibold">
                  Cifrado de Extremo a Extremo EMVCo L1/L2
                </span>
                <span className="text-[12px] text-on-surface-variant">
                  Ningún número de tarjeta sensible se almacena en el teléfono del comerciante.
                </span>
              </div>
            </div>
            <span className="material-symbols-outlined text-secondary text-[24px] hidden sm:block">
              lock
            </span>
          </div>
        </div>

        {/* Business Impact & Settlement Sidebar (4 Cols) */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm flex flex-col gap-4 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-lg bg-secondary-fixed text-on-secondary-fixed">
                  <span className="material-symbols-outlined text-[20px]">account_balance</span>
                </span>
                <h3 className="font-display text-[18px] font-semibold text-on-surface">
                  Liquidación TEF (RN-3)
                </h3>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[11px] font-bold">
                24h Hábiles
              </span>
            </div>

            <div className="flex flex-col gap-2 bg-surface-container-low p-4 rounded-lg">
              <span className="text-[11px] text-on-surface-variant">Acreditación Programada:</span>
              <div className="text-[14px] font-bold text-on-surface flex items-center gap-1.5">
                <span className="material-symbols-outlined text-secondary text-[18px]">
                  event_upcoming
                </span>
                Siguiente día hábil a las 09:00 hrs
              </div>
              <div className="flex items-center justify-between pt-2 text-on-surface-variant text-[12px]">
                <span>Cuenta Destino:</span>
                <span className="font-semibold text-on-surface font-mono">
                  {merchant.cuentaDestino}
                </span>
              </div>
              <div className="flex items-center justify-between text-on-surface-variant text-[12px]">
                <span>Titular:</span>
                <span className="font-medium text-on-surface truncate">{merchant.razonSocial}</span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5 pt-1">
              <div className="flex justify-between text-[11px]">
                <span className="text-on-surface-variant">Lote Diario Transbank</span>
                <span className="font-semibold text-primary">Cierre en 4h 17m</span>
              </div>
              <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
                <div className="h-full bg-primary rounded-full" style={{ width: '72%' }} />
              </div>
              <span className="text-[12px] text-on-surface-variant tabular-nums">
                {approvedCount} transacciones aprobadas hoy (${formatCLP(approvedTotal)} CLP acumulados).
              </span>
            </div>
          </div>

          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-primary-fixed text-on-primary-fixed">
                <span className="material-symbols-outlined text-[20px]">
                  assignment_turned_in
                </span>
              </span>
              <h3 className="font-display text-[18px] font-semibold text-on-surface">
                Trazabilidad Fiscal SII
              </h3>
            </div>
            <div className="flex flex-col gap-2 text-[14px] text-on-surface-variant">
              <div className="flex items-start gap-2">
                <span className="material-symbols-outlined text-secondary text-[18px] mt-0.5">
                  check_circle
                </span>
                <span className="text-on-surface">
                  Voucher válido como boleta conforme a Resolución Ex. SII N° 176.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <span className="material-symbols-outlined text-secondary text-[18px] mt-0.5">
                  check_circle
                </span>
                <span className="text-on-surface">
                  Registro sincrónico listo en el Libro de Ventas Electrónico (RVD).
                </span>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-surface-container-low flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[20px]">
                  cloud_done
                </span>
                <span className="text-[11px] font-semibold text-on-surface">
                  Respaldo Cloud RNF-04
                </span>
              </div>
              <span className="px-2 py-0.5 rounded bg-surface-container text-on-surface font-mono text-[11px]">
                Sincronizado
              </span>
            </div>
          </div>

          <div className="relative rounded-xl overflow-hidden shadow-sm bg-surface-container-high h-44 group">
            <ResilientImage
              src="/src/assets/images/result_store_counter_1796158762395.jpg"
              alt="Mostrador chileno con cobro sin contacto"
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/40 to-transparent p-4 flex flex-col justify-end text-inverse-on-surface">
              <span className="text-[11px] text-secondary-fixed font-semibold uppercase tracking-wider">
                Comercio Conectado
              </span>
              <span className="font-display text-[18px] font-bold">{merchant.razonSocial}</span>
              <span className="text-[12px] text-surface-dim">Ñuñoa, Región Metropolitana</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
