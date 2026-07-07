import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { siteContent } from '../../../data/site-content';
import { LanguageService } from '../../../services/language.service';

@Component({
    selector: 'app-contact-section',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    template: `
    <section id="contact" class="bg-slate-950 px-6 py-16 sm:px-8 lg:px-10">
      <div class="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 p-8 shadow-[0_25px_80px_-30px_rgba(15,23,42,0.45)] sm:p-10 lg:p-14">
        <div class="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div class="rounded-[1.5rem] bg-white/10 p-6 backdrop-blur-sm">
            <p class="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">
              {{ siteContent.contact.title.fr }} / {{ siteContent.contact.title.en }}
            </p>
            <h2 class="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Let’s stay connected and build together.
            </h2>
            <p class="mt-6 text-lg leading-8 text-slate-300">{{ siteContent.contact.description.fr }}</p>

            <div class="mt-8 space-y-4">
              <div class="rounded-2xl bg-slate-950/40 p-4">
                <p class="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-300">Phone</p>
                <ul class="mt-3 space-y-3 text-base text-white">
                  @for (phone of siteContent.contact.phones; track phone.fr) {
                    <li class="flex items-center gap-3">
                      <span class="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                        ☎
                      </span>
                      <span>{{ phone.fr }}</span>
                    </li>
                  }
                </ul>
              </div>

              <div class="rounded-2xl bg-slate-950/40 p-4">
                <p class="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-300">WhatsApp</p>
                <a href="https://wa.me/243973944828" target="_blank" rel="noopener noreferrer" class="mt-3 inline-flex items-center gap-3 text-base font-medium text-white transition hover:text-emerald-300">
                  <span class="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                    💬
                  </span>
                  <span>Chat with us on WhatsApp</span>
                </a>
              </div>

              <div class="rounded-2xl bg-slate-950/40 p-4">
                <p class="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-300">Website</p>
                <a href="https://ylcd.org" target="_blank" rel="noopener noreferrer" class="mt-3 inline-flex items-center gap-3 text-base font-medium text-white transition hover:text-emerald-300">
                  <span class="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
                    🌐
                  </span>
                  <span>www.ylcd.org</span>
                </a>
              </div>
            </div>
          </div>

          <div class="rounded-[1.5rem] bg-white/10 p-6 backdrop-blur-sm">

            <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="mt-6 space-y-4">
              <div>
                <label class="mb-2 block text-sm font-medium text-slate-100" for="name">Name</label>
                <input id="name" formControlName="name" type="text" class="w-full rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none ring-0 focus:border-emerald-400" />
                @if (contactForm.get('name')?.invalid && contactForm.get('name')?.touched) {
                  <p class="mt-2 text-sm text-rose-300">Name is required.</p>
                }
              </div>

              <div>
                <label class="mb-2 block text-sm font-medium text-slate-100" for="email">Email</label>
                <input id="email" formControlName="email" type="email" class="w-full rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none ring-0 focus:border-emerald-400" />
                @if (contactForm.get('email')?.invalid && contactForm.get('email')?.touched) {
                  <p class="mt-2 text-sm text-rose-300">Please enter a valid email.</p>
                }
              </div>

              <div>
                <label class="mb-2 block text-sm font-medium text-slate-100" for="phone">Phone</label>
                <input id="phone" formControlName="phone" type="tel" class="w-full rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none ring-0 focus:border-emerald-400" />
              </div>

              <div>
                <label class="mb-2 block text-sm font-medium text-slate-100" for="subject">Subject</label>
                <input id="subject" formControlName="subject" type="text" class="w-full rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none ring-0 focus:border-emerald-400" />
                @if (contactForm.get('subject')?.invalid && contactForm.get('subject')?.touched) {
                  <p class="mt-2 text-sm text-rose-300">Subject is required.</p>
                }
              </div>

              <div>
                <label class="mb-2 block text-sm font-medium text-slate-100" for="message">Message</label>
                <textarea id="message" formControlName="message" rows="4" class="w-full rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-white outline-none ring-0 focus:border-emerald-400"></textarea>
                @if (contactForm.get('message')?.invalid && contactForm.get('message')?.touched) {
                  <p class="mt-2 text-sm text-rose-300">Message must be at least 10 characters.</p>
                }
              </div>

              <button
                type="submit"
                [disabled]="contactForm.invalid"
                class="inline-flex rounded-full bg-emerald-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:bg-slate-500 disabled:text-slate-300"
              >
                Send message
              </button>

              @if (submitted) {
                <p class="text-sm font-medium text-emerald-300">Thank you! Your message has been prepared for sending.</p>
              }
            </form>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ContactSectionComponent {
    protected readonly siteContent = siteContent;
    protected readonly languageService = inject(LanguageService);

    protected contactForm: FormGroup;
    protected submitted = false;

    constructor(private readonly fb: FormBuilder) {
        this.contactForm = this.fb.group({
            name: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            phone: [''],
            subject: ['', Validators.required],
            message: ['', [Validators.required, Validators.minLength(10)]],
        });
    }

    protected onSubmit(): void {
        if (this.contactForm.invalid) {
            this.contactForm.markAllAsTouched();
            return;
        }

        this.submitted = true;
        this.contactForm.reset();
    }
}
