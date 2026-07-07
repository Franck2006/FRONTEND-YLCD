import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

import { siteContent } from '../../../data/site-content';

@Component({
    selector: 'app-team-section',
    standalone: true,
    imports: [CommonModule],
    template: `
    <section id="team" class="bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950 px-6 py-16 sm:px-8 lg:px-10">
      <div class="mx-auto max-w-7xl">
        <div class="max-w-3xl">
          <p class="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">
            {{ siteContent.team.title.fr }} / {{ siteContent.team.title.en }}
          </p>
          <h2 class="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
            {{ siteContent.team.heading.fr }}
          </h2>
          <p class="mt-5 text-lg leading-8 text-slate-300">
            {{ siteContent.team.description.fr }}
          </p>
        </div>

        <div class="mt-10 grid gap-6 md:grid-cols-3">
          <article *ngFor="let member of siteContent.team.members" class="overflow-hidden rounded-[1.5rem] border border-slate-800 bg-slate-900/80 shadow-sm">
            <img [src]="member.image" [alt]="member.name.fr" class="h-48 w-full object-cover" />
            <div class="p-6">
              <div class="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="10" cy="7" r="4" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M20 21v-2a3 3 0 0 0-2-2.8" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M14 5.2A3 3 0 0 1 17 8" />
                </svg>
              </div>
              <h3 class="mt-5 text-xl font-semibold text-white">{{ member.name.fr }} / {{ member.name.en }}</h3>
              <p class="mt-2 text-sm font-medium uppercase tracking-[0.25em] text-emerald-400">{{ member.role.fr }}</p>
              <p class="mt-3 text-sm leading-7 text-slate-300">{{ member.bio.fr }}</p>
              <a [href]="'mailto:' + member.email" class="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 transition hover:text-emerald-200">
                {{ member.email }}
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  `,
})
export class TeamSectionComponent {
    protected readonly siteContent = siteContent;
}
