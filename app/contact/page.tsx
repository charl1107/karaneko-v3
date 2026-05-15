// app/contact/page.tsx
'use client';

import { useState } from 'react';
import { Mail, MessageSquare, Send } from 'lucide-react';   // Removed Github

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
        setErrorMessage(data.error || 'Failed to send message');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-violet-600/10 rounded-full mb-6">
            <MessageSquare className="w-10 h-10 text-violet-400" />
          </div>
          <h1 className="text-5xl font-bold tracking-tight mb-4">Get in Touch</h1>
          <p className="text-zinc-400 text-lg">
            Have feedback or suggestions? We&apos;d love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* GitHub Option */}
          <div className="lg:col-span-2">
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 h-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <span className="text-black text-xl font-bold">G</span>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold">GitHub</h3>
                  <p className="text-zinc-500">Fastest for bug reports</p>
                </div>
              </div>
              <a
                href="https://github.com/charl1107/karaneko-v2/issues"
                target="_blank"
                className="block w-full bg-zinc-800 hover:bg-zinc-700 text-center py-4 rounded-2xl font-medium transition"
              >
                Go to GitHub Issues →
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <Mail className="w-6 h-6 text-violet-400" />
                <h3 className="text-2xl font-semibold">Send us a Message</h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm text-zinc-400 mb-2">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-2xl px-5 py-3 focus:outline-none focus:border-violet-500"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm text-zinc-400 mb-2">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-2xl px-5 py-3 focus:outline-none focus:border-violet-500"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm text-zinc-400 mb-2">Message</label>
                  <textarea
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-3xl px-5 py-4 focus:outline-none focus:border-violet-500 resize-y"
                    placeholder="Your message here..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full bg-violet-600 hover:bg-violet-700 disabled:bg-zinc-700 py-4 rounded-2xl font-medium flex items-center justify-center gap-3 transition"
                >
                  {status === 'loading' ? (
                    'Sending...'
                  ) : (
                    <>
                      Send Message <Send className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>

              {status === 'success' && (
                <p className="mt-4 text-green-400 text-center">✅ Message sent successfully! Thank you.</p>
              )}
              {status === 'error' && (
                <p className="mt-4 text-red-400 text-center">{errorMessage}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}