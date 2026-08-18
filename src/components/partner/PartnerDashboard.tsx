import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Wrench, 
  Power, 
  MapPin, 
  Phone, 
  CheckCircle2, 
  Star, 
  Clock, 
  Play, 
  Upload, 
  AlertCircle,
  Bell,
  Navigation,
  DollarSign,
  TrendingUp
} from 'lucide-react';
import { OrderStatus } from '../../types';

export const PartnerDashboard: React.FC = () => {
  const { 
    partners, 
    orders, 
    togglePartnerStatus, 
    acceptOrderAsPartner, 
    advanceOrderStatus,
    showNotification
  } = useApp();

  const pakDedi = partners.find(p => p.id === 'part-1') || partners[0];

  // Active job for Pak Dedi
  const activeJob = orders.find(o => 
    (o.partnerId === pakDedi.id || o.status === 'matching') && 
    o.status !== 'completed' && 
    o.status !== 'cancelled'
  );

  const [photoBefore, setPhotoBefore] = useState<string>(
    'https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=600&q=80'
  );
  const [photoAfter, setPhotoAfter] = useState<string>(
    'https://images.unsplash.com/photo-1592417817098-8f3d6ef23a8d?auto=format&fit=crop&w=600&q=80'
  );

  // Statistics for Pak Dedi
  const completedJobsCount = orders.filter(o => o.partnerId === pakDedi.id && o.status === 'completed').length;
  const todayEarnings = orders
    .filter(o => o.partnerId === pakDedi.id && o.status === 'completed')
    .reduce((sum, o) => sum + o.partnerPayout, 0);

  const handleAdvanceJobStatus = (nextStatus: OrderStatus) => {
    if (!activeJob) return;

    if (nextStatus === 'working') {
      advanceOrderStatus(activeJob.id, 'working', { photoBeforeUrl: photoBefore });
    } else if (nextStatus === 'completed') {
      advanceOrderStatus(activeJob.id, 'completed', { photoBeforeUrl: photoBefore, photoAfterUrl: photoAfter });
    } else {
      advanceOrderStatus(activeJob.id, nextStatus);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      
      {/* Partner Header & Availability Switcher */}
      <div className="bg-slate-950 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-800 space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={pakDedi.photoUrl}
                alt={pakDedi.name}
                className="w-16 h-16 rounded-full object-cover ring-4 ring-emerald-500 shadow-xl"
              />
              <span className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-slate-950 ${
                pakDedi.status === 'online' ? 'bg-emerald-400' : 'bg-slate-500'
              }`}></span>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-white">{pakDedi.name}</h1>
                <span className="bg-emerald-500/20 text-emerald-300 text-xs font-extrabold px-3 py-0.5 rounded-full border border-emerald-500/30">
                  SUPER MITRA
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1 flex items-center gap-2 font-medium">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" /> Radius Layanan: {pakDedi.radiusKm} km ({pakDedi.locationName})
              </p>
            </div>
          </div>

          {/* Toggle Online / Offline */}
          <div className="flex items-center gap-3 bg-slate-900/90 p-3 rounded-2xl border border-slate-800 w-full md:w-auto justify-between shadow-inner">
            <div className="text-left px-2">
              <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider">Status Penerimaan Job</p>
              <p className={`text-xs font-black ${pakDedi.status === 'online' ? 'text-emerald-400' : 'text-slate-400'}`}>
                {pakDedi.status === 'online' ? '● ONLINE (SIAP KERJA)' : '○ OFFLINE'}
              </p>
            </div>

            <button
              onClick={() => togglePartnerStatus(pakDedi.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-black text-xs transition-all shadow-md ${
                pakDedi.status === 'online'
                  ? 'bg-emerald-500 hover:bg-emerald-600 text-slate-950 shadow-emerald-500/30 ring-2 ring-emerald-400/40'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
              }`}
            >
              <Power className="w-4 h-4" />
              <span>{pakDedi.status === 'online' ? 'Status Online' : 'Aktifkan Online'}</span>
            </button>
          </div>

        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-800/80 pt-6">
          <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800">
            <span className="text-slate-400 text-[11px] font-bold block">Pendapatan Bersih Hari Ini</span>
            <strong className="text-emerald-400 text-xl font-black">
              Rp {todayEarnings.toLocaleString('id-ID')}
            </strong>
          </div>
          <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800">
            <span className="text-slate-400 text-[11px] font-bold block">Total Job Selesai</span>
            <strong className="text-white text-xl font-black">{pakDedi.completedJobs + completedJobsCount} Job</strong>
          </div>
          <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800">
            <span className="text-slate-400 text-[11px] font-bold block">Rating Mitra</span>
            <strong className="text-amber-400 text-xl font-black flex items-center gap-1">
              <Star className="w-4 h-4 fill-amber-400" /> {pakDedi.rating} / 5.0
            </strong>
          </div>
          <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800">
            <span className="text-slate-400 text-[11px] font-bold block">Komisi Platform</span>
            <strong className="text-slate-300 text-xl font-black">15%</strong>
          </div>
        </div>
      </div>

      {/* INCOMING MATCHING ORDER ALERT FOR PAK DEDI */}
      {activeJob && activeJob.status === 'matching' && (
        <div className="bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-600 text-white rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bell className="w-6 h-6 animate-bounce" />
              <h2 className="text-xl font-black">PESANAN BARU DITEMUKAN DI SEKITAR ANDA!</h2>
            </div>
            <span className="bg-white text-amber-950 font-black text-xs px-3.5 py-1 rounded-full shadow">
              Batas Waktu: 45 detik
            </span>
          </div>

          <div className="bg-slate-950 text-white rounded-2xl p-6 space-y-4 text-xs shadow-inner">
            <div className="flex justify-between items-start border-b border-slate-800 pb-3">
              <div>
                <h4 className="font-bold text-sm text-amber-400">{activeJob.serviceCategoryName}</h4>
                <p className="text-slate-400">{activeJob.customerName} • Telp: {activeJob.customerPhone}</p>
              </div>
              <div className="text-right">
                <span className="text-slate-400 block text-[10px]">Pendapatan Bersih Mitra:</span>
                <strong className="text-emerald-400 text-xl font-black">
                  Rp {activeJob.partnerPayout.toLocaleString('id-ID')}
                </strong>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="text-slate-400 block font-bold">Alamat Pengerjaan:</span>
                <p className="font-extrabold text-slate-200">{activeJob.address}</p>
                <p className="text-slate-400 italic">"{activeJob.pinNotes}"</p>
              </div>
              <div>
                <span className="text-slate-400 block font-bold">Luas Halaman:</span>
                <p className="font-black text-emerald-400 text-sm">{activeJob.areaSqm} m²</p>
                <p className="text-slate-400 font-semibold">Pembayaran: {activeJob.paymentMethod.toUpperCase()}</p>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-4 pt-2">
            <button
              onClick={() => acceptOrderAsPartner(activeJob.id, pakDedi.id)}
              className="w-full sm:w-auto bg-slate-950 hover:bg-black text-white font-black text-sm px-8 py-4 rounded-2xl shadow-xl transition-all hover:scale-[1.02]"
            >
              TERIMA PESANAN INI SEKARANG
            </button>
          </div>
        </div>
      )}

      {/* ACTIVE JOB MANAGEMENT PIPELINE */}
      {activeJob && activeJob.status !== 'matching' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-3 py-1 rounded-full border border-emerald-300">
                JOB SEDANG BERJALAN (#{activeJob.orderNumber})
              </span>
              <h2 className="text-lg font-black text-slate-900 mt-2">{activeJob.serviceCategoryName}</h2>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-400 block font-medium">Honor Payout:</span>
              <strong className="text-brand-700 text-xl font-black">
                Rp {activeJob.partnerPayout.toLocaleString('id-ID')}
              </strong>
            </div>
          </div>

          {/* Action Step Controls for Pak Dedi */}
          <div className="space-y-4">
            <h4 className="font-bold text-slate-900 text-sm">Perbarui Progres Pengerjaan Anda:</h4>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <button
                onClick={() => handleAdvanceJobStatus('heading')}
                disabled={activeJob.status !== 'accepted'}
                className={`p-3.5 rounded-2xl border text-xs font-extrabold flex flex-col items-center gap-1.5 transition-all ${
                  activeJob.status === 'heading'
                    ? 'bg-brand-600 text-white border-brand-600 shadow-md'
                    : activeJob.status === 'accepted'
                    ? 'bg-slate-950 text-white hover:bg-slate-900 cursor-pointer shadow-md'
                    : 'bg-slate-100 text-slate-400 border-slate-200 opacity-50'
                }`}
              >
                <Navigation className="w-4 h-4" /> 1. Menuju Lokasi
              </button>

              <button
                onClick={() => handleAdvanceJobStatus('arrived')}
                disabled={activeJob.status !== 'heading'}
                className={`p-3.5 rounded-2xl border text-xs font-extrabold flex flex-col items-center gap-1.5 transition-all ${
                  activeJob.status === 'arrived'
                    ? 'bg-brand-600 text-white border-brand-600 shadow-md'
                    : activeJob.status === 'heading'
                    ? 'bg-slate-950 text-white hover:bg-slate-900 cursor-pointer shadow-md'
                    : 'bg-slate-100 text-slate-400 border-slate-200 opacity-50'
                }`}
              >
                <MapPin className="w-4 h-4" /> 2. Tiba di Lokasi
              </button>

              <button
                onClick={() => handleAdvanceJobStatus('working')}
                disabled={activeJob.status !== 'arrived'}
                className={`p-3.5 rounded-2xl border text-xs font-extrabold flex flex-col items-center gap-1.5 transition-all ${
                  activeJob.status === 'working'
                    ? 'bg-brand-600 text-white border-brand-600 shadow-md'
                    : activeJob.status === 'arrived'
                    ? 'bg-slate-950 text-white hover:bg-slate-900 cursor-pointer shadow-md'
                    : 'bg-slate-100 text-slate-400 border-slate-200 opacity-50'
                }`}
              >
                <Wrench className="w-4 h-4" /> 3. Mulai Kerja
              </button>

              <button
                onClick={() => handleAdvanceJobStatus('completed')}
                disabled={activeJob.status !== 'working'}
                className={`p-3.5 rounded-2xl border text-xs font-extrabold flex flex-col items-center gap-1.5 transition-all ${
                  activeJob.status === 'completed'
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-md'
                    : activeJob.status === 'working'
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md cursor-pointer'
                    : 'bg-slate-100 text-slate-400 border-slate-200 opacity-50'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" /> 4. Selesai Pengerjaan
              </button>
            </div>

            {/* Photo upload inputs simulation */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3 text-xs">
              <h5 className="font-bold text-slate-900">Dokumentasi Foto Kerja (Sebelum & Sesudah)</h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Foto Sebelum Pengerjaan</label>
                  <input
                    type="text"
                    value={photoBefore}
                    onChange={(e) => setPhotoBefore(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Foto Sesudah (Hasil Rapi)</label>
                  <input
                    type="text"
                    value={photoAfter}
                    onChange={(e) => setPhotoAfter(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs"
                  />
                </div>
              </div>
            </div>

          </div>

          {/* Customer details for Pak Dedi */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 text-xs">
            <h4 className="font-bold text-slate-900">Detail Pelanggan & Alamat:</h4>
            <p className="text-slate-700"><strong>Nama:</strong> {activeJob.customerName} ({activeJob.customerPhone})</p>
            <p className="text-slate-700"><strong>Alamat:</strong> {activeJob.address}</p>
            <p className="text-slate-500 italic">"Catatan: {activeJob.pinNotes}"</p>
          </div>

        </div>
      )}

      {!activeJob && (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm space-y-3">
          <span className="text-4xl">🌱</span>
          <h3 className="font-black text-slate-800 text-lg">Belum Ada Pesanan Masuk Saat Ini</h3>
          <p className="text-slate-500 text-xs font-medium">
            Pastikan status Anda <strong>ONLINE</strong> agar pesanan baru di sekitar lokasi {pakDedi.locationName} dapat langsung masuk.
          </p>
        </div>
      )}

    </div>
  );
};
