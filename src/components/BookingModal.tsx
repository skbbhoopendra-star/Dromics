import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Calendar, Check, X } from 'lucide-react';
import { VOLUME_OPTIONS } from '../data/content';

interface BookingModalProps {
  isOpen: boolean;
  initialPlan?: string;
  onClose: () => void;
}

export function BookingModal({ isOpen, initialPlan, onClose }: BookingModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [channelLink, setChannelLink] = useState('');
  const [volume, setVolume] = useState(VOLUME_OPTIONS[1]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedChannel = channelLink.trim();

    if (!trimmedName) {
      setError('Please enter your name so we know who we are meeting.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid work or creator email address.');
      return;
    }
    if (!trimmedChannel) {
      setError('Please share your YouTube, Instagram, LinkedIn, or website link.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleResetAndClose}
            className="fixed inset-0 bg-[#111111]/45 backdrop-blur-xs"
          />

          {/* Pure White Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-lg rounded-3xl bg-white border-2 border-[#FA4100] shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto"
          >
            {/* Top Orange Header Bar */}
            <div className="bg-[#FA4100] px-6 py-5 text-white flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#81F002]">
                  DROMICS STRATEGY SESSION • 25 MIN
                </p>
                <h2
                  id="booking-modal-title"
                  className="mt-1 font-display font-extrabold text-xl sm:text-2xl uppercase tracking-tight"
                >
                  {submitted ? 'Strategy Call Locked In' : 'Book Your Strategy Call'}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleResetAndClose}
                aria-label="Close booking modal"
                className="w-9 h-9 rounded-lg bg-white/15 hover:bg-white/25 text-white inline-flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-7">
              {submitted ? (
                <div className="text-center py-4">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-[#81F002] text-[#111111] flex items-center justify-center shadow-sm">
                    <Check className="w-8 h-8 stroke-[3]" />
                  </div>

                  <h3 className="mt-5 font-display font-extrabold text-2xl text-[#111111]">
                    We&apos;ve Got Your Channel, {name.trim().split(' ')[0]}!
                  </h3>
                  <p className="mt-2 text-sm text-[#555555] leading-relaxed max-w-md mx-auto">
                    A calendar invite and pre-call channel teardown note have been queued for{' '}
                    <strong className="text-[#111111]">{email}</strong>.
                  </p>

                  {/* Summary Card */}
                  <div className="mt-6 rounded-2xl bg-[#FFF6F2] border border-[#FA4100]/20 p-4 text-left space-y-2 text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#555555]">Channel / Brand</span>
                      <span className="font-semibold text-[#111111] truncate max-w-[220px]">
                        {channelLink}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[#555555]">Monthly Output</span>
                      <span className="font-semibold text-[#111111]">{volume}</span>
                    </div>
                    {initialPlan && (
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[#555555]">Selected Retainer</span>
                        <span className="font-bold text-[#FA4100]">{initialPlan}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#FA4100]/15">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111111]">
                        <Calendar className="w-3.5 h-3.5 text-[#FA4100]" />
                        First hook audit delivered within 24 hrs
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="mt-6 w-full py-3.5 px-5 rounded-xl bg-[#FA4100] hover:bg-[#e13a00] text-white font-display font-bold text-sm transition-colors cursor-pointer"
                  >
                    Back to DROMICS
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {initialPlan && (
                    <div className="rounded-xl bg-[#F7FFE8] border border-[#81F002] px-3.5 py-2.5 flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#111111]">Selected Tier:</span>
                      <span className="font-display font-extrabold text-[#111111]">
                        {initialPlan}
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Mercer"
                        className="w-full rounded-xl border border-[#111111]/15 bg-white px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#555555]/50 focus:outline-none focus:border-[#FA4100] focus:ring-2 focus:ring-[#FA4100]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@channel.com"
                        className="w-full rounded-xl border border-[#111111]/15 bg-white px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#555555]/50 focus:outline-none focus:border-[#FA4100] focus:ring-2 focus:ring-[#FA4100]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-channel"
                      className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-1.5"
                    >
                      Channel / Brand Link
                    </label>
                    <input
                      id="booking-channel"
                      type="text"
                      value={channelLink}
                      onChange={(e) => setChannelLink(e.target.value)}
                      placeholder="youtube.com/@yourchannel or @instagram"
                      className="w-full rounded-xl border border-[#111111]/15 bg-white px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#555555]/50 focus:outline-none focus:border-[#FA4100] focus:ring-2 focus:ring-[#FA4100]/20"
                    />
                  </div>

                  {/* Monthly Video Volume Selector */}
                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-2">
                      Monthly Video Volume
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {VOLUME_OPTIONS.map((option) => {
                        const active = volume === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setVolume(option)}
                            className={`px-3 py-2.5 rounded-xl text-xs font-display font-bold border transition-all duration-150 text-left cursor-pointer ${
                              active
                                ? 'bg-[#81F002] border-[#111111] text-[#111111] shadow-xs'
                                : 'bg-white border-[#111111]/14 text-[#555555] hover:border-[#FA4100] hover:text-[#111111]'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-bold uppercase tracking-wider text-[#111111] mb-1.5"
                    >
                      Biggest Growth Bottleneck (Optional)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. Low CTR on long-form, inconsistent short-form posting..."
                      className="w-full rounded-xl border border-[#111111]/15 bg-white px-3.5 py-2.5 text-sm text-[#111111] placeholder:text-[#555555]/50 focus:outline-none focus:border-[#FA4100] focus:ring-2 focus:ring-[#FA4100]/20 resize-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-xl bg-[#FFF3ED] border border-[#FA4100] px-3.5 py-2 text-xs font-semibold text-[#FA4100]"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-[#FA4100] hover:bg-[#e13a00] text-white font-display font-extrabold text-sm transition-colors cursor-pointer shadow-sm"
                  >
                    <span>Confirm Strategy Call</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
