'use client';

import { useState } from 'react';

export interface ContactFormProps {
  contactSection?: {
    title?: string;
    subtitle?: string;
    desc?: string;
    namePlaceholder?: string;
    emailPlaceholder?: string;
    subjectPlaceholder?: string;
    messagePlaceholder?: string;
    submitBtn?: string;
    successMsg?: string;
    loadingMsg?: string;
    errorMsg?: string;
  };
  currentLocale?: 'en' | 'fa' | 'tr';
}

export default function ContactForm({ contactSection, currentLocale = 'fa' }: ContactFormProps) {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const isRtl = currentLocale === 'fa';

  const defaultTexts = {
    loading: currentLocale === 'fa' ? 'در حال ارسال...' : currentLocale === 'tr' ? 'Gönderiliyor...' : 'Sending...',
    success: currentLocale === 'fa' ? 'پیام شما با موفقیت ثبت و ارسال شد.' : currentLocale === 'tr' ? 'Mesajınız başarıyla iletildi.' : 'Your message has been sent successfully.',
    error: currentLocale === 'fa' ? 'خطایی در ارسال پیام رخ داد. لطفاً مجدداً تلاش فرمایید.' : currentLocale === 'tr' ? 'Bir hata oluştu. Lütfen tekrar deneyin.' : 'An error occurred. Please try again.',
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
      <form onSubmit={handleSubmit} className="space-y-4" dir={isRtl ? 'rtl' : 'ltr'}>
        <div>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder={contactSection?.namePlaceholder || (currentLocale === 'fa' ? 'نام شما' : 'Your Name')}
            className="w-full rounded-lg border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-cyan-500 focus:outline-none"
          />
        </div>
        <div>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder={contactSection?.emailPlaceholder || (currentLocale === 'fa' ? 'ایمیل شما' : 'Your Email')}
            className="w-full rounded-lg border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-cyan-500 focus:outline-none"
          />
        </div>
        {contactSection?.subjectPlaceholder && (
          <div>
            <input
              type="text"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              placeholder={contactSection.subjectPlaceholder}
              className="w-full rounded-lg border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-cyan-500 focus:outline-none"
            />
          </div>
        )}
        <div>
          <textarea
            required
            rows={4}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder={contactSection?.messagePlaceholder || (currentLocale === 'fa' ? 'پیام شما...' : 'Your Message...')}
            className="w-full rounded-lg border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-cyan-500 focus:outline-none resize-none"
          />
        </div>
        <button
          type="submit"
          disabled={status === 'loading'}
          className="w-full rounded-lg bg-cyan-500 py-2.5 text-sm font-semibold text-black transition hover:bg-cyan-400 disabled:opacity-50"
        >
          {status === 'loading'
            ? (contactSection?.loadingMsg || defaultTexts.loading)
            : (contactSection?.submitBtn || (currentLocale === 'fa' ? 'ارسال پیام' : 'Send Message'))}
        </button>

        {status === 'success' && (
          <p className="text-center text-xs text-emerald-400">
            {contactSection?.successMsg || defaultTexts.success}
          </p>
        )}
        {status === 'error' && (
          <p className="text-center text-xs text-rose-400">
            {contactSection?.errorMsg || defaultTexts.error}
          </p>
        )}
      </form>
    </div>
  );
}
