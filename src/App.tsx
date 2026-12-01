import { useEffect, useState } from 'react';
import { DashboardShell } from './components/DashboardShell';
import { PublicShell } from './components/PublicShell';
import {
  AppToast,
  MerchantProfile,
  TransactionRecord,
  TransactionStatus,
  ViewRoute,
} from './types/payfacil';
import { generatePseudoHash, getChileanTimestamp } from './utils/chileanFormatters';
import { CobroNfcView } from './views/CobroNfcView';
import { ComprobanteDigitalView } from './views/ComprobanteDigitalView';
import { LoginView } from './views/LoginView';
import { LogoutModal } from './views/LogoutModal';
import { PanelPrincipalView } from './views/PanelPrincipalView';
import { RegistroEnviadoView } from './views/RegistroEnviadoView';
import { RegistroView } from './views/RegistroView';
import { ResultadoPagoView } from './views/ResultadoPagoView';
import {
  BoletasSiiView,
  DatosComercioView,
  LiquidacionesTefView,
} from './views/SecondaryViews';

const DEFAULT_MERCHANT: MerchantProfile = {
  razonSocial: 'Almacén Don Juan SpA',
  rut: '76.432.198-K',
  giro: 'Minimarkets y Abarrotes',
  direccion: 'Av. Providencia 1240, Providencia, Santiago',
  representanteLegal: 'Juan Carlos Pérez Morales',
  email: 'comerciante@almacendonjuan.cl',
  telefono: '87654321',
  cuentaDestino: 'BancoEstado •••• 9140',
  folioSolicitud: '#PF-2026-8941',
  fechaRegistro: getChileanTimestamp(),
  rubroCode: 'almacen',
};

const DEFAULT_SAMPLE_TRANSACTION: TransactionRecord = {
  id: 'TXN-2026-094812',
  boletaNumero: '0004829',
  amount: 12500,
  neto: 10504,
  iva: 1996,
  isExenta: false,
  description: 'Venta presencial de productos',
  status: 'approved',
  authCode: '849201',
  cardBrand: 'Redcompra Débito',
  cardLast4: '4812',
  timestamp: '15:42:19 CLT',
  sha256Hash: generatePseudoHash('TXN-2026-094812-12500'),
  terminalId: 'NFC-CL-04',
};

const VALID_ROUTES: ViewRoute[] = [
  'login',
  'registro',
  'registro-enviado',
  'panel-principal',
  'cobro-nfc',
  'resultado-pago',
  'comprobante-digital',
  'boletas-sii',
  'liquidaciones-tef',
  'datos-comercio',
];

