"use client";

import { ArrowLeft, ArrowRight, ExternalLink, Pause, Play } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

import type { LinkedInPost } from "@/content/linkedin-posts";
import {
  createLoopingLinkedInSlides,
  getLinkedInProgressLabel,
  getLogicalIndexFromVisualIndex,
  getRealVisualIndex,
  LINKEDIN_CAROUSEL_AUTOPLAY_MS,
  LINKEDIN_CAROUSEL_CLONE_COUNT,
  shouldAutoplayLinkedInCarousel,
} from "@/lib/linkedin/carousel-behavior";

type LinkedInCarouselProps = {
  posts: readonly LinkedInPost[];
};

declare global {
  interface Window {
    __ESMS_LINKEDIN_CAROUSEL_INTERVAL_MS__?: number;
  }
}

const AUTOPLAY_STORAGE_KEY = "esms-linkedin-carousel-autoplay";
const NORMALIZE_AFTER_SMOOTH_SCROLL_MS = 720;

function getMotionBehavior(): ScrollBehavior {
  if (typeof window === "undefined") {
    return "auto";
  }

  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

function getAutoplayInterval() {
  if (
    typeof window !== "undefined" &&
    process.env.NODE_ENV !== "production" &&
    typeof window.__ESMS_LINKEDIN_CAROUSEL_INTERVAL_MS__ === "number" &&
    window.__ESMS_LINKEDIN_CAROUSEL_INTERVAL_MS__ > 0
  ) {
    return window.__ESMS_LINKEDIN_CAROUSEL_INTERVAL_MS__;
  }

  return LINKEDIN_CAROUSEL_AUTOPLAY_MS;
}

function getNormalizedIndex(index: number, itemCount: number) {
  return ((index % itemCount) + itemCount) % itemCount;
}

export function LinkedInCarousel({ posts }: LinkedInCarouselProps) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const scrollFrameRef = useRef(0);
  const normalizeTimerRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [userPaused, setUserPaused] = useState(true);
  const [pointerPaused, setPointerPaused] = useState(false);
  const [focusPaused, setFocusPaused] = useState(false);
  const [dragPaused, setDragPaused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [inViewport, setInViewport] = useState(true);
  const [manualInteractionKey, setManualInteractionKey] = useState(0);

  const cloneCount = Math.min(LINKEDIN_CAROUSEL_CLONE_COUNT, posts.length);
  const slides = useMemo(() => createLoopingLinkedInSlides(posts, cloneCount), [cloneCount, posts]);
  const interactionPaused = pointerPaused || focusPaused || dragPaused || tabHidden || !inViewport;
  const autoplayActive = shouldAutoplayLinkedInCarousel({
    prefersReducedMotion,
    userPaused,
    interactionPaused,
    tabHidden,
    inViewport,
    itemCount: posts.length,
  });

  const scrollToVisualIndex = useCallback((visualIndex: number, behavior: ScrollBehavior) => {
    const track = trackRef.current;
    const slide = track?.children.item(visualIndex) as HTMLElement | null;

    if (!track || !slide) {
      return;
    }

    track.scrollTo({
      left: slide.offsetLeft - track.offsetLeft,
      behavior,
    });
  }, []);

  const normalizeVisualPosition = useCallback(
    (logicalIndex: number, delay = 0) => {
      if (normalizeTimerRef.current) {
        window.clearTimeout(normalizeTimerRef.current);
      }

      normalizeTimerRef.current = window.setTimeout(() => {
        scrollToVisualIndex(getRealVisualIndex(logicalIndex, posts.length, cloneCount), "auto");
      }, delay);
    },
    [cloneCount, posts.length, scrollToVisualIndex],
  );

  const scrollToIndex = useCallback(
    (nextIndex: number, source: "manual" | "autoplay" = "manual") => {
      if (!posts.length) {
        return;
      }

      if (source === "manual") {
        setManualInteractionKey((current) => current + 1);
      }

      const normalizedIndex = getNormalizedIndex(nextIndex, posts.length);
      let visualIndex = getRealVisualIndex(normalizedIndex, posts.length, cloneCount);

      if (nextIndex >= posts.length) {
        visualIndex = cloneCount + posts.length;
      }

      if (nextIndex < 0) {
        visualIndex = cloneCount - 1;
      }

      const behavior = getMotionBehavior();
      setActiveIndex(normalizedIndex);
      scrollToVisualIndex(visualIndex, behavior);

      if (visualIndex !== getRealVisualIndex(normalizedIndex, posts.length, cloneCount)) {
        normalizeVisualPosition(
          normalizedIndex,
          behavior === "smooth" ? NORMALIZE_AFTER_SMOOTH_SCROLL_MS : 0,
        );
      }
    },
    [cloneCount, normalizeVisualPosition, posts.length, scrollToVisualIndex],
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    function syncReducedMotionPreference() {
      const reduced = mediaQuery.matches;
      setPrefersReducedMotion(reduced);

      if (reduced) {
        setUserPaused(true);
        window.sessionStorage.setItem(AUTOPLAY_STORAGE_KEY, "paused");
        return;
      }

      setUserPaused(window.sessionStorage.getItem(AUTOPLAY_STORAGE_KEY) === "paused");
    }

    syncReducedMotionPreference();
    mediaQuery.addEventListener("change", syncReducedMotionPreference);

    return () => {
      mediaQuery.removeEventListener("change", syncReducedMotionPreference);
    };
  }, []);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track || !posts.length) {
      return;
    }

    setActiveIndex(0);
    scrollToVisualIndex(getRealVisualIndex(0, posts.length, cloneCount), "auto");
  }, [cloneCount, posts.length, scrollToVisualIndex]);

  useEffect(() => {
    function handleVisibilityChange() {
      setTabHidden(document.hidden);
    }

    handleVisibilityChange();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel || typeof IntersectionObserver === "undefined") {
      setInViewport(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInViewport(entry.isIntersecting && entry.intersectionRatio >= 0.2);
      },
      { threshold: [0, 0.2] },
    );

    observer.observe(carousel);

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !posts.length) {
      return;
    }

    let scrollEndTimer: number | null = null;

    function updateActiveIndex() {
      cancelAnimationFrame(scrollFrameRef.current);
      scrollFrameRef.current = requestAnimationFrame(() => {
        const carouselTrack = trackRef.current;
        if (!carouselTrack) {
          return;
        }

        const slideElements = Array.from(carouselTrack.children) as HTMLElement[];
        const closest = slideElements.reduce(
          (current, slide, index) => {
            const distance = Math.abs(slide.offsetLeft - carouselTrack.scrollLeft);
            return distance < current.distance ? { index, distance } : current;
          },
          { index: 0, distance: Number.POSITIVE_INFINITY },
        );
        const logicalIndex = getLogicalIndexFromVisualIndex(
          closest.index,
          posts.length,
          cloneCount,
        );

        setActiveIndex(logicalIndex);

        if (scrollEndTimer) {
          window.clearTimeout(scrollEndTimer);
        }

        scrollEndTimer = window.setTimeout(() => {
          if (closest.index < cloneCount || closest.index >= cloneCount + posts.length) {
            normalizeVisualPosition(logicalIndex);
          }
          setDragPaused(false);
        }, 160);
      });
    }

    updateActiveIndex();
    track.addEventListener("scroll", updateActiveIndex, { passive: true });

    return () => {
      cancelAnimationFrame(scrollFrameRef.current);
      if (scrollEndTimer) {
        window.clearTimeout(scrollEndTimer);
      }
      track.removeEventListener("scroll", updateActiveIndex);
    };
  }, [cloneCount, normalizeVisualPosition, posts.length]);

  useEffect(() => {
    if (!autoplayActive) {
      return;
    }

    const timer = window.setTimeout(() => {
      scrollToIndex(activeIndex + 1, "autoplay");
    }, getAutoplayInterval());

    return () => {
      window.clearTimeout(timer);
    };
  }, [activeIndex, autoplayActive, manualInteractionKey, scrollToIndex]);

  useEffect(
    () => () => {
      if (normalizeTimerRef.current) {
        window.clearTimeout(normalizeTimerRef.current);
      }
      cancelAnimationFrame(scrollFrameRef.current);
    },
    [],
  );

  if (!posts.length) {
    return null;
  }

  const progressLabel = getLinkedInProgressLabel(activeIndex, posts.length);
  const playPauseLabel =
    userPaused || prefersReducedMotion ? "Play LinkedIn updates" : "Pause LinkedIn updates";

  return (
    <div
      ref={carouselRef}
      className="mt-10"
      data-testid="linkedin-carousel"
      data-active-index={activeIndex}
      data-autoplay-active={autoplayActive ? "true" : "false"}
      data-autoplay-interval={LINKEDIN_CAROUSEL_AUTOPLAY_MS}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setFocusPaused(false);
        }
      }}
      onFocusCapture={() => setFocusPaused(true)}
      onPointerEnter={() => setPointerPaused(true)}
      onPointerLeave={() => {
        setPointerPaused(false);
        setDragPaused(false);
      }}
    >
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <p
            className="rounded-full border border-border-gray bg-white px-4 py-2 text-sm font-semibold text-navy shadow-sm shadow-navy/5"
            aria-label={`LinkedIn update ${activeIndex + 1} of ${posts.length}`}
          >
            <span aria-hidden="true">{progressLabel}</span>
          </p>
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {posts.map((post, index) => (
              <span
                key={post.id}
                className={`h-2 rounded-full transition-all ${
                  index === activeIndex ? "w-6 bg-safety-orange" : "w-2 bg-border-gray"
                }`}
              />
            ))}
          </div>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            className="focus-ring inline-flex h-12 w-12 items-center justify-center rounded-lg border border-border-gray bg-white text-navy shadow-sm shadow-navy/5 transition hover:border-maritime hover:text-maritime"
            aria-label="Previous LinkedIn update"
            onClick={() => scrollToIndex(activeIndex - 1)}
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          </button>
          <button
            type="button"
            className="focus-ring inline-flex h-12 w-12 items-center justify-center rounded-lg border border-border-gray bg-white text-navy shadow-sm shadow-navy/5 transition hover:border-maritime hover:text-maritime disabled:cursor-not-allowed disabled:opacity-50"
            aria-label={playPauseLabel}
            aria-pressed={!userPaused && !prefersReducedMotion}
            disabled={prefersReducedMotion}
            onClick={() => {
              setUserPaused((current) => {
                const nextPaused = !current;
                window.sessionStorage.setItem(
                  AUTOPLAY_STORAGE_KEY,
                  nextPaused ? "paused" : "playing",
                );
                return nextPaused;
              });
            }}
          >
            {userPaused || prefersReducedMotion ? (
              <Play aria-hidden="true" className="h-4 w-4" />
            ) : (
              <Pause aria-hidden="true" className="h-4 w-4" />
            )}
          </button>
          <button
            type="button"
            className="focus-ring inline-flex h-12 w-12 items-center justify-center rounded-lg border border-navy bg-navy text-white shadow-md shadow-navy/15 transition hover:border-safety-orange/60 hover:bg-deep-navy"
            aria-label="Next LinkedIn update"
            onClick={() => scrollToIndex(activeIndex + 1)}
          >
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="linkedin-carousel-viewport relative overflow-hidden">
        <ul
          ref={trackRef}
          aria-label="LinkedIn highlight carousel"
          className="linkedin-carousel-track focus-ring"
          data-testid="linkedin-carousel-track"
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") {
              event.preventDefault();
              scrollToIndex(activeIndex + 1);
            }

            if (event.key === "ArrowLeft") {
              event.preventDefault();
              scrollToIndex(activeIndex - 1);
            }

            if (event.key === "Home") {
              event.preventDefault();
              scrollToIndex(0);
            }

            if (event.key === "End") {
              event.preventDefault();
              scrollToIndex(posts.length - 1);
            }
          }}
          onPointerCancel={() => setDragPaused(false)}
          onPointerDown={() => setDragPaused(true)}
          onPointerUp={() => setDragPaused(false)}
          onTouchEnd={() => setDragPaused(false)}
          onTouchStart={() => setDragPaused(true)}
          tabIndex={0}
        >
          {slides.map((slide) => {
            const post = slide.item;

            return (
              <li
                key={slide.key}
                aria-hidden={slide.isClone}
                className="snap-start"
                data-logical-index={slide.logicalIndex}
                data-testid={
                  slide.isClone ? "linkedin-carousel-card-clone" : "linkedin-carousel-card"
                }
              >
                <article className="group flex h-full min-h-[33rem] flex-col overflow-hidden rounded-lg border border-border-gray bg-white shadow-sm shadow-navy/5 transition hover:-translate-y-0.5 hover:border-maritime/40 hover:shadow-xl hover:shadow-navy/10 motion-reduce:hover:translate-y-0">
                  <div className="relative aspect-[16/10] overflow-hidden bg-light-gray">
                    <Image
                      src={post.image}
                      alt={post.imageAlt}
                      width={1024}
                      height={640}
                      sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 88vw"
                      unoptimized={post.image.endsWith(".svg")}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      style={{ objectPosition: post.imagePosition ?? "center" }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/35 to-transparent" />
                    {post.featured ? (
                      <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-deep-navy/80 px-3 py-1 text-xs font-semibold uppercase tracking-normal text-white shadow-sm">
                        Featured
                      </span>
                    ) : null}
                    {post.mediaBadge ? (
                      <span className="absolute bottom-4 right-4 rounded-full border border-white/25 bg-white/90 px-3 py-1 text-xs font-semibold text-navy shadow-sm">
                        {post.mediaBadge}
                      </span>
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    {post.publishedLabel ? (
                      <p className="text-xs font-semibold uppercase tracking-normal text-safety-orange">
                        {post.publishedLabel}
                      </p>
                    ) : null}
                    <h3 className="linkedin-card-title mt-3 text-2xl font-semibold text-navy">
                      {post.title}
                    </h3>
                    <p className="linkedin-card-excerpt mt-4 flex-1 text-base leading-7 text-mid-gray">
                      {post.excerpt}
                    </p>
                    <a
                      className="focus-ring mt-7 inline-flex items-center gap-2 rounded-sm text-base font-semibold text-maritime hover:text-navy"
                      href={post.postUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View ESMARINE post on LinkedIn"
                      tabIndex={slide.isClone ? -1 : undefined}
                    >
                      View post on LinkedIn
                      <ExternalLink aria-hidden="true" className="h-4 w-4" />
                    </a>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-soft-aqua to-soft-aqua/0" />
      </div>

      <p className="sr-only">
        LinkedIn updates carousel. Use Previous, Next, Home, End, or swipe to review all six posts.
      </p>
    </div>
  );
}
