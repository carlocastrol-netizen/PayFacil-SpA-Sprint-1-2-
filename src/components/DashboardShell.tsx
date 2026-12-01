import React, { useState } from 'react';
import { MerchantProfile, ViewRoute } from '../types/payfacil';
import { PayFacilLogo } from './PayFacilLogo';

interface DashboardShellProps {
  currentRoute: ViewRoute;
  onNavigate: (route: ViewRoute) => void;
  onOpenLogoutModal: () => void;
  merchant: MerchantProfile;
  isLogoutModalOpen: boolean;
  children: React.ReactNode;
}

export const DashboardShell: React.FC<DashboardShellProps> = ({
  currentRoute,
  onNavigate,
  onOpenLogoutModal,
  merchant,
  isLogoutModalOpen,
  children,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isSprint2 =
    currentRoute === 'cobro-nfc' ||
    currentRoute === 'resultado-pago' ||
    currentRoute === 'comprobante-digital' ||
    currentRoute === 'boletas-sii';

  const sidebarItems: { route: ViewRoute; label: string; icon: string }[] = [
    { route: 'panel-principal', label: 'Panel Principal', icon: 'dashboard' },
    { route: 'cobro-nfc', label: 'Cobro NFC (Sprint 2)', icon: 'contactless' },
    { route: 'resultado-pago', label: 'Resultado Pago', icon: 'verified' },
    { route: 'comprobante-digital', label: 'Comprobante Digital', icon: 'receipt_long' },
    { route: 'boletas-sii', label: 'Boletas SII', icon: 'description' },
    { route: 'liquidaciones-tef', label: 'Liquidaciones TEF', icon: 'account_balance' },
    { route: 'datos-comercio', label: 'Datos Comercio', icon: 'storefront' },
  ];

  const topPrototypeLinks: { route: ViewRoute | 'modal-salir'; label: string }[] = [
    { route: 'login', label: 'Login' },
    { route: 'registro', label: 'Registro' },
    { route: 'registro-enviado', label: 'Pendiente' },
    { route: 'panel-principal', label: 'Panel' },
    { route: 'cobro-nfc', label: 'Cobro NFC' },
    { route: 'resultado-pago', label: 'Resultado' },
    { route: 'comprobante-digital', label: 'Comprobante' },
    { route: 'modal-salir', label: 'Modal Salir' },
  ];

  const handleNavClick = (route: ViewRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <div className="min-h-screen bg-surface font-sans text-on-surface">
      {/* Mobile Sidebar Backdrop */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-on-background/40 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Fixed Left Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full w-64 bg-surface-container-low z-50 flex flex-col justify-between py-6 shadow-[0_1px_8px_rgba(0,0,0,0.04)] transition-transform duration-200 lg:translate-x-0 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-6 overflow-y-auto">
          <div className="px-6 flex items-center justify-between">
            <button
              type="button"
              onClick={() => handleNavClick('panel-principal')}
              className="flex items-center gap-2.5 text-left cursor-pointer"
            >
              <PayFacilLogo className="h-8 w-8 shrink-0" />
              <div className="flex flex-col">
                <span className="font-display text-[18px] leading-tight text-primary font-bold">
                  PayFácil
                </span>
                <span className="text-[11px] text-on-surface-variant font-medium">
                  Portal Empresas
                </span>
              </div>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden p-1 rounded-lg text-on-surface-variant hover:bg-surface-container-high"
              aria-label="Cerrar menú"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>

          <div className="px-4">
            <div className="p-2.5 rounded-lg bg-surface-container-high flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium text-on-surface-variant">RUT Comercio</span>
                <span className="h-2 w-2 rounded-full bg-secondary" />
              </div>
              <span className="text-[12px] font-mono text-on-surface font-semibold">
                {merchant.rut}
              </span>
              <span className="text-[12px] text-on-surface-variant truncate">
                {merchant.razonSocial}
              </span>
            </div>
          </div>

          <nav className="flex flex-col gap-1 px-4" aria-label="Menú principal">
            {sidebarItems.map((item) => {
              const isActive = currentRoute === item.route && !isLogoutModalOpen;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNavClick(item.route)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-[12px] transition-colors text-left w-full cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-primary text-on-primary font-semibold shadow-sm'
                      : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface font-semibold'
                  }`}
                >
                  <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="px-4 flex flex-col gap-2 pt-4">
          <div className="p-2.5 rounded-lg bg-surface-container flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-secondary" />
              <span className="text-[11px] text-secondary font-semibold">
                {isSprint2 ? 'Lector NFC Listo' : 'SII Conectado'}
              </span>
            </div>
            <span className="text-[11px] text-on-surface-variant font-mono">
              {isSprint2 ? 'v2.0.0' : 'v1.0.4'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenLogoutModal();
            }}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-[12px] font-semibold transition-colors w-full text-left cursor-pointer ${
              isLogoutModalOpen
                ? 'bg-error-container text-on-error-container'
                : 'text-on-surface-variant hover:bg-error-container hover:text-on-error-container'
            }`}
          >
            <span className="material-symbols-outlined text-[20px]">logout</span>
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* Main Layout Container */}
      <div className="lg:pl-64 print-only-container">
        <header className="fixed top-0 left-0 lg:left-64 right-0 h-16 bg-surface/85 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] z-40">
          <div className="h-16 w-full px-4 lg:px-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 rounded-lg bg-surface-container-low text-on-surface hover:bg-surface-container-high"
                aria-label="Abrir menú lateral"
              >
                <span className="material-symbols-outlined text-[20px]">menu</span>
              </button>
              <span className="hidden sm:inline-flex px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-[11px] font-semibold tracking-wide whitespace-nowrap shrink-0">
                {isSprint2 ? 'Sprint 2 (Cobro NFC & Comprobante)' : 'Sprint 1 (MVP de Acceso)'}
              </span>
              <div className="hidden xl:flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-[11px] font-medium whitespace-nowrap">
                <span className="h-2 w-2 rounded-full bg-secondary" />
                <span>Sesión Activa: {merchant.representanteLegal.split(' ').slice(0, 2).join(' ')}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden md:flex items-center gap-1 bg-surface-container-low px-2 py-1 rounded-lg overflow-x-auto max-w-[540px]">
                <span className="text-[11px] text-on-surface-variant hidden 2xl:inline whitespace-nowrap px-1">
                  Vista:
                </span>
                <nav className="flex items-center gap-1" aria-label="Selector rápido de pantallas">
                  {topPrototypeLinks.map((link) => {
                    const active =
                      link.route === 'modal-salir'
                        ? isLogoutModalOpen
                        : currentRoute === link.route && !isLogoutModalOpen;
                    return (
                      <button
                        key={link.route}
                        type="button"
                        onClick={() => {
                          if (link.route === 'modal-salir') {
                            onOpenLogoutModal();
                          } else {
                            onNavigate(link.route);
                          }
                        }}
                        className={`px-2 py-1 rounded text-[11px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-primary-container text-on-primary font-semibold'
                            : 'text-on-surface-variant hover:text-on-surface font-medium'
                        }`}
                      >
                        {link.label}
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="flex items-center gap-2 pl-2 shrink-0">
                <div className="text-right hidden sm:block">
                  <div className="text-[11px] text-on-surface font-semibold whitespace-nowrap">
                    {merchant.representanteLegal.split(' ').slice(0, 2).join(' ')}
                  </div>
                  <div className="text-[11px] text-on-surface-variant whitespace-nowrap">
                    Representante Legal
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-on-primary text-[18px]">
                    {isSprint2 ? 'contactless' : 'person'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="w-full pt-16 bg-surface min-h-screen">{children}</main>
      </div>
    </div>
  );
};
