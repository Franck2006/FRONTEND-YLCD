import { Injectable, signal } from '@angular/core';

export type Language = 'fr' | 'en';

@Injectable({
    providedIn: 'root',
})
export class LanguageService {
    readonly currentLanguage = signal<Language>('fr');

    setLanguage(language: Language): void {
        this.currentLanguage.set(language);
    }

    toggleLanguage(): void {
        this.currentLanguage.set(this.currentLanguage() === 'fr' ? 'en' : 'fr');
    }
}
