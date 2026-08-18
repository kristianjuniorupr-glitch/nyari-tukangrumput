import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { History, Calendar, MapPin, CheckCircle2, Star, Eye, Repeat, FileText } from 'lucide-react';

interface CustomerHistoryProps {
  onSelectOrder: (orderId: string) => void;
  onReorder: () => void;
}

export const CustomerHistory: React.FC<CustomerHistoryProps> = ({ onSelectOrder, onReorder }) => {
  const { orders } = useApp();
  const [filter, setFilter] = useState<'all' | 'completed' | 'active'>('all');

  const filteredOrders = orders.filter(o => {
    if (filter === 'completed') return o.status === 'completed';
    if (filter === 'active') return o.status !== 'completed' && o.status !== 'cancelled';
    return true;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
            <History className="w-6 h-6 text-brand-600" /> Riwayat Transaksi Pemesanan
          </h1>
          <p className="text-slate-500 text-xs mt-1">Daftar riwayat perawatan halaman yang pernah Anda pesan</p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-xl border border-slate-200">
          {[
            { id: 'all', label: 'Semua' },
            { id: 'active', label: 'Aktif' },
            { id: 'completed', label: 'Selesai' }
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                filter === f.id ? 'bg-white text-slate-900 shadow' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredOrders.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 space-y-3">
            <span className="text-4xl">🌱</span>
            <h3 className="font-bold text-slate-800">Belum ada riwayat pesanan</h3>
            <p className="text-xs text-slate-500">Pesan tukang rumput sekarang untuk membuat halaman rumah Anda asri.</p>
            <button
              onClick={onReorder}
              className="bg-brand-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow"
            >
              Pesan Tukang Rumput Now
            </button>
          </div>
        ) : (
          filteredOrders.map((ord) => (
            <div
              key={ord.id}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-4"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-slate-900 text-sm">{ord.orderNumber}</span>
                  <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase ${
                    ord.status === 'completed' ? 'bg-emerald-100 text-emerald-800' :
                    ord.status === 'cancelled' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-900'
                  }`}>
                    {ord.status}
                  </span>
                </div>
                <span className="text-xs text-slate-400 font-medium">
                  {new Date(ord.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="text-slate-400 block">Layanan & Luas:</span>
                  <strong className="text-slate-800 text-sm font-bold">{ord.serviceCategoryName}</strong>
                  <p className="text-slate-500">{ord.areaSqm} m² ({ord.city})</p>
                </div>

                <div>
                  <span className="text-slate-400 block">Mitra Tukang:</span>
                  <strong className="text-slate-800 font-bold">{ord.partnerName || 'Mencari Mitra...'}</strong>
                  {ord.partnerRating && (
                    <div className="flex items-center text-amber-500 font-bold text-[11px]">
                      <Star className="w-3 h-3 fill-amber-400 mr-0.5" /> {ord.partnerRating}
                    </div>
                  )}
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-slate-400 block">Total Biaya:</span>
                  <strong className="text-brand-700 text-base font-extrabold">
                    Rp {ord.totalPrice.toLocaleString('id-ID')}
                  </strong>
                  <p className="text-[10px] text-slate-400 uppercase font-semibold">{ord.paymentMethod} • {ord.paymentStatus}</p>
                </div>
              </div>

              <div className="pt-2 flex justify-between items-center border-t border-slate-100">
                <button
                  onClick={() => onSelectOrder(ord.id)}
                  className="flex items-center gap-1.5 text-xs text-brand-700 font-bold hover:underline"
                >
                  <Eye className="w-4 h-4" /> Pantau / Rincian Pesanan
                </button>

                <button
                  onClick={onReorder}
                  className="flex items-center gap-1 text-xs bg-slate-900 hover:bg-slate-800 text-white font-bold px-3.5 py-2 rounded-xl shadow-sm"
                >
                  <Repeat className="w-3.5 h-3.5" /> Pesan Lagi
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
