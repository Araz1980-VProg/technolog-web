'use client';

import React from 'react';
import { ProjectPhase, PhaseKey } from '@/data/projects';
import { PHASE_CONFIG } from './phase-config';



interface Props {
  phases: ProjectPhase[];
  locale?: 'en' | 'fa' | 'tr';
}

export default function ProjectProgressBar({ phases, locale = 'en' }: Props) {
  if (!phases || phases.length === 0) return null;

  return (
    <div className="w-full space-y-1.5" dir="ltr">
      <div className="flex items-center gap-1.5 w-full">
        {phases.map((phase) => {
          // اصلاح خطای TypeScript با استفاده از 'as PhaseKey'
          const config = PHASE_CONFIG[phase.key as PhaseKey];
          if (!config) return null;

          const isCompleted = phase.status === 'completed';
          const isInProgress = phase.status === 'in_progress';

          return (
            <div key={phase.key} className="group/phase relative flex-1 h-2">
              {/* کانتینر داخلی نوار پیشرفت */}
              <div className="absolute inset-0 bg-zinc-800/80 rounded-full overflow-hidden">
                {isCompleted && <div className={`h-full w-full ${config.color}`} />}
                {isInProgress && (
                  <div
                    className={`h-full ${config.activeColor} animate-pulse`}
                    style={{ width: `${Math.max(phase.progress, 15)}%` }}
                  />
                )}
              </div>

              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover/phase:flex flex-col items-center z-50 pointer-events-none">
                <div className="bg-zinc-950/90 backdrop-blur-sm text-zinc-100 text-[10px] font-medium px-2 py-1 rounded-md shadow-2xl border border-zinc-700 whitespace-nowrap">
                  {config.label[locale]}: {Math.round(phase.progress)}%
                </div>
                <div className="w-2 h-2 bg-zinc-950/90 border-b border-r border-zinc-700 rotate-45 -mt-1" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
