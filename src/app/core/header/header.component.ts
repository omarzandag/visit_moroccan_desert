import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '../pipes/translate.pipe';
import { TranslationService, Language } from '../services/translation.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  isMenuOpen = false;
  ts = inject(TranslationService);

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  setLang(lang: Language) {
    this.ts.setLanguage(lang);
    this.isMenuOpen = false;
  }
}
