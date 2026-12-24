import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Check, Copy, Mail, Send, X } from 'lucide-react';
import { portfolioConfig } from '../../config/portfolio';

interface ContactSectionProps {
  onPortalInteract?: () => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export function ContactSection({ onPortalInteract }: ContactSectionProps) {
  const { contact, brand } = portfolioConfig;

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [showModal, setShowModal] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  // Interactive slingshot & paper plane physics on <canvas>
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const getAnchor = () => ({
      sx: Math.max(68, width * 0.16),
      sy: height - (width < 640 ? 250 : 230),
      mx: Math.min(width - 68, width * 0.84),
      my: height - (width < 640 ? 240 : 220),
    });

    let { sx, sy, mx, my } = getAnchor();
    let px = sx;
    let py = sy;
    let vx = 0;
    let vy = 0;
    let dragging = false;
    let flying = false;
    let delivered = false;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      const next = getAnchor();
      sx = next.sx;
      sy = next.sy;
      mx = next.mx;
      my = next.my;
      if (!dragging && !flying) {
        px = sx;
        py = sy;
      }
    };
    window.addEventListener('resize', handleResize);

    const onPointerDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (Math.hypot(x - px, y - py) < 56 && !flying) {
        dragging = true;
        delivered = false;
        canvas.setPointerCapture(e.pointerId);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const dx = x - sx;
      const dy = y - sy;
      const dist = Math.hypot(dx, dy);
      const maxPull = 110;
      if (dist > maxPull) {
        px = sx + (dx / dist) * maxPull;
        py = sy + (dy / dist) * maxPull;
      } else {
        px = x;
        py = y;
      }
    };

    const onPointerUp = () => {
      if (!dragging) return;
      dragging = false;
      const dx = sx - px;
      const dy = sy - py;
      if (Math.hypot(dx, dy) > 16) {
        vx = dx * 0.22;
        vy = dy * 0.22;
        flying = true;
        onPortalInteract?.();
      } else {
        px = sx;
        py = sy;
      }
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Update flight physics
      if (flying) {
        px += vx;
        py += vy;
        vy += 0.34; // gentle gravity

        // Hit mailbox
        if (Math.hypot(px - mx, py - (my - 18)) < 54 && !delivered) {
          delivered = true;
          flying = false;
          px = sx;
          py = sy;
          setShowModal(true);
        } else if (px > width + 60 || px < -60 || py > height + 60) {
          flying = false;
          px = sx;
          py = sy;
        }
      }

      // Draw Wooden Slingshot
      ctx.strokeStyle = '#8b5a3c';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sx, sy + 54);
      ctx.lineTo(sx, sy + 18);
      ctx.lineTo(sx - 16, sy - 6);
      ctx.moveTo(sx, sy + 18);
      ctx.lineTo(sx + 16, sy - 6);
      ctx.stroke();

      // Draw Elastic Bands when resting or pulling
      if (!flying) {
        ctx.strokeStyle = '#e0774f';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(sx - 16, sy - 6);
        ctx.lineTo(px, py);
        ctx.lineTo(sx + 16, sy - 6);
        ctx.stroke();
      }

