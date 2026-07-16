import type { FeeItem, Receipt } from '@/types';
import { feeItems, receipts } from '@/data/mockData';

// TODO: Replace with Firebase/Supabase query (collection('fees'))
export async function getFeesByStudent(_studentId: string): Promise<FeeItem[]> {
  // TODO: Call backend API with studentId filter
  await new Promise((r) => setTimeout(r, 300));
  return [...feeItems];
}

// TODO: Replace with backend payment gateway integration (Razorpay/Stripe)
export async function payFee(studentId: string, _feeId: string, amount: number): Promise<Receipt> {
  // TODO: Call payment gateway + backend API
  void studentId;
  await new Promise((r) => setTimeout(r, 600));
  const receipt: Receipt = {
    id: `rc${Date.now()}`,
    studentId,
    studentName: 'Arjun Sharma',
    amount,
    type: 'Fee Payment',
    date: new Date().toISOString().split('T')[0],
    status: 'paid',
  };
  receipts.push(receipt);
  return receipt;
}

// TODO: Replace with backend getAllReceipts
export async function getAllReceipts(): Promise<Receipt[]> {
  // TODO: Call backend API
  await new Promise((r) => setTimeout(r, 300));
  return [...receipts];
}

// TODO: Replace with backend getPendingFees
export async function getPendingFees(): Promise<Receipt[]> {
  // TODO: Call backend API
  await new Promise((r) => setTimeout(r, 300));
  return receipts.filter((r) => r.status === 'pending');
}
