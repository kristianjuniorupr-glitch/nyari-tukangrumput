import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AlertTriangle, CheckCircle2, XCircle, FileText } from 'lucide-react';

export const AdminDisputes: React.FC = () => {
  const { disputes, resolveDispute } = useApp();

  const [selectedDisputeId, setSelectedDisputeId] = useState<string | null>(null);
  const [notesInput, setNotesInput] = useState<string>('Telah ditinjau. Mitra telah dikontak untuk melakukan pembersihan ulang.');

  const handleResolve = (disputeId: string, action: 'resolved' | 'rejected') => {
    resolveDispute(disputeId, action, notesInput);
    setSelectedDisputeId(null);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <AlertTriangle className="w-6 h-6 text-amber-600" /> Pusat Dispute & Penanganan Keluhan
        </h1>
        <p className="text-slate-500 text-xs mt-1">Selesaikan perselisihan hasil pengerjaan atau komplain dari pelanggan & mitra</p>
      </div>

      <div className="space-y-4">
        {disputes.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 text-xs text-slate-500 space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
            <p className="font-bold text-slate-800">Tidak Ada Tiket Dispute Keluhan</p>
            <p>Semua pengerjaan mitra berjalan lancar tanpa masalah.</p>
          </div>
        ) : (
          disputes.map((disp) => (
            <div
              key={disp.id}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-slate-900 text-sm">Tiket #{disp.id} ({disp.orderNumber})</span>
                  <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase ${
                    disp.status === 'resolved' ? 'bg-emerald-100 text-emerald-800' :
                    disp.status === 'rejected' ? 'bg-slate-100 text-slate-700' : 'bg-amber-100 text-amber-900 animate-pulse'
                  }`}>
                    {disp.status}
                  </span>
                </div>
                <span className="text-xs text-slate-400">
                  {new Date(disp.createdAt).toLocaleString('id-ID')}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-400 block">Pelanggan:</span>
                  <strong className="text-slate-900">{disp.customerName}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block">Mitra Terkait:</span>
                  <strong className="text-slate-900">{disp.partnerName}</strong>
                </div>
              </div>

              <div className="bg-amber-50 p-4 rounded-xl border border-amber-200 text-xs text-amber-900">
                <strong className="block mb-1">Rincian Keluhan Pelanggan:</strong>
                <p className="italic font-medium">"{disp.reason}"</p>
              </div>

              {disp.resolutionNotes && (
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs text-slate-700">
                  <strong className="block mb-1 text-slate-900">Catatan Penyelesaian Admin:</strong>
                  <p>{disp.resolutionNotes}</p>
                </div>
              )}

              {disp.status === 'open' && (
                <div className="space-y-3 pt-2">
                  <textarea
                    rows={2}
                    value={notesInput}
                    onChange={(e) => setNotesInput(e.target.value)}
                    placeholder="Masukkan catatan resolusi admin..."
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2 text-xs text-slate-800"
                  />

                  <div className="flex justify-end gap-3">
                    <button
                      onClick={() => handleResolve(disp.id, 'rejected')}
                      className="bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs px-4 py-2 rounded-xl"
                    >
                      Tolak Keluhan (No Action)
                    </button>
                    <button
                      onClick={() => handleResolve(disp.id, 'resolved')}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs px-6 py-2 rounded-xl shadow"
                    >
                      Selesaikan & Kirim Pengingat ke Mitra
                    </button>
                  </div>
                </div>
              )}

            </div>
          ))
        )}
      </div>

    </div>
  );
};
