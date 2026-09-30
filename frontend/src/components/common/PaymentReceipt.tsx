import React, { forwardRef } from 'react';

interface PaymentReceiptProps {
  payment: any;
}

export const PaymentReceipt = forwardRef<HTMLDivElement, PaymentReceiptProps>(({ payment }, ref) => {
  if (!payment) return null;

  const invoiceNumber = `INV-${payment.id.substring(0, 8).toUpperCase()}`;
  const formattedDate = new Date(payment.createdAt).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const memberName = payment.membership?.member?.fullName || payment.member?.fullName || 'Member';
  const memberEmail = payment.membership?.member?.user?.email || payment.member?.user?.email || '-';
  const planName = payment.membership?.plan?.name || payment.plan?.name || 'Paket Membership';
  const planDuration = payment.membership?.plan?.durationInDays ? `${payment.membership.plan.durationInDays} Hari` : '-';
  const amountFormatted = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(payment.amount);

  return (
    <div
      ref={ref}
      className="p-8 bg-white text-zinc-900 rounded-lg max-w-md mx-auto font-sans shadow-lg border border-zinc-200"
      style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
    >
      {/* Brand Header */}
      <div className="text-center pb-6 border-b border-dashed border-zinc-300">
        <h1 className="text-2xl font-black tracking-tight text-zinc-950 uppercase">
          KINETIC CLUB
        </h1>
        <p className="text-[11px] font-mono tracking-widest text-zinc-500 uppercase mt-1">
          SUDIRMAN ATHLETIC CLUB • JAKARTA
        </p>
        <p className="text-xs text-zinc-400 mt-0.5">Jl. Jend. Sudirman Kav. 21, Jakarta Pusat</p>
      </div>

      {/* Invoice Title & Meta */}
      <div className="py-4 border-b border-dashed border-zinc-300 space-y-2 text-xs">
        <div className="flex justify-between items-center">
          <span className="text-zinc-500 font-mono uppercase">No. Transaksi</span>
          <span className="font-mono font-bold text-zinc-900">{invoiceNumber}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-zinc-500 font-mono uppercase">Waktu</span>
          <span className="text-zinc-800">{formattedDate} WIB</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-zinc-500 font-mono uppercase">Status</span>
          <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
            {payment.status === 'PAID' ? 'LUNAS' : payment.status}
          </span>
        </div>
      </div>

      {/* Member Details */}
      <div className="py-4 border-b border-dashed border-zinc-300 space-y-1 text-xs">
        <p className="font-mono text-zinc-400 text-[10px] uppercase">Rincian Pembeli</p>
        <div className="flex justify-between">
          <span className="text-zinc-600">Nama:</span>
          <span className="font-semibold text-zinc-900">{memberName}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-zinc-600">Email:</span>
          <span className="text-zinc-800">{memberEmail}</span>
        </div>
      </div>

      {/* Itemized Table */}
      <div className="py-4 border-b border-dashed border-zinc-300 space-y-3 text-xs">
        <p className="font-mono text-zinc-400 text-[10px] uppercase">Rincian Item</p>
        <div className="flex justify-between items-start">
          <div>
            <p className="font-bold text-zinc-900">{planName}</p>
            <p className="text-[11px] text-zinc-500">Durasi: {planDuration}</p>
          </div>
          <span className="font-mono font-semibold text-zinc-900">{amountFormatted}</span>
        </div>
      </div>

      {/* Payment Summary */}
      <div className="py-4 border-b-2 border-zinc-900 space-y-2 text-xs">
        <div className="flex justify-between items-center">
          <span className="text-zinc-600">Metode Bayar:</span>
          <span className="font-mono font-bold text-zinc-900">{payment.paymentMethod}</span>
        </div>
        <div className="flex justify-between items-baseline pt-2">
          <span className="font-bold text-sm text-zinc-950 uppercase">Total Bayar:</span>
          <span className="font-mono text-lg font-black text-zinc-950">{amountFormatted}</span>
        </div>
      </div>

      {/* Footer */}
      <div className="pt-6 text-center text-[10px] text-zinc-500 space-y-1 font-mono">
        <p>*** TANDA TERIMA PEMBAYARAN RESMI ***</p>
        <p>Simpan dokumen ini sebagai bukti akses keanggotaan aktif.</p>
        <p className="text-zinc-400 pt-2">kinetic.club // 021-555-8900</p>
      </div>
    </div>
  );
});

PaymentReceipt.displayName = 'PaymentReceipt';
