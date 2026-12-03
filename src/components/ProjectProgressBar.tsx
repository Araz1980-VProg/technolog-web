'use client';

import React from 'react';
import { ProjectPhase, PhaseKey } from '@/data/projects';

interface PhaseMeta {
  label: Record<'en' | 'fa' | 'tr', string>;
  color: string;      
  activeColor: string; 
}

export const PHASE_CONFIG: Record<PhaseKey, PhaseMeta> = {
  ai_research: {
    label: { en: 'AI & Research', fa: 'تحقیقات و هوش مصنوعی', tr: 'Yapay Zeka ve Araştırma' },
    color: 'bg-purple-500',
    activeColor: 'bg-purple-400',
  },
  concept: {
    label: { en: 'Concept & Specs', fa: 'مفهوم و معماری سیستم', tr: 'Kavram ve Sistem Mimarisi' },
    color: 'bg-amber-400',
    activeColor: 'bg-amber-300',
  },
  simulation: {
    label: { en: 'Simulation & CFD/FEA', fa: 'شبیه‌سازی و تحلیل', tr: 'Simülasyon ve Analiz' },
    color: 'bg-teal-400',
    activeColor: 'bg-teal-300',
  },
  cad_design: {
    label: { en: 'CAD & Design', fa: 'طراحی صنعتی و سه‌بعدی', tr: 'CAD ve Endüstriyel Tasarım' },
    color: 'bg-cyan-400',
    activeColor: 'bg-cyan-300',
  },
  electronics: {
    label: { en: 'Electronics & PCB', fa: 'الکترونیک و طراحی برد', tr: 'Elektronik ve PCB Tasarımı' },
    color: 'bg-indigo-400',
    activeColor: 'bg-indigo-300',
  },
  firmware: {
    label: { en: 'Firmware & Logic', fa: 'فریم‌ور و منطق کنترلی', tr: 'Gömülü Yazılım ve Mantık' },
    color: 'bg-blue-400',
    activeColor: 'bg-blue-300',
  },
  prototyping: {
    label: { en: 'Rapid Prototype', fa: 'پروتوتایپ و ساخت آزمایشگاهی', tr: 'Hızlı Prototipleme' },
    color: 'bg-rose-500',
    activeColor: 'bg-rose-400',
  },
  industrial_scale: {
    label: { en: 'Industrial Scale', fa: 'تولید انبوه و صنعتی', tr: 'Endüstriyel Ölçeklendirme' },
    color: 'bg-orange-500',
    activeColor: 'bg-orange-400',
  },
  field_testing: {
    label: { en: 'Testing & QA', fa: 'تست میدانی و کالیبراسیون', tr: 'Saha Testleri ve Kalibrasyon' },
    color: 'bg-emerald-400',
    activeColor: 'bg-emerald-300',
  },

  // Software / AI domain phases
  market_research: {
    label: { en: 'Market Research', fa: 'تحقیقات بازار', tr: 'Pazar Araştırması' },
    color: 'bg-sky-400',
    activeColor: 'bg-sky-300',
  },
  architecture_design: {
    label: { en: 'Architecture & Design', fa: 'معماری و طراحی سیستم', tr: 'Mimari ve Sistem Tasarımı' },
    color: 'bg-violet-500',
    activeColor: 'bg-violet-400',
  },
  core_backend: {
    label: { en: 'Core Backend', fa: 'هسته و بک‌اند', tr: 'Çekirdek Altyapı (Backend)' },
    color: 'bg-lime-400',
    activeColor: 'bg-lime-300',
  },
  ai_pipeline_rag: {
    label: { en: 'AI Pipeline & RAG', fa: 'پایپ‌لاین هوش مصنوعی و RAG', tr: 'Yapay Zeka Hattı ve RAG' },
    color: 'bg-fuchsia-500',
    activeColor: 'bg-fuchsia-400',
  },
  ui_integration: {
    label: { en: 'UI & Integration', fa: 'رابط کاربری و یکپارچه‌سازی', tr: 'Arayüz ve Entegrasyon' },
    color: 'bg-pink-400',
    activeColor: 'bg-pink-300',
  },
  evaluation_qa: {
    label: { en: 'Evaluation & QA', fa: 'ارزیابی و تضمین کیفیت', tr: 'Değerlendirme ve Kalite Güvencesi' },
    color: 'bg-yellow-400',
    activeColor: 'bg-yellow-300',
  },
  deployment_scale: {
    label: { en: 'Deployment & Scale', fa: 'استقرار و مقیاس‌پذیری', tr: 'Dağıtım ve Ölçeklendirme' },
    color: 'bg-red-500',
    activeColor: 'bg-red-400',
  },
};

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
