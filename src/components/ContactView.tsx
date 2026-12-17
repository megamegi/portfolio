import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PROFILE } from '../data/portfolioData';
import { useScrambleText } from '../hooks/useScrambleText';
import { DepthFieldCanvas } from './DepthFieldCanvas';
import { RollText } from './RollText';

const TOPICS_EN = [
  'a full-time IT role',
  'a software engineering role',
  'a web / AI project',
  'server & automation setup',
];

const TOPICS_ID = [
  'posisi IT full-time',
  'posisi software engineer',
  'proyek web / AI',
  'setup server & otomasi',
];

const TIMELINES_EN = ['as soon as possible', 'this month', 'next quarter'];
const TIMELINES_ID = ['secepatnya', 'bulan ini', 'dalam waktu dekat'];

interface AutoInputProps {
  value: string;
  onChange: (val: string) => void;
  placeholder: string;
  ariaLabel: string;
  type?: 'text' | 'email';
}

/**
 * Self-sizing inline input: width always matches `value || placeholder` at EVERY screen width.
 * Zero clipping on desktop, zero excess underline on mobile!
 */
function AutoInput({
  value,
  onChange,
  placeholder,
  ariaLabel,
  type = 'text',
}: AutoInputProps) {
  return (
    <span className="inline-grid max-w-full align-baseline">
      <span
        aria-hidden="true"
        className="invisible col-start-1 row-start-1 whitespace-pre px-0.5"
      >
        {value || placeholder}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="col-start-1 row-start-1 w-full min-w-0 border-b border-[var(--rule)] bg-transparent px-0.5 pb-0.5 text-[var(--accent)] placeholder:text-[var(--mute)]/65 focus:border-[var(--accent)] focus:outline-none"
      />
    </span>
  );
}

