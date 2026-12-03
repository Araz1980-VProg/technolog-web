'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type Item = { type: 'image' | 'video'; url: string; alt?: string; caption?: string };

export default function MediaCarousel({ items }: { items: Item[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const go = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const next = Math.max(0, Math.min(items.length - 1, i));
    el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' });
    setIndex(next);
  };

  const onScroll = () => {
    const el = ref.current;
    if (!el) return;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950" dir="ltr">
      <div className="relative">
        <div
          ref={ref}
          onScroll={onScroll}
          className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((m) => (
            <figure key={m.url} className="flex w-full shrink-0 snap-center flex-col">
              <div className="flex h-[420px] items-center justify-center bg-black sm:h-[520px]">
                {m.type === 'video' ? (
                  <video src={m.url} controls playsInline preload="metadata" className="h-full w-full object-contain" aria-label={m.alt ?? ''} />
                ) : (
                  <Image src={m.url} alt={m.alt ?? ''} width={1400} height={1000} className="h-full w-full object-contain" />
                )}
              </div>
              {m.caption && <figcaption className="px-4 py-3 text-center text-xs text-zinc-400">{m.caption}</figcaption>}
            </figure>
          ))}
        </div>

        {items.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous"
              onClick={() => go(index - 1)}
              disabled={index === 0}
              className="absolute left-2 top-[210px] -translate-y-1/2 rounded-full bg-black/60 p-2 text-white transition hover:bg-black/80 disabled:opacity-20 sm:top-[260px]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={() => go(index + 1)}
              disabled={index === items.length - 1}
              className="absolute right-2 top-[210px] -translate-y-1/2 rounded-full bg-black/60 p-2 text-white transition hover:bg-black/80 disabled:opacity-20 sm:top-[260px]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {items.length > 1 && (
        <div className="flex items-center justify-center gap-1.5 pb-3">
          {items.map((m, i) => (
            <button
              key={m.url}
              type="button"
              aria-label={`${i + 1}`}
              onClick={() => go(i)}
              className={`h-1.5 rounded-full transition-all ${i === index ? 'w-5 bg-cyan-400' : 'w-1.5 bg-zinc-600 hover:bg-zinc-400'}`}
            />
          ))}
          <span className="ms-2 font-mono text-[10px] text-zinc-500">{index + 1}/{items.length}</span>
        </div>
      )}
    </div>
  );
}
