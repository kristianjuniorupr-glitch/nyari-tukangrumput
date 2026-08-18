import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  UserRole, 
  User,
  Order, 
  Partner, 
  ServiceCategory, 
  PlatformSettings, 
  Dispute,
  OrderStatus,
  PartnerStatus
} from '../types';
import { 
  INITIAL_SERVICES, 
  INITIAL_PARTNERS, 
  INITIAL_ORDERS, 
  INITIAL_SETTINGS, 
  INITIAL_DISPUTES 
} from '../data/mockData';
import confetti from 'canvas-confetti';

interface AppContextType {
  activeRole: UserRole;
  setActiveRole: (role: UserRole) => void;
  
  // Auth state
  currentUser: User | null;
  loginWithGoogle: (email: string, name?: string, avatar?: string, googleId?: string) => void;
  logout: () => void;

  // Data
  services: ServiceCategory[];
  partners: Partner[];
  orders: Order[];
  disputes: Dispute[];
  settings: PlatformSettings;

  // Active tracking
  activeOrderId: string | null;
  setActiveOrderId: (id: string | null) => void;

  // Actions
  createNewOrder: (data: Partial<Order>) => Order;
  advanceOrderStatus: (orderId: string, nextStatus: OrderStatus, extra?: { photoBeforeUrl?: string; photoAfterUrl?: string }) => void;
  cancelOrder: (orderId: string) => void;
  submitRating: (orderId: string, rating: number, reviewText: string, tags: string[]) => void;
  
  // Partner actions
  togglePartnerStatus: (partnerId: string) => void;
  registerPartner: (partnerData: Partial<Partner>) => void;
  acceptOrderAsPartner: (orderId: string, partnerId: string) => void;
  
  // Admin actions
  verifyPartner: (partnerId: string, approve: boolean) => void;
  updateSettings: (newSettings: PlatformSettings) => void;
  resolveDispute: (disputeId: string, action: 'resolved' | 'rejected', notes: string) => void;

