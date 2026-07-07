import { Component, inject } from '@angular/core';

import { siteContent } from '../../../data/site-content';
import { LanguageService } from '../../../services/language.service';

@Component({
    selector: 'app-about-section',
    standalone: true,
    template: `
    <section id="about" class="bg-slate-950 px-6 py-16 sm:px-8 lg:px-10">
      <div class="mx-auto flex max-w-7xl flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
        <div class="max-w-2xl flex-1">
          <p class="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
            {{ siteContent.about.title[currentLanguage] }}
          </p>
          <h2 class="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Building stronger communities through education, support, and action.
          </h2>
          <p class="mt-6 text-lg leading-8 text-slate-300">
            {{ siteContent.about.description[currentLanguage] }}
          </p>
          <p class="mt-5 text-lg leading-8 text-slate-300">
            Our work is rooted in practical learning, local partnerships, and long-term support for young people and families.
          </p>
        </div>

        <div class="flex-1">
          <div class="rounded-[2rem] border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 p-6 shadow-sm sm:p-8">
            <div class="flex items-center justify-center rounded-full bg-emerald-500/10 p-4 text-emerald-400">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v18m9-9H3" />
                <circle cx="12" cy="12" r="8" />
              </svg>
            </div>
            <h3 class="mt-6 text-xl font-semibold text-white">Illustration / Image area</h3>
            <p class="mt-3 text-sm leading-7 text-slate-300">
              This space is reserved for the image or illustration you want to place here for the about section.
            </p>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class AboutSectionComponent {
    protected readonly siteContent = siteContent;
    protected readonly languageService = inject(LanguageService);

    protected get currentLanguage(): 'fr' | 'en' {
        return this.languageService.currentLanguage();
    }
}
