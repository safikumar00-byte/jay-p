"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  cancelFrame,
  frame,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "framer-motion";
import { MediaLightboxModal, SectionTitle } from "@/components/shared";
import {
  getHomeContent,
  type SnapshotBrandCollection,
  type SnapshotPhotoItem,
} from "@/lib/content";

type SnapshotPhoto = SnapshotPhotoItem;
type BadgeConfig = NonNullable<SnapshotPhoto["badge"]>;

const snapshotsContent = getHomeContent().snapshots;
const HIDDEN_BRAND_KEYS = new Set(snapshotsContent.hiddenBrandKeys ?? []);
const PHOTOS: SnapshotPhoto[] = snapshotsContent.photos.filter(
  (photo) => !HIDDEN_BRAND_KEYS.has(photo.brandKey)
);
const BRAND_COLLECTIONS = Object.fromEntries(
  Object.entries(snapshotsContent.brandCollections || {}).filter(
    ([brandKey]) => !HIDDEN_BRAND_KEYS.has(brandKey)
  )
) as Record<string, SnapshotBrandCollection>;

const LOOP_PHOTOS = [...PHOTOS, ...PHOTOS];

function useFrameStep(cb: (elapsed: number, delta: number) => void) {
  const startRef = useRef(0);
  const cbRef = useRef(cb);
  useEffect(() => {
    cbRef.current = cb;
  });

  useEffect(() => {
    const tick = ({ timestamp, delta }: { timestamp: number; delta: number }) => {
      if (!startRef.current) startRef.current = timestamp;
      cbRef.current(timestamp - startRef.current, delta);
    };
    frame.update(tick, true);
    return () => cancelFrame(tick);
  }, []);
}

function DanglingBadge({
  badge,
  scrollVelocity,
  horizontalVelocityRef,
  isCardHovered,
  clickImpulseRef,
  isInView,
}: {
  badge: BadgeConfig;
  scrollVelocity: MotionValue<number>;
  horizontalVelocityRef: React.MutableRefObject<number>;
  isCardHovered: boolean;
  clickImpulseRef: React.MutableRefObject<number>;
  isInView: boolean;
}) {
  const rotate = useMotionValue(0);
  const angleRef = useRef(0);
  const velRef = useRef(0);
  const prevScrollRef = useRef(0);
  const prevHorizRef = useRef(0);

  useEffect(() => {
    if (isCardHovered) {
      const kick = (Math.random() > 0.5 ? 1 : -1) * (12 + Math.random() * 10);
      velRef.current += kick;
    }
  }, [isCardHovered]);

  useFrameStep((_elapsed, delta) => {
    if (!isInView) return;
    const sv = scrollVelocity.get();
    const hv = horizontalVelocityRef.current || 0;
    if (
      Math.abs(velRef.current) < 0.005 &&
      Math.abs(angleRef.current) < 0.05 &&
      Math.abs(hv) < 0.05 &&
      Math.abs(sv) < 0.5 &&
      clickImpulseRef.current === 0
    ) {
      if (angleRef.current !== 0) {
        angleRef.current = 0;
        rotate.set(0);
      }
      return;
    }

    const dt = Math.min(delta / 1000, 0.033);
    if (dt <= 0) return;

    if (clickImpulseRef.current !== 0) {
      velRef.current += clickImpulseRef.current;
      clickImpulseRef.current = 0;
    }

    const dsv = (sv - prevScrollRef.current) / dt;
    prevScrollRef.current = sv;
    const dhv = (hv - prevHorizRef.current) / dt;
    prevHorizRef.current = hv;

    const accel =
      -140 * (angleRef.current * (Math.PI / 180)) -
      9 * velRef.current +
      (-3.5 * hv - 0.03 * dhv - 0.003 * sv - 1e-4 * dsv);

    velRef.current += accel * dt;
    angleRef.current += velRef.current * dt * (180 / Math.PI);
    angleRef.current = Math.max(-55, Math.min(55, angleRef.current));
    rotate.set(angleRef.current);
  });

  return (
    <motion.div
      style={{ rotate, transformOrigin: "50% 8px" }}
      className={`absolute -bottom-6 -right-6 sm:-bottom-7 sm:-right-7 md:-bottom-8 md:-right-8 z-20 w-[72px] h-[72px] sm:w-[84px] sm:h-[84px] md:w-[94px] md:h-[94px] rounded-full ${badge.bgColor} ${badge.textColor} flex flex-col items-center justify-center text-center p-1.5 leading-tight shadow-none select-none pointer-events-none`}
    >
      <div className="absolute top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full border border-black/25 bg-neutral-300/80 z-10" />
      <div className="font-mono font-medium text-[9px] sm:text-[11px] md:text-[12px] tracking-tight flex flex-col items-center justify-center leading-[1.15] pt-0.5">
        {badge.text.map((line, i) => (
          <span key={i}>{line}</span>
        ))}
      </div>
    </motion.div>
  );
}

