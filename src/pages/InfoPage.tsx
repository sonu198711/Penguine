import React, { useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { Breadcrumb } from '../components/Breadcrumb';
import { useRouter } from '../utils/router';

interface InfoPageProps {
  page: 'about' | 'contact' | 'privacy' | 'terms';
}

export function InfoPage({ page }: InfoPageProps) {
  const { navigate } = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Editorial & Press Review Copy');
  const [notes, setNotes] = useState('');
  const [formState, setFormState] = useState<'idle' | 'error' | 'success'>('idle');
  const [formFeedback, setFormFeedback] = useState('');

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !notes.trim()) {
      setFormState('error');
      setFormFeedback('Please complete your name, a valid email address, and your message.');
      return;
    }
    setFormState('success');
    setFormFeedback(
      `Thank you, ${name.trim()}. Your ${topic.toLowerCase()} inquiry has been logged for our New Delhi editorial desk.`
    );
    setName('');
    setEmail('');
    setNotes('');
  };

  const titles: Record<InfoPageProps['page'], string> = {
    about: 'About Kestrel & Co.',
    contact: 'Contact & Submissions',
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
  };

  return (
    <div className="bg-white min-h-[75vh]">
      <div className="bg-[#FAF9F6] border-b border-[#E7E3DA]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: titles[page] },
            ]}
          />
          <h1 className="mt-5 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#141413]">
            {titles[page]}
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {page === 'about' && (
          <div className="space-y-8 text-base text-[#292524] leading-[1.8]">
            <p className="font-serif text-xl sm:text-2xl text-[#141413] leading-relaxed">
              Founded in New Delhi with editorial desks in London and Singapore, Kestrel &amp; Co. publishes enduring literary fiction, investigative non-fiction, historical scholarship, and illustrated books for young readers.
            </p>
            <p>
              Our editorial standard is rooted in unhurried commissioning, rigorous fact-checking, and physical book craft. From acid-free paper and Smyth-sewn clothbound collector editions to accessible trade paperbacks, every title is designed to stay in print and in conversation for decades.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-[#E7E3DA]">
              <div>
                <h2 className="font-serif text-lg font-semibold text-[#141413]">
                  Kestrel Literary
                </h2>
                <p className="mt-2 text-sm text-[#57534E]">
                  Contemporary novels, short story collections, and intimate literary memoirs.
                </p>
              </div>
              <div>
                <h2 className="font-serif text-lg font-semibold text-[#141413]">
                  Kestrel Non-Fiction
                </h2>
                <p className="mt-2 text-sm text-[#57534E]">
                  Narrative history, political institutions, biography, and economic reportage.
                </p>
              </div>
              <div>
                <h2 className="font-serif text-lg font-semibold text-[#141413]">
                  Kestrel Classics
                </h2>
                <p className="mt-2 text-sm text-[#57534E]">
                  Annotated translations and clothbound editions of South Asian heritage texts.
                </p>
              </div>
            </div>
            <div>
              <button
                type="button"
                onClick={() => navigate('/books')}
                className="px-6 py-3 bg-[#141413] text-white text-sm font-semibold hover:bg-[#E85A1B] transition-colors cursor-pointer"
              >
                Explore Our Books
              </button>
            </div>
          </div>
        )}

        {page === 'contact' && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5 space-y-6 text-sm text-[#57534E] leading-relaxed">
              <div>
                <h2 className="font-serif text-lg font-semibold text-[#141413] mb-1">
                  New Delhi Editorial Office
                </h2>
                <p>14 Panchsheel Marg, Diplomatic Enclave, New Delhi 110021</p>
              </div>
              <div>
                <h2 className="font-serif text-lg font-semibold text-[#141413] mb-1">
                  Trade &amp; Rights Desk
                </h2>
                <p>rights@kestrelpress.example</p>
                <p>press@kestrelpress.example</p>
              </div>
              <div>
                <h2 className="font-serif text-lg font-semibold text-[#141413] mb-1">
                  Bookshop Distribution
                </h2>
                <p>
                  Independent booksellers and university libraries may request seasonal catalogues and advance reading copies using the inquiry form.
                </p>
              </div>
            </div>

            <form onSubmit={handleContactSubmit} noValidate className="md:col-span-7 space-y-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-[#57534E] mb-1.5">
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-4 py-2.5 border border-[#D6D0C4] text-sm text-[#141413] focus:outline-none focus:border-[#141413]"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-[#57534E] mb-1.5">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-4 py-2.5 border border-[#D6D0C4] text-sm text-[#141413] focus:outline-none focus:border-[#141413]"
                />
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-xs font-semibold uppercase tracking-wider text-[#57534E] mb-1.5">
                  Inquiry Department
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-4 py-2.5 border border-[#D6D0C4] bg-white text-sm text-[#141413] focus:outline-none focus:border-[#141413]"
                >
                  <option>Editorial &amp; Press Review Copy</option>
                  <option>Bookshop &amp; Trade Distribution</option>
                  <option>Translation &amp; Subsidiary Rights</option>
                  <option>Author Events &amp; Festivals</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-notes" className="block text-xs font-semibold uppercase tracking-wider text-[#57534E] mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share book titles, publication details, or event dates..."
                  className="w-full px-4 py-2.5 border border-[#D6D0C4] text-sm text-[#141413] focus:outline-none focus:border-[#141413]"
                />
              </div>

              {formState === 'error' && (
                <p role="alert" className="flex items-center gap-2 text-xs font-medium text-red-700">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formFeedback}</span>
                </p>
              )}

              {formState === 'success' && (
                <p role="status" className="flex items-center gap-2 text-xs font-medium text-emerald-800">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{formFeedback}</span>
                </p>
              )}

              <button
                type="submit"
                className="px-6 py-3 bg-[#141413] text-white text-sm font-semibold hover:bg-[#E85A1B] transition-colors cursor-pointer"
              >
                Send Inquiry
              </button>
            </form>
          </div>
        )}

        {page === 'privacy' && (
          <div className="space-y-6 text-sm sm:text-base text-[#292524] leading-[1.75]">
            <p>
              Kestrel &amp; Co. Publishing House respects reader privacy. When you subscribe to our editorial newsletter or submit a press inquiry, your email address is used solely to deliver requested dispatches or respond to your message.
            </p>
            <p>
              Saved reading lists on this website are stored locally in your browser via standard local storage and are never sold or shared with third-party brokers. You may clear your saved reading list or unsubscribe from monthly dispatches at any time.
            </p>
          </div>
        )}

        {page === 'terms' && (
          <div className="space-y-6 text-sm sm:text-base text-[#292524] leading-[1.75]">
            <p>
              All book synopses, cover artwork, author biographies, and curated reading excerpts displayed on Kestrel &amp; Co. are provided for editorial discovery, literary review, and trade reference.
            </p>
            <p>
              Publication dates, formats, ISBNs, and page counts reflect current house editions and may be updated when revised printings or collector editions are released.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