      // Dotted Aim Trajectory Preview while dragging
      if (dragging) {
        const previewVx = (sx - px) * 0.22;
        const previewVy = (sy - py) * 0.22;
        ctx.fillStyle = 'rgba(255, 198, 41, 0.75)';
        for (let t = 3; t < 36; t += 4) {
          const tx = px + previewVx * t;
          const ty = py + previewVy * t + 0.5 * 0.34 * t * t;
          ctx.beginPath();
          ctx.arc(tx, ty, 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw Mailbox on Right
      ctx.fillStyle = '#6b4c35';
      ctx.fillRect(mx - 6, my, 12, 65);
      // Metal box
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.roundRect(mx - 28, my - 34, 56, 36, [14, 14, 4, 4]);
      ctx.fill();
      // Mailbox door
      ctx.fillStyle = '#475569';
      ctx.fillRect(mx - 26, my - 26, 12, 24);
      // Red flag
      ctx.fillStyle = '#e0774f';
      ctx.fillRect(mx + 14, my - 46, 4, 20);
      ctx.fillRect(mx + 14, my - 46, 14, 9);

      // Draw Paper Plane
      const angle = flying ? Math.atan2(vy, vx) : dragging ? Math.atan2(sy - py, sx - px) : -0.15;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(angle);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(20, 0);
      ctx.lineTo(-14, -10);
      ctx.lineTo(-8, 0);
      ctx.lineTo(-14, 10);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.moveTo(20, 0);
      ctx.lineTo(-8, 0);
      ctx.lineTo(-14, 10);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
    };
  }, [onPortalInteract]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      onPortalInteract?.();
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    onPortalInteract?.();

    if (!contact.web3formsAccessKey) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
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
          message,
          subject: `Portfolio Contact from ${name}`,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('sent');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <footer
      id="contact"
      className="plane-footer-sky relative min-h-[760px] h-[94vh] max-h-[900px] text-white overflow-hidden flex flex-col justify-between"
    >
      {/* Twinkling Starfield */}
      <div className="pointer-events-none absolute inset-0 opacity-75" aria-hidden="true">
        <div className="absolute top-[22%] left-[12%] w-1 h-1 rounded-full bg-white animate-pulse" />
        <div className="absolute top-[28%] left-[34%] w-1.5 h-1.5 rounded-full bg-amber-200 animate-pulse" />
        <div className="absolute top-[18%] right-[22%] w-1 h-1 rounded-full bg-purple-200 animate-pulse" />
        <div className="absolute top-[34%] right-[12%] w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
        <div className="absolute top-[46%] left-[52%] w-1 h-1 rounded-full bg-amber-100" />
      </div>

      {/* Crescent Moon */}
      <div
        className="pointer-events-none absolute top-28 right-[10%] w-16 h-16 rounded-full opacity-85 hidden sm:block"
        style={{ boxShadow: 'inset -10px -6px 0 0 #fde68a' }}
        aria-hidden="true"
      />

      {/* Interactive Paper Plane Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full z-10 cursor-grab active:cursor-grabbing"
      />

      {/* Top-Left Copy & Step Pills */}
      <div className="relative z-20 max-w-[620px] pt-20 sm:pt-24 px-6 sm:pl-16 pointer-events-none">
        <h2 className="text-[38px] sm:text-[58px] font-bold leading-[1.04] tracking-tight text-white">
          {contact.heading}
        </h2>
        <p className="text-base sm:text-[18px] text-white/85 mt-3 leading-relaxed">
          {contact.subheading}{' '}
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="pointer-events-auto underline decoration-[#ffc629] underline-offset-4 font-semibold text-white hover:text-[#ffc629] cursor-pointer"
          >
            {contact.email}
          </button>
          .
        </p>

        <div className="mt-5">
          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="pointer-events-auto px-5 py-2.5 rounded-full bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-sm font-semibold shadow-md transition-colors cursor-pointer"
          >
            Open contact form →
          </button>
        </div>
      </div>

      {/* Bottom Peach/Pink Cloud Horizon + Contact Dock + Colophon */}
      <div className="relative z-20 mt-auto pb-4 px-4 flex flex-col items-center">
        {/* Glass Contact Dock */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 p-1.5 rounded-full bg-[#1e1e46]/65 backdrop-blur-md border border-white/20 shadow-2xl mb-4">
          <div className="inline-flex items-center gap-2 pl-3 pr-1.5 py-1 rounded-full bg-white text-[#141539]">
            <Mail className="w-4 h-4 text-[#7c3aed] shrink-0" />
            <span className="text-xs sm:text-sm font-semibold">{contact.email}</span>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#141320] hover:bg-[#7c3aed] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              {copiedEmail ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              {copiedEmail ? 'Copied!' : 'Copy'}
            </button>
          </div>

          <a
            href={`mailto:${contact.supportEmail}`}
            className="px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-xs font-mono text-white transition-colors"
          >
            {contact.supportEmail}
          </a>

          <div className="hidden sm:block w-px h-5 bg-white/20 mx-1" />

          <div className="flex items-center gap-3 px-3">
            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-white hover:text-[#ffc629] transition-colors"
            >
              GitHub
            </a>
            <a
              href={contact.discordInviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-white hover:text-[#ffc629] transition-colors"
            >
              Discord
            </a>
          </div>
        </div>

        {/* Copyright Colophon */}
        <p className="text-center text-[13px] text-white/75">
          &copy; {CURRENT_YEAR} {brand.displayName} · CTO at ArixByte &amp; Builder
        </p>
      </div>

      {/* Message Modal (Triggered when Paper Plane hits Mailbox or clicking Open Form) */}
      {showModal && (
        <div
          onClick={() => setShowModal(false)}
          className="fixed inset-0 z-50 bg-[#0e1116]/70 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white text-[#1d232a] rounded-[28px] p-6 sm:p-8 shadow-2xl border border-[#1d232a]/12"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#e0774f] font-bold">
                  Mailbox Reached
                </p>
                <h3 id="contact-modal-title" className="text-2xl font-bold text-[#1d232a]">
                  Drop a note for {brand.displayName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                aria-label="Close message form"
                className="w-9 h-9 rounded-full bg-[#fff5ec] text-[#1d232a] flex items-center justify-center hover:bg-[#fde7d5] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="plane-name" className="block text-xs font-mono text-[#3b4252] mb-1">
                  Your Name
                </label>
                <input
                  id="plane-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex"
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#fff5ec] border border-[#1d232a]/15 text-sm focus:outline-none focus:border-[#e0774f]"
                />
              </div>
              <div>
                <label htmlFor="plane-email" className="block text-xs font-mono text-[#3b4252] mb-1">
                  Your Email
                </label>
                <input
                  id="plane-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#fff5ec] border border-[#1d232a]/15 text-sm focus:outline-none focus:border-[#e0774f]"
                />
              </div>
              <div>
                <label htmlFor="plane-message" className="block text-xs font-mono text-[#3b4252] mb-1">
                  Message
                </label>
                <textarea
                  id="plane-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your idea..."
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
                  {status === 'sending' ? 'Sending...' : 'Send Paper Plane'}
                </button>

                {status === 'sent' && (
                  <span className="text-xs font-mono text-emerald-600 font-semibold">
                    Delivered!
                  </span>
                )}
                {status === 'error' && (
                  <span className="text-xs font-mono text-rose-600 font-semibold">
                    Error — try emailing directly.
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
    </footer>
  );
}
