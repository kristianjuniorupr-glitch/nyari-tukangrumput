import React from 'react';
import { useApp } from '../../context/AppContext';
import { UserCheck, Check, X, ShieldCheck, MapPin, Phone } from 'lucide-react';

export const AdminVerifications: React.FC = () => {
  const { partners, verifyPartner } = useApp();

  const pendingPartners = partners.filter(p => p.verificationStatus === 'pending');
  const verifiedPartners = partners.filter(p => p.verificationStatus === 'verified');

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <UserCheck className="w-6 h-6 text-brand-600" /> Verifikasi Dokumen & Pendaftaran Mitra
        </h1>
        <p className="text-slate-500 text-xs mt-1">Tinjau kelengkapan KTP dan peralatan pendaftar mitra sebelum mengaktifkan akun</p>
      </div>

      {/* PENDING VERIFICATION QUEUE */}
      <div className="space-y-4">
        <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
          Antrean Verifikasi Pending ({pendingPartners.length})
        </h3>

        {pendingPartners.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center border border-slate-200 text-xs text-slate-500 space-y-2">
            <Check className="w-8 h-8 text-emerald-500 mx-auto" />
            <p className="font-bold text-slate-800">Tidak ada antrean verifikasi mitra pending</p>
            <p>Semua mitra terdaftar telah ditinjau dan diverifikasi.</p>
          </div>
        ) : (
          pendingPartners.map((part) => (
            <div
              key={part.id}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-6"
            >
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-4">
                  <img
                    src={part.photoUrl}
                    alt={part.name}
                    className="w-14 h-14 rounded-full object-cover ring-2 ring-slate-200"
                  />
                  <div>
                    <h4 className="font-bold text-slate-900 text-base">{part.name}</h4>
                    <p className="text-xs text-slate-500">{part.phone} • {part.locationName}</p>
                    <p className="text-[11px] text-slate-400">Mendaftar pada {part.joinedDate}</p>
                  </div>
                </div>

                {/* Approve & Reject Actions */}
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => verifyPartner(part.id, false)}
                    className="flex-1 sm:flex-initial flex items-center justify-center gap-1 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs px-4 py-2.5 rounded-xl border border-rose-200 transition-colors"
                  >
                    <X className="w-4 h-4" /> Tolak
                  </button>
                  <button
                    onClick={() => verifyPartner(part.id, true)}
                    className="flex-1 sm:flex-initial flex items-center justify-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs px-6 py-2.5 rounded-xl transition-all shadow"
                  >
                    <Check className="w-4 h-4" /> Setujui & Verifikasi Mitra
                  </button>
                </div>
              </div>

              {/* Equipment & KTP preview */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="bg-slate-50 p-4 rounded-xl space-y-2 border border-slate-200">
                  <span className="font-bold text-slate-800 block">Peralatan Kerja Yang Dideklarasikan:</span>
                  <ul className="list-disc list-inside text-slate-600 space-y-1">
                    {part.equipmentInfo.map((eq, i) => (
                      <li key={i}>{eq}</li>
                    ))}
                  </ul>
                  <p className="text-slate-500 pt-1">Radius Jangkauan: <strong>{part.radiusKm} km</strong></p>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl space-y-2 border border-slate-200">
                  <span className="font-bold text-slate-800 block">Dokumen KTP Mitra:</span>
                  <img
                    src={part.ktpUrl || 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=600&q=80'}
                    alt="KTP"
                    className="rounded-lg h-24 w-full object-cover border border-slate-300"
                  />
                </div>
              </div>

            </div>
          ))
        )}
      </div>

      {/* VERIFIED PARTNERS LIST */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
        <h3 className="font-bold text-slate-900 text-base">Daftar Mitra Terverifikasi Aktif ({verifiedPartners.length})</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          {verifiedPartners.map((part) => (
            <div key={part.id} className="p-4 rounded-xl border border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={part.photoUrl} alt={part.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h5 className="font-bold text-slate-900">{part.name}</h5>
                  <p className="text-slate-500">{part.phone} • {part.locationName}</p>
                </div>
              </div>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                AKTIF
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
