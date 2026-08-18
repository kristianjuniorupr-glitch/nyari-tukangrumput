import React from 'react';
import { useApp } from '../../context/AppContext';
import { 
  ShieldCheck, 
  TrendingUp, 
  Users, 
  ShoppingBag, 
  CheckCircle2, 
  AlertTriangle, 
  DollarSign, 
  Settings2,
  Clock
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { orders, partners, disputes, settings } = useApp();

  const totalCompletedOrders = orders.filter(o => o.status === 'completed');
  const totalGrossRevenue = totalCompletedOrders.reduce((sum, o) => sum + o.totalPrice, 0);
  const totalPlatformCommission = totalCompletedOrders.reduce((sum, o) => sum + o.platformCommission, 0);
  const verifiedPartnerCount = partners.filter(p => p.verificationStatus === 'verified').length;
  const pendingVerificationsCount = partners.filter(p => p.verificationStatus === 'pending').length;
  const openDisputesCount = disputes.filter(d => d.status === 'open').length;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-black text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-brand-600" /> Dashboard Kontrol Operasional Admin
            </h1>
            <p className="text-slate-500 text-xs mt-1 font-medium">Pengelolaan terpusat transaksi, verifikasi mitra, tarif, dan penyelesaian dispute</p>
          </div>
          <span className="bg-slate-950 text-white text-xs font-black px-3.5 py-2 rounded-2xl shadow-sm">
            Sistem Operational 99.9% Uptime
          </span>
        </div>
      </div>

      {/* KPI STAT CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3 hover:shadow-md transition-all">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Pendapatan Komisi Admin</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <strong className="text-2xl font-black text-brand-700 block">
            Rp {totalPlatformCommission.toLocaleString('id-ID')}
          </strong>
          <p className="text-[11px] text-emerald-600 font-bold flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> +14.5% minggu ini
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3 hover:shadow-md transition-all">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Transaksi Selesai</span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <strong className="text-2xl font-black text-slate-900 block">
            {totalCompletedOrders.length} Pesanan
          </strong>
          <p className="text-[11px] text-emerald-600 font-extrabold">92% Completion Rate</p>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3 hover:shadow-md transition-all">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Mitra Terverifikasi</span>
            <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <strong className="text-2xl font-black text-slate-900 block">
            {verifiedPartnerCount} Mitra
          </strong>
          {pendingVerificationsCount > 0 ? (
            <p className="text-[11px] text-amber-600 font-extrabold">
              {pendingVerificationsCount} Antrean Verifikasi Baru
            </p>
          ) : (
            <p className="text-[11px] text-slate-500 font-medium">Semua Mitra Terverifikasi</p>
          )}
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-3 hover:shadow-md transition-all">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">Tiket Dispute Aktif</span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <strong className="text-2xl font-black text-amber-700 block">
            {openDisputesCount} Tiket
          </strong>
          <p className="text-[11px] text-slate-500 font-medium">Memerlukan penanganan admin</p>
        </div>

      </div>

      {/* MONITORING TRANSAKSI REAL TIME */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
        <div className="flex justify-between items-center border-b border-slate-100 pb-4">
          <h3 className="font-extrabold text-slate-900 text-base flex items-center gap-2">
            <Clock className="w-4 h-4 text-brand-600" /> Monitoring Transaksi Platform Real-Time
          </h3>
          <span className="text-xs text-slate-400 font-extrabold">Total {orders.length} Transaksi Tercatat</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-500 uppercase font-extrabold text-[10px]">
              <tr>
                <th className="p-3.5">No Order</th>
                <th className="p-3.5">Pelanggan</th>
                <th className="p-3.5">Mitra Tukang</th>
                <th className="p-3.5">Layanan & Luas</th>
                <th className="p-3.5">Total Biaya</th>
                <th className="p-3.5">Komisi Admin</th>
                <th className="p-3.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {orders.map((ord) => (
                <tr key={ord.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="p-3.5 font-bold text-slate-900">{ord.orderNumber}</td>
                  <td className="p-3.5">
                    <p className="font-extrabold text-slate-800">{ord.customerName}</p>
                    <p className="text-slate-400 text-[10px]">{ord.city}</p>
                  </td>
                  <td className="p-3.5">
                    <p className="font-bold text-slate-800">{ord.partnerName || 'Mencari...'}</p>
                  </td>
                  <td className="p-3.5 text-slate-700">
                    {ord.serviceCategoryName} ({ord.areaSqm} m²)
                  </td>
                  <td className="p-3.5 font-extrabold text-slate-900">
                    Rp {ord.totalPrice.toLocaleString('id-ID')}
                  </td>
                  <td className="p-3.5 font-black text-emerald-700">
                    Rp {ord.platformCommission.toLocaleString('id-ID')}
                  </td>
                  <td className="p-3.5">
                    <span className={`text-[10px] px-2.5 py-1 rounded-full font-extrabold uppercase ${
                      ord.status === 'completed' ? 'bg-emerald-100 text-emerald-800' :
                      ord.status === 'cancelled' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-900'
                    }`}>
                      {ord.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
