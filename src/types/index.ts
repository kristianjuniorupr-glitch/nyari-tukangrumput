export type UserRole = 'customer' | 'partner' | 'admin';

export type PartnerStatus = 'offline' | 'online' | 'busy';

export type PartnerVerificationStatus = 'pending' | 'verified' | 'rejected';

export interface User {
  id: string;
  name: string;
  phone: string;
  email: string;
  avatar: string;
  role: UserRole;
  googleId?: string;
  isGoogleConnected?: boolean;
  addresses: Address[];
}

export interface Address {
  id: string;
  label: string; // Rumah, Kantor, Ortu
  fullAddress: string;
  notes?: string;
  isDefault?: boolean;
}

export interface Partner {
  id: string;
  name: string;
  phone: string;
  email?: string;
  googleId?: string;
  isGoogleConnected?: boolean;
  photoUrl: string;
  ktpUrl?: string;
  rating: number;
  reviewCount: number;
  status: PartnerStatus;
  verificationStatus: PartnerVerificationStatus;
  radiusKm: number;
  completedJobs: number;
  equipmentInfo: string[];
  joinedDate: string;
  locationName: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  description: string;
  minArea: number; // in m²
  maxArea: number; // in m²
  basePrice: number; // IDR
  pricePerSqm: number; // IDR per m²
  estimatedDurationMinutes: number;
  iconName: string;
  popular?: boolean;
}

export type OrderStatus =
  | 'matching'
  | 'accepted'
  | 'heading'
  | 'arrived'
  | 'working'
  | 'completed'
  | 'cancelled';

export type PaymentMethod = 'gopay' | 'ovo' | 'dana' | 'bank_bca' | 'cash';

export type PaymentStatus = 'pending' | 'paid' | 'refunded';

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  
  partnerId?: string;
  partnerName?: string;
  partnerPhone?: string;
  partnerPhoto?: string;
  partnerRating?: number;

  serviceCategoryId: string;
  serviceCategoryName: string;
  areaSqm: number;
  
  address: string;
  pinNotes?: string;
  city: string;

  scheduledType: 'now' | 'scheduled';
  scheduledTime?: string;

  basePrice: number;
  areaPrice: number;
  serviceFee: number;
  discountAmount: number;
  totalPrice: number;
  platformCommission: number;
  partnerPayout: number;

  promoCode?: string;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  
  status: OrderStatus;
  
  photoBeforeUrl?: string;
  photoAfterUrl?: string;

  createdAt: string;
  completedAt?: string;

  rating?: number;
  reviewText?: string;
  ratingTags?: string[];
}

export interface Dispute {
  id: string;
  orderId: string;
  orderNumber: string;
  customerName: string;
  partnerName: string;
  reason: string;
  status: 'open' | 'resolved' | 'rejected';
  createdAt: string;
  resolutionNotes?: string;
  refundAmount?: number;
}

export interface PlatformSettings {
  basePricePerSqm: number;
  platformCommissionPercent: number;
  serviceFee: number;
  activeCities: string[];
}
