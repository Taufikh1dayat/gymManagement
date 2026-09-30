import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, RefreshCw, CheckCircle2, AlertCircle, X, CreditCard, Search, Banknote, Printer } from 'lucide-react';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Modal } from '../../components/common/Modal';
import { GymService } from '../../services/gym.service';
import { PaymentReceipt } from '../../components/common/PaymentReceipt';
import { useReactToPrint } from 'react-to-print';

export const ManagePaymentsPage: React.FC = () => {
    const [payments, setPayments] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Receipt Print State
    const [selectedPaymentForReceipt, setSelectedPaymentForReceipt] = useState<any | null>(null);
    const [isReceiptModalOpen, setIsReceiptModalOpen] = useState(false);
    const receiptRef = useRef<HTMLDivElement>(null);

    const handlePrint = useReactToPrint({
        contentRef: receiptRef,
        documentTitle: selectedPaymentForReceipt ? `INVOICE-${selectedPaymentForReceipt.id.substring(0, 8).toUpperCase()}` : 'INVOICE',
    });

    // Summary data
    const [currentMonthTransactions, setCurrentMonthTransactions] = useState(0);
    const [currentMonthRevenue, setCurrentMonthRevenue] = useState(0);
    const [pendingTransactions, setPendingTransactions] = useState(0);

    // Modal state
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalStep, setModalStep] = useState(1);
    
    // Form state
    const [searchQuery, setSearchQuery] = useState('');
    const [members, setMembers] = useState<any[]>([]);
    const [isSearchingMembers, setIsSearchingMembers] = useState(false);
    const [selectedMember, setSelectedMember] = useState<any | null>(null);

    const [plans, setPlans] = useState<any[]>([]);
    const [selectedPlan, setSelectedPlan] = useState<any | null>(null);

    const [paymentMethod, setPaymentMethod] = useState('CASH');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);

    const fetchPayments = async () => {
        try {
            setIsLoading(true);
            setError(null);
            const data = await GymService.getPayments();
            const paymentsArray = Array.isArray(data) ? data : (data?.payments || []);
            setPayments(paymentsArray);
            
            // Calculate summaries
            const now = new Date();
            const currentMonth = now.getMonth();
            const currentYear = now.getFullYear();

            let currTransactions = 0;
            let currRevenue = 0;
            let pending = 0;

            paymentsArray.forEach((p: any) => {
                const pDate = new Date(p.createdAt);
                if (pDate.getMonth() === currentMonth && pDate.getFullYear() === currentYear) {
                    currTransactions++;
                    if (p.status === 'PAID') {
                        currRevenue += p.amount;
                    }
                }
                if (p.status !== 'PAID') {
                    pending++;
                }
            });

            setCurrentMonthTransactions(currTransactions);
            setCurrentMonthRevenue(currRevenue);
            setPendingTransactions(pending);
        } catch (err: any) {
            setError(err.message || 'Gagal memuat data pembayaran.');
        } finally {
            setIsLoading(false);
        }
    };

    const fetchPlans = async () => {
        try {
            const data = await GymService.getMembershipPlans(true);
            setPlans(data);
        } catch (err) {
            console.error('Failed to fetch plans', err);
        }
    };

    useEffect(() => {
        fetchPayments();
        fetchPlans();
    }, []);

    useEffect(() => {
        const searchTimer = setTimeout(async () => {
            if (searchQuery.trim().length > 1) {
                setIsSearchingMembers(true);
                try {
                    const results = await GymService.getMembers(searchQuery);
                    setMembers(results);
                } catch (err) {
                    console.error('Search failed', err);
                } finally {
                    setIsSearchingMembers(false);
                }
            } else {
                setMembers([]);
            }
        }, 300);

        return () => clearTimeout(searchTimer);
    }, [searchQuery]);

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(amount);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const handleRecordPayment = async () => {
        if (!selectedMember || !selectedPlan) return;

        setIsSubmitting(true);
        setSubmitError(null);
        
        try {
            const membership = await GymService.subscribePlanForMember(selectedMember.id, selectedPlan.id);
            await GymService.recordPaymentForMember(selectedMember.id, membership.id, selectedPlan.price, paymentMethod);
            
            setSubmitSuccess(true);
            fetchPayments();
            
            setTimeout(() => {
                closeModal();
            }, 2000);
        } catch (err: any) {
            setSubmitError(err.message || 'Terjadi kesalahan saat mencatat pembayaran.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setModalStep(1);
        setSearchQuery('');
        setMembers([]);
        setSelectedMember(null);
        setSelectedPlan(null);
        setPaymentMethod('CASH');
        setSubmitSuccess(false);
        setSubmitError(null);
    };

    return (
        <DashboardLayout title="Riwayat & Pencatatan Pembayaran" subtitle="Pantau seluruh transaksi dan catat pembayaran baru.">
            <div className="space-y-8">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
                    <div>
                        <h1 className="text-3xl font-heading font-black text-white tracking-tight">
                            RIWAYAT & PENCATATAN PEMBAYARAN
                        </h1>
                        <p className="text-zinc-400 font-mono text-sm mt-2 tracking-wide uppercase">
                            Kelola Transaksi dan Keuangan Member
                        </p>
                    </div>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center gap-2 bg-gold-400 hover:bg-gold-300 text-zinc-950 px-6 py-3 rounded-none font-mono font-bold tracking-widest transition-colors"
                    >
                        <Plus className="w-5 h-5" />
                        CATAT PEMBAYARAN
                    </button>
                </div>

                {/* Error/Feedback Bar */}
                <AnimatePresence>
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="bg-red-500/10 border border-red-500/50 p-4 rounded-lg flex items-start gap-3"
                        >
                            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                            <div className="flex-1">
                                <h3 className="text-red-500 font-bold font-mono tracking-wider">ERROR SYSTEM</h3>
                                <p className="text-red-400 text-sm mt-1">{error}</p>
                            </div>
                            <button onClick={() => setError(null)} className="text-red-500 hover:text-red-400 transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-zinc-900 border border-zinc-800 p-6 relative overflow-hidden group">
                        <div className="absolute -right-4 -top-4 w-24 h-24 bg-gold-400/5 rounded-full blur-2xl group-hover:bg-gold-400/10 transition-colors" />
                        <div className="flex items-center gap-4 mb-4">
                            <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg">
                                <CreditCard className="w-6 h-6 text-gold-400" />
                            </div>
                            <h3 className="text-zinc-400 font-mono text-sm tracking-wider uppercase">Transaksi Bulan Ini</h3>
                        </div>
                        <p className="text-3xl font-heading font-black text-white">{isLoading ? '-' : currentMonthTransactions}</p>
                    </div>

                    <div className="bg-zinc-900 border border-zinc-800 p-6 relative overflow-hidden group">
                        <div className="absolute -right-4 -top-4 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-colors" />
                        <div className="flex items-center gap-4 mb-4">
                            <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg">
                                <Banknote className="w-6 h-6 text-emerald-500" />
                            </div>
                            <h3 className="text-zinc-400 font-mono text-sm tracking-wider uppercase">Omzet Bulan Ini</h3>
                        </div>
                        <p className="text-3xl font-heading font-black text-emerald-400">{isLoading ? '-' : formatCurrency(currentMonthRevenue)}</p>
                    </div>

                    <div className="bg-zinc-900 border border-zinc-800 p-6 relative overflow-hidden group">
                        <div className="absolute -right-4 -top-4 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-colors" />
                        <div className="flex items-center gap-4 mb-4">
                            <div className="p-3 bg-zinc-950 border border-zinc-800 rounded-lg">
                                <RefreshCw className="w-6 h-6 text-amber-500" />
                            </div>
                            <h3 className="text-zinc-400 font-mono text-sm tracking-wider uppercase">Transaksi Pending</h3>
                        </div>
                        <p className="text-3xl font-heading font-black text-amber-500">{isLoading ? '-' : pendingTransactions}</p>
                    </div>
                </div>

                {/* Table Section */}
                <div className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden">
                    <div className="flex items-center justify-between p-6 border-b border-zinc-800">
                        <h2 className="text-lg font-heading font-bold text-white tracking-wider">DAFTAR TRANSAKSI</h2>
                        <button
                            onClick={fetchPayments}
                            disabled={isLoading}
                            className="text-zinc-400 hover:text-gold-400 transition-colors disabled:opacity-50"
                        >
                            <RefreshCw className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
                        </button>
                    </div>
                    
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-zinc-950 border-b border-zinc-800">
                                <tr>
                                    <th className="px-6 py-4 text-xs font-mono tracking-widest text-zinc-500 uppercase">#</th>
                                    <th className="px-6 py-4 text-xs font-mono tracking-widest text-zinc-500 uppercase">Invoice</th>
                                    <th className="px-6 py-4 text-xs font-mono tracking-widest text-zinc-500 uppercase">Member</th>
                                    <th className="px-6 py-4 text-xs font-mono tracking-widest text-zinc-500 uppercase">Paket</th>
                                    <th className="px-6 py-4 text-xs font-mono tracking-widest text-zinc-500 uppercase">Jumlah</th>
                                    <th className="px-6 py-4 text-xs font-mono tracking-widest text-zinc-500 uppercase">Metode</th>
                                    <th className="px-6 py-4 text-xs font-mono tracking-widest text-zinc-500 uppercase">Status</th>
                                    <th className="px-6 py-4 text-xs font-mono tracking-widest text-zinc-500 uppercase">Tanggal</th>
                                    <th className="px-6 py-4 text-xs font-mono tracking-widest text-zinc-500 uppercase text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-800/50">
                                {isLoading ? (
                                    <tr>
                                        <td colSpan={9} className="px-6 py-12 text-center text-zinc-500 font-mono">
                                            <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-4 text-gold-400" />
                                            MEMUAT DATA...
                                        </td>
                                    </tr>
                                ) : payments.length === 0 ? (
                                    <tr>
                                        <td colSpan={9} className="px-6 py-12 text-center text-zinc-500 font-mono">
                                            BELUM ADA TRANSAKSI
                                        </td>
                                    </tr>
                                ) : (
                                    payments.map((p, index) => (
                                        <tr key={p.id} className="hover:bg-zinc-800/40 transition-colors">
                                            <td className="px-6 py-4 text-sm text-zinc-400">{index + 1}</td>
                                            <td className="px-6 py-4 text-sm font-mono text-zinc-300">
                                                INV-{p.id.substring(0, 8).toUpperCase()}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-white font-medium">
                                                {p.membership?.member?.fullName || '-'}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-zinc-400">
                                                {p.membership?.plan?.name || '-'}
                                            </td>
                                            <td className="px-6 py-4 text-sm font-mono text-white">
                                                {formatCurrency(p.amount)}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-zinc-400">
                                                {p.paymentMethod}
                                            </td>
                                            <td className="px-6 py-4 text-sm">
                                                {p.status === 'PAID' && (
                                                    <span className="inline-flex items-center px-2 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-mono font-bold tracking-wider rounded border border-emerald-500/20">
                                                        LUNAS
                                                    </span>
                                                )}
                                                {p.status === 'PENDING' && (
                                                    <span className="inline-flex items-center px-2 py-1 bg-amber-500/10 text-amber-400 text-xs font-mono font-bold tracking-wider rounded border border-amber-500/20">
                                                        MENUNGGU
                                                    </span>
                                                )}
                                                {p.status === 'FAILED' && (
                                                    <span className="inline-flex items-center px-2 py-1 bg-red-500/10 text-red-400 text-xs font-mono font-bold tracking-wider rounded border border-red-500/20">
                                                        GAGAL
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-zinc-400">
                                                {formatDate(p.createdAt)}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-right">
                                                <button
                                                    onClick={() => {
                                                        setSelectedPaymentForReceipt(p);
                                                        setIsReceiptModalOpen(true);
                                                    }}
                                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-gold-400 hover:text-gold-300 rounded text-xs font-semibold border border-zinc-700 hover:border-gold-400/40 transition-colors"
                                                    title="Cetak Struk / Invoice"
                                                >
                                                    <Printer className="w-3.5 h-3.5" />
                                                    <span>Struk</span>
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Record Payment Modal */}
                <Modal
                    isOpen={isModalOpen}
                    onClose={closeModal}
                    title="CATAT PEMBAYARAN BARU"
                >
                    <div className="p-6">
                        {submitSuccess ? (
                            <div className="text-center py-8 space-y-4">
                                <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20">
                                    <CheckCircle2 className="w-8 h-8" />
                                </div>
                                <h3 className="text-xl font-heading font-bold text-white">PEMBAYARAN BERHASIL DICATAT</h3>
                                <p className="text-zinc-400 font-mono text-sm">Sistem sedang memperbarui data...</p>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                {/* Stepper Indicator */}
                                <div className="flex items-center justify-between mb-8 border-b border-zinc-800 pb-6">
                                    {[1, 2, 3].map((step) => (
                                        <div key={step} className="flex items-center gap-2">
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-mono text-sm border ${
                                                modalStep === step 
                                                    ? 'bg-gold-400 text-zinc-950 border-gold-400 font-bold'
                                                    : modalStep > step
                                                        ? 'bg-zinc-800 text-white border-zinc-700'
                                                        : 'bg-zinc-950 text-zinc-500 border-zinc-800'
                                            }`}>
                                                {step}
                                            </div>
                                            <span className={`text-xs font-mono tracking-widest hidden sm:block ${
                                                modalStep === step ? 'text-gold-400' : 'text-zinc-500'
                                            }`}>
                                                {step === 1 ? 'MEMBER' : step === 2 ? 'PAKET' : 'BAYAR'}
                                            </span>
                                            {step < 3 && <div className="w-8 sm:w-12 h-px bg-zinc-800 ml-2" />}
                                        </div>
                                    ))}
                                </div>

                                {submitError && (
                                    <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-mono rounded">
                                        {submitError}
                                    </div>
                                )}

                                {modalStep === 1 && (
                                    <div className="space-y-4">
                                        <label className="block text-xs font-mono tracking-widest text-zinc-400 uppercase">Cari Member</label>
                                        <div className="relative">
                                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                                            <input
                                                type="text"
                                                value={searchQuery}
                                                onChange={(e) => setSearchQuery(e.target.value)}
                                                placeholder="Nama atau Email..."
                                                className="w-full bg-zinc-950 border border-zinc-700 rounded-lg pl-10 pr-4 py-3 text-white placeholder:text-zinc-600 focus:border-gold-400 focus:ring-1 focus:ring-gold-400 transition-colors outline-none"
                                            />
                                        </div>
                                        
                                        <div className="mt-4 max-h-60 overflow-y-auto space-y-2 border border-zinc-800 rounded-lg bg-zinc-950 p-2">
                                            {isSearchingMembers ? (
                                                <div className="p-4 text-center text-zinc-500 font-mono text-sm">Mencari...</div>
                                            ) : members.length === 0 && searchQuery.length > 1 ? (
                                                <div className="p-4 text-center text-zinc-500 font-mono text-sm">Member tidak ditemukan</div>
                                            ) : members.length === 0 ? (
                                                <div className="p-4 text-center text-zinc-500 font-mono text-sm">Ketik untuk mencari member</div>
                                            ) : (
                                                members.map(member => (
                                                    <div 
                                                        key={member.id}
                                                        onClick={() => setSelectedMember(member)}
                                                        className={`p-3 rounded cursor-pointer border transition-colors flex items-center justify-between ${
                                                            selectedMember?.id === member.id 
                                                                ? 'bg-gold-400/10 border-gold-400/50 text-white'
                                                                : 'border-transparent hover:bg-zinc-900 text-zinc-400'
                                                        }`}
                                                    >
                                                        <div>
                                                            <div className="font-bold text-sm">{member.fullName}</div>
                                                            <div className="text-xs opacity-70 font-mono mt-1">{member.email}</div>
                                                        </div>
                                                        {selectedMember?.id === member.id && <CheckCircle2 className="w-5 h-5 text-gold-400" />}
                                                    </div>
                                                ))
                                            )}
                                        </div>
                                        <div className="flex justify-end pt-4">
                                            <button 
                                                onClick={() => setModalStep(2)}
                                                disabled={!selectedMember}
                                                className="bg-gold-400 hover:bg-gold-300 disabled:bg-zinc-800 disabled:text-zinc-500 text-zinc-950 px-6 py-2 rounded font-mono font-bold tracking-widest transition-colors"
                                            >
                                                LANJUT
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {modalStep === 2 && (
                                    <div className="space-y-4">
                                        <label className="block text-xs font-mono tracking-widest text-zinc-400 uppercase">Pilih Paket Membership</label>
                                        <div className="grid grid-cols-1 gap-3">
                                            {plans.map(plan => (
                                                <div 
                                                    key={plan.id}
                                                    onClick={() => setSelectedPlan(plan)}
                                                    className={`p-4 rounded border transition-colors cursor-pointer ${
                                                        selectedPlan?.id === plan.id
                                                            ? 'bg-gold-400/10 border-gold-400 text-white'
                                                            : 'bg-zinc-950 border-zinc-800 hover:border-zinc-600 text-zinc-300'
                                                    }`}
                                                >
                                                    <div className="flex justify-between items-start">
                                                        <div>
                                                            <div className="font-bold">{plan.name}</div>
                                                            <div className="text-xs text-zinc-500 font-mono mt-1">{plan.durationInDays} Hari</div>
                                                        </div>
                                                        <div className="font-mono font-bold text-gold-400">
                                                            {formatCurrency(plan.price)}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="flex justify-between pt-4">
                                            <button 
                                                onClick={() => setModalStep(1)}
                                                className="bg-zinc-800 hover:bg-zinc-700 text-white px-6 py-2 rounded font-mono font-bold tracking-widest transition-colors"
                                            >
                                                KEMBALI
                                            </button>
                                            <button 
                                                onClick={() => setModalStep(3)}
                                                disabled={!selectedPlan}
                                                className="bg-gold-400 hover:bg-gold-300 disabled:bg-zinc-800 disabled:text-zinc-500 text-zinc-950 px-6 py-2 rounded font-mono font-bold tracking-widest transition-colors"
                                            >
                                                LANJUT
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {modalStep === 3 && (
                                    <div className="space-y-6">
                                        <div className="bg-zinc-950 border border-zinc-800 p-4 rounded-lg space-y-3">
                                            <div className="flex justify-between text-sm">
                                                <span className="text-zinc-500 font-mono">Member:</span>
                                                <span className="text-white font-medium">{selectedMember?.fullName}</span>
                                            </div>
                                            <div className="flex justify-between text-sm">
                                                <span className="text-zinc-500 font-mono">Paket:</span>
                                                <span className="text-white font-medium">{selectedPlan?.name}</span>
                                            </div>
                                            <div className="border-t border-zinc-800 pt-3 flex justify-between items-center">
                                                <span className="text-zinc-400 font-mono font-bold uppercase tracking-wider">Total Tagihan:</span>
                                                <span className="text-xl font-mono font-bold text-gold-400">
                                                    {formatCurrency(selectedPlan?.price || 0)}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="block text-xs font-mono tracking-widest text-zinc-400 uppercase">Metode Pembayaran</label>
                                            <select
                                                value={paymentMethod}
                                                onChange={(e) => setPaymentMethod(e.target.value)}
                                                className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:border-gold-400 focus:ring-1 focus:ring-gold-400 transition-colors outline-none"
                                            >
                                                <option value="CASH">Tunai (Cash)</option>
                                                <option value="TRANSFER">Transfer Bank</option>
                                                <option value="QRIS">QRIS</option>
                                            </select>
                                        </div>

                                        <div className="flex justify-between pt-4">
                                            <button 
                                                onClick={() => setModalStep(2)}
                                                disabled={isSubmitting}
                                                className="bg-zinc-800 hover:bg-zinc-700 text-white px-6 py-2 rounded font-mono font-bold tracking-widest transition-colors disabled:opacity-50"
                                            >
                                                KEMBALI
                                            </button>
                                            <button 
                                                onClick={handleRecordPayment}
                                                disabled={isSubmitting}
                                                className="bg-gold-400 hover:bg-gold-300 disabled:opacity-50 text-zinc-950 px-6 py-2 rounded font-mono font-bold tracking-widest transition-colors flex items-center gap-2"
                                            >
                                                {isSubmitting ? (
                                                    <>
                                                        <RefreshCw className="w-4 h-4 animate-spin" />
                                                        MEMPROSES...
                                                    </>
                                                ) : (
                                                    'SIMPAN PEMBAYARAN'
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </Modal>

                {/* Receipt Preview & Print Modal */}
                <Modal
                    isOpen={isReceiptModalOpen}
                    onClose={() => setIsReceiptModalOpen(false)}
                    title="CETAK STRUK PEMBAYARAN"
                    subtitle="Tinjau dan cetak bukti pembayaran resmi atau simpan sebagai PDF."
                    maxWidth="max-w-lg"
                >
                    <div className="space-y-6">
                        <div className="bg-zinc-950 p-4 rounded-lg overflow-y-auto max-h-[60vh] border border-zinc-800">
                            <PaymentReceipt
                                ref={receiptRef}
                                payment={selectedPaymentForReceipt}
                            />
                        </div>

                        <div className="flex items-center justify-end gap-3 pt-2 border-t border-zinc-800">
                            <button
                                type="button"
                                onClick={() => setIsReceiptModalOpen(false)}
                                className="px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded font-semibold text-sm transition"
                            >
                                Tutup
                            </button>
                            <button
                                type="button"
                                onClick={() => handlePrint()}
                                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold-400 hover:bg-gold-300 text-zinc-950 rounded font-bold text-sm shadow transition"
                            >
                                <Printer className="w-4 h-4" />
                                <span>Cetak / Simpan PDF</span>
                            </button>
                        </div>
                    </div>
                </Modal>
            </div>
        </DashboardLayout>
    );
};