  // Notification Toast state
  notification: { message: string; type: 'info' | 'success' | 'warning' } | null;
  showNotification: (message: string, type?: 'info' | 'success' | 'warning') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeRole, setActiveRoleState] = useState<UserRole>(() => {
    return (localStorage.getItem('nyari_role') as UserRole) || 'customer';
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('nyari_user');
    return saved ? JSON.parse(saved) : {
      id: 'cust-1',
      name: 'Bu Rina Hermawan',
      email: 'rina.hermawan@gmail.com',
      phone: '0813-2211-9988',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      role: 'customer',
      googleId: 'goog-109283741',
      isGoogleConnected: true,
      addresses: []
    };
  });

  const [services] = useState<ServiceCategory[]>(INITIAL_SERVICES);
  
  const [partners, setPartners] = useState<Partner[]>(() => {
    const saved = localStorage.getItem('nyari_partners');
    return saved ? JSON.parse(saved) : INITIAL_PARTNERS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('nyari_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [disputes, setDisputes] = useState<Dispute[]>(() => {
    const saved = localStorage.getItem('nyari_disputes');
    return saved ? JSON.parse(saved) : INITIAL_DISPUTES;
  });

  const [settings, setSettings] = useState<PlatformSettings>(() => {
    const saved = localStorage.getItem('nyari_settings');
    return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
  });

  const [activeOrderId, setActiveOrderId] = useState<string | null>(() => {
    const latestActive = orders.find(o => o.status !== 'completed' && o.status !== 'cancelled');
    return latestActive ? latestActive.id : null;
  });

  const [notification, setNotification] = useState<{ message: string; type: 'info' | 'success' | 'warning' } | null>(null);

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('nyari_role', activeRole);
  }, [activeRole]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('nyari_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('nyari_user');
    }
  }, [currentUser]);

  const loginWithGoogle = (email: string, name?: string, avatar?: string, googleId?: string) => {
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: name || email.split('@')[0],
      email: email,
      phone: '0812-3456-7890',
      avatar: avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(email)}`,
      role: activeRole,
      googleId: googleId || `goog-${Date.now()}`,
      isGoogleConnected: true,
      addresses: []
    };
    setCurrentUser(newUser);
    showNotification(`Berhasil masuk dengan akun Google: ${email}`, 'success');
  };

  const logout = () => {
    setCurrentUser(null);
    showNotification('Berhasil keluar akun Google.', 'info');
  };

  useEffect(() => {
    localStorage.setItem('nyari_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('nyari_partners', JSON.stringify(partners));
  }, [partners]);

  useEffect(() => {
    localStorage.setItem('nyari_disputes', JSON.stringify(disputes));
  }, [disputes]);

  useEffect(() => {
    localStorage.setItem('nyari_settings', JSON.stringify(settings));
  }, [settings]);

  const showNotification = (message: string, type: 'info' | 'success' | 'warning' = 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  const setActiveRole = (role: UserRole) => {
    setActiveRoleState(role);
    showNotification(`Beralih tampilan ke mode ${role.toUpperCase()}`, 'info');
  };

  // Create new Order (Customer)
  const createNewOrder = (data: Partial<Order>): Order => {
    const newId = `ord-${Date.now()}`;
    const orderNum = `TR-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(100 + Math.random() * 900)}`;
    
    const newOrder: Order = {
      id: newId,
      orderNumber: orderNum,
      customerId: 'cust-current',
      customerName: data.customerName || 'Bu Rina Hermawan',
      customerPhone: data.customerPhone || '0813-2211-9988',
      serviceCategoryId: data.serviceCategoryId || 'srv-1',
      serviceCategoryName: data.serviceCategoryName || 'Potong Rumput Halaman Kecil',
      areaSqm: data.areaSqm || 30,
      address: data.address || 'Jl. Permata Asri No. 42, Bandung',
      pinNotes: data.pinNotes || '',
      city: data.city || 'Bandung',
      scheduledType: data.scheduledType || 'now',
      scheduledTime: data.scheduledTime,
      basePrice: data.basePrice || 50000,
      areaPrice: data.areaPrice || 30000,
      serviceFee: data.serviceFee || settings.serviceFee,
      discountAmount: data.discountAmount || 0,
      totalPrice: data.totalPrice || 85000,
      platformCommission: Math.round((data.totalPrice || 85000) * (settings.platformCommissionPercent / 100)),
      partnerPayout: Math.round((data.totalPrice || 85000) * (1 - settings.platformCommissionPercent / 100)),
      promoCode: data.promoCode,
      paymentMethod: data.paymentMethod || 'gopay',
      paymentStatus: data.paymentMethod === 'cash' ? 'pending' : 'paid',
      status: 'matching',
      createdAt: new Date().toISOString(),
    };

    setOrders(prev => [newOrder, ...prev]);
    setActiveOrderId(newId);
    showNotification(`Pesanan ${orderNum} berhasil dibuat! Mencari mitra terdekat...`, 'success');

    // Auto simulate matching after 4 seconds (Pak Dedi accepts automatically if online)
    setTimeout(() => {
      setOrders(prev => prev.map(o => {
        if (o.id === newId && o.status === 'matching') {
          return {
            ...o,
            status: 'accepted',
            partnerId: 'part-1',
            partnerName: 'Pak Dedi Kurniawan',
            partnerPhone: '0812-8899-7711',
            partnerPhoto: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=400&q=80',
            partnerRating: 4.9
          };
        }
        return o;
      }));
      showNotification('Mitra ditemukan! Pak Dedi Kurniawan telah menerima pesanan Anda.', 'success');
    }, 4000);

    return newOrder;
  };

  // Advance Order Status
  const advanceOrderStatus = (
    orderId: string, 
    nextStatus: OrderStatus, 
    extra?: { photoBeforeUrl?: string; photoAfterUrl?: string }
  ) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        const updated: Order = {
          ...o,
          status: nextStatus,
          ...(extra?.photoBeforeUrl ? { photoBeforeUrl: extra.photoBeforeUrl } : {}),
          ...(extra?.photoAfterUrl ? { photoAfterUrl: extra.photoAfterUrl } : {}),
          ...(nextStatus === 'completed' ? { completedAt: new Date().toISOString() } : {})
        };
        return updated;
      }
      return o;
    }));

    if (nextStatus === 'completed') {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
      showNotification('Pekerjaan telah selesai diselesaikan!', 'success');
    } else {
      showNotification(`Status pesanan diperbarui menjadi: ${nextStatus.toUpperCase()}`, 'info');
    }
  };

  // Cancel order
  const cancelOrder = (orderId: string) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: 'cancelled' } : o));
    if (activeOrderId === orderId) setActiveOrderId(null);
    showNotification('Pesanan berhasil dibatalkan.', 'warning');
  };

  // Submit Rating
  const submitRating = (orderId: string, rating: number, reviewText: string, tags: string[]) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return {
          ...o,
          rating,
          reviewText,
          ratingTags: tags
        };
      }
      return o;
    }));
    showNotification('Terima kasih atas ulasan dan penilaian Anda!', 'success');
  };

  // Partner Online status toggle
  const togglePartnerStatus = (partnerId: string) => {
    setPartners(prev => prev.map(p => {
      if (p.id === partnerId) {
        const newStatus: PartnerStatus = p.status === 'online' ? 'offline' : 'online';
        showNotification(`Status Pak Dedi diubah menjadi ${newStatus.toUpperCase()}`, 'info');
        return { ...p, status: newStatus };
      }
      return p;
    }));
  };

  // Partner Accept Order
  const acceptOrderAsPartner = (orderId: string, partnerId: string) => {
    const partner = partners.find(p => p.id === partnerId);
    if (!partner) return;

    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return {
          ...o,
          status: 'accepted',
          partnerId: partner.id,
          partnerName: partner.name,
          partnerPhone: partner.phone,
          partnerPhoto: partner.photoUrl,
          partnerRating: partner.rating
        };
      }
      return o;
    }));
    showNotification(`Pesanan berhasil diterima! Segera meluncur ke lokasi.`, 'success');
  };

  // Partner Registration
  const registerPartner = (partnerData: Partial<Partner>) => {
    const newPartner: Partner = {
      id: `part-${Date.now()}`,
      name: partnerData.name || 'Mitra Baru',
      phone: partnerData.phone || '0812-0000-1111',
      photoUrl: partnerData.photoUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80',
      ktpUrl: partnerData.ktpUrl || 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=600&q=80',
      rating: 5.0,
      reviewCount: 0,
      status: 'offline',
      verificationStatus: 'pending',
      radiusKm: partnerData.radiusKm || 5.0,
      completedJobs: 0,
      equipmentInfo: partnerData.equipmentInfo || ['Mesin Potong Manual'],
      joinedDate: 'Hari ini',
      locationName: partnerData.locationName || 'Kota Bandung'
    };

    setPartners(prev => [newPartner, ...prev]);
    showNotification('Pendaftaran mitra berhasil dikirim! Menunggu verifikasi Admin.', 'success');
  };

  // Admin: Verify Partner
  const verifyPartner = (partnerId: string, approve: boolean) => {
    setPartners(prev => prev.map(p => {
      if (p.id === partnerId) {
        return { ...p, verificationStatus: approve ? 'verified' : 'rejected' };
      }
      return p;
    }));
    showNotification(`Status pendaftaran mitra telah di-${approve ? 'Setujui' : 'Tolak'}`, approve ? 'success' : 'warning');
  };

  // Admin: Update settings
  const updateSettings = (newSettings: PlatformSettings) => {
    setSettings(newSettings);
    showNotification('Pengaturan tarif dasar & komisi platform berhasil diperbarui!', 'success');
  };

  // Admin: Resolve Dispute
  const resolveDispute = (disputeId: string, action: 'resolved' | 'rejected', notes: string) => {
    setDisputes(prev => prev.map(d => {
      if (d.id === disputeId) {
        return {
          ...d,
          status: action,
          resolutionNotes: notes
        };
      }
      return d;
    }));
    showNotification(`Dispute ${disputeId} telah diselesaikan (${action.toUpperCase()}).`, 'success');
  };

  return (
    <AppContext.Provider value={{
      activeRole,
      setActiveRole,
      currentUser,
      loginWithGoogle,
      logout,
      services,
      partners,
      orders,
      disputes,
      settings,
      activeOrderId,
      setActiveOrderId,
      createNewOrder,
      advanceOrderStatus,
      cancelOrder,
      submitRating,
      togglePartnerStatus,
      registerPartner,
      acceptOrderAsPartner,
      verifyPartner,
      updateSettings,
      resolveDispute,
      notification,
      showNotification
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
