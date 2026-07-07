import { Component } from '@angular/core';

import { siteContent } from '../../../data/site-content';

@Component({
    selector: 'app-program-section',
    standalone: true,
    template: `
    <section id="program" class="bg-slate-950 px-6 py-16 sm:px-8 lg:px-10">
      <div class="mx-auto max-w-7xl rounded-[2rem] border border-slate-800 bg-slate-900 p-8 shadow-sm sm:p-10 lg:p-14">
        <div class="max-w-3xl">
          <p class="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
            {{ siteContent.program.title.fr }} / {{ siteContent.program.title.en }}
          </p>
          <h2 class="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
            A special learning opportunity for holiday periods.
          </h2>
        </div>

        <div class="mt-10 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div class="space-y-6">
            <p class="text-lg leading-8 text-slate-300">{{ siteContent.program.intro.fr }}</p>
            <p class="text-lg leading-8 text-slate-300">{{ siteContent.program.body.fr }}</p>
          </div>

          <div class="rounded-[1.5rem] border border-emerald-900/60 bg-slate-950/70 p-6 sm:p-8">
            <div class="space-y-6">
              <div class="border-b border-emerald-100 pb-4">
                <p class="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">Start date</p>
                <p class="mt-2 text-xl font-semibold text-white">06/07/2026</p>
              </div>
              <div class="border-b border-emerald-100 pb-4">
                <p class="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">Schedule</p>
                <p class="mt-2 text-xl font-semibold text-white">08:00 – 12:00</p>
              </div>
              <div>
                <p class="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-400">Fees</p>
                <p class="mt-2 text-lg leading-8 text-slate-300">{{ siteContent.program.details.fr }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ProgramSectionComponent {
    protected readonly siteContent = siteContent;
}
