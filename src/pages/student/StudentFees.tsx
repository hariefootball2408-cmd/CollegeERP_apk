import { useEffect, useState } from 'react';
import { Wallet, CreditCard, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { getFeesByStudent, payFee } from '@/services/feeService';
import type { FeeItem } from '@/types';

export function StudentFees() {
  const [fees, setFees] = useState<FeeItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    getFeesByStudent('s1').then((f) => {
      setFees(f);
      setLoading(false);
    });
  }, []);

  const total = fees.reduce((s, f) => s + f.totalAmount, 0);
  const paid = fees.reduce((s, f) => s + f.paidAmount, 0);
  const pending = total - paid;

  const handlePay = async (fee: FeeItem) => {
    setPaying(fee.id);
    try {
      await payFee('s1', fee.id, fee.totalAmount - fee.paidAmount);
      setFees((prev) =>
        prev.map((f) => (f.id === fee.id ? { ...f, paidAmount: f.totalAmount } : f))
      );
      toast({ title: 'Payment Successful', description: `${fee.label} paid successfully.` });
    } catch {
      toast({ title: 'Payment Failed', description: 'Please try again.', variant: 'destructive' });
    } finally {
      setPaying(null);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-28 w-full rounded-2xl" />
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-24 w-full" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 p-4 text-white shadow-lg">
          <Wallet className="h-5 w-5 opacity-80" />
          <p className="mt-2 text-xs opacity-90">Total</p>
          <p className="text-lg font-bold">₹{total.toLocaleString()}</p>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 p-4 text-white shadow-lg">
          <CheckCircle2 className="h-5 w-5 opacity-80" />
          <p className="mt-2 text-xs opacity-90">Paid</p>
          <p className="text-lg font-bold">₹{paid.toLocaleString()}</p>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 p-4 text-white shadow-lg">
          <AlertCircle className="h-5 w-5 opacity-80" />
          <p className="mt-2 text-xs opacity-90">Pending</p>
          <p className="text-lg font-bold">₹{pending.toLocaleString()}</p>
        </div>
      </div>

      <h3 className="text-sm font-semibold text-muted-foreground">Fee Details</h3>

      {fees.map((fee) => {
        const isPaid = fee.paidAmount >= fee.totalAmount;
        return (
          <Card key={fee.id} className="shadow-md">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-950">
                    <CreditCard className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-semibold">{fee.label}</p>
                    <p className="text-xs text-muted-foreground">Due: {fee.dueDate}</p>
                  </div>
                </div>
                <Badge variant={isPaid ? 'default' : 'secondary'} className={isPaid ? 'bg-green-500 text-white' : ''}>
                  {isPaid ? 'Paid' : 'Pending'}
                </Badge>
              </div>
              <div className="mt-3 flex items-center justify-between rounded-lg bg-muted/50 p-3">
                <div>
                  <p className="text-xs text-muted-foreground">Total: ₹{fee.totalAmount.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">Paid: ₹{fee.paidAmount.toLocaleString()}</p>
                </div>
                <p className="text-sm font-bold text-amber-600">
                  Pending: ₹{(fee.totalAmount - fee.paidAmount).toLocaleString()}
                </p>
              </div>
              {!isPaid && (
                <Button
                  onClick={() => handlePay(fee)}
                  disabled={paying === fee.id}
                  className="mt-3 w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white"
                >
                  {paying === fee.id ? (
                    <><Clock className="mr-2 h-4 w-4 animate-spin" /> Processing...</>
                  ) : (
                    'Pay Now'
                  )}
                </Button>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
