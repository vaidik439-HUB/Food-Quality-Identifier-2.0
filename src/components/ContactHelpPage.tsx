import React, { useState } from 'react';
import type { User } from 'firebase/auth';
import {
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  Loader2,
  MessageSquare,
  Send,
  ThumbsDown,
  ThumbsUp,
  Wrench,
} from 'lucide-react';
import type { AppPage } from '../types/bioveritas';
import type { SupportedLanguage } from '../i18n/translations';
import { LANDING_STRINGS } from '../i18n/landingStrings';
import { REDESIGN_STRINGS } from '../i18n/redesignStrings';

interface ContactHelpPageProps {
  language: SupportedLanguage;
  user: User | null;
  isSignedIn: boolean;
  onNavigatePage: (page: AppPage) => void;
  onRequireSignIn: () => void;
  onSubmitFeedbackToCloud: (
    rating: 'helpful' | 'needs_work',
    itemName: string,
    comment: string
  ) => Promise<void>;
}

export const ContactHelpPage: React.FC<ContactHelpPageProps> = ({
  language,
  isSignedIn,
  onNavigatePage,
  onRequireSignIn,
  onSubmitFeedbackToCloud,
}) => {
  const copy = REDESIGN_STRINGS[language].contactPage;
  const faq = LANDING_STRINGS[language].faq;

  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [rating, setRating] = useState<'helpful' | 'needs_work'>('helpful');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!isSignedIn) {
      onRequireSignIn();
      return;
    }
    if (!message.trim()) {
      setErrorMsg(LANDING_STRINGS[language].contact.emptyMsgError);
      return;
    }
    setSubmitting(true);
    try {
      await onSubmitFeedbackToCloud(
        rating,
        subject.trim() || 'General Feedback',
        message.trim()
      );
      setSubmitted(true);
      setSubject('');
      setMessage('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to record feedback.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
      <div className="max-w-3xl space-y-3">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#064E3B] dark:text-emerald-400">
          {copy.eyebrow}
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#18221D] dark:text-white leading-tight">
          {copy.title}
        </h1>
        <p className="text-base text-[#526058] dark:text-slate-300 leading-relaxed">
          {copy.subtitle}
        </p>
      </div>

      {/* Main Split: Feedback Form + Team Inbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bv-card rounded-2xl p-6 sm:p-7 space-y-5">
          <div>
            <h2 className="text-xl font-bold text-[#18221D] dark:text-slate-100">
              {copy.feedbackCardTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#526058] dark:text-slate-300 mt-1">
              {copy.feedbackCardSubtitle}
            </p>
          </div>

          {submitted ? (
            <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/45 border border-emerald-200 dark:border-emerald-500/35 p-5 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#087F5B] dark:text-emerald-400 shrink-0 mt-0.5" />
              <div className="space-y-2">
                <p className="text-sm font-semibold text-[#064E3B] dark:text-emerald-200">
                  {copy.sentMsg}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-semibold text-[#087F5B] dark:text-emerald-400 hover:underline cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleFeedbackSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setRating('helpful')}
                  className={`min-h-[44px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer ${
                    rating === 'helpful'
                      ? 'bg-[#064E3B] text-white border-[#064E3B]'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-[#18221D] dark:text-slate-200'
                  }`}
                >
                  <ThumbsUp className="w-4 h-4" />
                  <span>{copy.ratingHelpful}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRating('needs_work')}
                  className={`min-h-[44px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer ${
                    rating === 'needs_work'
                      ? 'bg-[#D97706] text-white border-[#D97706]'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-[#18221D] dark:text-slate-200'
                  }`}
                >
                  <ThumbsDown className="w-4 h-4" />
                  <span>{copy.ratingNeedsWork}</span>
                </button>
              </div>

              <label className="block text-xs font-semibold text-[#526058] dark:text-slate-300">
                {copy.subjectLabel}
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={copy.subjectPlaceholder}
                  className="mt-1 w-full min-h-[44px] px-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm text-[#18221D] dark:text-slate-100 focus:outline-none focus:border-[#064E3B]"
                />
              </label>

              <label className="block text-xs font-semibold text-[#526058] dark:text-slate-300">
                {copy.messageLabel}
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={copy.messagePlaceholder}
                  className="mt-1 w-full p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm text-[#18221D] dark:text-slate-100 focus:outline-none focus:border-[#064E3B]"
                />
              </label>

              {errorMsg && (
                <p role="alert" className="text-xs font-medium text-[#DC2626] dark:text-rose-400">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#064E3B] hover:bg-[#04392B] disabled:opacity-60 text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                {submitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4 text-[#BEF264]" />
                )}
                <span>{copy.submitBtn}</span>
              </button>
            </form>
          )}
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="bv-card rounded-2xl p-6 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#064E3B]/10 dark:bg-emerald-500/15 text-[#064E3B] dark:text-emerald-300 flex items-center justify-center">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold text-[#18221D] dark:text-slate-100">
              {copy.inboxCardTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#526058] dark:text-slate-300 leading-relaxed">
              {copy.inboxCardDesc}
            </p>
            <button
              type="button"
              onClick={() => onNavigatePage('assistant')}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-[#064E3B] hover:bg-[#04392B] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-[#BEF264]" />
              <span>{copy.openInboxBtn}</span>
            </button>
          </div>

          <div className="bv-card rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2">
              <Wrench className="w-4 h-4 text-[#087F5B]" />
              <h2 className="text-base font-bold text-[#18221D] dark:text-slate-100">
                {copy.troubleshootingTitle}
              </h2>
            </div>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {copy.troubleshootingItems.map((item) => (
                <div key={item.title} className="py-3 first:pt-1 last:pb-0 space-y-1">
                  <p className="text-xs font-bold text-[#18221D] dark:text-slate-100">{item.title}</p>
                  <p className="text-xs text-[#526058] dark:text-slate-300 leading-relaxed">
                    {item.tip}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-[#064E3B] dark:text-emerald-400" />
          <h2 className="text-2xl font-extrabold text-[#18221D] dark:text-white">{faq.title}</h2>
        </div>

        <div className="bv-card rounded-2xl divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
          {faq.items.map((item, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-slate-800/40 cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-[#18221D] dark:text-slate-100">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-[#526058] dark:text-slate-300 leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
