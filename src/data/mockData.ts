import { ServiceCategory, Partner, Order, PlatformSettings, Dispute } from '../types';

export const INITIAL_SERVICES: ServiceCategory[] = [
  {
    id: 'srv-1',
    name: 'Potong Rumput Halaman Kecil',
    description: 'Pembersihan dan pemotongan rumput rapi untuk halaman depan/belakang luas di bawah 50 m².',
    minArea: 10,
    maxArea: 50,
    basePrice: 50000,
    pricePerSqm: 1000,
    estimatedDurationMinutes: 45,
    iconName: 'Scissors',
    popular: true
  },
  {
    id: 'srv-2',
    name: 'Potong Rumput Halaman Sedang',
    description: 'Perataan rumput liar dan pembersihan sisa potongan untuk area 50 - 150 m².',
    minArea: 50,
    maxArea: 150,
    basePrice: 90000,
    pricePerSqm: 800,
    estimatedDurationMinutes: 90,
    iconName: 'Sparkles',
    popular: true
  },
  {
    id: 'srv-3',
    name: 'Potong Rumput Halaman Besar',
    description: 'Perawatan halaman luas / perkebunan mini (> 150 m²) menggunakan mesin potong dorong & gendong.',
    minArea: 150,
    maxArea: 500,
    basePrice: 180000,
    pricePerSqm: 600,
    estimatedDurationMinutes: 180,
    iconName: 'TreeSprout'
  },
  {
    id: 'srv-4',
    name: 'Rapikan Taman & Bersihkan Gulma',
    description: 'Pencabutan gulma liar, pemangkasan ranting semak, dan penataan ulang tanaman hias.',
    minArea: 20,
    maxArea: 200,
    basePrice: 75000,
    pricePerSqm: 900,
    estimatedDurationMinutes: 120,
    iconName: 'Flower2'
  }
];

export const INITIAL_PARTNERS: Partner[] = [
  {
    id: 'part-1',
    name: 'Pak Dedi Kurniawan',
    phone: '0812-8899-7711',
    photoUrl: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=400&q=80',
    ktpUrl: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    reviewCount: 142,
    status: 'online',
    verificationStatus: 'verified',
    radiusKm: 7.5,
    completedJobs: 184,
    equipmentInfo: ['Mesin Gendong Stihl', 'Gunting Rumput Ranting', 'Sapu Lidi Heavy Duty', 'Kantung Sampah Organik'],
    joinedDate: '12 Jan 2025',
    locationName: 'Bandung Selatan (2.3 km dari Anda)'
  },
  {
    id: 'part-2',
    name: 'Pak Sugeng Widodo',
    phone: '0857-1122-3344',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    ktpUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
    rating: 4.8,
    reviewCount: 98,
    status: 'online',
    verificationStatus: 'verified',
    radiusKm: 5.0,
    completedJobs: 110,
    equipmentInfo: ['Mesin Potong Dorong', 'Gunting Ranting'],
    joinedDate: '05 Mar 2025',
    locationName: 'Bandung Tengah (4.1 km dari Anda)'
  },
  {
    id: 'part-3',
    name: 'Bambang Triyono',
    phone: '0878-9900-1122',
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    ktpUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
    rating: 4.7,
    reviewCount: 45,
    status: 'offline',
    verificationStatus: 'pending',
    radiusKm: 10.0,
    completedJobs: 48,
    equipmentInfo: ['Mesin Potong Listrik', 'Cangkul Kecil'],
    joinedDate: '16 Aug 2026',
    locationName: 'Cimahi (6.8 km)'
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-101',
    orderNumber: 'TR-20260818-001',
    customerId: 'cust-1',
    customerName: 'Bu Rina Hermawan',
    customerPhone: '0813-2211-9988',
    partnerId: 'part-1',
    partnerName: 'Pak Dedi Kurniawan',
    partnerPhone: '0812-8899-7711',
    partnerPhoto: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=400&q=80',
    partnerRating: 4.9,
    serviceCategoryId: 'srv-2',
    serviceCategoryName: 'Potong Rumput Halaman Sedang',
    areaSqm: 75,
    address: 'Jl. Permata Asri No. 42, Perumahan Batununggal, Bandung',
    pinNotes: 'Pagar warna hitam, ada pohon mangga di halaman depan',
    city: 'Bandung',
    scheduledType: 'now',
    basePrice: 90000,
    areaPrice: 60000,
    serviceFee: 5000,
    discountAmount: 15000,
    totalPrice: 140000,
    platformCommission: 21000,
    partnerPayout: 119000,
    promoCode: 'BERSIH50',
    paymentMethod: 'gopay',
    paymentStatus: 'paid',
    status: 'completed',
    photoBeforeUrl: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=600&q=80',
    photoAfterUrl: 'https://images.unsplash.com/photo-1592417817098-8f3d6ef23a8d?auto=format&fit=crop&w=600&q=80',
    createdAt: '2026-08-18T10:30:00Z',
    completedAt: '2026-08-18T12:15:00Z',
    rating: 5,
    reviewText: 'Pak Dedi sangat rapi dan teliti! Rumput liar di sudut pagar juga dibersihkan sampai bersih. Hasil sangat memuaskan.',
    ratingTags: ['Hasil Rapi', 'Tepat Waktu', 'Ramah & Sopan']
  },
  {
    id: 'ord-102',
    orderNumber: 'TR-20260818-002',
    customerId: 'cust-2',
    customerName: 'Pak Hendra Setiawan',
    customerPhone: '0811-4455-6677',
    partnerId: 'part-1',
    partnerName: 'Pak Dedi Kurniawan',
    partnerPhone: '0812-8899-7711',
    partnerPhoto: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=400&q=80',
    partnerRating: 4.9,
    serviceCategoryId: 'srv-1',
    serviceCategoryName: 'Potong Rumput Halaman Kecil',
    areaSqm: 35,
    address: 'Komp. Buana Indah Blok C3 No. 12, Buahbatu, Bandung',
    pinNotes: 'Dekat pos satpam utama',
    city: 'Bandung',
    scheduledType: 'now',
    basePrice: 50000,
    areaPrice: 35000,
    serviceFee: 5000,
    discountAmount: 0,
    totalPrice: 90000,
    platformCommission: 13500,
    partnerPayout: 76500,
    paymentMethod: 'bank_bca',
    paymentStatus: 'paid',
    status: 'working',
    photoBeforeUrl: 'https://images.unsplash.com/photo-1584467735815-f778f274e296?auto=format&fit=crop&w=600&q=80',
    createdAt: '2026-08-18T13:00:00Z'
  }
];

export const INITIAL_DISPUTES: Dispute[] = [
  {
    id: 'disp-1',
    orderId: 'ord-099',
    orderNumber: 'TR-20260817-088',
    customerName: 'Ibu Maya Larasati',
    partnerName: 'Pak Sugeng Widodo',
    reason: 'Sisa rumput potongan belum dimasukkan ke kantong sampah dan ditinggal di pinggir selokan.',
    status: 'open',
    createdAt: '2026-08-17T16:20:00Z'
  }
];

export const INITIAL_SETTINGS: PlatformSettings = {
  basePricePerSqm: 1000,
  platformCommissionPercent: 15,
  serviceFee: 5000,
  activeCities: ['Bandung', 'Jakarta Selatan', 'Jakarta Barat', 'Tangerang', 'Surabaya', 'Medan']
};
