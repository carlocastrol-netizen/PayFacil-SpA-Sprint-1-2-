import React from 'react';
import { ViewRoute } from '../types/payfacil';
import { PayFacilLogo } from './PayFacilLogo';

interface PublicShellProps {
  currentRoute: ViewRoute;
  onNavigate: (route: ViewRoute) => void;
  children: React.ReactNode;
}

export const PublicShell: React.FC<PublicShellProps> = ({
  currentRoute,
  onNavigate,
  children,
}) => {
  const navItems: { route: ViewRoute; label: string }[] = [
    { route: 'login', label: 'Login' },
    { route: 'registro', label: 'Registro' },
    { route: 'registro-enviado', label: 'Pendiente' },
    { route: 'panel-principal', label: 'Panel' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-surface font-sans text-on-surface">
      <header className="fixed top-0 w-full z-50 bg-surface/85 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
        <div className="h-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('login')}
            className="flex items-center gap-3 text-left focus-visible:outline-2 focus-visible:outline-primary rounded-lg"
          >
            <PayFacilLogo className="h-8 w-8 shrink-0" />
            <div className="flex flex-col">
              <span className="font-display text-[18px] leading-tight text-primary font-bold whitespace-nowrap">
                PayFácil SpA
              </span>
              <span className="text-[11px] font-medium text-on-surface-variant whitespace-nowrap">
                Fintech para Pymes Chilenas
              </span>
            </div>
            <span className="hidden sm:inline-flex px-2.5 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-[11px] font-semibold whitespace-nowrap shrink-0">
              Sprint 1 (MVP de Acceso)
            </span>
          </button>

          <div className="flex items-center gap-3 sm:gap-4">
            <div className="flex items-center gap-1.5 bg-surface-container-low px-2 py-1 rounded-lg">
              <span className="hidden lg:inline text-[11px] font-medium text-on-surface-variant whitespace-nowrap">
                Selector Vistas:
              </span>
              <nav className="flex items-center gap-1" aria-label="Navegación de vistas">
                {navItems.map((item) => {
                  const isActive = currentRoute === item.route;
                  return (
                    <button
                      key={item.route}
                      type="button"
                      onClick={() => onNavigate(item.route)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`px-2.5 py-1 rounded text-[11px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-primary text-on-primary font-semibold'
                          : 'text-on-surface-variant hover:text-on-surface font-medium'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            </div>
            <div className="hidden sm:flex w-8 h-8 rounded-full bg-primary items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-on-primary text-[18px]">person</span>
            </div>
          </div>
        </div>
      </header>

      <main className="w-full pt-16 flex-1 bg-surface">{children}</main>

      <footer className="w-full bg-surface-container-low py-10 mt-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-4 text-on-surface-variant text-[12px]">
          <div className="flex items-center gap-3">
            <PayFacilLogo className="h-6 w-6 opacity-85 shrink-0" />
            <p>
              © 2026 PayFácil SpA. Plataforma Transaccional y Emisión Boleta Electrónica SII. Santiago de Chile.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-[11px] font-medium">
            <span>Soporte Mesa Pymes: 600 800 2020</span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-secondary" />
              Servicios Transbank y SII Operativos
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
