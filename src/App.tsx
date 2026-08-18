import React, { useState, useEffect } from 'react';
import { useApp } from './context/AppContext';
import { RoleSwitcher } from './components/common/RoleSwitcher';
import { ToastNotification } from './components/common/ToastNotification';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CustomerHome } from './components/customer/CustomerHome';
import { BookingWizard } from './components/customer/BookingWizard';
import { OrderTracker } from './components/customer/OrderTracker';
import { CustomerHistory } from './components/customer/CustomerHistory';
import { PartnerDashboard } from './components/partner/PartnerDashboard';
import { PartnerEarnings } from './components/partner/PartnerEarnings';
import { PartnerOnboardingModal } from './components/partner/PartnerOnboardingModal';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { AdminVerifications } from './components/admin/AdminVerifications';
import { AdminTariffSettings } from './components/admin/AdminTariffSettings';
import { AdminDisputes } from './components/admin/AdminDisputes';

import { GoogleAuthModal } from './components/common/GoogleAuthModal';

export const AppContent: React.FC = () => {
  const { activeRole, activeOrderId, setActiveOrderId } = useApp();

  const [currentTab, setCurrentTab] = useState<string>('home');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [showPartnerRegisterModal, setShowPartnerRegisterModal] = useState<boolean>(false);
  const [showGoogleModal, setShowGoogleModal] = useState<boolean>(false);

  // Sync tab with activeRole automatically when user switches roles in top bar
  useEffect(() => {
    if (activeRole === 'customer') {
      setCurrentTab('home');
    } else if (activeRole === 'partner') {
      setCurrentTab('partner-dashboard');
    } else if (activeRole === 'admin') {
      setCurrentTab('admin-dashboard');
    }
  }, [activeRole]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-brand-500 selection:text-white">
      {/* Top Role Switcher Bar */}
      <RoleSwitcher />

      {/* Main Navbar */}
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        onOpenRegisterPartner={() => setShowPartnerRegisterModal(true)}
        onOpenGoogleModal={() => setShowGoogleModal(true)}
      />

      {/* Main View Area */}
      <main className="flex-1">
        {/* CUSTOMER TABS */}
        {activeRole === 'customer' && (
          <>
            {currentTab === 'home' && (
              <CustomerHome
                onStartBooking={() => setCurrentTab('booking')}
                onOpenPartnerRegister={() => setShowPartnerRegisterModal(true)}
              />
            )}

            {currentTab === 'booking' && (
              <BookingWizard
                onCompleteBooking={(newOrderId) => {
                  setSelectedOrderId(newOrderId);
                  setCurrentTab('tracker');
                }}
                onCancel={() => setCurrentTab('home')}
              />
            )}

            {currentTab === 'tracker' && (
              <OrderTracker
                orderId={selectedOrderId || activeOrderId || 'ord-102'}
                onBackToHome={() => setCurrentTab('home')}
              />
            )}

            {currentTab === 'history' && (
              <CustomerHistory
                onSelectOrder={(id) => {
                  setSelectedOrderId(id);
                  setCurrentTab('tracker');
                }}
                onReorder={() => setCurrentTab('booking')}
              />
            )}
          </>
        )}

        {/* PARTNER TABS */}
        {activeRole === 'partner' && (
          <>
            {currentTab === 'partner-dashboard' && <PartnerDashboard />}
            {currentTab === 'partner-earnings' && <PartnerEarnings />}
          </>
        )}

        {/* ADMIN TABS */}
        {activeRole === 'admin' && (
          <>
            {currentTab === 'admin-dashboard' && <AdminDashboard />}
            {currentTab === 'admin-verifications' && <AdminVerifications />}
            {currentTab === 'admin-tariff' && <AdminTariffSettings />}
            {currentTab === 'admin-disputes' && <AdminDisputes />}
          </>
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Toast Alerts */}
      <ToastNotification />

      {/* Partner Registration Modal */}
      {showPartnerRegisterModal && (
        <PartnerOnboardingModal onClose={() => setShowPartnerRegisterModal(false)} />
      )}

      {/* Google Auth Modal */}
      {showGoogleModal && (
        <GoogleAuthModal onClose={() => setShowGoogleModal(false)} />
      )}
    </div>
  );
};
