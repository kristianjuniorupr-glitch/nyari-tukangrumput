import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Sparkles, 
  MapPin, 
  Calendar, 
  Clock, 
  CreditCard, 
  Tag, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft,
  Info,
  ShieldCheck,
  Check
} from 'lucide-react';
import { PaymentMethod } from '../../types';

interface BookingWizardProps {
  onCompleteBooking: (orderId: string) => void;
  onCancel: () => void;
}

export const BookingWizard: React.FC<BookingWizardProps> = ({ onCompleteBooking, onCancel }) => {
  const { services, settings, createNewOrder, showNotification } = useApp();

  const [step, setStep] = useState<number>(1);

  // Form State
  const [selectedServiceId, setSelectedServiceId] = useState<string>(services[0].id);
  const [areaSqm, setAreaSqm] = useState<number>(50);
  
  // Location & Schedule
  const [address, setAddress] = useState<string>('Jl. Permata Asri No. 42, Perumahan Batununggal, Bandung');
  const [pinNotes, setPinNotes] = useState<string>('Pagar warna hitam, ada tanaman mangga di depan');
  const [city, setCity] = useState<string>('Bandung');
  const [scheduledType, setScheduledType] = useState<'now' | 'scheduled'>('now');
  const [scheduledDate, setScheduledDate] = useState<string>('2026-08-19T09:00');

  // Payment & Promo
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('gopay');
  const [promoInput, setPromoInput] = useState<string>('');
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discount: number } | null>(null);

  const selectedService = services.find(s => s.id === selectedServiceId) || services[0];

  // Pricing calculations
  const basePrice = selectedService.basePrice;
  const areaPrice = Math.max(0, (areaSqm - selectedService.minArea) * selectedService.pricePerSqm);
  const serviceFee = settings.serviceFee;
  const discountAmount = appliedPromo ? appliedPromo.discount : 0;
  const totalPrice = Math.max(10000, basePrice + areaPrice + serviceFee - discountAmount);
  const estimatedTimeMinutes = Math.round(selectedService.estimatedDurationMinutes * (1 + (areaSqm / 100) * 0.2));

  const handleApplyPromo = () => {
    const clean = promoInput.trim().toUpperCase();
    if (clean === 'BERSIH50') {
      setAppliedPromo({ code: 'BERSIH50', discount: 15000 });
      showNotification('Voucher BERSIH50 dipasang! Hemat Rp 15.000', 'success');
    } else if (clean === 'RUMPUTASRI') {
      setAppliedPromo({ code: 'RUMPUTASRI', discount: 10000 });
      showNotification('Voucher RUMPUTASRI dipasang! Hemat Rp 10.000', 'success');
    } else {
      showNotification('Kode promo tidak valid atau telah kedaluwarsa.', 'warning');
    }
  };

  const handleConfirmBooking = () => {
    const created = createNewOrder({
      serviceCategoryId: selectedService.id,
      serviceCategoryName: selectedService.name,
      areaSqm,
      address,
      pinNotes,
      city,
      scheduledType,
      scheduledTime: scheduledType === 'scheduled' ? scheduledDate : undefined,
      basePrice,
      areaPrice,
      serviceFee,
      discountAmount,
      totalPrice,
      promoCode: appliedPromo?.code,
      paymentMethod
    });

    onCompleteBooking(created.id);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      
      {/* Header & Step Tracker */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center justify-center sm:justify-start gap-2">
              <Sparkles className="w-6 h-6 text-brand-600" />
              Pesan Jasa Pembersihan Halaman
            </h1>
            <p className="text-slate-500 text-xs sm:text-sm font-medium">Lengkapi formulir sederhana di bawah ini (&lt; 3 menit)</p>
          </div>
          
          <button
            onClick={onCancel}
            className="text-xs text-slate-500 hover:text-slate-800 font-bold underline"
          >
            Batal & Kembali
          </button>
        </div>

        {/* Steps Bar */}
        <div className="grid grid-cols-4 gap-2">
          {[
            { num: 1, label: 'Layanan' },
            { num: 2, label: 'Luas m²' },
            { num: 3, label: 'Lokasi & Waktu' },
            { num: 4, label: 'Pembayaran' }
          ].map((st) => (
            <div
              key={st.num}
              onClick={() => st.num < step && setStep(st.num)}
              className={`flex flex-col items-center p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                step === st.num
                  ? 'bg-gradient-to-r from-brand-600 to-emerald-600 text-white border-emerald-500 shadow-md font-extrabold ring-2 ring-emerald-300/40'
                  : step > st.num
                  ? 'bg-emerald-50 text-emerald-900 border-emerald-200 font-bold'
                  : 'bg-slate-100 text-slate-400 border-slate-200'
              }`}
            >
              <span className="text-xs">{st.num}. {st.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Form Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          
          {/* STEP 1: Select Category */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-black text-slate-900">Langkah 1: Pilih Jenis Layanan Taman</h3>
                <p className="text-slate-500 text-xs mt-1 font-medium">Pilih sesuai kebutuhan pengerjaan rumput atau taman Anda</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {services.map((srv) => {
                  const isSelected = selectedServiceId === srv.id;
                  return (
                    <div
                      key={srv.id}
                      onClick={() => {
                        setSelectedServiceId(srv.id);
                        if (srv.minArea > areaSqm) setAreaSqm(srv.minArea + 10);
                      }}
                      className={`p-5 rounded-2xl border-2 transition-all cursor-pointer space-y-3 relative ${
                        isSelected
                          ? 'border-brand-600 bg-emerald-50/50 shadow-md ring-2 ring-emerald-400/30'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      {srv.popular && (
                        <span className="absolute top-3 right-3 bg-amber-500 text-white text-[9px] px-2 py-0.5 rounded-full font-extrabold uppercase">
                          POPULER
                        </span>
                      )}

                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-slate-900 text-sm">{srv.name}</span>
                        {isSelected && <CheckCircle2 className="w-5 h-5 text-brand-600" />}
                      </div>

                      <p className="text-slate-500 text-xs leading-relaxed">{srv.description}</p>

                      <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-xs">
                        <span className="text-slate-400">Harga Dasar:</span>
                        <span className="font-extrabold text-brand-700">Rp {srv.basePrice.toLocaleString('id-ID')}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  onClick={() => setStep(2)}
                  className="flex items-center gap-2 bg-gradient-to-r from-brand-600 to-emerald-600 hover:from-brand-700 hover:to-emerald-700 text-white font-extrabold px-6 py-3 rounded-xl text-sm transition-all shadow-md"
                >
                  <span>Lanjut: Luas Halaman</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Estimasi Luas Area */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-black text-slate-900">Langkah 2: Estimasi Luas Halaman (m²)</h3>
                <p className="text-slate-500 text-xs mt-1 font-medium">Geser slider di bawah untuk memilih perkiraan luas area yang akan dikerjakan</p>
              </div>

              <div className="bg-slate-50 rounded-3xl p-6 border border-slate-200 space-y-6 text-center">
                <div className="space-y-1">
                  <span className="text-xs uppercase tracking-wider text-slate-500 font-extrabold">Perkiraan Luas Area</span>
                  <div className="text-5xl font-black text-brand-700 flex items-center justify-center gap-1">
                    <span>{areaSqm}</span>
                    <span className="text-2xl font-bold text-slate-600">m²</span>
                  </div>
                  <p className="text-xs text-slate-500 font-medium">
                    {areaSqm <= 50 ? 'Halaman Kecil (Depan Rumah / Carport)' : areaSqm <= 150 ? 'Halaman Sedang (Depan & Belakang)' : 'Halaman Luas / Perkebunan Mini'}
                  </p>
                </div>

                {/* Range Slider */}
                <div className="space-y-2 max-w-md mx-auto">
                  <input
                    type="range"
                    min="10"
                    max="300"
                    step="5"
                    value={areaSqm}
                    onChange={(e) => setAreaSqm(Number(e.target.value))}
                    className="w-full h-3.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-brand-600"
                  />
                  <div className="flex justify-between text-xs text-slate-400 font-bold px-1">
                    <span>10 m²</span>
                    <span>100 m²</span>
                    <span>200 m²</span>
                    <span>300 m²</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs text-left bg-white p-4 rounded-2xl border border-slate-200">
                  <div>
                    <span className="text-slate-400 block">Estimasi Durasi Kerja:</span>
                    <strong className="text-slate-900 text-sm font-extrabold flex items-center gap-1">
                      <Clock className="w-4 h-4 text-brand-600" /> ~ {estimatedTimeMinutes} Menit
                    </strong>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Biaya per m² tambahan:</span>
                    <strong className="text-slate-900 text-sm font-extrabold">
                      Rp {selectedService.pricePerSqm.toLocaleString('id-ID')} / m²
                    </strong>
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  onClick={() => setStep(1)}
                  className="flex items-center gap-1 text-slate-600 hover:text-slate-900 font-bold text-sm px-4 py-2"
                >
                  <ChevronLeft className="w-4 h-4" /> Kembali
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="flex items-center gap-2 bg-gradient-to-r from-brand-600 to-emerald-600 hover:from-brand-700 hover:to-emerald-700 text-white font-extrabold px-6 py-3 rounded-xl text-sm transition-all shadow-md"
                >
                  <span>Lanjut: Lokasi & Waktu</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Location & Schedule */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-black text-slate-900">Langkah 3: Lokasi & Waktu Kedatangan</h3>
                <p className="text-slate-500 text-xs mt-1 font-medium">Masukkan alamat lokasi pengerjaan dan jadwal yang diinginkan</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Pilih Kota Layanan</label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-800"
                  >
                    {settings.activeCities.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Alamat Lengkap Pengerjaan</label>
                  <textarea
                    rows={3}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-800 font-medium"
                    placeholder="Nama jalan, nomor rumah, perumahan..."
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Catatan Pin Lokasi / Patokan</label>
                  <input
                    type="text"
                    value={pinNotes}
                    onChange={(e) => setPinNotes(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2 text-sm text-slate-800 font-medium"
                    placeholder="Contoh: Pagar hijau, di samping pos satpam..."
                  />
                </div>

                {/* Simulated Map Pin Card */}
                <div className="bg-slate-950 text-emerald-100 rounded-2xl p-4 flex items-center justify-between border border-slate-800 text-xs shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-white shrink-0 font-bold">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-extrabold text-white">Pin Lokasi GPS Terverifikasi</p>
                      <p className="text-[11px] text-emerald-300">Radius mitra terdekat di area {city}</p>
                    </div>
                  </div>
                  <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-extrabold px-2.5 py-1 rounded-full border border-emerald-500/30">
                    GPS AKURAT
                  </span>
                </div>

                {/* Schedule Selector */}
                <div className="pt-2">
                  <label className="block text-xs font-bold text-slate-700 mb-2">Waktu Kedatangan Tukang</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setScheduledType('now')}
                      className={`p-3.5 rounded-2xl border text-xs font-extrabold flex items-center justify-center gap-2 ${
                        scheduledType === 'now'
                          ? 'bg-brand-600 text-white border-brand-600 shadow'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      <Clock className="w-4 h-4" /> Pesan Sekarang (Instan)
                    </button>
                    <button
                      type="button"
                      onClick={() => setScheduledType('scheduled')}
                      className={`p-3.5 rounded-2xl border text-xs font-extrabold flex items-center justify-center gap-2 ${
                        scheduledType === 'scheduled'
                          ? 'bg-brand-600 text-white border-brand-600 shadow'
                          : 'bg-slate-50 text-slate-700 border-slate-200'
                      }`}
                    >
                      <Calendar className="w-4 h-4" /> Atur Jadwal Tanggal
                    </button>
                  </div>

                  {scheduledType === 'scheduled' && (
                    <div className="mt-3">
                      <input
                        type="datetime-local"
                        value={scheduledDate}
                        onChange={(e) => setScheduledDate(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2 text-sm text-slate-800"
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  onClick={() => setStep(2)}
                  className="flex items-center gap-1 text-slate-600 hover:text-slate-900 font-bold text-sm px-4 py-2"
                >
                  <ChevronLeft className="w-4 h-4" /> Kembali
                </button>
                <button
                  onClick={() => setStep(4)}
                  className="flex items-center gap-2 bg-gradient-to-r from-brand-600 to-emerald-600 hover:from-brand-700 hover:to-emerald-700 text-white font-extrabold px-6 py-3 rounded-xl text-sm transition-all shadow-md"
                >
                  <span>Lanjut: Pembayaran</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Payment & Promo */}
          {step === 4 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-black text-slate-900">Langkah 4: Metode Pembayaran & Konfirmasi</h3>
                <p className="text-slate-500 text-xs mt-1 font-medium">Pilih metode pembayaran aman dan masukkan kode promo jika ada</p>
              </div>

              {/* Promo input */}
              <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200 space-y-2">
                <label className="block text-xs font-bold text-amber-900 flex items-center gap-1">
                  <Tag className="w-4 h-4 text-amber-700" /> Kode Promo / Voucher Discount
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Contoh: BERSIH50 atau RUMPUTASRI"
                    className="flex-1 bg-white border border-amber-300 rounded-xl px-3 py-2 text-xs uppercase font-extrabold text-slate-800 placeholder:normal-case placeholder:font-normal"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-xs px-4 py-2 rounded-xl transition-colors"
                  >
                    Gunakan
                  </button>
                </div>
                {appliedPromo && (
                  <p className="text-[11px] font-bold text-emerald-700 flex items-center gap-1 pt-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Voucher {appliedPromo.code} aktif! Diskon Rp {appliedPromo.discount.toLocaleString('id-ID')}
                  </p>
                )}
              </div>

              {/* Payment Methods */}
              <div className="space-y-3">
                <label className="block text-xs font-bold text-slate-700">Pilih Metode Pembayaran</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { id: 'gopay', label: 'GoPay / QRIS', desc: 'Konfirmasi instan otomatis', icon: '📲' },
                    { id: 'ovo', label: 'OVO / DANA', desc: 'E-Wallet populer', icon: '💙' },
                    { id: 'bank_bca', label: 'Transfer Bank BCA', desc: 'Virtual Account', icon: '🏦' },
                    { id: 'cash', label: 'Tunai di Tempat (COD)', desc: 'Bayar saat mitra selesai kerja', icon: '💵' }
                  ].map((pm) => (
                    <div
                      key={pm.id}
                      onClick={() => setPaymentMethod(pm.id as PaymentMethod)}
                      className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                        paymentMethod === pm.id
                          ? 'border-brand-600 bg-emerald-50/70 font-extrabold text-slate-900 shadow-sm'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{pm.icon}</span>
                        <div>
                          <p className="text-xs font-extrabold">{pm.label}</p>
                          <p className="text-[10px] text-slate-500 font-medium">{pm.desc}</p>
                        </div>
                      </div>
                      {paymentMethod === pm.id && <CheckCircle2 className="w-4 h-4 text-brand-600" />}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  onClick={() => setStep(3)}
                  className="flex items-center gap-1 text-slate-600 hover:text-slate-900 font-bold text-sm px-4 py-2"
                >
                  <ChevronLeft className="w-4 h-4" /> Kembali
                </button>
                
                <button
                  onClick={handleConfirmBooking}
                  className="flex items-center gap-2 bg-gradient-to-r from-brand-600 via-emerald-600 to-teal-600 hover:from-brand-700 hover:to-emerald-700 text-white font-black px-8 py-4 rounded-2xl text-sm transition-all shadow-xl shadow-brand-600/30 hover:scale-[1.02]"
                >
                  <Sparkles className="w-5 h-5 text-emerald-200" />
                  <span>Konfirmasi & Cari Tukang (Rp {totalPrice.toLocaleString('id-ID')})</span>
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Right Live Price Summary Sidebar */}
        <div className="lg:col-span-4 bg-slate-950 text-white rounded-3xl p-6 border border-slate-800 shadow-2xl space-y-6 sticky top-28">
          <div className="border-b border-slate-800 pb-4">
            <h4 className="font-extrabold text-base flex items-center justify-between">
              <span>Ringkasan Pesanan</span>
              <span className="text-xs bg-emerald-500/20 text-emerald-400 font-extrabold px-2.5 py-1 rounded-full border border-emerald-500/30">
                Langkah {step}/4
              </span>
            </h4>
          </div>

          <div className="space-y-3.5 text-xs">
            <div className="flex justify-between text-slate-300">
              <span>Layanan:</span>
              <strong className="text-white text-right max-w-[160px] truncate">{selectedService.name}</strong>
            </div>

            <div className="flex justify-between text-slate-300">
              <span>Luas Area:</span>
              <strong className="text-emerald-400 font-bold">{areaSqm} m²</strong>
            </div>

            <div className="flex justify-between text-slate-300">
              <span>Kota & Lokasi:</span>
              <strong className="text-white">{city}</strong>
            </div>

            <div className="border-t border-slate-800 pt-3 space-y-2">
              <div className="flex justify-between text-slate-400">
                <span>Harga Dasar Layanan:</span>
                <span>Rp {basePrice.toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Biaya Luas ({areaSqm} m²):</span>
                <span>Rp {areaPrice.toLocaleString('id-ID')}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Biaya Layanan Platform:</span>
                <span>Rp {serviceFee.toLocaleString('id-ID')}</span>
              </div>

              {appliedPromo && (
                <div className="flex justify-between text-emerald-400 font-bold">
                  <span>Diskon Voucher ({appliedPromo.code}):</span>
                  <span>- Rp {appliedPromo.discount.toLocaleString('id-ID')}</span>
                </div>
              )}
            </div>

            <div className="border-t border-slate-700 pt-3 flex justify-between items-baseline">
              <span className="font-extrabold text-sm text-slate-200">Total Biaya Final:</span>
              <div className="text-right">
                <span className="text-2xl font-black text-emerald-400">
                  Rp {totalPrice.toLocaleString('id-ID')}
                </span>
                <p className="text-[10px] text-slate-400 font-medium">Termasuk garansi kerapian & PPN</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/90 rounded-2xl p-4 border border-slate-800 flex items-center gap-3 text-[11px] text-slate-300 shadow-inner">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>Garansi 100% Puas: Uang kembali jika rumput tidak terpotong rapi.</span>
          </div>
        </div>

      </div>
    </div>
  );
};
