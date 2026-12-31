import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info, AlertTriangle } from 'lucide-react';

export function SampleBadge({ label = 'Sample image', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-sm bg-cream/95 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-espresso border border-stone-line ${className}`}
    >
      {label}
    </span>
  );
}

export function ConfirmTag({ children = 'Sample: confirm with clinic', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-sm bg-brass-soft px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-brass-dark border border-brass/30 ${className}`}
    >
      <Info className="w-3 h-3 shrink-0" aria-hidden="true" />
      {children}
    </span>
  );
}

export function DraftTag({ children = 'Draft: to be reviewed by the dentist' }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-sm bg-navy-soft px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-navy border border-navy/15">
      <AlertTriangle className="w-3 h-3 shrink-0" aria-hidden="true" />
      {children}
    </span>
  );
}

export function SectionHeader({ index, eyebrow, title, subtitle, actionLabel, actionTo }) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 hairline-b">
      <div className="max-w-2xl">
        {(index || eyebrow) && (
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brass-dark mb-2.5 flex items-center gap-2">
            {index && <span className="text-navy/60">{index}</span>}
            {index && eyebrow && <span aria-hidden="true">/</span>}
            {eyebrow && <span>{eyebrow}</span>}
          </p>
        )}
        <h2 className="font-display text-3xl md:text-4xl font-normal text-navy leading-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 text-base text-stone-ink leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="inline-flex items-center gap-2 text-sm font-medium text-navy hover:text-brass-dark transition-colors shrink-0 group"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

export function PageBanner({ index, eyebrow, title, subtitle, children }) {
  return (
    <section className="bg-cream-paper hairline-b wall-groove-bg">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 md:py-20">
        {(index || eyebrow) && (
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brass-dark mb-3 flex items-center gap-2">
            {index && <span className="text-navy/60">{index}</span>}
            {index && eyebrow && <span aria-hidden="true">/</span>}
            {eyebrow && <span>{eyebrow}</span>}
          </p>
        )}
        <h1 className="font-display text-4xl md:text-5xl font-normal text-navy leading-[1.1] max-w-3xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 text-lg text-stone-ink max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
        {children && <div className="mt-6 flex flex-wrap items-center gap-3">{children}</div>}
      </div>
    </section>
  );
}

export function EditorialImage({ image, aspect = 'aspect-[4/3]', className = '', priority = false }) {
  return (
    <figure className={`relative overflow-hidden bg-stone-panel ${aspect} ${className}`}>
      <img
        src={image.src}
        alt={image.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className="w-full h-full object-cover"
      />
      <SampleBadge label={image.label} className="absolute bottom-3 left-3 shadow-sm" />
    </figure>
  );
}
