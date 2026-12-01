import React, { useState } from 'react';
import { MerchantProfile, TransactionRecord, ViewRoute } from '../types/payfacil';
import { formatCLP } from '../utils/chileanFormatters';

interface BoletasSiiViewProps {
  transactions: TransactionRecord[];
  onSelectReceipt: (txn: TransactionRecord) => void;
  onNavigate: (route: ViewRoute) => void;
}

export const BoletasSiiView: React.FC<BoletasSiiViewProps> = ({
  transactions,
  onSelectReceipt,
  onNavigate,
}) => {
  const [filter, setFilter] = useState<'all' | 'approved' | 'rejected'>('all');

  const filtered = transactions.filter((t) => {
    if (filter === 'approved') return t.status === 'approved';
    if (filter === 'rejected') return t.status !== 'approved';
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6 flex flex-col gap-6">
      <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-[22px] font-bold text-on-surface">
            Libro de Boletas Electrónicas SII
          </h1>
          <p className="text-[13px] text-on-surface-variant">
            Historial de DTE emitidos automáticamente tras cobros Tap-to-Phone NFC aprobados.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-surface-container-low p-1 rounded-lg">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 rounded-md text-[12px] font-semibold cursor-pointer ${
              filter === 'all' ? 'bg-primary text-on-primary' : 'text-on-surface-variant'
            }`}
          >
            Todas ({transactions.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('approved')}
            className={`px-3 py-1.5 rounded-md text-[12px] font-semibold cursor-pointer ${
              filter === 'approved' ? 'bg-secondary text-on-secondary' : 'text-on-surface-variant'
            }`}
          >
            Emitidas SII
          </button>
          <button
            type="button"
            onClick={() => setFilter('rejected')}
            className={`px-3 py-1.5 rounded-md text-[12px] font-semibold cursor-pointer ${
              filter === 'rejected' ? 'bg-error text-on-error' : 'text-on-surface-variant'
            }`}
          >
            Bloqueadas
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-surface-container-lowest rounded-xl p-10 shadow-sm text-center flex flex-col items-center gap-3">
          <span className="material-symbols-outlined text-4xl text-primary">receipt_long</span>
          <h2 className="font-display text-[18px] font-bold text-on-surface">
            No hay boletas en esta categoría
          </h2>
          <p className="text-[13px] text-on-surface-variant max-w-md">
            Realiza un cobro desde el Terminal Virtual NFC para emitir automáticamente una Boleta Electrónica SII.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('cobro-nfc')}
            className="mt-2 px-5 py-2.5 rounded-lg bg-primary text-on-primary text-[13px] font-semibold cursor-pointer"
          >
            Ir a Cobro NFC
          </button>
        </div>
      ) : (
        <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-surface-container text-[11px] uppercase text-on-surface-variant">
                <th className="py-3 pr-4">Folio Boleta</th>
                <th className="py-3 pr-4">ID Pasarela</th>
                <th className="py-3 pr-4">Glosa</th>
                <th className="py-3 pr-4">Estado</th>
                <th className="py-3 pr-4 text-right">Total CLP</th>
                <th className="py-3 text-right">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container text-[13px]">
              {filtered.map((txn) => (
                <tr key={txn.id} className="hover:bg-surface-container-low/50">
                  <td className="py-3 pr-4 font-mono font-bold text-primary">
                    {txn.status === 'approved' ? `N° ${txn.boletaNumero}` : 'Sin Folio'}
                  </td>
                  <td className="py-3 pr-4 font-mono text-on-surface-variant">#{txn.id}</td>
                  <td className="py-3 pr-4 text-on-surface">{txn.description}</td>
                  <td className="py-3 pr-4">
                    <span
                      className={`text-[11px] font-semibold ${
                        txn.status === 'approved' ? 'text-secondary' : 'text-error'
                      }`}
                    >
                      {txn.status === 'approved' ? 'DTE Emitida' : 'Denegada (Sin DTE)'}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-right font-mono font-bold tabular-nums">
                    ${formatCLP(txn.amount)}
                  </td>
                  <td className="py-3 text-right">
                    {txn.status === 'approved' ? (
                      <button
                        type="button"
                        onClick={() => onSelectReceipt(txn)}
                        className="px-3 py-1.5 rounded-lg bg-primary-fixed text-on-primary-fixed hover:bg-primary hover:text-on-primary text-[11px] font-semibold transition-colors cursor-pointer"
                      >
                        Ver Boleta
                      </button>
                    ) : (
                      <span className="text-[11px] text-on-surface-variant">Bloqueada HU-05</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

interface LiquidacionesTefViewProps {
  merchant: MerchantProfile;
  transactions: TransactionRecord[];
  onNavigate: (route: ViewRoute) => void;
}

export const LiquidacionesTefView: React.FC<LiquidacionesTefViewProps> = ({
  merchant,
  transactions,
  onNavigate,
}) => {
  const approved = transactions.filter((t) => t.status === 'approved');
  const bruto = approved.reduce((s, t) => s + t.amount, 0);
  const fee = Math.round(bruto * 0.0149 * 1.19);
  const netoDeposito = Math.max(0, bruto - fee);

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6 flex flex-col gap-6">
      <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold text-secondary uppercase tracking-wider">
            Regla de Negocio RN-3 • Abonos 24h Hábiles
          </span>
          <h1 className="font-display text-[22px] font-bold text-on-surface mt-0.5">
            Liquidaciones Bancarias TEF
          </h1>
          <p className="text-[13px] text-on-surface-variant">
            Abonos automáticos programados a tu cuenta inscrita {merchant.cuentaDestino}.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('datos-comercio')}
          className="px-4 py-2.5 rounded-lg bg-primary text-on-primary text-[12px] font-semibold hover:bg-primary-container transition-colors cursor-pointer self-start"
        >
          Configurar Cuenta Destino
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm">
          <span className="text-[11px] text-on-surface-variant uppercase font-semibold">
            Recaudación Bruta del Lote
          </span>
          <div className="font-display text-[30px] font-extrabold text-on-surface mt-2 tabular-nums">
            ${formatCLP(bruto)} CLP
          </div>
          <span className="text-[12px] text-on-surface-variant">
            {approved.length} transacciones aprobadas
          </span>
        </div>

        <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm">
          <span className="text-[11px] text-on-surface-variant uppercase font-semibold">
            Comisión PayFácil (1,49% + IVA)
          </span>
          <div className="font-display text-[30px] font-extrabold text-on-surface mt-2 tabular-nums">
            -${formatCLP(fee)} CLP
          </div>
          <span className="text-[12px] text-on-surface-variant">Factura electrónica mensual</span>
        </div>

        <div className="bg-surface-container-lowest rounded-xl p-6 shadow-sm">
          <span className="text-[11px] text-secondary uppercase font-semibold">
            Líquido a Abonar (TEF 09:00 AM)
          </span>
          <div className="font-display text-[30px] font-extrabold text-secondary mt-2 tabular-nums">
            ${formatCLP(netoDeposito)} CLP
          </div>
          <span className="text-[12px] text-on-surface-variant">Cuenta: {merchant.cuentaDestino}</span>
        </div>
      </div>
    </div>
  );
};

interface DatosComercioViewProps {
  merchant: MerchantProfile;
  onSaveMerchant: (updated: MerchantProfile) => void;
}

export const DatosComercioView: React.FC<DatosComercioViewProps> = ({
  merchant,
  onSaveMerchant,
}) => {
  const [form, setForm] = useState<MerchantProfile>(merchant);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveMerchant(form);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 lg:px-8 py-6">
      <div className="bg-surface-container-lowest rounded-xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-3 pb-4 border-b border-surface-container mb-6">
          <div className="w-10 h-10 rounded-lg bg-primary-fixed text-primary flex items-center justify-center">
            <span className="material-symbols-outlined">storefront</span>
          </div>
          <div>
            <h1 className="font-display text-[22px] font-bold text-on-surface">
              Ficha Tributaria y Datos del Comercio
            </h1>
            <p className="text-[12px] text-on-surface-variant">
              Información utilizada en Boletas Electrónicas SII y abonos TEF.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-[12px] font-semibold text-on-surface mb-1">
              Razón Social / Nombre Comercial
            </label>
            <input
              type="text"
              value={form.razonSocial}
              onChange={(e) => setForm({ ...form, razonSocial: e.target.value })}
              className="w-full h-11 px-3.5 rounded-lg bg-surface-container-low text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          <div>
            <label className="block text-[12px] font-semibold text-on-surface mb-1">
              RUT Entidad Jurídica
            </label>
            <input
              type="text"
              value={form.rut}
              onChange={(e) => setForm({ ...form, rut: e.target.value })}
              className="w-full h-11 px-3.5 rounded-lg bg-surface-container-low text-[14px] font-mono text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          <div>
            <label className="block text-[12px] font-semibold text-on-surface mb-1">
              Giro Comercial SII
            </label>
            <input
              type="text"
              value={form.giro}
              onChange={(e) => setForm({ ...form, giro: e.target.value })}
              className="w-full h-11 px-3.5 rounded-lg bg-surface-container-low text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[12px] font-semibold text-on-surface mb-1">
              Dirección Comercial
            </label>
            <input
              type="text"
              value={form.direccion}
              onChange={(e) => setForm({ ...form, direccion: e.target.value })}
              className="w-full h-11 px-3.5 rounded-lg bg-surface-container-low text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          <div>
            <label className="block text-[12px] font-semibold text-on-surface mb-1">
              Representante Legal
            </label>
            <input
              type="text"
              value={form.representanteLegal}
              onChange={(e) => setForm({ ...form, representanteLegal: e.target.value })}
              className="w-full h-11 px-3.5 rounded-lg bg-surface-container-low text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>
          <div>
            <label className="block text-[12px] font-semibold text-on-surface mb-1">
              Cuenta Bancaria TEF
            </label>
            <input
              type="text"
              value={form.cuentaDestino}
              onChange={(e) => setForm({ ...form, cuentaDestino: e.target.value })}
              className="w-full h-11 px-3.5 rounded-lg bg-surface-container-low text-[14px] text-on-surface focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          </div>

          <div className="sm:col-span-2 pt-4 flex justify-end">
            <button
              type="submit"
              className="px-6 py-3 rounded-lg bg-primary hover:bg-primary-container text-on-primary text-[14px] font-semibold transition-colors cursor-pointer"
            >
              Guardar Cambios Tributarios
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
