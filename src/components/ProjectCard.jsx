import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  ArrowRight,
  Radio,
  Zap,
  Shield,
  LineChart,
  Video,
  Wifi,
  Activity,
  MapPin,
  CreditCard,
  CalendarCheck,
  Database,
  Layers,
  Clock,
  ChevronDown,
  Play,
  X,
  Lock,
} from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { useReducedMotion } from '../hooks/useReducedMotion';

function MetricBox({ value, label, countUp }) {
  const reducedMotion = useReducedMotion();
  const numericMatch = typeof value === 'string' ? value.match(/^(\d+)(.*)$/) : null;
  const isNumeric = typeof value === 'number' || (numericMatch && countUp);
  const targetNumber = typeof value === 'number' ? value : numericMatch ? parseInt(numericMatch[1], 10) : 0;
  const suffix = numericMatch ? numericMatch[2] : '';

  const [displayNum, setDisplayNum] = useState(() => (!countUp || reducedMotion || !isNumeric ? targetNumber : 0));
  const ref = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!countUp || reducedMotion || !isNumeric || hasAnimated) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasAnimated(true);
          const duration = 900;
          const steps = 25;
          const stepTime = duration / steps;
          const increment = targetNumber / steps;
          let current = 0;

          const timer = setInterval(() => {
            current += increment;
            if (current >= targetNumber) {
              setDisplayNum(targetNumber);
              clearInterval(timer);
            } else {
              setDisplayNum(Math.floor(current));
            }
          }, stepTime);

          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [countUp, reducedMotion, isNumeric, targetNumber, hasAnimated]);

  return (
    <div
      ref={ref}
      className="px-3 py-1.5 first:pl-0 text-left"
    >
      <div className="font-mono text-lg sm:text-xl font-bold text-accent">
        {countUp && isNumeric ? `${displayNum}${suffix}` : value}
      </div>
      <div className="text-[11px] font-mono text-muted truncate mt-0.5" title={label}>
        {label}
      </div>
    </div>
  );
}

function NeutralWireframe() {
  return (
    <div
      className="w-full h-full p-4 bg-surface flex flex-col justify-between select-none"
      aria-hidden="true"
    >
      {/* Skeleton Top Bar (--surface-2 and --border only) */}
      <div className="flex items-center justify-between pb-3 border-b border-border">
        <div className="h-2.5 w-20 bg-border rounded-full" />
        <div className="flex gap-1.5">
          <div className="h-2 w-6 bg-border rounded-full" />
          <div className="h-2 w-6 bg-border rounded-full" />
        </div>
      </div>

      {/* Main Skeleton Layout: Sidebar + Three Content Rows */}
      <div className="flex gap-3 flex-1 py-3 min-h-0">
        {/* Sidebar */}
        <div className="w-16 sm:w-20 bg-surface-2 border border-border rounded-lg flex flex-col gap-2 p-2 shrink-0">
          <div className="h-2 w-full bg-border rounded-full" />
          <div className="h-2 w-3/4 bg-border rounded-full" />
          <div className="h-2 w-4/5 bg-border rounded-full" />
          <div className="mt-auto h-2 w-2/3 bg-border rounded-full" />
        </div>

        {/* Content Rows */}
        <div className="flex-1 flex flex-col justify-between gap-2 min-h-0">
          {/* Content Row 1 */}
          <div className="flex-1 rounded-lg bg-surface-2 border border-border p-2.5 flex items-center gap-3">
            <div className="h-2.5 w-10 bg-border rounded-full shrink-0" />
            <div className="h-2 w-24 bg-border rounded-full" />
            <div className="ml-auto h-2 w-8 bg-border rounded-full" />
          </div>
          {/* Content Row 2 */}
          <div className="flex-1 rounded-lg bg-surface-2 border border-border p-2.5 flex items-center gap-3">
            <div className="h-2.5 w-14 bg-border rounded-full shrink-0" />
            <div className="h-2 w-20 bg-border rounded-full" />
            <div className="ml-auto h-2 w-10 bg-border rounded-full" />
          </div>
          {/* Content Row 3 */}
          <div className="flex-1 rounded-lg bg-surface-2 border border-border p-2.5 flex items-center gap-3">
            <div className="h-2.5 w-8 bg-border rounded-full shrink-0" />
            <div className="h-2 w-28 bg-border rounded-full" />
            <div className="ml-auto h-2 w-6 bg-border rounded-full" />
          </div>
        </div>
      </div>

      {/* Bottom Skeleton Footer */}
      <div className="pt-2 border-t border-border flex items-center justify-between">
        <div className="h-2 w-16 bg-border rounded-full" />
        <div className="h-2 w-12 bg-border rounded-full" />
      </div>
    </div>
  );
}

