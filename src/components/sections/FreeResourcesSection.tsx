import { useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Download, Palette, Send, Server, X } from 'lucide-react';
import { portfolioConfig } from '../../config/portfolio';

const RESOURCE_ICONS = [Server, Palette, Download];

export function FreeResourcesSection() {
  const { freeResources, contact } = portfolioConfig;
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [idea, setIdea] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleRequestSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !idea.trim()) return;

    if (!contact.web3formsAccessKey) {
      const subject = encodeURIComponent(`Free Resource Request from ${name}`);
      const body = encodeURIComponent(`${idea}\n\nFrom: ${name} (${email})`);
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
      setStatus('sent');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: contact.web3formsAccessKey,
          name,
          email,
          message: `[Free Resource Request]\n${idea}`,
          subject: `Free Resource Request from ${name}`,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('sent');
        setName('');
        setEmail('');
        setIdea('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="resources" className="scroll-mt-[84px] py-20 sm:py-24 bg-[#f7f4ef] relative overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_460px] gap-12 lg:gap-14 items-center">
          {/* Left Narrative Copy */}
          <div>
            <h2 className="font-display text-3xl sm:text-[46px] font-extrabold tracking-tight text-[#141320] leading-[1.1] mb-5">
              {freeResources.heading}
            </h2>

            <p className="text-[17px] leading-[1.7] text-[#4b495f] max-w-[560px] mb-8">
              {freeResources.description}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-semibold text-sm shadow-[0_12px_28px_rgba(124,58,237,0.34)] transition-all hover:-translate-y-0.5"
              >
                Explore all on GitHub
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => setShowRequestModal(true)}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#ede9fe]/40 text-[#141320] border border-[#141320]/12 font-semibold text-sm shadow-sm transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                Request free resources
                <ArrowUpRight className="w-4 h-4 text-[#7c3aed]" />
              </button>
            </div>
          </div>

          {/* Right Stacked Glass Card */}
          <div className="relative max-w-[460px] w-full mx-auto lg:mx-0">
            <div
              className="pointer-events-none absolute -inset-6 rounded-full blur-2xl opacity-65"
              style={{
                background:
                  'radial-gradient(circle, rgba(124, 58, 237, 0.22) 0%, rgba(245, 158, 11, 0.14) 55%, transparent 75%)',
              }}
              aria-hidden="true"
            />

            <div className="relative z-10 rounded-[26px] bg-white border border-[#141320]/10 p-6 sm:p-7 shadow-[0_22px_50px_rgba(20,19,32,0.1)]">
              <h3 className="font-display text-[23px] font-bold text-[#141320] mb-5">
                Free Repositories
              </h3>

              <div className="space-y-3 mb-6">
                {freeResources.items.map((item, idx) => {
                  const Icon = RESOURCE_ICONS[idx % RESOURCE_ICONS.length];
                  return (
                    <a
                      key={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 p-3 rounded-[14px] bg-[#f7f4ef] hover:bg-[#ede9fe]/60 border border-[#141320]/6 transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-8 h-8 rounded-[10px] bg-[#7c3aed]/12 text-[#7c3aed] flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-display text-sm font-bold text-[#141320] truncate group-hover:text-[#7c3aed] transition-colors">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-[#4b495f] truncate">{item.description}</p>
                        </div>
                      </div>
                      <span className="font-mono text-[10px] font-semibold px-2.5 py-1 rounded-full bg-white text-[#141320] border border-[#141320]/10 shrink-0">
                        {item.badge}
                      </span>
                    </a>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setShowRequestModal(true)}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-semibold text-sm shadow-[0_10px_24px_rgba(124,58,237,0.3)] transition-colors cursor-pointer"
              >
                Request a Free Resource
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Request Free Resource Modal */}
      {showRequestModal && (
        <div
          onClick={() => setShowRequestModal(false)}
          className="fixed inset-0 z-50 bg-[#0e1116]/65 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resource-request-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white text-[#1d232a] rounded-[28px] p-6 sm:p-8 shadow-2xl border border-[#1d232a]/12"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#e0774f] font-bold">
                  Free Resources
                </p>
                <h3 id="resource-request-title" className="text-2xl font-bold text-[#1d232a]">
                  Request a Free Resource
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowRequestModal(false)}
                aria-label="Close resource request modal"
                className="w-9 h-9 rounded-full bg-[#fff5ec] text-[#1d232a] flex items-center justify-center hover:bg-[#fde7d5] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleRequestSubmit} className="space-y-4">
              <div>
                <label htmlFor="res-name" className="block text-xs font-mono text-[#3b4252] mb-1">
                  Your Name
                </label>
                <input
                  id="res-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex"
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#fff5ec] border border-[#1d232a]/15 text-sm focus:outline-none focus:border-[#e0774f]"
                />
              </div>
              <div>
                <label htmlFor="res-email" className="block text-xs font-mono text-[#3b4252] mb-1">
                  Your Email
                </label>
                <input
                  id="res-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#fff5ec] border border-[#1d232a]/15 text-sm focus:outline-none focus:border-[#e0774f]"
                />
              </div>
              <div>
                <label htmlFor="res-idea" className="block text-xs font-mono text-[#3b4252] mb-1">
                  What resource, egg, or tool would you like?
                </label>
                <textarea
                  id="res-idea"
                  rows={4}
                  required
                  value={idea}
                  onChange={(e) => setIdea(e.target.value)}
                  placeholder="e.g., A custom Pterodactyl egg for Python bots or a Discord theme tweak..."
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#fff5ec] border border-[#1d232a]/15 text-sm focus:outline-none focus:border-[#e0774f] resize-none"
                />
              </div>

              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#e0774f] hover:bg-[#d46239] disabled:opacity-60 text-white font-semibold text-sm shadow-md transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  {status === 'sending' ? 'Sending...' : 'Submit Request'}
                </button>

                {status === 'sent' && (
                  <span className="text-xs font-mono text-emerald-600 font-semibold">
                    Request sent!
                  </span>
                )}
                {status === 'error' && (
                  <span className="text-xs font-mono text-rose-600 font-semibold">
                    Error — try emailing {contact.email}.
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
