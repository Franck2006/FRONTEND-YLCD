import { Component, inject } from '@angular/core';

import { siteContent } from '../../../data/site-content';
import { LanguageService } from '../../../services/language.service';

@Component({
    selector: 'app-hero-section',
    standalone: true,
    template: `
    <section id="hero" class="relative overflow-hidden bg-slate-900 shadow-2xl">
      <div class="absolute inset-0">
        <div class="hero-slide hero-slide-one"></div>
        <div class="hero-slide hero-slide-two"></div>
      </div>
      <div class="absolute inset-0 bg-slate-950/70"></div>

      <div class="relative z-10 px-8 py-24 sm:px-10 lg:px-14 lg:py-32">
        <p class="mb-4 text-sm font-medium uppercase tracking-[0.35em] text-emerald-300">
          {{ siteContent.hero.eyebrow[currentLanguage] }}
        </p>
        <h1 class="max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
          {{ siteContent.hero.title[currentLanguage] }}
        </h1>
        <p class="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
          {{ siteContent.hero.subtitle[currentLanguage] }}
        </p>

        <div class="mt-8 flex flex-wrap gap-4">
          <a href="#program" class="rounded-full bg-emerald-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400">
            {{ siteContent.hero.primaryCta[currentLanguage] }}
          </a>
          <a href="#contact" class="rounded-full border border-white/60 px-6 py-3 font-semibold text-white transition hover:bg-white/10">
            {{ siteContent.hero.secondaryCta[currentLanguage] }}
          </a>
        </div>
      </div>

      <style>
        .hero-slide {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          transform: translateX(100%);
          opacity: 0;
          animation: heroSlide 16s ease-in-out infinite;
        }

        .hero-slide-one {
          background-image: linear-gradient(90deg, rgba(2, 6, 23, 0.35), rgba(2, 6, 23, 0.2)),
            url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80');
          animation-delay: 0s;
        }

        .hero-slide-two {
          background-image: linear-gradient(90deg, rgba(2, 6, 23, 0.35), rgba(2, 6, 23, 0.2)),
            url('https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1600&q=80');
          animation-delay: 8s;
        }

        @keyframes heroSlide {
          0%,
          100% {
            transform: translateX(100%);
            opacity: 0;
          }
          8%,
          42% {
            transform: translateX(0);
            opacity: 1;
          }
          50%,
          92% {
            transform: translateX(-100%);
            opacity: 0;
          }
        }
      </style>
    </section>
  `,
})
export class HeroSectionComponent {
    protected readonly siteContent = siteContent;
    protected readonly languageService = inject(LanguageService);

    protected get currentLanguage(): 'fr' | 'en' {
        return this.languageService.currentLanguage();
    }
}
