import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

import { siteContent } from '../../../data/site-content';

@Component({
    selector: 'app-actuality-section',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section id="actuality" class="bg-slate-900 px-6 py-16 sm:px-8 lg:px-10">
      <div class="mx-auto max-w-7xl">
        <div class="max-w-3xl">
          <p class="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
            {{ siteContent.actuality.title.fr }} / {{ siteContent.actuality.title.en }}
          </p>
          <h2 class="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
            {{ siteContent.actuality.heading.fr }}
          </h2>
          <p class="mt-5 text-lg leading-8 text-slate-300">
            {{ siteContent.actuality.description.fr }}
          </p>
        </div>

        <div class="mt-10 grid gap-6 lg:grid-cols-[1.4fr_0.9fr]">
          <article class="group relative overflow-hidden rounded-[1.75rem] border border-slate-800 shadow-sm">
            <img [src]="siteContent.actuality.items[0].image" [alt]="siteContent.actuality.items[0].title.fr" class="h-[420px] w-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent"></div>
            <div class="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/90 text-slate-950">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M7 11h10M9 15h6" />
              </svg>
            </div>
            <div class="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <h3 class="text-2xl font-semibold text-white">{{ siteContent.actuality.items[0].title.fr }} / {{ siteContent.actuality.items[0].title.en }}</h3>
              <p class="mt-3 max-w-xl text-sm leading-7 text-slate-200">{{ siteContent.actuality.items[0].description.fr }}</p>
              <a href="#contact" class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 transition hover:text-emerald-200">
                Voir plus
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>

          <article class="group relative overflow-hidden rounded-[1.75rem] border border-slate-800 shadow-sm">
            <img [src]="siteContent.actuality.items[1].image" [alt]="siteContent.actuality.items[1].title.fr" class="h-[420px] w-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent"></div>
            <div class="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/90 text-slate-950">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <div class="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <h3 class="text-2xl font-semibold text-white">{{ siteContent.actuality.items[1].title.fr }} / {{ siteContent.actuality.items[1].title.en }}</h3>
              <p class="mt-3 text-sm leading-7 text-slate-200">{{ siteContent.actuality.items[1].description.fr }}</p>
              <a href="#contact" class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 transition hover:text-emerald-200">
                Voir plus
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        </div>

        <div class="mt-6 grid gap-6 md:grid-cols-3">
          <article
            *ngFor="let item of siteContent.actuality.items.slice(2)"
            class="group overflow-hidden rounded-[1.5rem] border border-slate-800 bg-slate-950/70 shadow-sm"
          >
            <img [src]="item.image" [alt]="item.title.fr" class="h-40 w-full object-cover" />
            <div class="p-5">
              <div class="flex items-center justify-between gap-3">
                <h3 class="text-lg font-semibold text-white">{{ item.title.fr }} / {{ item.title.en }}</h3>
                <div class="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-7-7 7 7-7 7" />
                  </svg>
                </div>
              </div>
              <p class="mt-2 text-sm leading-6 text-slate-300">{{ item.description.fr }}</p>
              <a href="#contact" class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 transition hover:text-emerald-200">
                Voir plus
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  `,
})
export class ActualitySectionComponent {
    protected readonly siteContent = siteContent;
}
