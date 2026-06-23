import { ArrowRight, Coins, TrendingUp, Target } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/20" />

        <div className="relative max-w-6xl mx-auto px-6 py-24 md:py-32">
          <div className="text-center space-y-8 animate-fade-in">
            {/* Number-led H1 - fintech standard */}
            <h1 className="text-5xl md:text-7xl font-display font-semibold tracking-tight">
              Save up to{' '}
              <span className="gradient-text tabular-nums">€500</span>
              <br />
              per year automatically
            </h1>

            <p className="text-xl md:text-2xl text-text-secondary max-w-2xl mx-auto">
              Round up every purchase to the nearest euro. Your spare change becomes real savings.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Link href="/onboarding" className="btn-primary inline-flex items-center gap-2 text-lg">
                Get Started
                <ArrowRight className="w-5 h-5" />
              </Link>
              <button className="btn-secondary">
                See How It Works
              </button>
            </div>

            {/* Social proof */}
            <p className="text-sm text-text-tertiary pt-8">
              Free to use. No credit card required. GDPR compliant.
            </p>
          </div>

          {/* Feature cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-20 animate-slide-up animation-delay-200">
            <div className="card space-y-3">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Coins className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Automatic Round-Ups</h3>
              <p className="text-text-secondary">
                Every purchase is rounded to the nearest euro. The difference goes straight to your savings.
              </p>
            </div>

            <div className="card space-y-3">
              <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-success" />
              </div>
              <h3 className="text-xl font-semibold">Watch It Grow</h3>
              <p className="text-text-secondary">
                Track your savings in real-time. See exactly how much you&apos;ve saved each day, week, and month.
              </p>
            </div>

            <div className="card space-y-3">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                <Target className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold">Set Goals</h3>
              <p className="text-text-secondary">
                Create savings goals and track your progress. Vacation, emergency fund, or anything else.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <h2 className="text-3xl md:text-4xl font-display font-semibold text-center mb-12">
          How Runda Works
        </h2>

        <div className="space-y-8">
          <div className="flex gap-6 items-start">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-mono font-semibold text-primary">
              1
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Make a Purchase</h3>
              <p className="text-text-secondary">
                Buy your morning coffee for €4.60 like you normally would.
              </p>
            </div>
          </div>

          <div className="flex gap-6 items-start">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-mono font-semibold text-primary">
              2
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">We Round It Up</h3>
              <p className="text-text-secondary">
                Runda rounds €4.60 to €5.00 — a €0.40 difference.
              </p>
            </div>
          </div>

          <div className="flex gap-6 items-start">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-mono font-semibold text-primary">
              3
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Save Automatically</h3>
              <p className="text-text-secondary">
                That €0.40 is added to your savings. Do this 10 times a day and you&apos;re saving €4/day — that&apos;s €1,460/year.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <div className="glass rounded-2xl p-12 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-display font-semibold">
            Start Saving Today
          </h2>
          <p className="text-xl text-text-secondary">
            Join thousands building their financial future, €0.40 at a time.
          </p>
          <Link href="/onboarding" className="btn-primary inline-flex items-center gap-2 text-lg">
            Get Started Free
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
