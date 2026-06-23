'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, Coins, Target, ArrowRight, Calendar } from 'lucide-react';
import Link from 'next/link';
import { generateMockTransactions, calculateTotalSavings, formatEuro, formatRelativeDate, type Transaction } from '@/lib/mockData';

export default function DashboardPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [totalSavings, setTotalSavings] = useState(0);
  const [thisWeekSavings, setThisWeekSavings] = useState(0);
  const [thisMonthSavings, setThisMonthSavings] = useState(0);

  useEffect(() => {
    // Generate mock transactions
    const mockTxs = generateMockTransactions(30);
    setTransactions(mockTxs);

    // Calculate total savings
    const total = calculateTotalSavings(mockTxs);
    setTotalSavings(total);

    // Calculate this week's savings
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const weekTxs = mockTxs.filter(tx => tx.date >= oneWeekAgo);
    setThisWeekSavings(calculateTotalSavings(weekTxs));

    // Calculate this month's savings
    const oneMonthAgo = new Date();
    oneMonthAgo.setDate(oneMonthAgo.getDate() - 30);
    const monthTxs = mockTxs.filter(tx => tx.date >= oneMonthAgo);
    setThisMonthSavings(calculateTotalSavings(monthTxs));
  }, []);

  const recentTransactions = transactions.slice(0, 5);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-display font-semibold gradient-text">Runda</h1>
            <nav className="flex gap-6 text-sm">
              <Link href="/dashboard" className="text-primary font-medium">
                Dashboard
              </Link>
              <Link href="/transactions" className="text-text-secondary hover:text-text-primary transition-colors">
                Transactions
              </Link>
              <Link href="/goals" className="text-text-secondary hover:text-text-primary transition-colors">
                Goals
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-6 py-12 space-y-8">
        {/* Total Savings Hero */}
        <div className="glass rounded-2xl p-8 md:p-12 text-center space-y-4 animate-fade-in">
          <p className="text-text-secondary text-sm uppercase tracking-wide">Total Savings</p>
          <h2 className="text-6xl md:text-7xl font-display font-semibold gradient-text tabular-nums">
            {formatEuro(totalSavings)}
          </h2>
          <p className="text-text-secondary">
            Saved from {transactions.length} transactions over the last 30 days
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 gap-6 animate-slide-up animation-delay-200">
          <div className="card space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-success" />
              </div>
              <p className="text-text-secondary text-sm">This Week</p>
            </div>
            <p className="text-3xl font-display font-semibold tabular-nums">
              {formatEuro(thisWeekSavings)}
            </p>
          </div>

          <div className="card space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <p className="text-text-secondary text-sm">This Month</p>
            </div>
            <p className="text-3xl font-display font-semibold tabular-nums">
              {formatEuro(thisMonthSavings)}
            </p>
          </div>

          <div className="card space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                <Coins className="w-5 h-5 text-accent" />
              </div>
              <p className="text-text-secondary text-sm">Avg Per Day</p>
            </div>
            <p className="text-3xl font-display font-semibold tabular-nums">
              {formatEuro(totalSavings / 30)}
            </p>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-semibold">Recent Activity</h3>
            <Link
              href="/transactions"
              className="text-primary hover:text-primary-light transition-colors inline-flex items-center gap-1 text-sm"
            >
              View All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-3">
            {recentTransactions.map((tx) => (
              <div key={tx.id} className="card flex justify-between items-center">
                <div>
                  <p className="font-medium">{tx.merchant}</p>
                  <p className="text-sm text-text-tertiary">{formatRelativeDate(tx.date)}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-text-secondary">{formatEuro(tx.amount)}</p>
                  <p className="text-sm text-success font-mono">+{formatEuro(tx.roundupAmount)} saved</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Goals CTA */}
        <div className="card flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
              <Target className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold">Set a Savings Goal</h3>
              <p className="text-sm text-text-secondary">Track progress towards what matters</p>
            </div>
          </div>
          <Link href="/goals" className="btn-primary">
            Create Goal
          </Link>
        </div>
      </div>
    </div>
  );
}
