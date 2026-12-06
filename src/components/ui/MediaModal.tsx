'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
  useEffect,
  useRef,
  useCallback,
  useState,
  useSyncExternalStore,
  ReactNode,
  type CSSProperties,
} from 'react';
import { createPortal } from 'react-dom';

const emptySubscribe = () => () => {};

export interface MediaItem {
  type: 'image' | 'video';
  src: string;
  caption?: string;
}

interface MediaModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  description?: string;
  details?: string[];
  tags?: string[];
  media: MediaItem[];
  color?: string;
  medallion?: string;
  link?: string;
  linkLabel?: string;
  secondaryLink?: string;
  secondaryLinkLabel?: string;
  children?: ReactNode;
}

export default function MediaModal({
  isOpen,
  onClose,
  title,
  subtitle,
  description,
  details,
  tags,
  media,
  color = '#3DD8B0',
  medallion,
  link,
  linkLabel = 'Visit Site',
  secondaryLink,
  secondaryLinkLabel,
  children,
}: MediaModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const activeLightbox = isOpen ? lightboxIdx : null;

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const imageItems = media.filter((m) => m.type === 'image');

  const handleClose = useCallback(() => {
    setLightboxIdx(null);
    onClose();
  }, [onClose]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeLightbox !== null) {
          setLightboxIdx(null);
        } else {
          handleClose();
        }
        return;
      }
      if (activeLightbox !== null && imageItems.length > 1) {
        if (e.key === 'ArrowRight') {
          setLightboxIdx((prev) =>
            prev === null ? null : (prev + 1) % imageItems.length
          );
        } else if (e.key === 'ArrowLeft') {
          setLightboxIdx((prev) =>
            prev === null
              ? null
              : (prev - 1 + imageItems.length) % imageItems.length
          );
        }
      }
    },
    [handleClose, activeLightbox, imageItems.length]
  );

  useEffect(() => {
    if (!isOpen) return;
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  // Pause all videos when closing
  useEffect(() => {
    if (!isOpen && contentRef.current) {
      contentRef.current.querySelectorAll('video').forEach((v) => v.pause());
    }
  }, [isOpen]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 md:p-8"
          onClick={(e) => {
            if (e.target === overlayRef.current) handleClose();
          }}
          style={{
            backgroundColor: 'rgba(3, 6, 11, 0.72)',
            backdropFilter: 'blur(28px) saturate(160%)',
            WebkitBackdropFilter: 'blur(28px) saturate(160%)',
            paddingTop: 'max(1rem, env(safe-area-inset-top))',
            paddingBottom: 'max(1rem, env(safe-area-inset-bottom))',
          }}
        >
          {/* Liquid Glass Close button */}
          <button
            type="button"
            onClick={handleClose}
            className="liquid-pill fixed top-4 right-4 sm:top-6 sm:right-6 z-[10001] w-11 h-11 rounded-full flex items-center justify-center text-white/80 hover:text-white cursor-pointer"
            style={{ top: 'max(1rem, env(safe-area-inset-top))' }}
            aria-label="Close modal"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M2 2l10 10M12 2L2 12" />
            </svg>
          </button>

          {/* Modal Shell */}
          <motion.div
            ref={contentRef}
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className={`w-full max-w-3xl relative ${medallion ? 'mt-10 sm:mt-14' : ''}`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Protruding Crystal Medallion Orb */}
            {medallion && (
              <div
                className="absolute -top-12 sm:-top-14 left-1/2 -translate-x-1/2 z-[100] shrink-0 w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border bg-[#060a10]/90 backdrop-blur-xl p-1.5"
                style={{
                  borderColor: `${color}66`,
                  boxShadow: `inset 0 1.5px 0 rgba(255,255,255,0.45), 0 0 50px rgba(0, 0, 0, 0.85), 0 0 34px ${color}38`,
                }}
              >
                <div className="relative w-full h-full rounded-full overflow-hidden bg-white/[0.03]">
                  <img src={medallion} alt="" className="w-full h-full object-contain" />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full"
                    style={{
                      background:
                        'linear-gradient(155deg, rgba(255, 255, 255, 0.28) 0%, rgba(255, 255, 255, 0.04) 38%, transparent 62%)',
                    }}
                  />
                </div>
              </div>
            )}

            {/* Non-scrolling Liquid Glass Outer Shell (keeps Fresnel rim locked while scrolling) */}
            <div
              className="liquid-rim w-full rounded-3xl sm:rounded-[32px] border overflow-hidden relative"
              style={
                {
                  '--rim-accent': color,
                  '--rim-accent-2': color,
                  borderColor: `${color}3d`,
                  background: `radial-gradient(640px circle at 50% 0%, ${color}20, transparent 52%), linear-gradient(172deg, rgba(16, 22, 33, 0.78) 0%, rgba(8, 12, 19, 0.86) 55%, rgba(6, 9, 15, 0.92) 100%)`,
                  backdropFilter: 'blur(36px) saturate(195%) contrast(1.04)',
                  WebkitBackdropFilter: 'blur(36px) saturate(195%) contrast(1.04)',
                  boxShadow: `inset 0 1.5px 0 rgba(255, 255, 255, 0.28), inset 0 -1px 0 rgba(255, 255, 255, 0.08), 0 32px 96px rgba(0, 0, 0, 0.84), 0 0 48px -18px ${color}30`,
                } as CSSProperties
              }
            >
              {/* Top specular meniscus beam */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-[1.5px] z-10"
                style={{
                  background: `linear-gradient(90deg, transparent 5%, rgba(255, 255, 255, 0.55) 28%, ${color}cc 52%, transparent 95%)`,
                }}
              />

              {/* Scrollable Content Interior */}
              <div className="w-full max-h-[84dvh] overflow-y-auto overscroll-y-contain relative">

              <div
                className={`px-5 sm:px-10 md:px-14 pb-8 sm:pb-12 w-full flex flex-col items-center gap-7 sm:gap-10 ${
                  medallion ? 'pt-16 sm:pt-20' : 'pt-8 sm:pt-11'
                }`}
              >
                {/* Header */}
                <div className="flex flex-col items-center text-center gap-4 w-full">
                  <div className="w-full flex flex-col items-center gap-2.5">
                    <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-light text-white/95 leading-tight">
                      {title}
                    </h2>
                    {subtitle && (
                      <p className="text-sm sm:text-base text-white/50 font-light tracking-wide">
                        {subtitle}
                      </p>
                    )}
                  </div>
                  {(link || secondaryLink) && (
                    <div className="mt-1 flex flex-wrap items-center justify-center gap-3">
                      {link && (
                        <a
                          href={link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="liquid-pill inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-white/95 hover:text-white font-mono text-[11px] tracking-[0.18em] uppercase"
                          style={{
                            borderColor: `${color}55`,
                            background: `linear-gradient(180deg, rgba(255,255,255,0.16) 0%, ${color}24 55%, ${color}10 100%)`,
                            boxShadow: `inset 0 1px 0 rgba(255,255,255,0.42), 0 10px 26px -10px ${color}55`,
                          }}
                        >
                          <span>{linkLabel}</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      )}
                      {secondaryLink && (
                        <a
                          href={secondaryLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="liquid-pill inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full font-mono text-[11px] tracking-[0.16em] uppercase"
                          style={{
                            borderColor: `${color}4d`,
                            color,
                          }}
                        >
                          <span>{secondaryLinkLabel || 'Read Paper'}</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>

                {/* Description */}
                {description && (
                  <div className="w-full max-w-2xl">
                    <p className="text-white/75 text-base sm:text-lg leading-relaxed text-center font-light">
                      {description}
                    </p>
                  </div>
                )}

                {/* Tags */}
                {tags && tags.length > 0 && (
                  <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5 w-full max-w-2xl">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center justify-center px-3.5 py-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] rounded-full border text-white/75"
                        style={{
                          borderColor: `${color}35`,
                          backgroundColor: `${color}12`,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {/* Details */}
                {details && details.length > 0 && (
                  <div className="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                    {details.map((detail) => (
                      <div
                        key={detail}
                        className="flex items-start gap-3 text-sm sm:text-[15px] text-white/70 leading-relaxed font-light"
                      >
                        <span className="mt-1.5 shrink-0 text-[9px]" style={{ color }}>
                          ◆
                        </span>
                        <span>{detail}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Custom children content */}
                {children && <div className="w-full max-w-2xl">{children}</div>}

                {/* Media Gallery */}
                {media.length > 0 && (
                  <div className="border-t border-white/[0.06] pt-7 w-full">
                    {media.length > 1 && (
                      <h4 className="font-mono text-[10px] tracking-[0.2em] uppercase text-white/35 mb-5 text-center">
                        Gallery · {media.length} Items (Click image to expand)
                      </h4>
                    )}
                    <div
                      className={`grid gap-3.5 sm:gap-4 ${
                        media.length === 1 ? 'place-items-center' : 'grid-cols-1 sm:grid-cols-2'
                      }`}
                    >
                      {media.map((item, idx) => {
                        const imgPosition =
                          item.type === 'image'
                            ? imageItems.findIndex((img) => img.src === item.src)
                            : -1;
                        return (
                          <div
                            key={`${item.src}-${idx}`}
                            className={`relative rounded-xl overflow-hidden border border-white/[0.08] bg-black/30 ${
                              idx === 0 && media.length > 1 ? 'sm:col-span-2' : ''
                            } ${media.length === 1 ? 'w-full max-w-2xl' : ''}`}
                          >
                            {item.type === 'image' ? (
                              <button
                                type="button"
                                onClick={() => setLightboxIdx(imgPosition)}
                                className="group block w-full text-left cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                              >
                                <img
                                  src={item.src}
                                  alt={item.caption || title}
                                  className="w-full h-auto max-h-[55vh] object-contain mx-auto transition-transform duration-500 group-hover:scale-[1.02]"
                                  loading="lazy"
                                />
                              </button>
                            ) : (
                              <video
                                src={item.src}
                                controls
                                playsInline
                                preload="metadata"
                                className="w-full h-auto max-h-[58vh]"
                              />
                            )}
                            {item.caption && (
                              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/75 to-transparent pointer-events-none">
                                <p className="text-[11px] text-white/70 font-mono">{item.caption}</p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
              </div>
            </div>
          </motion.div>

          {/* Fullscreen Image Lightbox */}
          <AnimatePresence>
            {activeLightbox !== null && imageItems[activeLightbox] && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 z-[10010] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-10"
                onClick={() => setLightboxIdx(null)}
              >
                <img
                  src={imageItems[activeLightbox].src}
                  alt={imageItems[activeLightbox].caption || title}
                  className="max-w-full max-h-[85dvh] object-contain rounded-xl shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                />
                {imageItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxIdx(
                          (activeLightbox - 1 + imageItems.length) % imageItems.length
                        );
                      }}
                      className="liquid-pill fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full text-white flex items-center justify-center cursor-pointer"
                      aria-label="Previous image"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxIdx((activeLightbox + 1) % imageItems.length);
                      }}
                      className="liquid-pill fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full text-white flex items-center justify-center cursor-pointer"
                      aria-label="Next image"
                    >
                      →
                    </button>
                    <div className="liquid-capsule fixed bottom-5 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full font-mono text-xs text-white/85">
                      {activeLightbox + 1} / {imageItems.length}
                    </div>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
