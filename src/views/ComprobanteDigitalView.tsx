import React, { useState } from 'react';
import { MerchantProfile, TransactionRecord, ViewRoute } from '../types/payfacil';
import { formatCLP } from '../utils/chileanFormatters';

interface ComprobanteDigitalViewProps {
  merchant: MerchantProfile;
  transaction: TransactionRecord;
  onNavigate: (route: ViewRoute) => void;
  onNotify: (title: string, message: string, variant?: 'success' | 'error' | 'info') => void;
}

const TED_BARS = [
  { x: 0, w: 3 },
  { x: 5, w: 1 },
  { x: 8, w: 4 },
  { x: 14, w: 2 },
  { x: 18, w: 5 },
  { x: 25, w: 1 },
  { x: 28, w: 3 },
  { x: 33, w: 6 },
  { x: 41, w: 2 },
  { x: 45, w: 4 },
  { x: 51, w: 1 },
  { x: 54, w: 5 },
  { x: 61, w: 3 },
  { x: 66, w: 2 },
  { x: 70, w: 4 },
  { x: 76, w: 6 },
  { x: 84, w: 1 },
  { x: 87, w: 3 },
  { x: 92, w: 5 },
  { x: 99, w: 2 },
  { x: 103, w: 4 },
  { x: 109, w: 2 },
  { x: 113, w: 6 },
  { x: 121, w: 1 },
  { x: 124, w: 4 },
  { x: 130, w: 2 },
  { x: 134, w: 5 },
  { x: 141, w: 3 },
  { x: 146, w: 1 },
  { x: 149, w: 4 },
  { x: 155, w: 6 },
  { x: 163, w: 2 },
  { x: 167, w: 3 },
  { x: 172, w: 5 },
  { x: 179, w: 1 },
  { x: 182, w: 4 },
  { x: 188, w: 2 },
  { x: 192, w: 6 },
  { x: 200, w: 3 },
  { x: 205, w: 1 },
  { x: 208, w: 5 },
  { x: 215, w: 2 },
  { x: 219, w: 4 },
  { x: 225, w: 6 },
  { x: 233, w: 2 },
  { x: 237, w: 3 },
  { x: 242, w: 5 },
  { x: 249, w: 1 },
  { x: 252, w: 4 },
  { x: 258, w: 3 },
  { x: 263, w: 6 },
  { x: 271, w: 2 },
  { x: 275, w: 5 },
];