function PolaroidCard({
  photo,
  scrollVelocity,
  horizontalVelocityRef,
  isInView,
  dragMovedRef,
  onSelectPhoto,
}: {
  photo: SnapshotPhoto;
  scrollVelocity: MotionValue<number>;
  horizontalVelocityRef: React.MutableRefObject<number>;
  isInView: boolean;
  dragMovedRef: React.MutableRefObject<boolean>;
  onSelectPhoto: (photo: SnapshotPhoto, triggerEl: HTMLElement | null) => void;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const impulseRef = useRef(0);

  return (
    <motion.button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        if (dragMovedRef.current) return;
        impulseRef.current = (Math.random() > 0.5 ? 1 : -1) * 14;
        onSelectPhoto(photo, e.currentTarget);
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      data-eye-cursor="true"
      aria-label={`Open ${photo.caption} graphic design collection`}
      className={`relative text-left shrink-0 ${photo.rot} ${photo.offset} cursor-pointer transition-shadow duration-300 select-none group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary`}
    >
      <div className="relative bg-white p-2.5 sm:p-3 pb-3.5 sm:pb-4 shadow-[0_5px_18px_rgba(0,0,0,0.08)] group-hover:shadow-[0_12px_28px_rgba(0,0,0,0.15)] rounded-[2px] w-[145px] sm:w-[170px] md:w-[195px] flex flex-col justify-between">
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-100 rounded-[1px]">
          <Image
            src={photo.src}
            alt={photo.caption}
            fill
            sizes="(max-width: 640px) 290px, (max-width: 768px) 340px, 390px"
            draggable={false}
            onDragStart={(e) => e.preventDefault()}
            className="object-cover pointer-events-none select-none transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </div>

        <div className="mt-2 px-0.5 text-left select-none pointer-events-none flex items-baseline gap-1.5 flex-wrap">
          <span className="font-sketch text-lg sm:text-xl md:text-2xl text-neutral-800 leading-tight">
            {photo.caption}
          </span>
          {photo.emoji && (
            <span className="text-sm sm:text-base inline-block">
              {photo.emoji}
            </span>
          )}
        </div>

        {photo.badge && (
          <DanglingBadge
            badge={photo.badge}
            scrollVelocity={scrollVelocity}
            horizontalVelocityRef={horizontalVelocityRef}
            isCardHovered={isHovered}
            clickImpulseRef={impulseRef}
            isInView={isInView}
          />
        )}
      </div>
    </motion.button>
  );
}

interface ActiveModalState {
  collection: SnapshotBrandCollection;
  activeImageIndex: number;
}

export function Snapshots() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { margin: "200px 0px 200px 0px" });
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const [modalState, setModalState] = useState<ActiveModalState | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const inertiaRef = useRef(0);
  const lastXRef = useRef(0);
  const downXRef = useRef(0);
  const dragMovedRef = useRef(false);
  const lastTimeRef = useRef(0);
  const horizVelocityRef = useRef(0);
  const offsetPct = useMotionValue(0);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothScrollVel = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const speedMultiplier = useTransform(smoothScrollVel, [0, 1000], [0, 5], {
    clamp: false,
  });
  const translateX = useTransform(
    offsetPct,
    (v) => `${(((v + 50) % 50) + 50) % 50 - 50}%`
  );

  const dirRef = useRef(1);
  const speedScaleRef = useRef(1);

  useFrameStep((_elapsed, delta) => {
    if (!isInView || modalState) return;
    if (!isDragging && Math.abs(inertiaRef.current) > 0.002) {
      offsetPct.set(offsetPct.get() + inertiaRef.current);
      horizVelocityRef.current = 10 * inertiaRef.current;
      inertiaRef.current *= 0.9;
    } else if (!isDragging) {
      inertiaRef.current = 0;
      const targetScale = isHovered ? 0 : 1;
      speedScaleRef.current += (targetScale - speedScaleRef.current) * 0.1;
      const mult = speedMultiplier.get();
      if (mult < -0.1) dirRef.current = -1;
      else if (mult > 0.1) dirRef.current = 1;
      let step = 0.04 * dirRef.current * speedScaleRef.current * (delta / 16);
      step += step * Math.abs(mult);
      horizVelocityRef.current = 5 * step;
      offsetPct.set(offsetPct.get() + step);
    }
  });

  const endDrag = () => {
    setIsDragging(false);
    setTimeout(() => {
      dragMovedRef.current = false;
    }, 50);
  };

  const handleSelectPhoto = (photo: SnapshotPhoto, triggerEl: HTMLElement | null) => {
    lastTriggerRef.current = triggerEl;
    const group = BRAND_COLLECTIONS[photo.brandKey];
    if (group && group.images.length > 0) {
      const idx = group.images.findIndex((img) => img.src === photo.src);
      setModalState({
        collection: group,
        activeImageIndex: idx >= 0 ? idx : 0,
      });
    } else {
      setModalState({
        collection: {
          brandKey: photo.brandKey || "design",
          brandName: photo.caption,
          categoryLabel: "Graphic Design Creative",
          description: "Selected graphic design artwork.",
          images: [
            {
              src: photo.src,
              alt: photo.caption,
              title: photo.caption,
            },
          ],
        },
        activeImageIndex: 0,
      });
    }
  };

  const handleCloseModal = () => {
    setModalState(null);
    const trigger = lastTriggerRef.current;
    if (trigger) {
      setTimeout(() => trigger.focus({ preventScroll: true }), 20);
    }
  };

  return (
    <section id="graphic-design-wall" className="w-full relative px-0 py-0 select-none">
      <div className="mb-4">
        <SectionTitle
          title={snapshotsContent.title}
          subtitle={snapshotsContent.subtitle}
        />
        {snapshotsContent.description && (
          <p className="px-4 mt-2 font-archivo text-xs sm:text-sm text-body max-w-2xl leading-relaxed">
            {snapshotsContent.description}
          </p>
        )}
      </div>

      <div className="skh-lines w-full">
        <div
          ref={containerRef}
          className={`relative w-full bg-noise border-y border-[var(--border)] overflow-hidden min-h-[440px] sm:min-h-[480px] md:min-h-[520px] flex items-center touch-pan-y ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            endDrag();
          }}
          onMouseDown={(e) => {
            setIsDragging(true);
            downXRef.current = e.clientX;
            lastXRef.current = e.clientX;
            dragMovedRef.current = false;
            lastTimeRef.current = performance.now();
            inertiaRef.current = 0;
          }}
          onMouseMove={(e) => {
            if (!isDragging) return;
            if (Math.abs(e.clientX - downXRef.current) > 6) {
              dragMovedRef.current = true;
            }
            const now = performance.now();
            const dt = Math.max(1, now - lastTimeRef.current);
            const dx = 0.012 * (e.clientX - lastXRef.current);
            inertiaRef.current = (dx / dt) * 14;
            horizVelocityRef.current = 20 * dx;
            lastXRef.current = e.clientX;
            lastTimeRef.current = now;
            offsetPct.set(offsetPct.get() + dx);
          }}
          onMouseUp={endDrag}
          onTouchStart={(e) => {
            if (e.touches.length === 1) {
              setIsDragging(true);
              downXRef.current = e.touches[0].clientX;
              lastXRef.current = e.touches[0].clientX;
              dragMovedRef.current = false;
              lastTimeRef.current = performance.now();
              inertiaRef.current = 0;
            }
          }}
          onTouchMove={(e) => {
            if (!isDragging || e.touches.length !== 1) return;
            const cx = e.touches[0].clientX;
            if (Math.abs(cx - downXRef.current) > 6) {
              dragMovedRef.current = true;
            }
            const now = performance.now();
            const dt = Math.max(1, now - lastTimeRef.current);
            const dx = 0.024 * (cx - lastXRef.current);
            inertiaRef.current = (dx / dt) * 16;
            horizVelocityRef.current = 25 * dx;
            lastXRef.current = cx;
            lastTimeRef.current = now;
            offsetPct.set(offsetPct.get() + dx);
          }}
          onTouchEnd={endDrag}
          onTouchCancel={endDrag}
        >
          <span className="absolute top-2 left-2 text-xs font-mono text-[var(--foreground-40)] pointer-events-none z-30 select-none">
            +
          </span>
          <span className="absolute top-2 right-2 text-xs font-mono text-[var(--foreground-40)] pointer-events-none z-30 select-none">
            +
          </span>
          <span className="absolute bottom-2 left-2 text-xs font-mono text-[var(--foreground-40)] pointer-events-none z-30 select-none">
            +
          </span>
          <span className="absolute bottom-2 right-2 text-xs font-mono text-[var(--foreground-40)] pointer-events-none z-30 select-none">
            +
          </span>

          <div className="absolute top-3 left-4 sm:top-5 sm:left-6 md:top-6 md:left-8 z-30 pointer-events-none select-none transform -rotate-[14deg]">
            <span className="font-sketch text-2xl sm:text-3xl md:text-4xl text-neutral-800 tracking-wide block">
              {snapshotsContent.wallBadgeTop}
            </span>
            <svg
              viewBox="0 0 100 14"
              fill="none"
              className="w-16 sm:w-20 md:w-24 h-auto -mt-1 text-neutral-800"
            >
              <path
                d="M 4 4 Q 50 1 96 4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M 10 9 Q 55 6 90 10"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="absolute bottom-3 right-4 sm:bottom-5 sm:right-6 md:bottom-6 md:right-8 z-30 pointer-events-none select-none transform -rotate-[14deg] text-right">
            <span className="font-sketch text-xl sm:text-2xl md:text-3xl text-neutral-700 tracking-wide block">
              {snapshotsContent.wallBadgeBottomTop}
            </span>
            <span className="font-sketch text-xl sm:text-2xl md:text-3xl text-neutral-700 tracking-wide block -mt-2">
              {snapshotsContent.wallBadgeBottomBottom}
            </span>
            <svg
              viewBox="0 0 90 14"
              fill="none"
              className="w-14 sm:w-18 md:w-20 h-auto ml-auto -mt-1 text-neutral-700"
            >
              <path
                d="M 4 4 Q 45 1 86 4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M 8 9 Q 48 6 82 10"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="w-full overflow-hidden py-12 sm:py-14 md:py-16 px-0">
            <motion.div
              style={{ x: translateX }}
              className="flex items-center gap-5 sm:gap-7 md:gap-9 w-max pl-4"
            >
              {LOOP_PHOTOS.map((photo, idx) => (
                <PolaroidCard
                  key={`${photo.src}-${idx}`}
                  photo={photo}
                  scrollVelocity={scrollVelocity}
                  horizontalVelocityRef={horizVelocityRef}
                  isInView={isInView}
                  dragMovedRef={dragMovedRef}
                  onSelectPhoto={handleSelectPhoto}
                />
              ))}
            </motion.div>
          </div>
        </div>
        <p className="text-center text-xs md:text-sm text-[var(--foreground-40)] font-archivo select-none py-2 px-3">
          {snapshotsContent.captionHint}
        </p>
      </div>

      <MediaLightboxModal
        isOpen={Boolean(modalState)}
        items={
          modalState?.collection.images.map((img) => ({
            src: img.src,
            alt: img.alt,
            title: img.title,
          })) || []
        }
        activeIndex={modalState?.activeImageIndex ?? 0}
        title={modalState?.collection.brandName || ""}
        eyebrow={modalState?.collection.categoryLabel}
        description={modalState?.collection.description}
        thumbnailsHeading={
          modalState ? `More from ${modalState.collection.brandName}` : undefined
        }
        onClose={handleCloseModal}
        onSelectIndex={(idx) =>
          setModalState((prev) =>
            prev ? { ...prev, activeImageIndex: idx } : null
          )
        }
      />
    </section>
  );
}
