import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Wallet, ArrowDownRight, CreditCard, CheckCircle2, History, TrendingUp } from 'lucide-react';

export const PartnerEarnings: React.FC = () => {
  const { partners, orders, showNotification } = useApp();
  const pakDedi = partners.find(p => p.id === 'part-1') || partners[0];

  const [withdrawAmount, setWithdrawAmount] = useState<string>('250000');
  const [bankAccount, setBankAccount] = useState<string>('BCA - 8820-1122-33 (Pak Dedi)');
  const [withdrawSuccess, setWithdrawSuccess] = useState<boolean>(false);

  const completedOrders = orders.filter(o => o.partnerId === pakDedi.id && o.status === 'completed');
  const totalPayout = completedOrders.reduce((sum, o) => sum + o.partnerPayout, 0);
  const walletBalance = 550000 + totalPayout; // simulated current balance

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = Number(withdrawAmount);
    if (amount <= 0 || amount > walletBalance) {
      showNotification('Jumlah penarikan melebihi saldo dompet Anda.', 'warning');
      return;
    }

    setWithdrawSuccess(true);
    showNotification(`Permintaan penarikan Rp ${amount.toLocaleString('id-ID')} berhasil diproses ke rekening ${bankAccount}`, 'success');
    setTimeout(() => setWithdrawSuccess(false), 5000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
          <Wallet className="w-6 h-6 text-brand-600" /> Dompet & Penghasilan Mitra
        </h1>
        <p className="text-slate-500 text-xs mt-1">Kelola saldo penghasilan dan penarikan dana langsung ke rekening bank Anda</p>
      </div>

      {/* Wallet Balance Hero Card */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-brand-950 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Total Saldo Siap Ditarik</span>
          <div className="text-3xl sm:text-4xl font-extrabold text-emerald-400">
            Rp {walletBalance.toLocaleString('id-ID')}
          </div>
          <p className="text-xs text-slate-400">Terbuka untuk penarikan 24/7 tanpa potongan tambahan</p>
        </div>

        {/* Withdrawal Trigger */}
        <div className="bg-slate-800/80 p-4 rounded-2xl border border-slate-700 w-full sm:w-auto">
          <form onSubmit={handleWithdraw} className="space-y-3">
            <div>
              <label className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Nominal Tarik Saldo (Rp)</label>
              <input
                type="number"
                value={withdrawAmount}
                onChange={(e) => setWithdrawAmount(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 text-white text-xs font-bold px-3 py-2 rounded-xl"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold text-xs py-2.5 rounded-xl transition-all shadow-md"
            >
              Cairkan Dana Sekarang
            </button>
          </form>
        </div>
      </div>

      {/* Earnings Table */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm space-y-4">
        <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
          <History className="w-4 h-4 text-brand-600" /> Riwayat Rincian Komisi & Payout Job
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 text-slate-500 uppercase font-bold text-[10px]">
              <tr>
                <th className="p-3">No Order</th>
                <th className="p-3">Layanan</th>
                <th className="p-3">Nilai Transaksi</th>
                <th className="p-3">Komisi Platform (15%)</th>
                <th className="p-3">Pendapatan Bersih Mitra</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {completedOrders.map((ord) => (
                <tr key={ord.id} className="hover:bg-slate-50">
                  <td className="p-3 font-bold text-slate-900">{ord.orderNumber}</td>
                  <td className="p-3 text-slate-700">{ord.serviceCategoryName}</td>
                  <td className="p-3 text-slate-700">Rp {ord.totalPrice.toLocaleString('id-ID')}</td>
                  <td className="p-3 text-rose-600"> - Rp {ord.platformCommission.toLocaleString('id-ID')}</td>
                  <td className="p-3 font-extrabold text-emerald-700">Rp {ord.partnerPayout.toLocaleString('id-ID')}</td>
                  <td className="p-3">
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      TERCABUR / ENTERED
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
