import React from 'react';
import { MerchantProfile, TransactionRecord, ViewRoute } from '../types/payfacil';
import { formatCLP, getChileanTimestamp } from '../utils/chileanFormatters';

interface PanelPrincipalViewProps {
  merchant: MerchantProfile;
  transactions: TransactionRecord[];
  onNavigate: (route: ViewRoute) => void;
  onOpenLogoutModal: () => void;
}

export const PanelPrincipalView: React.FC<PanelPrincipalViewProps> = ({
  merchant,
  transactions,
  onNavigate,
  onOpenLogoutModal,
}) => {
  const approvedTxns = transactions.filter((t) => t.status === 'approved');
  const totalSales = approvedTxns.reduce((acc, t) => acc + t.amount, 0);
  const accessStamp = getChileanTimestamp();

  return (
    <div className="flex flex-col w-full pb-12">
      {/* Top Welcome & Legal Identity Banner */}
      <section className="w-full bg-surface-container-low px-4 lg:px-8 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-4 min-w-0">
          <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-on-primary shrink-0 shadow-sm">
            <span className="material-symbols-outlined text-[26px]">storefront</span>
          </div>
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-display text-[22px] leading-[28px] font-bold text-on-surface truncate">
                Bienvenido, {merchant.razonSocial}
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[11px] inline-flex items-center gap-1.5 font-semibold">
                <span className="w-2 h-2 rounded-full bg-secondary" />
                Comercio Activo • Verificado
              </span>
            </div>
            <p className="text-[12px] text-on-surface-variant flex flex-wrap items-center gap-2 mt-0.5">
              <span>RUT: {merchant.rut}</span>
              <span>•</span>
              <span>Giro: {merchant.giro}</span>
              <span>•</span>
              <span className="text-secondary font-medium">SII Conectado (F29 al día)</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 lg:gap-6 shrink-0 self-start md:self-auto">
          <div className="text-left md:text-right">
            <span className="text-[11px] text-on-surface-variant block uppercase tracking-wider font-medium">
              Último acceso exitoso
            </span>
            <div className="text-[14px] text-on-surface flex items-center md:justify-end gap-1.5 font-medium">
              <span className="material-symbols-outlined text-secondary text-[16px]">
                verified_user
              </span>
              <span>{accessStamp} (IP Santiago: 190.161.42.11)</span>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenLogoutModal}
            className="px-4 py-2 rounded-lg bg-surface-container-highest hover:bg-error-container text-on-surface hover:text-on-error-container transition-all flex items-center gap-2 text-[12px] font-semibold shadow-sm group cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px] group-hover:rotate-12 transition-transform">
              logout
            </span>
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </section>

      <div className="px-4 lg:px-8 mt-6 flex flex-col gap-6">
        {/* Hero Banner with Operational Context */}
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-primary to-primary-container p-6 text-on-primary shadow-md">
          <div className="absolute -right-8 -bottom-8 w-64 h-64 rounded-full bg-tertiary-container/30 blur-2xl pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed/20 text-primary-fixed text-[11px] font-medium mb-2 backdrop-blur-sm">
                <span className="material-symbols-outlined text-[16px]">flag</span>
                <span>Hito Actual: Sprint 1 &amp; 2 (Acceso y Cobro Tap-to-Phone)</span>
              </div>
              <h2 className="font-display text-[26px] sm:text-[28px] leading-[36px] font-bold tracking-tight">
                Terminal listo para enrolamiento y cobros NFC
              </h2>
              <p className="text-[14px] leading-[20px] text-surface-container-high mt-1">
                Tu cuenta jurídica ha completado con éxito la validación del Registro de Empresas y Sociedades (RES) y SII. Puedes cobrar con Tap-to-Phone NFC o revisar tus datos de liquidación TEF.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('cobro-nfc')}
                className="px-4 py-3 rounded-lg bg-secondary-container text-on-secondary-fixed hover:bg-secondary-fixed transition-colors text-[14px] font-bold flex items-center gap-2 shadow-sm cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[20px]">contactless</span>
                <span>Iniciar Cobro NFC</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('datos-comercio')}
                className="px-4 py-3 rounded-lg bg-surface-container-lowest text-primary hover:bg-surface-container-low transition-colors text-[14px] font-semibold flex items-center gap-2 shadow-sm cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[20px]">badge</span>
                <span>Ver Ficha Tributaria</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('liquidaciones-tef')}
                className="px-4 py-3 rounded-lg bg-surface-tint text-on-primary hover:bg-tertiary-container transition-colors text-[14px] font-semibold flex items-center gap-2 shadow-sm cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-[20px]">account_balance</span>
                <span>Cuenta BancoEstado</span>
              </button>
            </div>
          </div>
        </div>

        {/* Financial Metrics Section */}
        <section className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-[18px] font-semibold text-on-surface">
                Resumen Financiero del Día
              </h3>
              <p className="text-[12px] text-on-surface-variant">
                Valores sincronizados con la pasarela bancaria nacional en tiempo real
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-surface-container-high text-on-surface-variant text-[11px] font-medium flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[14px]">cloud_upload</span>
              Cierre contable: 23:59 CLT
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-6 rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[12px] font-semibold text-on-surface-variant uppercase tracking-wide">
                  Ventas del Día
                </span>
                <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[20px]">payments</span>
                </div>
              </div>
              <div className="my-1">
                <div className="font-display text-[36px] leading-[44px] font-extrabold text-on-surface tracking-tight tabular-nums">
                  ${formatCLP(totalSales)}{' '}
                  <span className="text-[13px] font-sans text-on-surface-variant font-normal">
                    CLP
                  </span>
                </div>
                <p className="text-[12px] text-on-surface-variant mt-1">
                  {approvedTxns.length > 0
                    ? `${approvedTxns.length} cobro(s) aprobados hoy`
                    : 'Sin recaudación POS registrada hoy'}
                </p>
              </div>
              <div className="pt-2 mt-2 border-t border-surface-container flex items-center justify-between text-on-surface-variant text-[11px]">
                <span>Meta base diaria</span>
                <span className="font-semibold text-on-surface tabular-nums">$150.000 CLP</span>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[12px] font-semibold text-on-surface-variant uppercase tracking-wide">
                  Transacciones Aprobadas
                </span>
                <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined text-[20px]">receipt</span>
                </div>
              </div>
              <div className="my-1">
                <div className="font-display text-[36px] leading-[44px] font-extrabold text-on-surface tracking-tight tabular-nums">
                  {approvedTxns.length}{' '}
                  <span className="text-[13px] font-sans text-on-surface-variant font-normal">
                    operaciones
                  </span>
                </div>
                <p className="text-[12px] text-on-surface-variant mt-1">
                  Débito / Crédito / Prepago
                </p>
              </div>
              <div className="pt-2 mt-2 border-t border-surface-container flex items-center justify-between text-on-surface-variant text-[11px]">
                <span>Tasa de aprobación</span>
                <span className="font-semibold text-secondary">100% (Listo)</span>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-surface-container-lowest shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[12px] font-semibold text-on-surface-variant uppercase tracking-wide">
                  Acreditaciones Pendientes (TEF)
                </span>
                <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary-container">
                  <span className="material-symbols-outlined text-[20px]">schedule</span>
                </div>
              </div>
              <div className="my-1">
                <div className="font-display text-[36px] leading-[44px] font-extrabold text-on-surface tracking-tight tabular-nums">
                  ${formatCLP(Math.round(totalSales * 0.985))}{' '}
                  <span className="text-[13px] font-sans text-on-surface-variant font-normal">
                    CLP
                  </span>
                </div>
                <p className="text-[12px] text-on-surface-variant mt-1">
                  Liquidación automática en 24h hábiles
                </p>
              </div>
              <div className="pt-2 mt-2 border-t border-surface-container flex items-center justify-between text-on-surface-variant text-[11px]">
                <span>Próximo abono estimado</span>
                <span className="font-semibold text-on-surface">Día hábil siguiente</span>
              </div>
            </div>
          </div>
        </section>

        {/* Empty State or Latest Transactions Callout Card */}
        {approvedTxns.length === 0 ? (
          <div className="rounded-xl bg-surface-container-lowest p-8 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
              <div className="w-20 h-20 rounded-2xl bg-surface-container-high flex items-center justify-center text-primary shrink-0">
                <span className="material-symbols-outlined text-[44px]">contactless</span>
              </div>
              <div className="max-w-xl">
                <span className="px-2.5 py-1 rounded bg-primary-fixed text-on-primary-fixed text-[11px] font-semibold uppercase tracking-wider">
                  Estado Inicial Sprint 1
                </span>
                <h4 className="font-display text-[22px] leading-[28px] text-on-surface font-bold mt-1.5">
                  Aún no registras transacciones
                </h4>
                <p className="text-[14px] text-on-surface-variant mt-1.5 leading-relaxed">
                  Tus cobros presenciales con tarjeta y tecnología de lectura contactless (NFC) ya están disponibles en el módulo{' '}
                  <strong className="text-on-surface font-semibold">Sprint 2 (Cobro NFC)</strong>. Tu cuenta posee validación tributaria lista ante el SII.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
              <button
                type="button"
                onClick={() => onNavigate('cobro-nfc')}
                className="p-4 rounded-lg bg-surface-container-low hover:bg-primary-fixed transition-colors flex items-center gap-3 w-full sm:w-auto cursor-pointer text-left"
              >
                <span className="material-symbols-outlined text-secondary text-[24px]">
                  verified
                </span>
                <div>
                  <div className="text-[12px] text-on-surface font-semibold">
                    Dispositivo Compatible
                  </div>
                  <div className="text-[12px] text-primary font-semibold">
                    Ir a Terminal NFC →
                  </div>
                </div>
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-xl bg-surface-container-lowest p-6 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h4 className="font-display text-[18px] text-on-surface font-bold">
                Últimas Operaciones NFC Registradas
              </h4>
              <button
                type="button"
                onClick={() => onNavigate('boletas-sii')}
                className="text-[12px] font-semibold text-primary hover:underline cursor-pointer"
              >
                Ver todas las Boletas SII →
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-surface-container text-[11px] uppercase text-on-surface-variant">
                    <th className="py-2.5 pr-4">Boleta SII</th>
                    <th className="py-2.5 pr-4">Detalle</th>
                    <th className="py-2.5 pr-4">Medio</th>
                    <th className="py-2.5 pr-4">Hora</th>
                    <th className="py-2.5 text-right">Total CLP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container text-[13px]">
                  {approvedTxns.slice(0, 4).map((txn) => (
                    <tr key={txn.id} className="hover:bg-surface-container-low/50">
                      <td className="py-2.5 pr-4 font-mono font-semibold text-primary">
                        N° {txn.boletaNumero}
                      </td>
                      <td className="py-2.5 pr-4 text-on-surface">{txn.description}</td>
                      <td className="py-2.5 pr-4 text-on-surface-variant">
                        {txn.cardBrand} •••• {txn.cardLast4}
                      </td>
                      <td className="py-2.5 pr-4 font-mono text-on-surface-variant">
                        {txn.timestamp}
                      </td>
                      <td className="py-2.5 text-right font-mono font-bold text-on-surface tabular-nums">
                        ${formatCLP(txn.amount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Merchant Storefront Profile Preview + Security Card */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 rounded-xl bg-surface-container-lowest p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-surface-container">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-[22px]">store</span>
                  <h3 className="font-display text-[18px] font-semibold text-on-surface">
                    Datos de Facturación del Almacén
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('datos-comercio')}
                  className="text-[12px] font-semibold text-primary hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>Editar Ficha</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                <div className="p-3 rounded-lg bg-surface-container-low">
                  <span className="text-[11px] text-on-surface-variant block">Razón Social</span>
                  <span className="text-[14px] text-on-surface font-semibold">
                    {merchant.razonSocial}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-surface-container-low">
                  <span className="text-[11px] text-on-surface-variant block">
                    RUT Entidad Jurídica
                  </span>
                  <span className="text-[14px] text-on-surface font-mono font-semibold">
                    {merchant.rut}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-surface-container-low">
                  <span className="text-[11px] text-on-surface-variant block">
                    Representante Legal
                  </span>
                  <span className="text-[14px] text-on-surface font-semibold">
                    {merchant.representanteLegal}
                  </span>
                </div>
                <div className="p-3 rounded-lg bg-surface-container-low">
                  <span className="text-[11px] text-on-surface-variant block">
                    Cuenta Corriente de Destino
                  </span>
                  <span className="text-[14px] text-on-surface font-semibold">
                    {merchant.cuentaDestino}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-2 flex flex-wrap items-center justify-between gap-2 text-[12px] text-on-surface-variant">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-secondary" />
                Certificado Digital SII Centralizado Vigente
              </span>
              <span className="text-[11px] text-on-surface-variant">
                Vencimiento: 14 Nov 2027
              </span>
            </div>
          </div>

          <div className="rounded-xl bg-surface-container-high p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-on-surface mb-2">
                <span className="material-symbols-outlined text-primary text-[22px]">
                  shield_person
                </span>
                <h3 className="font-display text-[18px] font-semibold">Seguridad y Sesión</h3>
              </div>
              <p className="text-[12px] text-on-surface-variant leading-relaxed">
                Has iniciado sesión de forma autenticada con tu Clave Única / RUT representante. Por seguridad bancaria, la sesión expira tras 30 minutos de inactividad.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <div className="flex items-center justify-between py-1.5 text-[12px]">
                  <span className="text-on-surface-variant">Canal de Acceso:</span>
                  <span className="font-semibold text-on-surface">Web Mercante Chile</span>
                </div>
                <div className="flex items-center justify-between py-1.5 text-[12px]">
                  <span className="text-on-surface-variant">Cifrado:</span>
                  <span className="font-semibold text-secondary flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">lock</span>
                    TLS 1.3 / AES-256
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-surface-variant flex flex-col gap-2">
              <button
                type="button"
                onClick={onOpenLogoutModal}
                className="w-full py-2.5 px-4 rounded-lg bg-error hover:bg-on-error-container text-on-error text-[12px] font-semibold text-center transition-colors flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">power_settings_new</span>
                <span>Cerrar Sesión Segura (HU-03)</span>
              </button>
              <span className="text-center text-[11px] text-on-surface-variant">
                Finaliza de forma inmediata los tokens de autorización
              </span>
            </div>
          </div>
        </div>

        {/* Product Roadmap Section */}
        <section className="flex flex-col gap-4 mt-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-[18px] font-semibold text-on-surface">
                  Hoja de Ruta del Producto PayFácil
                </h3>
                <span className="px-2 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed text-[11px] font-semibold">
                  Desarrollo Continuo
                </span>
              </div>
              <p className="text-[12px] text-on-surface-variant">
                Módulos activos y próximos lanzamientos planificados para la caja de tu negocio
              </p>
            </div>
            <span className="text-[11px] text-on-surface-variant">
              Ciclo de despliegues bisemanales
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Sprint 2 Active */}
            <div className="relative rounded-xl bg-surface-container-lowest p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-[11px] font-bold">
                    Sprint 2
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[11px] font-semibold flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">check_circle</span>
                    Habilitado
                  </span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-primary-fixed flex items-center justify-center text-primary mt-2">
                  <span className="material-symbols-outlined text-[28px]">contactless</span>
                </div>
                <h4 className="font-display text-[18px] text-on-surface font-bold">
                  Cobro con Tarjeta en Celular (NFC)
                </h4>
                <p className="text-[12px] text-on-surface-variant leading-relaxed">
                  Transforma tu smartphone en un POS sin arriendo mensual con soporte para Redcompra, Visa y Mastercard. Emisión simultánea de comprobante digital SII.
                </p>
                <div className="flex flex-col gap-1.5 pt-2">
                  <div className="flex items-center gap-2 text-[11px] text-on-surface-variant">
                    <span className="material-symbols-outlined text-secondary text-[16px]">
                      check_circle
                    </span>
                    <span>HU-04: Cobro contactless NFC</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-on-surface-variant">
                    <span className="material-symbols-outlined text-secondary text-[16px]">
                      check_circle
                    </span>
                    <span>HU-05: Boleta electrónica digital instantánea</span>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-3 border-t border-surface-container flex items-center justify-between">
                <span className="text-[11px] text-on-surface-variant">Disponible ahora</span>
                <button
                  type="button"
                  onClick={() => onNavigate('cobro-nfc')}
                  className="text-[12px] text-primary font-bold hover:underline cursor-pointer"
                >
                  Abrir Terminal NFC →
                </button>
              </div>
            </div>

            {/* Sprint 3 */}
            <div className="relative rounded-xl bg-surface-container-lowest p-6 shadow-sm flex flex-col justify-between opacity-95 hover:shadow-md transition-shadow">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[11px] font-bold">
                    Sprint 3
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-surface-container-highest text-on-surface-variant text-[11px] font-semibold flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">lock_clock</span>
                    Próximamente
                  </span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-secondary-fixed flex items-center justify-center text-secondary mt-2">
                  <span className="material-symbols-outlined text-[28px]">query_stats</span>
                </div>
                <h4 className="font-display text-[18px] text-on-surface font-bold">
                  Historial y Reportes Contables
                </h4>
                <p className="text-[12px] text-on-surface-variant leading-relaxed">
                  Consola avanzada de conciliación diaria con filtros por medio de pago, fecha y cajero. Exportación con un solo clic compatible con el formulario F29.
                </p>
                <div className="flex flex-col gap-1.5 pt-2">
                  <div className="flex items-center gap-2 text-[11px] text-on-surface-variant">
                    <span className="material-symbols-outlined text-secondary text-[16px]">
                      check_circle
                    </span>
                    <span>HU-06: Historial transaccional con filtros</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-on-surface-variant">
                    <span className="material-symbols-outlined text-secondary text-[16px]">
                      check_circle
                    </span>
                    <span>HU-09: Reportes de ventas y conciliación</span>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-3 border-t border-surface-container flex items-center justify-between">
                <span className="text-[11px] text-on-surface-variant">Disponibilidad estimada</span>
                <span className="text-[12px] text-secondary font-semibold">Fase 3 • 24 Días</span>
              </div>
            </div>

            {/* Sprint 4 */}
            <div className="relative rounded-xl bg-surface-container-lowest p-6 shadow-sm flex flex-col justify-between opacity-95 hover:shadow-md transition-shadow">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[11px] font-bold">
                    Sprint 4
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-surface-container-highest text-on-surface-variant text-[11px] font-semibold flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">lock_clock</span>
                    Próximamente
                  </span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-tertiary-fixed flex items-center justify-center text-tertiary mt-2">
                  <span className="material-symbols-outlined text-[28px]">qr_code_2</span>
                </div>
                <h4 className="font-display text-[18px] text-on-surface font-bold">
                  Enlaces Web y QR Dinámico
                </h4>
                <p className="text-[12px] text-on-surface-variant leading-relaxed">
                  Cobro a distancia vía WhatsApp con links de pago Webpay Plus y código QR impreso en el mostrador para pago rápido desde apps bancarias.
                </p>
                <div className="flex flex-col gap-1.5 pt-2">
                  <div className="flex items-center gap-2 text-[11px] text-on-surface-variant">
                    <span className="material-symbols-outlined text-secondary text-[16px]">
                      check_circle
                    </span>
                    <span>HU-07: Enlaces de pago compartibles</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-on-surface-variant">
                    <span className="material-symbols-outlined text-secondary text-[16px]">
                      check_circle
                    </span>
                    <span>HU-08: QR estático y dinámico en mostrador</span>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-3 border-t border-surface-container flex items-center justify-between">
                <span className="text-[11px] text-on-surface-variant">Disponibilidad estimada</span>
                <span className="text-[12px] text-tertiary font-semibold">Fase 4 • 38 Días</span>
              </div>
            </div>
          </div>
        </section>

        {/* Support Notice Bar */}
        <div className="p-4 rounded-xl bg-surface-container-low flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <span className="material-symbols-outlined text-primary text-[24px]">
              support_agent
            </span>
            <div>
              <div className="text-[12px] text-on-surface font-semibold">
                Mesa de Asistencia Comerciante PayFácil
              </div>
              <div className="text-[12px] text-on-surface-variant">
                ¿Dudas con la habilitación de tu terminal o integración SII? Atención telefónica y WhatsApp disponible de Lun a Sáb.
              </div>
            </div>
          </div>
          <a
            href="tel:6008003200"
            className="px-4 py-2 rounded-lg bg-surface-container-lowest text-on-surface hover:bg-surface-container text-[12px] font-semibold shadow-sm transition-colors whitespace-nowrap flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">phone_in_talk</span>
            <span>600 800 3200</span>
          </a>
        </div>
      </div>
    </div>
  );
};
