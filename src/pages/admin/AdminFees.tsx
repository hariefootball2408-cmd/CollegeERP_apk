import { useState, useMemo } from 'react';
import { CheckCircle2, Clock, FileText } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { receipts as initialReceipts } from '@/data/mockData';
import type { Receipt } from '@/types';

export function AdminFees() {
  const [receipts, setReceipts] = useState<Receipt[]>(initialReceipts);
  const { toast } = useToast();

  const totalCollected = receipts.filter(r => r.status === 'paid').reduce((s, r) => s + r.amount, 0);
  const totalPending = receipts.filter(r => r.status === 'pending').reduce((s, r) => s + r.amount, 0);

  const generateReceipt = (r: Receipt) => {
    toast({ title: 'Receipt Generated', description: `Receipt for ${r.studentName} - ₹${r.amount.toLocaleString()}` });
  };

  const markPaid = (id: string) => {
    setReceipts((prev) => prev.map((r) => (r.id === id ? { ...r, status: 'paid' as const } : r)));
    toast({ title: 'Payment Recorded', description: 'Fee has been marked as paid.' });
  };

  const paidReceipts = useMemo(() => receipts.filter(r => r.status === 'paid'), [receipts]);
  const pendingReceipts = useMemo(() => receipts.filter(r => r.status === 'pending'), [receipts]);

  const renderTable = (rows: Receipt[]) => (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Student</TableHead>
            <TableHead>Type</TableHead>
            <TableHead className="text-center">Amount</TableHead>
            <TableHead className="text-center">Date</TableHead>
            <TableHead className="text-center">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} className="py-8 text-center text-sm text-muted-foreground">
                No records found.
              </TableCell>
            </TableRow>
          ) : (
            rows.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="font-medium">{r.studentName}</TableCell>
                <TableCell>{r.type}</TableCell>
                <TableCell className="text-center font-semibold">₹{r.amount.toLocaleString()}</TableCell>
                <TableCell className="text-center text-muted-foreground">{r.date}</TableCell>
                <TableCell className="text-center">
                  <div className="flex items-center justify-center gap-1">
                    <Button size="icon" variant="ghost" onClick={() => generateReceipt(r)} title="Generate Receipt">
                      <FileText className="h-3.5 w-3.5" />
                    </Button>
                    {r.status === 'pending' && (
                      <Button size="sm" variant="outline" onClick={() => markPaid(r.id)}>
                        Mark Paid
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <Card className="overflow-hidden border-0 shadow-md">
          <div className="flex items-center justify-between bg-gradient-to-br from-green-500 to-emerald-600 p-4 text-white">
            <div>
              <p className="text-xs opacity-90">Total Collected</p>
              <p className="mt-1 text-2xl font-bold">₹{totalCollected.toLocaleString()}</p>
            </div>
            <CheckCircle2 className="h-8 w-8 opacity-80" />
          </div>
        </Card>
        <Card className="overflow-hidden border-0 shadow-md">
          <div className="flex items-center justify-between bg-gradient-to-br from-amber-500 to-orange-500 p-4 text-white">
            <div>
              <p className="text-xs opacity-90">Pending Fees</p>
              <p className="mt-1 text-2xl font-bold">₹{totalPending.toLocaleString()}</p>
            </div>
            <Clock className="h-8 w-8 opacity-80" />
          </div>
        </Card>
      </div>

      <Tabs defaultValue="all">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="paid">Paid</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
        </TabsList>
        <TabsContent value="all">
          <Card className="shadow-md">
            <CardContent className="p-0">{renderTable(receipts)}</CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="paid">
          <Card className="shadow-md">
            <CardContent className="p-0">{renderTable(paidReceipts)}</CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="pending">
          <Card className="shadow-md">
            <CardContent className="p-0">{renderTable(pendingReceipts)}</CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
