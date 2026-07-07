import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

import { siteContent } from '../../../data/site-content';

@Component({
    selector: 'app-footer-section',
    standalone: true,
    imports: [CommonModule],
    template: `
    <footer class="border-t border-white/10 bg-slate-950 px-6 py-10 sm:px-8 lg:px-10">
      <div class="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p class="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-400">YLCD / ASBL</p>
          <p class="mt-2 max-w-xl text-sm leading-7 text-slate-400">
            Empowering young people and communities through education, support, and action.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-4 text-sm text-slate-300">
          <a href="#about" class="transition hover:text-emerald-300">About</a>
          <a href="#domains" class="transition hover:text-emerald-300">Domains</a>
          <a href="#program" class="transition hover:text-emerald-300">Program</a>
          <a href="#contact" class="transition hover:text-emerald-300">Contact</a>
        </div>
      </div>
    </footer>
  `,
})
export class FooterSectionComponent {
    protected readonly siteContent = siteContent;
}
