'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, TrendingUp, Calendar } from 'lucide-react';
import Link from 'next/link';
import { generateMockTransactions, calculateTotalSavings, formatEuro, type Transaction } from '@/lib/mockData';

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filter, setFilter] = useState<'all' | 'week' | 'month'>('all');

  useEffect(() => {
    const mockTxs = generateMockTransactions(30);
    setTransactions(mockTxs);
  }, []);

  const filteredTransactions = transactions.filter(tx => {
    if (filter === 'all') return true;

    const now = new Date();
    if (filter === 'week') {
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      return tx.date >= weekAgo;
    }
    if (filter === 'month') {
      const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      return tx.date >= monthAgo;
    }
    return true;
  });

  const totalRoundups = calculateTotalSavings(filteredTransactions);

  // Group transactions by date
  const groupedTransactions = filteredTransactions.reduce((groups, tx) => {
    const dateKey = tx.date.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
    if (!groups[dateKey]) {
      groups[dateKey] = [];
    }
    groups[dateKey].push(tx);
    return groups;
  }, {} as Record<string, Transaction[]>);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-display font-semibold gradient-text">Runda</h1>
            <nav className="flex gap-6 text-sm">
              <Link href="/dashboard" className="text-text-secondary hover:text-text-primary transition-colors">
                Dashboard
              </Link>
              <Link href="/transactions" className="text-primary font-medium">
                Transactions
              </Link>
              <Link href="/goals" className="text-text-secondary hover:text-text-primary transition-colors">
                Goals
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-12 space-y-8">
        {/* Back link */}
        <Link
          href="/dashboard"
          className="text-text-secondary hover:text-text-primary transition-colors inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        {/* Header */}
        <div className="space-y-4">
          <h2 className="text-4xl font-display font-semibold">Transaction History</h2>
          <p className="text-text-secondary">
            All your purchases and round-up savings in one place.
          </p>
        </div>

        {/* Summary Card */}
        <div className="glass rounded-2xl p-6 flex items-center justify-between">
          <div>
            <p className="text-text-secondary text-sm mb-1">Total Round-Up Savings</p>
            <p className="text-4xl font-display font-semibold gradient-text tabular-nums">
              {formatEuro(totalRoundups)}
            </p>
          </div>
          <div className="w-16 h-16 rounded-xl bg-success/10 flex items-center justify-center">
            <TrendingUp className="w-8 h-8 text-success" />
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 border-b border-border">
          {[
            { key: 'all', label: 'All Time' },
            { key: 'month', label: 'This Month' },
            { key: 'week', label: 'This Week' },
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setFilter(key as typeof filter)}
              className={`px-4 py-3 text-sm font-medium transition-colors border-b-2 ${
                filter === key
                  ? 'border-primary text-primary'
                  : 'border-transparent text-text-secondary hover:text-text-primary'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Transactions List */}
        <div className="space-y-8">
          {Object.entries(groupedTransactions).map(([dateKey, txs]) => (
            <div key={dateKey} className="space-y-3">
              <div className="flex items-center gap-2 text-text-tertiary text-sm">
                <Calendar className="w-4 h-4" />
                <span>{dateKey}</span>
              </div>

              <div className="space-y-2">
                {txs.map((tx) => (
                  <div key={tx.id} className="card">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-text-primary">{tx.merchant}</p>
                        <p className="text-sm text-text-tertiary">{tx.category}</p>
                      </div>

                      <div className="text-right space-y-1">
                        <p className="font-mono text-text-secondary tabular-nums">
                          {formatEuro(tx.amount)}
                        </p>
                        <div className="flex items-center gap-1 justify-end">
                          <span className="text-xs text-text-tertiary">Round-up:</span>
                          <span className="text-sm text-success font-mono tabular-nums">
                            +{formatEuro(tx.roundupAmount)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {filteredTransactions.length === 0 && (
          <div className="text-center py-12 text-text-tertiary">
            No transactions found for this period.
          </div>
        )}
      </div>
    </div>
  );
}
