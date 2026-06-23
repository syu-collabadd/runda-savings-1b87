// Mock transaction data generator

export type Transaction = {
  id: string;
  merchant: string;
  amount: number;
  roundupAmount: number;
  category: string;
  date: Date;
};

const merchants = [
  { name: 'Starbucks', category: 'Food & Drink' },
  { name: 'ICA Supermarket', category: 'Groceries' },
  { name: 'Spotify', category: 'Entertainment' },
  { name: 'SL Transport', category: 'Transportation' },
  { name: 'H&M', category: 'Shopping' },
  { name: 'Netflix', category: 'Entertainment' },
  { name: 'Hemköp', category: 'Groceries' },
  { name: 'Pressbyrån', category: 'Convenience' },
  { name: 'Circle K', category: 'Gas & Fuel' },
  { name: 'Coop', category: 'Groceries' },
  { name: 'Max Burgers', category: 'Food & Drink' },
  { name: 'Apoteket', category: 'Health' },
  { name: 'Stadium', category: 'Shopping' },
  { name: 'Åhléns', category: 'Shopping' },
  { name: 'Willys', category: 'Groceries' },
];

// Calculate round-up to nearest euro
export function calculateRoundup(amount: number): number {
  const rounded = Math.ceil(amount);
  return rounded - amount;
}

// Generate a random transaction
function generateTransaction(daysAgo: number): Transaction {
  const merchant = merchants[Math.floor(Math.random() * merchants.length)];
  const amount = parseFloat((Math.random() * 50 + 2).toFixed(2)); // €2-€52
  const roundupAmount = calculateRoundup(amount);

  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  date.setHours(Math.floor(Math.random() * 24));
  date.setMinutes(Math.floor(Math.random() * 60));

  return {
    id: `tx_${Date.now()}_${Math.random().toString(36).substring(7)}`,
    merchant: merchant.name,
    amount,
    roundupAmount,
    category: merchant.category,
    date,
  };
}

// Generate mock transactions for the last N days
export function generateMockTransactions(days: number = 30): Transaction[] {
  const transactions: Transaction[] = [];

  for (let day = 0; day < days; day++) {
    // Generate 2-5 transactions per day
    const txCount = Math.floor(Math.random() * 4) + 2;
    for (let i = 0; i < txCount; i++) {
      transactions.push(generateTransaction(day));
    }
  }

  // Sort by date descending (newest first)
  return transactions.sort((a, b) => b.date.getTime() - a.date.getTime());
}

// Calculate total savings from transactions
export function calculateTotalSavings(transactions: Transaction[]): number {
  return transactions.reduce((sum, tx) => sum + tx.roundupAmount, 0);
}

// Format currency in euros
export function formatEuro(amount: number): string {
  return new Intl.NumberFormat('sv-SE', {
    style: 'currency',
    currency: 'EUR',
  }).format(amount);
}

// Format date relative to today
export function formatRelativeDate(date: Date): string {
  const now = new Date();
  const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

  if (diffInDays === 0) return 'Today';
  if (diffInDays === 1) return 'Yesterday';
  if (diffInDays < 7) return `${diffInDays} days ago`;

  return date.toLocaleDateString('sv-SE', { month: 'short', day: 'numeric' });
}