export function ContactView() {
  const { lang } = useLanguage();
  const isEn = lang === 'en';

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [topicIdx, setTopicIdx] = useState(0);
  const [timelineIdx, setTimelineIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  const eyebrow = useScrambleText(
    isEn ? '03 // START A CONVERSATION' : '03 // MULAI DISKUSI',
    260
  );

  const topics = isEn ? TOPICS_EN : TOPICS_ID;
  const timelines = isEn ? TIMELINES_EN : TIMELINES_ID;

  const buildMessage = () => {
    const n = name.trim() || (isEn ? 'a prospective partner' : 'saya');
    const c = company.trim() || (isEn ? 'our team' : 'tim kami');
    const e = senderEmail.trim() || '-';
    if (isEn) {
      return `Hi Mega, I'm ${n} from ${c}. I'd like to talk about ${topics[topicIdx]}, ideally ${timelines[timelineIdx]}. You can reach me at ${e}.`;
    }
    return `Halo Mega, saya ${n} dari ${c}. Saya ingin diskusi soal ${topics[topicIdx]}, rencananya ${timelines[timelineIdx]}. Bisa hubungi saya di ${e}.`;
  };

  const handleSendEmail = () => {
    const subject = encodeURIComponent(
      isEn ? `Portfolio Inquiry — ${topics[topicIdx]}` : `Diskusi Portofolio — ${topics[topicIdx]}`
    );
    const body = encodeURIComponent(buildMessage());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSendWhatsApp = () => {
    const text = encodeURIComponent(buildMessage());
    window.open(`${PROFILE.whatsappUrl}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const input = document.createElement('input');
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-x-hidden pt-24 pb-10">
      <DepthFieldCanvas />

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-10">
        {/* Left Rail: Direct Social Links */}
        <div className="modal-reveal-2 order-2 space-y-5 lg:order-1 lg:col-span-3">
          <div>
            <p className="hud-lab mb-2.5 text-[var(--mute)]">
              {isEn ? 'DIRECT EMAIL' : 'EMAIL LANGSUNG'}
            </p>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="hud-lab inline-flex items-center gap-2 border border-[var(--rule)] bg-[var(--paper-elev)] px-3 py-2 text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--status)]" />
                  <span>{isEn ? 'EMAIL COPIED!' : 'EMAIL TERSALIN!'}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>
          </div>

          <div>
            <p className="hud-lab mb-2.5 text-[var(--mute)]">
              {isEn ? 'PROFILES & LINKS' : 'PROFIL & TAUTAN'}
            </p>
            <ul className="space-y-1.5">
              {PROFILE.socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hud-lab group inline-flex items-center gap-1.5 text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
                  >
                    <RollText text={social.label} />
                    <ArrowUpRight className="h-3 w-3 text-[var(--mute)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <p className="hud-lab text-[var(--mute)]">
            {isEn
              ? 'BANDUNG, ID · WILLING TO RELOCATE'
              : 'BANDUNG, ID · SIAP DITEMPATKAN DI SELURUH INDONESIA'}
          </p>
        </div>

        {/* Right 9 Cols: Auto-Sizing Conversational Form */}
        <div className="modal-reveal-1 order-1 lg:order-2 lg:col-span-9">
          <p className="hud-lab mb-4 text-[var(--accent)]">{eyebrow}</p>

          <div className="font-display text-[1.28rem] font-medium leading-[1.52] tracking-[-0.025em] text-[var(--ink)] sm:text-[clamp(1.75rem,3.4vw,3rem)] sm:leading-[1.28] sm:tracking-[-0.035em]">
            {isEn ? (
              <>
                Hi Mega, I&apos;m{' '}
                <AutoInput
                  value={name}
                  onChange={setName}
                  placeholder="your name"
                  ariaLabel="Your name"
                />{' '}
                from{' '}
                <AutoInput
                  value={company}
                  onChange={setCompany}
                  placeholder="company"
                  ariaLabel="Company"
                />
                . I&apos;d like to talk about{' '}
                <button
                  type="button"
                  onClick={() => setTopicIdx((p) => (p + 1) % topics.length)}
                  className="inline-flex items-baseline gap-1 border-b border-[var(--accent)] pb-0.5 text-left text-[var(--accent)] transition-opacity hover:opacity-80"
                >
                  <span>{topics[topicIdx]}</span>
                  <span className="hud-lab text-[var(--mute)]">
                    {topicIdx + 1}/{topics.length}
                  </span>
                </button>
                , ideally{' '}
                <button
                  type="button"
                  onClick={() => setTimelineIdx((p) => (p + 1) % timelines.length)}
                  className="inline-flex items-baseline gap-1 border-b border-[var(--accent)] pb-0.5 text-left text-[var(--accent)] transition-opacity hover:opacity-80"
                >
                  <span>{timelines[timelineIdx]}</span>
                  <span className="hud-lab text-[var(--mute)]">
                    {timelineIdx + 1}/{timelines.length}
                  </span>
                </button>
                . You can reach me at{' '}
                <AutoInput
                  type="email"
                  value={senderEmail}
                  onChange={setSenderEmail}
                  placeholder="your email"
                  ariaLabel="Your email"
                />
                .
              </>
            ) : (
              <>
                Halo Mega, saya{' '}
                <AutoInput
                  value={name}
                  onChange={setName}
                  placeholder="nama Anda"
                  ariaLabel="Nama Anda"
                />{' '}
                dari{' '}
                <AutoInput
                  value={company}
                  onChange={setCompany}
                  placeholder="perusahaan"
                  ariaLabel="Perusahaan"
                />
                . Saya ingin diskusi soal{' '}
                <button
                  type="button"
                  onClick={() => setTopicIdx((p) => (p + 1) % topics.length)}
                  className="inline-flex items-baseline gap-1 border-b border-[var(--accent)] pb-0.5 text-left text-[var(--accent)] transition-opacity hover:opacity-80"
                >
                  <span>{topics[topicIdx]}</span>
                  <span className="hud-lab text-[var(--mute)]">
                    {topicIdx + 1}/{topics.length}
                  </span>
                </button>
                , rencananya{' '}
                <button
                  type="button"
                  onClick={() => setTimelineIdx((p) => (p + 1) % timelines.length)}
                  className="inline-flex items-baseline gap-1 border-b border-[var(--accent)] pb-0.5 text-left text-[var(--accent)] transition-opacity hover:opacity-80"
                >
                  <span>{timelines[timelineIdx]}</span>
                  <span className="hud-lab text-[var(--mute)]">
                    {timelineIdx + 1}/{timelines.length}
                  </span>
                </button>
                . Bisa hubungi saya di{' '}
                <AutoInput
                  type="email"
                  value={senderEmail}
                  onChange={setSenderEmail}
                  placeholder="email Anda"
                  ariaLabel="Email Anda"
                />
                .
              </>
            )}
          </div>

          <div className="mt-7 grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
            <button
              type="button"
              onClick={handleSendEmail}
              className="group inline-flex items-center justify-center gap-2 bg-[var(--accent)] px-5 py-3 font-display text-sm font-medium text-[var(--on-accent)] transition-opacity hover:opacity-90 sm:px-6 sm:text-base"
            >
              <span>↳</span>
              <RollText text={isEn ? 'Send via Email' : 'Kirim via Email'} />
            </button>

            <button
              type="button"
              onClick={handleSendWhatsApp}
              className="group inline-flex items-center justify-center gap-2 border border-[var(--rule)] bg-[var(--paper-elev)] px-5 py-3 font-display text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)] sm:text-base"
            >
              <span>↳</span>
              <RollText text={isEn ? 'Send via WhatsApp' : 'Kirim via WhatsApp'} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
