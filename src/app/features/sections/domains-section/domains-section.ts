import { Component } from '@angular/core';

import { siteContent } from '../../../data/site-content';

@Component({
    selector: 'app-domains-section',
    standalone: true,
    template: `
    <section id="domains" class="bg-slate-950 px-6 py-16 sm:px-8 lg:px-10">
      <div class="mx-auto max-w-7xl rounded-[2rem] border border-slate-800 bg-slate-900 p-8 shadow-sm sm:p-10 lg:p-14">
        <div class="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p class="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
              {{ siteContent.domains.title.fr }} / {{ siteContent.domains.title.en }}
            </p>
            <h2 class="mt-2 text-3xl font-semibold leading-tight text-white sm:text-4xl">
              A wide range of areas to support youth, families, and communities.
            </h2>
          </div>
          <p class="max-w-2xl text-lg leading-8 text-slate-300">
            YLCD / ASBL works across multiple domains to offer practical solutions and lasting impact.
          </p>
        </div>

        <div class="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          @for (item of siteContent.domains.items; track item.title.fr) {
            <div class="group rounded-[1.5rem] border border-slate-800 bg-slate-950/70 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
              <h3 class="mt-5 text-xl font-semibold text-white">{{ item.title.fr }} / {{ item.title.en }}</h3>
              <p class="mt-3 text-sm leading-7 text-slate-300">{{ item.description.fr }}</p>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class DomainsSectionComponent {
    protected readonly siteContent = siteContent;
}
