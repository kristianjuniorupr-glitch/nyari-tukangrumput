import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Settings2, Save, Percent, DollarSign, MapPin, CheckCircle2 } from 'lucide-react';

export const AdminTariffSettings: React.FC = () => {
  const { settings, updateSettings, showNotification } = useApp();

  const [basePricePerSqm, setBasePricePerSqm] = useState<number>(settings.basePricePerSqm);
  const [platformCommissionPercent, setPlatformCommissionPercent] = useState<number>(settings.platformCommissionPercent);
  const [serviceFee, setServiceFee] = useState<number>(settings.serviceFee);
  const [citiesInput, setCitiesInput] = useState<string>(settings.activeCities.join(', '));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const citiesArr = citiesInput.split(',').map(c => c.trim()).filter(Boolean);
    updateSettings({
      basePricePerSqm,
      platformCommissionPercent,
      serviceFee,
      activeCities: citiesArr
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <Settings2 className="w-6 h-6 text-brand-600" /> Pengaturan Tarif, Komisi & Area Layanan
        </h1>
        <p className="text-slate-500 text-xs mt-1">Perubahan parameter di bawah akan langsung berdampak pada kalkulator harga pelanggan secara real-time</p>
      </div>

      <form onSubmit={handleSave} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 flex items-center gap-1">
              <DollarSign className="w-4 h-4 text-brand-600" /> Tarif Dasar Luas Area (Rp / m²)
            </label>
            <input
              type="number"
              value={basePricePerSqm}
              onChange={(e) => setBasePricePerSqm(Number(e.target.value))}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-900"
            />
            <p className="text-[10px] text-slate-400">Default: Rp 1.000 per m² tambahan</p>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 flex items-center gap-1">
              <Percent className="w-4 h-4 text-indigo-600" /> Persentase Komisi Platform (%)
            </label>
            <input
              type="number"
              min="5"
              max="40"
              value={platformCommissionPercent}
              onChange={(e) => setPlatformCommissionPercent(Number(e.target.value))}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-900"
            />
            <p className="text-[10px] text-slate-400">Dipotong dari hasil kerja mitra</p>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-700 flex items-center gap-1">
              <DollarSign className="w-4 h-4 text-emerald-600" /> Service Fee Pelanggan (Rp)
            </label>
            <input
              type="number"
              value={serviceFee}
              onChange={(e) => setServiceFee(Number(e.target.value))}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-900"
            />
            <p className="text-[10px] text-slate-400">Biaya penanganan platform per checkout</p>
          </div>

        </div>

        <div className="space-y-2 border-t border-slate-100 pt-6">
          <label className="block text-xs font-bold text-slate-700 flex items-center gap-1">
            <MapPin className="w-4 h-4 text-rose-600" /> Wilayah / Kota Layanan Aktif (Pisahkan Koma)
          </label>
          <textarea
            rows={3}
            value={citiesInput}
            onChange={(e) => setCitiesInput(e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-xs text-slate-800"
          />
        </div>

        <div className="flex justify-end pt-2 border-t border-slate-100">
          <button
            type="submit"
            className="flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-xs px-8 py-3 rounded-xl transition-all shadow-md"
          >
            <Save className="w-4 h-4" /> Simpan Pengaturan Tarif & Komisi
          </button>
        </div>

      </form>
    </div>
  );
};
