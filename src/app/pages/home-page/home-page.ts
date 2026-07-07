import { Component } from '@angular/core';
import { NavbarComponent } from '../../features/components/navbar/navbar';
import { HeroSectionComponent } from '../../features/sections/hero-section/hero-section';
import { AboutSectionComponent } from '../../features/sections/about-section/about-section';
import { ActualitySectionComponent } from '../../features/sections/actuality-section/actuality-section';
import { DomainsSectionComponent } from '../../features/sections/domains-section/domains-section';
import { ContactSectionComponent } from '../../features/sections/contact-section/contact-section';
import { FooterSectionComponent } from '../../features/sections/footer-section/footer-section';
import { ProgramSectionComponent } from '../../features/sections/program-section/program-section';
import { TeamSectionComponent } from '../../features/sections/team-section/team-section';


@Component({
    selector: 'app-home-page',
    standalone: true,
    imports: [
        NavbarComponent,
        HeroSectionComponent,
        AboutSectionComponent,
        ActualitySectionComponent,
        DomainsSectionComponent,
        ProgramSectionComponent,
        TeamSectionComponent,
        ContactSectionComponent,
        FooterSectionComponent,
    ],
    template: `
    <main class="min-h-screen bg-slate-950 text-slate-100">
      <app-navbar />
      <div class="flex flex-col">
        <app-hero-section />
        <app-about-section />
        <app-actuality-section />
        <app-domains-section />
        <app-program-section />
        <app-team-section />
        <app-contact-section />
        <app-footer-section />
      </div>
    </main>
  `,
})
export class HomePageComponent { }
