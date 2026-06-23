'use client';

import { useState } from 'react';
import { ArrowLeft, Target, Plus, Trash2, Check } from 'lucide-react';
import Link from 'next/link';
import { formatEuro } from '@/lib/mockData';

type Goal = {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  completed: boolean;
};

const mockGoals: Goal[] = [
  {
    id: '1',
    name: 'Emergency Fund',
    targetAmount: 5000,
    currentAmount: 1250,
    completed: false,
  },
  {
    id: '2',
    name: 'Summer Vacation',
    targetAmount: 2000,
    currentAmount: 750,
    completed: false,
  },
];

export default function GoalsPage() {
  const [goals, setGoals] = useState<Goal[]>(mockGoals);
  const [showNewGoalForm, setShowNewGoalForm] = useState(false);
  const [newGoalName, setNewGoalName] = useState('');
  const [newGoalTarget, setNewGoalTarget] = useState('');

  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newGoalName || !newGoalTarget) return;

    const newGoal: Goal = {
      id: Date.now().toString(),
      name: newGoalName,
      targetAmount: parseFloat(newGoalTarget),
      currentAmount: 0,
      completed: false,
    };

    setGoals([...goals, newGoal]);
    setNewGoalName('');
    setNewGoalTarget('');
    setShowNewGoalForm(false);
  };

  const handleDeleteGoal = (id: string) => {
    setGoals(goals.filter(g => g.id !== id));
  };

  const calculateProgress = (goal: Goal): number => {
    return Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
  };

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
              <Link href="/transactions" className="text-text-secondary hover:text-text-primary transition-colors">
                Transactions
              </Link>
              <Link href="/goals" className="text-primary font-medium">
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
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-4xl font-display font-semibold">Savings Goals</h2>
            <p className="text-text-secondary mt-2">
              Track your progress towards what matters most.
            </p>
          </div>

          <button
            onClick={() => setShowNewGoalForm(true)}
            className="btn-primary inline-flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            New Goal
          </button>
        </div>

        {/* New Goal Form */}
        {showNewGoalForm && (
          <div className="card animate-scale-in">
            <h3 className="text-xl font-semibold mb-4">Create New Goal</h3>
            <form onSubmit={handleCreateGoal} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Goal Name
                </label>
                <input
                  type="text"
                  value={newGoalName}
                  onChange={(e) => setNewGoalName(e.target.value)}
                  placeholder="e.g., Emergency Fund, Vacation, New Car"
                  className="w-full bg-background border border-border rounded-lg px-4 py-3 text-text-primary placeholder-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Target Amount (€)
                </label>
                <input
                  type="number"
                  value={newGoalTarget}
                  onChange={(e) => setNewGoalTarget(e.target.value)}
                  placeholder="5000"
                  min="1"
                  step="0.01"
                  className="w-full bg-background border border-border rounded-lg px-4 py-3 text-text-primary placeholder-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary font-mono tabular-nums"
                  required
                />
              </div>

              <div className="flex gap-3">
                <button type="submit" className="btn-primary flex-1">
                  Create Goal
                </button>
                <button
                  type="button"
                  onClick={() => setShowNewGoalForm(false)}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Goals List */}
        <div className="space-y-4">
          {goals.map((goal) => {
            const progress = calculateProgress(goal);
            return (
              <div key={goal.id} className="card space-y-4">
                <div className="flex justify-between items-start">
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      goal.completed ? 'bg-success/10' : 'bg-accent/10'
                    }`}>
                      {goal.completed ? (
                        <Check className="w-5 h-5 text-success" />
                      ) : (
                        <Target className="w-5 h-5 text-accent" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">{goal.name}</h3>
                      <p className="text-sm text-text-tertiary">
                        <span className="font-mono tabular-nums">{formatEuro(goal.currentAmount)}</span>
                        {' '}of{' '}
                        <span className="font-mono tabular-nums">{formatEuro(goal.targetAmount)}</span>
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDeleteGoal(goal.id)}
                    className="text-text-tertiary hover:text-danger transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="w-full h-3 bg-surface-hover rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="text-right text-sm text-text-tertiary tabular-nums">
                    {progress.toFixed(1)}% complete
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {goals.length === 0 && !showNewGoalForm && (
          <div className="text-center py-12">
            <div className="w-20 h-20 mx-auto rounded-full bg-surface flex items-center justify-center mb-4">
              <Target className="w-10 h-10 text-text-tertiary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No Goals Yet</h3>
            <p className="text-text-secondary mb-6">
              Create your first savings goal to start tracking your progress.
            </p>
            <button
              onClick={() => setShowNewGoalForm(true)}
              className="btn-primary inline-flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Create Your First Goal
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
