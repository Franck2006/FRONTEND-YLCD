import { AfterViewInit, Component, ElementRef, HostListener, ViewChild, inject } from '@angular/core';

import { siteContent } from '../../../data/site-content';
import { LanguageService } from '../../../services/language.service';

@Component({
    selector: 'app-navbar',
    standalone: true,
    template: `
    <header
      #navbarHeader
      [class.fixed]="isFixed"
      [class.relative]="!isFixed"
      [class.inset-x-0]="isFixed"
      [class.top-0]="isFixed"
      class="z-50 w-full border-b border-white/10 bg-slate-950/85 px-4 py-3 shadow-lg backdrop-blur-xl transition-all duration-500 ease-out sm:px-6 lg:px-8"
    >
      <div class="mx-auto flex max-w-7xl items-center justify-between">
        <a href="#hero" class="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-white">
          <span class="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/90 text-base font-bold text-slate-950">
            Y
          </span>
          <span class="hidden sm:inline">{{ siteContent.nav.brand[currentLanguage] }}</span>
        </a>

        <nav class="hidden items-center gap-7 text-sm font-medium text-slate-200 md:flex">
          @for (link of siteContent.nav.links; track link.href) {
            <a [href]="link.href" class="transition hover:text-emerald-400">{{ link.label[currentLanguage] }}</a>
          }
        </nav>

        <div class="flex items-center gap-3">
          <button
            type="button"
            (click)="toggleLanguage()"
            class="rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-slate-200 transition hover:bg-white/20"
          >
            {{ currentLanguage === 'fr' ? 'EN' : 'FR' }}
          </button>

          <a
            href="#program"
            class="rounded-full bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            {{ siteContent.nav.cta[currentLanguage] }}
          </a>
        </div>
      </div>
    </header>

    @if (isFixed) {
      <div class="h-20"></div>
    }
  `,
})
export class NavbarComponent implements AfterViewInit {
    protected readonly siteContent = siteContent;
    protected readonly languageService = inject(LanguageService);

    protected isFixed = false;
    private navbarHeight = 0;

    protected get currentLanguage(): 'fr' | 'en' {
        return this.languageService.currentLanguage();
    }

    @ViewChild('navbarHeader') private navbarHeader?: ElementRef<HTMLElement>;

    ngAfterViewInit(): void {
        this.navbarHeight = this.navbarHeader?.nativeElement.offsetHeight ?? 80;
        this.updateNavbarState();
    }

    @HostListener('window:scroll')
    onScroll(): void {
        this.updateNavbarState();
    }

    protected toggleLanguage(): void {
        this.languageService.toggleLanguage();
    }

    private updateNavbarState(): void {
        this.isFixed = window.scrollY > this.navbarHeight;
    }
}
