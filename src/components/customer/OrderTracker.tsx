import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Sparkles, 
  MapPin, 
  Phone, 
  MessageCircle, 
  CheckCircle2, 
  Clock, 
  Star, 
  ShieldCheck, 
  XCircle, 
  FileText,
  AlertTriangle,
  Play,
  Share2
} from 'lucide-react';
import { OrderStatus } from '../../types';
import { RatingModal } from './RatingModal';

interface OrderTrackerProps {
  orderId: string;
  onBackToHome: () => void;
}

export const OrderTracker: React.FC<OrderTrackerProps> = ({ orderId, onBackToHome }) => {
  const { orders, advanceOrderStatus, cancelOrder, activeRole } = useApp();
  const [showRatingModal, setShowRatingModal] = useState<boolean>(false);
  const [showReceiptModal, setShowReceiptModal] = useState<boolean>(false);

  const order = orders.find(o => o.id === orderId) || orders[0];

  if (!order) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-4">
        <p className="text-slate-500">Pesanan tidak ditemukan.</p>
        <button onClick={onBackToHome} className="bg-brand-600 text-white font-bold px-4 py-2 rounded-xl text-sm">
          Kembali ke Beranda
        </button>
      </div>
    );
  }

  const stepsList: { status: OrderStatus; label: string; desc: string }[] = [
    { status: 'matching', label: '1. Mencari Mitra', desc: 'Sistem mencocokkan mitra terdekat' },
    { status: 'accepted', label: '2. Diterima', desc: 'Mitra menerima & konfirmasi' },
    { status: 'heading', label: '3. Menuju Lokasi', desc: 'Mitra dalam perjalanan ke rumah' },
    { status: 'arrived', label: '4. Tiba di Lokasi', desc: 'Mitra menyiapkan peralatan' },
    { status: 'working', label: '5. Dikerjakan', desc: 'Proses pemotongan & pembersihan' },
    { status: 'completed', label: '6. Selesai', desc: 'Pekerjaan rapi & pembayaran' }
  ];

  const getStepIndex = (st: OrderStatus) => {
    const map: Record<OrderStatus, number> = {
      matching: 0,
      accepted: 1,
      heading: 2,
      arrived: 3,
      working: 4,
      completed: 5,
      cancelled: -1
    };
    return map[st];
  };

  const currentStepIdx = getStepIndex(order.status);

  // Simulation handler for Next Status
  const getNextStatus = (current: OrderStatus): OrderStatus | null => {
    switch (current) {
      case 'matching': return 'accepted';
      case 'accepted': return 'heading';
      case 'heading': return 'arrived';
      case 'arrived': return 'working';
      case 'working': return 'completed';
      default: return null;
    }
  };

  const handleSimulateNextStep = () => {
    const next = getNextStatus(order.status);
    if (next) {
      advanceOrderStatus(order.id, next, {
        photoBeforeUrl: next === 'working' ? 'https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=600&q=80' : undefined,
        photoAfterUrl: next === 'completed' ? 'https://images.unsplash.com/photo-1592417817098-8f3d6ef23a8d?auto=format&fit=crop&w=600&q=80' : undefined
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      
      {/* Header Info */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-slate-900 text-lg sm:text-xl">Pesanan #{order.orderNumber}</span>
            <span className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase ${
              order.status === 'completed' ? 'bg-emerald-100 text-emerald-800' :
              order.status === 'cancelled' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-900 animate-pulse'
            }`}>
              {order.status}
            </span>
          </div>
          <p className="text-slate-500 text-xs mt-1">Dibuat pada {new Date(order.createdAt).toLocaleString('id-ID')}</p>
        </div>

        <div className="flex items-center gap-2">
          {/* Developer Quick Simulation Button */}
          {order.status !== 'completed' && order.status !== 'cancelled' && (
            <button
              onClick={handleSimulateNextStep}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3.5 py-2 rounded-xl transition-all shadow flex items-center gap-1.5"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>Simulasi Progres Berikutnya</span>
            </button>
          )}

          <button
            onClick={onBackToHome}
            className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-3 py-2 rounded-xl transition-colors"
          >
            Kembali
          </button>
        </div>
      </div>

      {/* MATCHING RADAR ANIMATION CARD */}
      {order.status === 'matching' && (
        <div className="bg-gradient-to-b from-slate-900 to-slate-950 text-white rounded-3xl p-8 text-center space-y-6 relative overflow-hidden shadow-2xl border border-slate-800">
          <div className="flex justify-center py-6">
            <div className="w-24 h-24 rounded-full bg-brand-600/30 flex items-center justify-center radar-glow relative">
              <div className="w-16 h-16 rounded-full bg-brand-500 flex items-center justify-center text-white text-2xl shadow-lg">
                🌱
              </div>
            </div>
          </div>

          <div className="space-y-2 max-w-md mx-auto">
            <h3 className="text-2xl font-extrabold text-emerald-400">Mencari Mitra Tukang Rumput Terdekat...</h3>
            <p className="text-slate-300 text-xs leading-relaxed">
              Sistem kami sedang menyiarkan pesanan Anda ke mitra terverifikasi di area <strong>{order.city}</strong> dalam radius 5 km.
            </p>
          </div>

          <div className="pt-2 flex justify-center">
            <button
              onClick={() => cancelOrder(order.id)}
              className="text-xs text-rose-400 hover:text-rose-300 font-semibold flex items-center gap-1 bg-rose-950/40 px-4 py-2 rounded-xl border border-rose-900"
            >
              <XCircle className="w-4 h-4" /> Batal Pesanan
            </button>
          </div>
        </div>
      )}

      {/* ORDER STATUS PROGRESS TIMELINE */}
      {order.status !== 'matching' && order.status !== 'cancelled' && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
          <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
            <Clock className="w-4 h-4 text-brand-600" /> Pelacakan Progres Status Pekerjaan Real-Time
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {stepsList.map((st, index) => {
              const isCurrent = order.status === st.status;
              const isPast = currentStepIdx >= index;

              return (
                <div
                  key={st.status}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    isCurrent
                      ? 'bg-brand-600 text-white border-brand-600 shadow-md font-bold ring-2 ring-brand-300'
                      : isPast
                      ? 'bg-brand-50 text-brand-900 border-brand-200'
                      : 'bg-slate-50 text-slate-400 border-slate-200 opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-extrabold uppercase">{st.label}</span>
                    {isPast && <CheckCircle2 className={`w-3.5 h-3.5 ${isCurrent ? 'text-white' : 'text-brand-600'}`} />}
                  </div>
                  <p className={`text-[10px] ${isCurrent ? 'text-emerald-100' : 'text-slate-500'}`}>{st.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* PARTNER ASSIGNED CARD */}
      {order.partnerId && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-4">
              <img
                src={order.partnerPhoto || 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&w=400&q=80'}
                alt={order.partnerName}
                className="w-16 h-16 rounded-full object-cover ring-4 ring-brand-100 shadow"
              />
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-extrabold text-slate-900 text-base">{order.partnerName}</h3>
                  <span className="bg-brand-100 text-brand-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-brand-300">
                    MITRA TERVERIFIKASI
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                  <span className="flex items-center text-amber-500 font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400 mr-1" /> {order.partnerRating || 4.9} / 5.0
                  </span>
                  <span>• Telp: {order.partnerPhone}</span>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Call */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <a
                href={`https://wa.me/${order.partnerPhone?.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-all shadow"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Hubungi via WA</span>
              </a>
            </div>
          </div>

          {/* Photo Proof Gallery (Before / After) */}
          {(order.photoBeforeUrl || order.photoAfterUrl) && (
            <div className="space-y-3 pt-2">
              <h4 className="font-bold text-xs text-slate-700 uppercase tracking-wider">Dokumentasi Pekerjaan Mitra</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {order.photoBeforeUrl && (
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                      Foto Sebelum Pemotongan
                    </span>
                    <img
                      src={order.photoBeforeUrl}
                      alt="Sebelum"
                      className="rounded-xl h-44 w-full object-cover border border-slate-200"
                    />
                  </div>
                )}
                {order.photoAfterUrl && (
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      Foto Sesudah (Hasil Rapi)
                    </span>
                    <img
                      src={order.photoAfterUrl}
                      alt="Sesudah"
                      className="rounded-xl h-44 w-full object-cover border border-emerald-500 ring-2 ring-emerald-200"
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* COMPLETED ACTIONS */}
          {order.status === 'completed' && (
            <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-200 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 font-bold">
                  ✓
                </div>
                <div>
                  <h4 className="font-bold text-emerald-950 text-base">Pekerjaan Selesai dengan Sempurna!</h4>
                  <p className="text-emerald-800 text-xs">
                    Halaman rumah Anda kini telah bersih dan rapi. Terima kasih telah mempercayai Nyari Tukang Rumput.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {!order.rating ? (
                  <button
                    onClick={() => setShowRatingModal(true)}
                    className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-xs px-5 py-2.5 rounded-xl transition-all shadow"
                  >
                    <Star className="w-4 h-4 fill-white" />
                    <span>Beri Rating & Ulasan Pak Dedi</span>
                  </button>
                ) : (
                  <div className="bg-white p-3 rounded-xl border border-emerald-200 text-xs space-y-1">
                    <div className="flex items-center gap-1 font-bold text-amber-600">
                      <span>Ulasan Anda:</span>
                      {[...Array(order.rating)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                      ))}
                    </div>
                    {order.reviewText && <p className="text-slate-600 italic">"{order.reviewText}"</p>}
                  </div>
                )}

                <button
                  onClick={() => setShowReceiptModal(true)}
                  className="flex items-center gap-1.5 bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs px-4 py-2.5 rounded-xl border border-slate-300 transition-colors shadow-sm"
                >
                  <FileText className="w-4 h-4 text-slate-600" />
                  <span>Lihat Invoice / Bukti Bayar</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* RATING MODAL */}
      {showRatingModal && (
        <RatingModal
          orderId={order.id}
          partnerName={order.partnerName || 'Pak Dedi Kurniawan'}
          onClose={() => setShowRatingModal(false)}
        />
      )}

      {/* RECEIPT MODAL */}
      {showReceiptModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full border border-slate-200 shadow-2xl space-y-6">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-base">Invoice Transaksi Digital</h3>
              <button onClick={() => setShowReceiptModal(false)} className="text-slate-400 hover:text-slate-700 font-bold">✕</button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="bg-slate-50 p-4 rounded-xl space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">No Invoice:</span>
                  <strong className="text-slate-900">{order.orderNumber}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Pelanggan:</span>
                  <strong>{order.customerName}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Mitra Penyedia Jasa:</span>
                  <strong>{order.partnerName}</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Tanggal:</span>
                  <span>{new Date(order.createdAt).toLocaleDateString('id-ID')}</span>
                </div>
              </div>

              <div className="space-y-2 border-t border-slate-200 pt-3">
                <div className="flex justify-between">
                  <span>{order.serviceCategoryName} ({order.areaSqm} m²):</span>
                  <span>Rp {(order.basePrice + order.areaPrice).toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Biaya Layanan Platform:</span>
                  <span>Rp {order.serviceFee.toLocaleString('id-ID')}</span>
                </div>
                {order.discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>Diskon Promo ({order.promoCode}):</span>
                    <span>- Rp {order.discountAmount.toLocaleString('id-ID')}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-extrabold text-slate-900 border-t border-slate-200 pt-2">
                  <span>Total Biaya Terbayar:</span>
                  <span className="text-brand-700">Rp {order.totalPrice.toLocaleString('id-ID')}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                alert('Invoice berhasil diunduh dalam format PDF!');
                setShowReceiptModal(false);
              }}
              className="w-full bg-slate-900 text-white font-bold py-3 rounded-xl text-xs"
            >
              Unduh Invoice PDF
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