export default function ProjectCard({ project, index }) {
  const [imgError, setImgError] = useState(false);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);
  const [showAllChips, setShowAllChips] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const videoModalRef = useRef(null);

  // Desktop alternating: image left on odd (index 0, 2), right on even (index 1, 3); mobile image first always
  const isImageRight = index % 2 === 1;

  const renderIcon = (iconName) => {
    switch (iconName) {
      case 'Radio':
        return <Radio className="w-4 h-4 text-muted shrink-0" strokeWidth={1.5} />;
      case 'Zap':
        return <Zap className="w-4 h-4 text-muted shrink-0" strokeWidth={1.5} />;
      case 'Shield':
        return <Shield className="w-4 h-4 text-muted shrink-0" strokeWidth={1.5} />;
      case 'LineChart':
        return <LineChart className="w-4 h-4 text-muted shrink-0" strokeWidth={1.5} />;
      case 'Video':
        return <Video className="w-4 h-4 text-muted shrink-0" strokeWidth={1.5} />;
      case 'Wifi':
        return <Wifi className="w-4 h-4 text-muted shrink-0" strokeWidth={1.5} />;
      case 'Activity':
        return <Activity className="w-4 h-4 text-muted shrink-0" strokeWidth={1.5} />;
      case 'MapPin':
        return <MapPin className="w-4 h-4 text-muted shrink-0" strokeWidth={1.5} />;
      case 'CreditCard':
        return <CreditCard className="w-4 h-4 text-muted shrink-0" strokeWidth={1.5} />;
      case 'CalendarCheck':
        return <CalendarCheck className="w-4 h-4 text-muted shrink-0" strokeWidth={1.5} />;
      case 'Database':
        return <Database className="w-4 h-4 text-muted shrink-0" strokeWidth={1.5} />;
      default:
        return <Layers className="w-4 h-4 text-muted shrink-0" strokeWidth={1.5} />;
    }
  };

  const chips = project.chips || [];
  const visibleChips = showAllChips ? chips : chips.slice(0, 6);
  const remainingChipsCount = chips.length - 6;

  const liveUrl = project.links?.live || project.liveUrl;
  const githubUrl = project.links?.github || project.githubUrl;
  const extraButton = project.links?.extra || project.extraButton;
  const coldStartHint = project.coldStartHint || project.hint;

  // Extract hostname for browser frame URL bar
  let displayHost = `${project.slug}.dev`;
  if (liveUrl) {
    try {
      displayHost = new URL(liveUrl).hostname;
    } catch {
      displayHost = liveUrl;
    }
  }

  const galleryImages =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : project.image
      ? [{ src: project.image, alt: `${project.title} screenshot`, label: 'Main' }]
      : [];

  const currentGalleryItem = galleryImages[activeGalleryIndex] || null;
  const currentImageSrc = currentGalleryItem ? currentGalleryItem.src : null;

  // Gallery keyboard navigation
  const handleGalleryKeyDown = (e, gIdx) => {
    if (galleryImages.length <= 1) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveGalleryIndex((gIdx + 1) % galleryImages.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveGalleryIndex((gIdx - 1 + galleryImages.length) % galleryImages.length);
    }
  };

  // Video Modal Esc key handling
  useEffect(() => {
    if (!isVideoModalOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsVideoModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isVideoModalOpen]);

  const hasCaseStudy = Boolean(
    project.caseStudy && (project.caseStudy.problem || project.caseStudy.solution)
  );

  const dataFlowSteps = project.slug === 'tradexpert'
    ? ['NSE Feed', 'Socket.IO 2.5s Engine', 'Margin Lock & Match', 'Client Terminal']
    : project.slug === 'livelink'
    ? ['Google Auth + Zod', 'Socket.IO Signaling', 'WebRTC Negotiation', 'DTLS-SRTP Mesh']
    : project.slug === 'stayhub'
    ? ['Mapbox GeoJSON', 'Overlap Validation', 'Razorpay SHA256 HMAC', 'GST Invoice']
    : [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.2, 0, 0, 1] }}
      className="relative p-5 sm:p-8 lg:p-10 rounded-[20px] editorial-card transition-all duration-200 group"
    >
      {/* Architectural Corner Registration Marks */}
      <span className="absolute top-2 left-2 font-mono text-[10px] text-border/60 select-none pointer-events-none" aria-hidden="true">+</span>
      <span className="absolute bottom-2 left-2 font-mono text-[10px] text-border/60 select-none pointer-events-none" aria-hidden="true">+</span>
      <span className="absolute bottom-2 right-2 font-mono text-[10px] text-border/60 select-none pointer-events-none" aria-hidden="true">+</span>

      {/* Corner Outlined Serif Number */}
      <span
        className="absolute top-4 right-5 sm:top-5 sm:right-7 font-serif text-4xl sm:text-6xl text-border select-none pointer-events-none font-normal"
        aria-hidden="true"
      >
        0{index + 1}
      </span>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Screenshot area: Browser frame (5 cols on lg) */}
        <div
          className={`w-full lg:col-span-5 flex flex-col ${
            isImageRight ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          <div className="w-full rounded-xl bg-surface border border-border shadow-xs overflow-hidden flex flex-col">
            {/* Browser Window Header (muted dots & SSL lock) */}
            <div className="px-3.5 py-2.5 bg-surface border-b border-border flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 shrink-0">
                <div className="w-2.5 h-2.5 rounded-full bg-border" />
                <div className="w-2.5 h-2.5 rounded-full bg-border" />
                <div className="w-2.5 h-2.5 rounded-full bg-border" />
              </div>
              <div className="px-2.5 py-0.5 rounded-md bg-surface-2/60 border border-border/70 text-[11px] font-mono text-muted flex items-center gap-1.5 truncate max-w-[220px]">
                <Lock className="w-2.5 h-2.5 text-accent shrink-0" strokeWidth={1.5} />
                <span className="truncate">{displayHost}</span>
              </div>
              <div className="w-3 shrink-0" />
            </div>

            {/* Browser Viewport Area (Fixed 16:10 aspect ratio to eliminate layout shift) */}
            <div className="relative aspect-[16/10] w-full bg-surface/60 overflow-hidden flex items-center justify-center">
              {currentImageSrc && !imgError ? (
                <img
                  src={currentImageSrc}
                  alt={currentGalleryItem?.alt || `${project.title} screenshot`}
                  loading="lazy"
                  width="800"
                  height="500"
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.01]"
                  onError={() => setImgError(true)}
                />
              ) : (
                <NeutralWireframe />
              )}
            </div>

            {/* Tabbed Gallery Pills (rendered with 2+ gallery items, accessible tablist) */}
            {galleryImages.length > 1 && (
              <div
                role="tablist"
                aria-label={`${project.title} gallery views`}
                className="px-3 py-2 bg-surface-2/60 border-t border-border flex items-center justify-center gap-1.5 overflow-x-auto no-scrollbar"
              >
                {galleryImages.map((gItem, gIdx) => (
                  <button
                    key={gIdx}
                    role="tab"
                    id={`gallery-tab-${project.slug}-${gIdx}`}
                    aria-selected={activeGalleryIndex === gIdx}
                    tabIndex={activeGalleryIndex === gIdx ? 0 : -1}
                    onClick={() => setActiveGalleryIndex(gIdx)}
                    onKeyDown={(e) => handleGalleryKeyDown(e, gIdx)}
                    className={`px-3 py-2 min-h-[44px] inline-flex items-center justify-center rounded-md text-xs font-mono transition-all cursor-pointer ${
                      activeGalleryIndex === gIdx
                        ? 'bg-accent text-on-accent font-semibold shadow-sm'
                        : 'bg-surface border border-border text-muted hover:text-text'
                    }`}
                  >
                    {gItem.label || `View ${gIdx + 1}`}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Content column (7 cols on lg) */}
        <div
          className={`w-full lg:col-span-7 flex flex-col justify-between ${
            isImageRight ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <div>
            {/* Header row: Title + Solo project badge */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-1.5">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-normal text-text tracking-tight">
                {project.title}
              </h3>
              {project.soloBadge && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-surface-2 text-accent border border-border">
                  {project.soloBadge}
                </span>
              )}
            </div>

            {/* Subtitle */}
            <p className="text-sm sm:text-base font-medium text-accent mb-3 font-sans">
              {project.subtitle}
            </p>

            {/* One-liner */}
            <p className="text-sm sm:text-[15px] text-muted leading-relaxed mb-5">
              {project.oneLiner}
            </p>

            {/* Metrics Row (mono numbers with thin divider lines instead of heavy boxes) */}
            {project.metrics && project.metrics.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 divide-x-0 sm:divide-x divide-border border-y border-border/80 py-2.5 sm:py-3 mb-6 bg-surface-2/20">
                {project.metrics.map((m, idx) => (
                  <MetricBox
                    key={idx}
                    value={m.value}
                    label={m.label}
                    countUp={Boolean(m.countUp)}
                  />
                ))}
              </div>
            )}

            {/* Architectural Data Pipeline Ribbon */}
            {dataFlowSteps.length > 0 && (
              <div className="mb-6 p-3 sm:p-3.5 rounded-xl bg-surface-2/40 border border-border/80">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-accent font-semibold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                    System Data Pipeline
                  </span>
                  <span className="text-[10px] font-mono text-muted">Verified Architecture</span>
                </div>
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar text-[11px] font-mono text-muted py-0.5">
                  {dataFlowSteps.map((step, sIdx) => (
                    <React.Fragment key={sIdx}>
                      <span className="px-2 py-1 rounded-md bg-surface border border-border text-text whitespace-nowrap font-medium shadow-2xs">
                        {step}
                      </span>
                      {sIdx < dataFlowSteps.length - 1 && (
                        <span className="text-accent shrink-0 select-none">→</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            )}

            {/* Four Features with Lucide icons */}
            {project.features && project.features.length > 0 && (
              <ul className="space-y-2.5 mb-5 text-xs sm:text-[13px] text-body">
                {project.features.map((f, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-0.5 shrink-0">{renderIcon(f.icon)}</span>
                    <span className="leading-relaxed">{f.text}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Tech Chips (Max 6 visible + expanding "+N" pill) */}
            <div className="flex flex-wrap items-center gap-1.5 mb-5">
              {visibleChips.map((chip) => (
                <span key={chip} className="chip-pill">
                  {chip}
                </span>
              ))}
              {remainingChipsCount > 0 && (
                <button
                  type="button"
                  onClick={() => setShowAllChips(!showAllChips)}
                  aria-expanded={showAllChips}
                  className="chip-pill min-h-[44px] text-accent hover:border-accent cursor-pointer transition-colors"
                >
                  {showAllChips ? 'Show less' : `+${remainingChipsCount}`}
                </button>
              )}
            </div>

            {/* "More details" disclosure */}
            {project.moreDetails && project.moreDetails.length > 0 && (
              <div className="mb-6">
                <button
                  type="button"
                  onClick={() => setIsDetailsOpen(!isDetailsOpen)}
                  aria-expanded={isDetailsOpen}
                  aria-controls={`details-${project.slug}`}
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-mono font-medium text-accent hover:text-accent-hover cursor-pointer transition-colors focus-visible:outline-accent"
                >
                  <span>{isDetailsOpen ? 'Hide extra details' : 'More details'}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      isDetailsOpen ? 'rotate-180' : ''
                    }`}
                    strokeWidth={1.5}
                  />
                </button>

                <AnimatePresence>
                  {isDetailsOpen && (
                    <motion.ul
                      id={`details-${project.slug}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="mt-3 space-y-2 text-xs sm:text-[13px] text-body pl-3 border-l-2 border-border overflow-hidden"
                    >
                      {project.moreDetails.map((detail, dIdx) => (
                        <li key={dIdx} className="leading-relaxed">
                          • {detail}
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>

          {/* Action buttons, case study link, video button & cold start hint */}
          <div className="pt-4 border-t border-border">
            <div className="flex flex-wrap items-center gap-3">
              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <span>Live demo</span>
                  <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                </a>
              )}

              {extraButton && extraButton.url && (
                <a
                  href={extraButton.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <span>{extraButton.label}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-muted" strokeWidth={1.5} />
                </a>
              )}

              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <SiGithub className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              )}

              {/* Demo video play button (only rendered if demoVideoUrl is non-empty) */}
              {project.demoVideoUrl && (
                <button
                  type="button"
                  onClick={() => setIsVideoModalOpen(true)}
                  className="btn-secondary inline-flex items-center gap-1.5 cursor-pointer"
                  aria-label={`Play demo video for ${project.title}`}
                >
                  <Play className="w-3.5 h-3.5 text-muted fill-muted" strokeWidth={1.5} />
                  <span>Demo video</span>
                </button>
              )}

              {/* Case study link rendered ONLY when caseStudy has content */}
              {hasCaseStudy && (
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-mono font-medium text-accent hover:text-accent-hover underline underline-offset-[3px] ml-auto transition-colors"
                >
                  <span>Case study</span>
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                </Link>
              )}
            </div>

            {/* Cold start hint with Clock icon (rendered ONLY when non-empty, never below 14px) */}
            {coldStartHint && (
              <p className="text-sm font-mono text-muted flex items-center gap-1.5 mt-3">
                <Clock className="w-3.5 h-3.5 text-muted shrink-0" strokeWidth={1.5} />
                <span>{coldStartHint}</span>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Accessible Video Modal */}
      {isVideoModalOpen && project.demoVideoUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Demo video for ${project.title}`}
          ref={videoModalRef}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={() => setIsVideoModalOpen(false)}
        >
          <div
            className="relative w-full max-w-3xl rounded-2xl bg-surface border border-border shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-border bg-surface-2/60">
              <span className="font-heading font-bold text-sm text-text">
                {project.title} — Demo Video
              </span>
              <button
                type="button"
                onClick={() => setIsVideoModalOpen(false)}
                className="w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-surface-2 text-muted hover:text-text cursor-pointer"
                aria-label="Close video modal"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>
            <div className="aspect-video w-full">
              <iframe
                src={project.demoVideoUrl}
                title={`${project.title} Demo`}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
