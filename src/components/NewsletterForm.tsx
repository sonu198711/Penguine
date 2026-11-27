import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Mail } from 'lucide-react';

export function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmed) {
      setStatus('error');
      setMessage('Please enter your email address to subscribe.');
      return;
    }

    if (!emailPattern.test(trimmed)) {
      setStatus('error');
      setMessage('Please enter a valid email address (for example, reader@domain.com).');
      return;
    }

    setStatus('success');
    setMessage(
      `Thank you. ${trimmed} has been added to The Kestrel Dispatch for monthly reading notes and new releases.`
    );
    setEmail('');
  };

  return (
    <section className="bg-[#FAF9F6] border-y border-[#E7E3DA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E85A1B] mb-2">
              The Kestrel Dispatch
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#141413]">
              Essays, book launches, and reading lists in your inbox.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#57534E] leading-relaxed max-w-xl">
              Join discerning readers across India and worldwide for monthly dispatches on new releases, author conversations, and collector editions.
            </p>
          </div>

          <div className="lg:col-span-6">
            <form onSubmit={handleSubmit} noValidate className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <div className="relative flex-1">
                  <Mail className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status !== 'idle') setStatus('idle');
                    }}
                    placeholder="Enter your email address"
                    aria-invalid={status === 'error'}
                    className={`w-full pl-10 pr-4 py-3 text-sm bg-white border focus:outline-none focus:ring-2 focus:ring-[#E85A1B]/25 transition-colors ${
                      status === 'error'
                        ? 'border-red-600 text-[#141413]'
                        : 'border-[#D6D0C4] focus:border-[#141413] text-[#141413]'
                    }`}
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#141413] text-white text-sm font-semibold hover:bg-[#E85A1B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Subscribe
                </button>
              </div>

              {status === 'error' && (
                <p
                  role="alert"
                  className="flex items-center gap-2 text-xs font-medium text-red-700"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{message}</span>
                </p>
              )}

              {status === 'success' && (
                <p
                  role="status"
                  className="flex items-center gap-2 text-xs font-medium text-emerald-800"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{message}</span>
                </p>
              )}

              <p className="text-xs text-[#78716C]">
                Sent once a month. Unsubscribe anytime in one click.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