function getInitialRoute(): ViewRoute {
  const hash = window.location.hash.replace('#', '') as ViewRoute;
  if (VALID_ROUTES.includes(hash)) return hash;
  return 'login';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<ViewRoute>(getInitialRoute);
  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false);

  const [merchant, setMerchant] = useState<MerchantProfile>(() => {
    try {
      const saved = localStorage.getItem('payfacil_merchant');
      return saved ? (JSON.parse(saved) as MerchantProfile) : DEFAULT_MERCHANT;
    } catch {
      return DEFAULT_MERCHANT;
    }
  });

  const [transactions, setTransactions] = useState<TransactionRecord[]>(() => {
    try {
      const saved = localStorage.getItem('payfacil_transactions');
      return saved ? (JSON.parse(saved) as TransactionRecord[]) : [];
    } catch {
      return [];
    }
  });

  const [activeTransaction, setActiveTransaction] = useState<TransactionRecord>(
    DEFAULT_SAMPLE_TRANSACTION
  );

  const [toasts, setToasts] = useState<AppToast[]>([]);

  const notify = (
    title: string,
    message: string,
    variant: 'success' | 'error' | 'info' = 'success'
  ) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { id, title, message, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  useEffect(() => {
    try {
      localStorage.setItem('payfacil_merchant', JSON.stringify(merchant));
    } catch {
      // ignore storage errors
    }
  }, [merchant]);

  useEffect(() => {
    try {
      localStorage.setItem('payfacil_transactions', JSON.stringify(transactions));
    } catch {
      // ignore storage errors
    }
  }, [transactions]);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '') as ViewRoute;
      if (VALID_ROUTES.includes(hash)) {
        setCurrentRoute(hash);
        setIsLogoutModalOpen(false);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (route: ViewRoute) => {
    setIsLogoutModalOpen(false);
    setCurrentRoute(route);
    window.location.hash = route;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoginSuccess = (email: string) => {
    if (email && email !== merchant.email) {
      setMerchant((prev) => ({ ...prev, email }));
    }
    notify(
      '¡Acceso Concedido!',
      `Bienvenido al portal transaccional de ${merchant.razonSocial}.`,
      'success'
    );
    navigate('panel-principal');
  };

  const handleRegisterSuccess = (newMerchant: Partial<MerchantProfile>) => {
    setMerchant((prev) => ({
      ...prev,
      ...newMerchant,
      fechaRegistro: getChileanTimestamp(),
    }));
    notify(
      'Solicitud Enviada',
      `Folio ${newMerchant.folioSolicitud} registrado para verificación SII.`,
      'success'
    );
    navigate('registro-enviado');
  };

  const handleCompleteTransaction = (txn: TransactionRecord) => {
    setTransactions((prev) => [txn, ...prev]);
    setActiveTransaction(txn);
    navigate('resultado-pago');
  };

  const handleUpdateActiveTransactionStatus = (status: TransactionStatus) => {
    setActiveTransaction((prev) => ({ ...prev, status }));
    setTransactions((prev) =>
      prev.map((t) => (t.id === activeTransaction.id ? { ...t, status } : t))
    );
  };

  const handleConfirmLogout = () => {
    setIsLogoutModalOpen(false);
    notify(
      'Sesión Finalizada',
      'Tokens de seguridad invalidados. Redirigiendo al inicio de sesión.',
      'info'
    );
    navigate('login');
  };

  const isPublicRoute =
    currentRoute === 'login' ||
    currentRoute === 'registro' ||
    currentRoute === 'registro-enviado';

  const approvedTxns = transactions.filter((t) => t.status === 'approved');
  const approvedTotal = approvedTxns.reduce((acc, t) => acc + t.amount, 0);

  return (
    <>
      {isPublicRoute ? (
        <PublicShell currentRoute={currentRoute} onNavigate={navigate}>
          {currentRoute === 'login' && (
            <LoginView
              onLoginSuccess={handleLoginSuccess}
              onNavigate={navigate}
              onNotify={notify}
            />
          )}
          {currentRoute === 'registro' && (
            <RegistroView
              onRegisterSuccess={handleRegisterSuccess}
              onNavigate={navigate}
              onNotify={notify}
            />
          )}
          {currentRoute === 'registro-enviado' && (
            <RegistroEnviadoView merchant={merchant} onNavigate={navigate} />
          )}
        </PublicShell>
      ) : (
        <DashboardShell
          currentRoute={currentRoute}
          onNavigate={navigate}
          onOpenLogoutModal={() => setIsLogoutModalOpen(true)}
          merchant={merchant}
          isLogoutModalOpen={isLogoutModalOpen}
        >
          <div
            className={
              isLogoutModalOpen
                ? 'filter blur-md opacity-30 pointer-events-none select-none transition-all'
                : 'transition-all'
            }
          >
            {currentRoute === 'panel-principal' && (
              <PanelPrincipalView
                merchant={merchant}
                transactions={transactions}
                onNavigate={navigate}
                onOpenLogoutModal={() => setIsLogoutModalOpen(true)}
              />
            )}
            {currentRoute === 'cobro-nfc' && (
              <CobroNfcView
                merchant={merchant}
                onCompleteTransaction={handleCompleteTransaction}
                onNavigate={navigate}
                onNotify={notify}
              />
            )}
            {currentRoute === 'resultado-pago' && (
              <ResultadoPagoView
                merchant={merchant}
                transaction={activeTransaction}
                approvedCount={approvedTxns.length}
                approvedTotal={approvedTotal}
                onNavigate={navigate}
                onUpdateStatus={handleUpdateActiveTransactionStatus}
              />
            )}
            {currentRoute === 'comprobante-digital' && (
              <ComprobanteDigitalView
                merchant={merchant}
                transaction={
                  activeTransaction.status === 'approved'
                    ? activeTransaction
                    : DEFAULT_SAMPLE_TRANSACTION
                }
                onNavigate={navigate}
                onNotify={notify}
              />
            )}
            {currentRoute === 'boletas-sii' && (
              <BoletasSiiView
                transactions={transactions}
                onSelectReceipt={(txn) => {
                  setActiveTransaction(txn);
                  navigate('comprobante-digital');
                }}
                onNavigate={navigate}
              />
            )}
            {currentRoute === 'liquidaciones-tef' && (
              <LiquidacionesTefView
                merchant={merchant}
                transactions={transactions}
                onNavigate={navigate}
              />
            )}
            {currentRoute === 'datos-comercio' && (
              <DatosComercioView
                merchant={merchant}
                onSaveMerchant={(updated) => {
                  setMerchant(updated);
                  notify(
                    'Ficha Tributaria Actualizada',
                    'Los datos comerciales para emisión SII han sido guardados.',
                    'success'
                  );
                }}
              />
            )}
          </div>

          {isLogoutModalOpen && (
            <LogoutModal
              merchant={merchant}
              onCancel={() => setIsLogoutModalOpen(false)}
              onConfirmLogout={handleConfirmLogout}
            />
          )}
        </DashboardShell>
      )}

      {/* Global Toast Notification Stack */}
      <div className="no-print fixed bottom-6 right-6 z-[60] flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto bg-inverse-surface text-inverse-on-surface px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 animate-[fadeIn_0.2s_ease-out]"
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                toast.variant === 'error'
                  ? 'bg-error text-on-error'
                  : toast.variant === 'info'
                  ? 'bg-primary text-on-primary'
                  : 'bg-secondary text-on-secondary'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">
                {toast.variant === 'error'
                  ? 'error'
                  : toast.variant === 'info'
                  ? 'info'
                  : 'check_circle'}
              </span>
            </div>
            <div className="flex flex-col flex-1 min-w-0">
              <span className="text-[12px] font-bold truncate">{toast.title}</span>
              <span className="text-[12px] text-surface-variant leading-snug">
                {toast.message}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
              className="text-surface-variant hover:text-inverse-on-surface cursor-pointer"
              aria-label="Cerrar notificación"
            >
              <span className="material-symbols-outlined text-[16px]">close</span>
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