export const ComprobanteDigitalView: React.FC<ComprobanteDigitalViewProps> = ({
  merchant,
  transaction,
  onNavigate,
  onNotify,
}) => {
  const [wsPhone, setWsPhone] = useState('');
  const [emailAddr, setEmailAddr] = useState('');
  const [copied, setCopied] = useState(false);

  const receiptUrl = `https://boleta.payfacil.cl/v/${transaction.id}`;

  const handleSendWhatsApp = () => {
    const dest = wsPhone.trim() ? `+56 9 ${wsPhone.trim()}` : '+56 9 8412 9021';
    onNotify(
      'Comprobante Enviado por WhatsApp',
      `Se ha despachado el enlace seguro y boleta fiscal a ${dest}`,
      'success'
    );
  };

  const handleSendEmail = () => {
    const dest = emailAddr.trim() || 'cliente@ejemplo.cl';
    onNotify(
      'Boleta PDF Enviada por Correo',
      `Se ha generado y despachado el documento tributario DTE a ${dest}`,
      'success'
    );
  };

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(receiptUrl);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    onNotify(
      'Enlace Copiado al Portapapeles',
      'El link del comprobante digital está listo para ser compartido.',
      'info'
    );
  };

  const handleDownloadDocument = () => {
    const htmlContent = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Boleta Electronica ${transaction.boletaNumero}</title><style>body{font-family:sans-serif;max-width:400px;margin:2rem auto;padding:1.5rem;border:1px solid #ccc;border-radius:8px}h2,h3{margin:4px 0;text-align:center}.sii{border:2px solid #ba1a1a;color:#ba1a1a;padding:10px;text-align:center;margin:16px 0;font-weight:bold}.row{display:flex;justify-content:space-between;margin:6px 0;font-size:14px}.total{font-size:18px;font-weight:bold;border-top:1px solid #ddd;padding-top:8px;margin-top:8px}</style></head><body><h2>${merchant.razonSocial}</h2><p style="text-align:center;font-size:13px">RUT: ${merchant.rut}<br>${merchant.giro}<br>${merchant.direccion}</p><div class="sii">R.U.T.: ${merchant.rut}<br>BOLETA ELECTRÓNICA<br>N° ${transaction.boletaNumero}<br>S.I.I. - SANTIAGO ORIENTE</div><div class="row"><span>Folio Pasarela</span><span>${transaction.id}</span></div><div class="row"><span>Autorización</span><span>${transaction.authCode}</span></div><div class="row"><span>Detalle</span><span>${transaction.description}</span></div><div class="row"><span>Subtotal Neto</span><span>$${formatCLP(transaction.neto)} CLP</span></div><div class="row"><span>IVA (19%)</span><span>$${formatCLP(transaction.iva)} CLP</span></div><div class="row total"><span>TOTAL PAGADO</span><span>$${formatCLP(transaction.amount)} CLP</span></div><p style="text-align:center;font-size:11px;margin-top:20px;color:#555">Timbre Electrónico SII Res. Ex. N° 74 de 2025<br>${receiptUrl}</p></body></html>`;
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Boleta_Electronica_${transaction.boletaNumero}_PayFacil.html`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify(
      'Comprobante Descargado',
      `Descargando Boleta_Electronica_${transaction.boletaNumero}_PayFacil.html`,
      'success'
    );
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-8 py-6 flex flex-col gap-6">
      {/* Top Acceptance Criteria / Sprint Context Banner */}
      <div className="no-print relative overflow-hidden bg-surface-container-high rounded-xl p-4 md:p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start md:items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary text-on-primary flex items-center justify-center shrink-0 shadow-md">
            <span className="material-symbols-outlined material-symbols-filled text-2xl">
              receipt_long
            </span>
          </div>
          <div className="flex flex-col min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-[11px] bg-secondary-fixed text-on-secondary-fixed px-2.5 py-0.5 rounded-full font-bold">
                HISTORIA HU-05
              </span>
              <span className="text-[11px] bg-primary-fixed text-on-primary-fixed px-2.5 py-0.5 rounded-full font-semibold">
                Sprint 2 • Certificado SII
              </span>
              <span className="text-[11px] text-secondary flex items-center gap-1 font-semibold">
                <span className="w-2 h-2 rounded-full bg-secondary" />
                Transacción Aprobada
              </span>
            </div>
            <h1 className="font-display text-[18px] text-on-surface font-bold tracking-tight">
              Emisión y Entrega de Comprobante Digital para Pagos Aprobados
            </h1>
            <p className="text-[12px] text-on-surface-variant">
              Entrega de respaldo de venta al cliente y registro tributario automático (DTE Res. Ex. N° 74/2025).
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
          <div className="px-3 py-1.5 rounded-lg bg-surface-container flex items-center gap-2">
            <span className="material-symbols-outlined material-symbols-filled text-secondary text-sm">
              verified
            </span>
            <span className="text-[12px] text-on-surface font-semibold">Firma DTE Válida</span>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-surface-container flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-sm">security</span>
            <span className="text-[12px] text-on-surface font-semibold">RUT Verificado</span>
          </div>
        </div>
      </div>

      {/* Main Dynamic Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT RAIL: Electronic Ticket */}
        <div className="lg:col-span-6 xl:col-span-5 flex flex-col items-center">
          <div className="w-full bg-surface-container-lowest rounded-2xl shadow-xl overflow-hidden relative">
            <div className="h-2 w-full bg-gradient-to-r from-primary via-surface-tint to-secondary" />
            <div className="p-6 md:p-8 flex flex-col gap-6">
              {/* Store Header */}
              <div className="flex flex-col items-center text-center gap-1">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-primary-container flex items-center justify-center text-on-primary">
                    <span className="material-symbols-outlined text-lg">point_of_sale</span>
                  </div>
                  <span className="font-display text-[18px] text-primary font-extrabold tracking-tight">
                    PayFácil
                  </span>
                  <span className="text-[11px] px-1.5 py-0.5 rounded bg-surface-container-high text-primary font-bold">
                    POS
                  </span>
                </div>
                <h2 className="font-display text-[18px] text-on-surface font-bold">
                  {merchant.razonSocial}
                </h2>
                <p className="text-[12px] text-primary font-bold font-mono tracking-wide">
                  RUT: {merchant.rut}
                </p>
                <p className="text-[12px] text-on-surface-variant">Giro: {merchant.giro}</p>
                <p className="text-[12px] text-on-surface-variant">{merchant.direccion}</p>
              </div>

              {/* SII Official Red Box */}
              <div className="w-full bg-error-container/25 rounded-xl p-3 flex flex-col items-center text-center gap-0.5 border border-error/25">
                <span className="text-[12px] text-error font-extrabold tracking-wider uppercase font-mono">
                  R.U.T.: {merchant.rut}
                </span>
                <span className="font-display text-[18px] text-error font-extrabold">
                  {transaction.isExenta ? 'BOLETA EXENTA ELECTRÓNICA' : 'BOLETA ELECTRÓNICA'}
                </span>
                <span className="text-[14px] text-on-error-container font-black tracking-widest font-mono">
                  N° {transaction.boletaNumero}
                </span>
                <span className="text-[11px] text-on-surface-variant mt-0.5">
                  S.I.I. - SANTIAGO ORIENTE
                </span>
              </div>

              {/* Transaction Metadata Grid */}
              <div className="grid grid-cols-2 gap-y-3 gap-x-2 bg-surface-container-low p-4 rounded-xl">
                <div>
                  <span className="text-[11px] text-on-surface-variant block">Fecha y Hora</span>
                  <span className="text-[12px] text-on-surface font-bold">
                    Hoy, {transaction.timestamp}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[11px] text-on-surface-variant block">
                    Cód. Autorización
                  </span>
                  <span className="text-[12px] text-on-surface font-bold font-mono tracking-wider">
                    {transaction.authCode}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] text-on-surface-variant block">Folio Pasarela</span>
                  <span className="text-[12px] text-primary font-bold font-mono">
                    {transaction.id}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[11px] text-on-surface-variant block">Terminal POS</span>
                  <span className="text-[12px] text-on-surface font-bold font-mono">
                    {transaction.terminalId}
                  </span>
                </div>
              </div>

              {/* Itemized Line Items */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center pb-1">
                  <span className="text-[11px] uppercase tracking-wider text-on-surface-variant font-bold">
                    Detalle
                  </span>
                  <span className="text-[11px] uppercase tracking-wider text-on-surface-variant font-bold">
                    Valor CLP
                  </span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <div className="flex flex-col">
                    <span className="text-[12px] text-on-surface font-semibold">
                      {transaction.description}
                    </span>
                    <span className="text-[12px] text-on-surface-variant tabular-nums">
                      1 un. x ${formatCLP(transaction.amount)}
                    </span>
                  </div>
                  <span className="text-[12px] text-on-surface font-bold font-mono tabular-nums">
                    ${formatCLP(transaction.amount)}
                  </span>
                </div>
              </div>

              {/* Totals & Tax Breakdown */}
              <div className="bg-surface-container-low rounded-xl p-4 flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <span className="text-[12px] text-on-surface-variant">Subtotal Neto</span>
                  <span className="text-[12px] text-on-surface font-mono tabular-nums">
                    ${formatCLP(transaction.neto)} CLP
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[12px] text-on-surface-variant flex items-center gap-1.5">
                    {transaction.isExenta ? 'IVA (Exento)' : 'IVA (19%)'}
                    <span className="px-1.5 py-0.5 rounded bg-surface-container text-on-surface-variant text-[10px]">
                      Ley 825
                    </span>
                  </span>
                  <span className="text-[12px] text-on-surface font-mono tabular-nums">
                    ${formatCLP(transaction.iva)} CLP
                  </span>
                </div>
                <div className="pt-2 flex justify-between items-baseline">
                  <span className="text-[14px] text-on-surface font-bold">TOTAL PAGADO</span>
                  <span className="font-display text-[34px] leading-none text-primary font-black tracking-tight tabular-nums">
                    ${formatCLP(transaction.amount)}
                  </span>
                </div>
              </div>

              {/* Payment Instrument Used */}
              <div className="p-3 bg-secondary-fixed/30 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-secondary text-2xl">
                    contactless
                  </span>
                  <div className="flex flex-col">
                    <span className="text-[11px] text-on-surface font-semibold">
                      Tarjeta ({transaction.cardBrand})
                    </span>
                    <span className="text-[12px] text-on-surface-variant font-mono">
                      •••• {transaction.cardLast4}
                    </span>
                  </div>
                </div>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-secondary text-on-secondary font-bold">
                  APROBADO
                </span>
              </div>

              {/* Timbre Electrónico SII */}
              <div className="flex flex-col items-center text-center gap-2 pt-2">
                <div className="p-3 bg-surface-container-low rounded-xl flex flex-col items-center w-full">
                  <svg
                    className="w-full h-14 text-on-surface"
                    fill="currentColor"
                    preserveAspectRatio="none"
                    viewBox="0 0 280 60"
                    aria-label="Timbre Electrónico SII"
                  >
                    <g>
                      {TED_BARS.map((bar, idx) => (
                        <rect key={idx} height="50" width={bar.w} x={bar.x} y="0" />
                      ))}
                    </g>
                  </svg>
                  <div className="mt-2 text-center">
                    <span className="text-[11px] font-bold text-on-surface block tracking-wide">
                      Timbre Electrónico SII
                    </span>
                    <span className="text-[11px] text-on-surface-variant block">
                      Res. Ex. N° 74 de 2025 • Verifique documento en www.sii.cl
                    </span>
                  </div>
                </div>
                <span className="text-[11px] text-outline">
                  Comprobante electrónico válido como Boleta de Venta según normativa SII
                </span>
              </div>
            </div>

            {/* Bottom Serrated Visual Edge */}
            <div className="h-3 w-full bg-surface-container flex items-center justify-around overflow-hidden">
              {Array.from({ length: 12 }).map((_, i) => (
                <span key={i} className="w-3 h-3 rounded-full bg-surface shrink-0 -translate-y-2" />
              ))}
            </div>
          </div>

          <p className="no-print text-[12px] text-on-surface-variant text-center mt-3">
            Documento Tributario Electrónico (DTE) sincronizado automáticamente con el Libro de Ventas SII.
          </p>
        </div>

        {/* RIGHT RAIL: Delivery Channels & Business Rules */}
        <div className="no-print lg:col-span-6 xl:col-span-7 flex flex-col gap-4">
          {/* WhatsApp Share */}
          <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-secondary-container text-secondary flex items-center justify-center">
                  <span className="material-symbols-outlined text-xl">chat</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-display text-[18px] text-on-surface font-bold">
                    Enviar por WhatsApp
                  </span>
                  <span className="text-[12px] text-on-surface-variant">
                    Entrega inmediata al celular del comprador
                  </span>
                </div>
              </div>
              <span className="text-[11px] px-2.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-bold">
                Canal Preferente
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="flex-1 flex rounded-xl bg-surface-container-low overflow-hidden">
                <div className="px-3.5 flex items-center justify-center bg-surface-container text-on-surface text-[12px] font-bold shrink-0">
                  <span>CL +56 9</span>
                </div>
                <input
                  type="tel"
                  maxLength={9}
                  value={wsPhone}
                  onChange={(e) => setWsPhone(e.target.value.replace(/[^0-9\s]/g, ''))}
                  placeholder="8765 4321"
                  className="w-full bg-transparent px-3.5 py-3 text-[14px] text-on-surface placeholder:text-outline focus:outline-none font-mono"
                />
              </div>
              <button
                type="button"
                onClick={handleSendWhatsApp}
                className="px-5 py-3 rounded-xl bg-secondary text-on-secondary text-[14px] font-bold hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-sm shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-xl">send</span>
                <span>Enviar por WhatsApp</span>
              </button>
            </div>
            <span className="text-[11px] text-on-surface-variant">
              Se enviará un resumen de venta con el PDF tributario oficial firmado por el SII.
            </span>
          </div>

          {/* Email Share */}
          <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-sm flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary-fixed text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-xl">mail</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-[18px] text-on-surface font-bold">
                  Enviar por Correo Electrónico
                </span>
                <span className="text-[12px] text-on-surface-variant">
                  Envío de PDF DTE respaldado para contabilidad o consumidor
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="flex-1 flex rounded-xl bg-surface-container-low overflow-hidden">
                <div className="pl-3.5 flex items-center text-outline">
                  <span className="material-symbols-outlined text-lg">alternate_email</span>
                </div>
                <input
                  type="email"
                  value={emailAddr}
                  onChange={(e) => setEmailAddr(e.target.value)}
                  placeholder="cliente@ejemplo.cl"
                  className="w-full bg-transparent px-3 py-3 text-[14px] text-on-surface placeholder:text-outline focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={handleSendEmail}
                className="px-5 py-3 rounded-xl bg-primary text-on-primary text-[14px] font-bold hover:bg-primary-container active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-sm shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-xl">mark_email_read</span>
                <span>Enviar Comprobante PDF</span>
              </button>
            </div>
          </div>

          {/* Public URL & Download / Print */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-surface-container-lowest p-5 rounded-2xl shadow-sm flex flex-col justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-primary text-xl">link</span>
                <span className="text-[14px] text-on-surface font-bold">
                  Enlace Web del Comprobante
                </span>
              </div>
              <p className="text-[12px] text-on-surface-variant">
                URL segura y cifrada para consulta pública del cliente desde cualquier navegador.
              </p>
              <div className="flex items-center gap-2 bg-surface-container-low p-2 rounded-lg">
                <span className="text-[12px] font-mono text-primary truncate flex-1">
                  {receiptUrl}
                </span>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  title="Copiar Enlace"
                  className="p-2 rounded-md bg-surface-container hover:bg-surface-container-high text-on-surface transition-colors shrink-0 flex items-center cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">
                    {copied ? 'done' : 'content_copy'}
                  </span>
                </button>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-5 rounded-2xl shadow-sm flex flex-col justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-primary text-xl">print</span>
                <span className="text-[14px] text-on-surface font-bold">Imprimir o Descargar</span>
              </div>
              <p className="text-[12px] text-on-surface-variant">
                Compatible con impresoras térmicas POS Bluetooth de 58mm y 80mm o descarga local.
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadDocument}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface text-[12px] font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-lg">download</span>
                  <span>Descargar</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-primary-fixed text-on-primary-fixed hover:bg-primary-fixed-dim text-[12px] font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-lg">local_printshop</span>
                  <span>Imprimir Ticket</span>
                </button>
              </div>
            </div>
          </div>

          {/* Acceptance Rule Validation Notice */}
          <div className="bg-surface-container p-5 rounded-2xl flex items-start gap-3.5">
            <div className="w-8 h-8 rounded-lg bg-surface-container-highest text-primary flex items-center justify-center shrink-0 mt-0.5">
              <span className="material-symbols-outlined text-xl">gavel</span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-[12px] text-on-surface font-bold">
                Regla de Negocio HU-05 (Auditoría &amp; Cumplimiento):
              </span>
              <p className="text-[12px] text-on-surface-variant">
                Los pagos rechazados o cancelados tienen <strong>estrictamente bloqueada</strong> la generación de comprobante de aprobación y firma tributaria DTE. Solo transacciones con código de autorización bancaria legítimo originan boleta fiscal.
              </p>
            </div>
          </div>

          {/* Navigation Next Steps */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('panel-principal')}
              className="w-full sm:w-auto px-5 py-3 rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface text-[12px] font-semibold transition-colors text-center flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">arrow_back</span>
              <span>Volver al Panel Principal</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('cobro-nfc')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-primary text-on-primary hover:bg-primary-container text-[14px] font-bold transition-all shadow-md text-center flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-xl">contactless</span>
              <span>Iniciar Nuevo Cobro NFC</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
