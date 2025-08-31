import { Component, PLATFORM_ID, Inject, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrls: ['./app.component.scss'] // ✅ fixed typo from styleUrl -> styleUrls
})
export class AppComponent implements OnInit {
  title = 'test';

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.router.events
        .pipe(filter(event => event instanceof NavigationEnd))
        .subscribe((event: NavigationEnd) => {
          localStorage.setItem('lastRoute', event.urlAfterRedirects);
        });

      const token = localStorage.getItem('token');
      const lastRoute = localStorage.getItem('lastRoute');

      if (token && lastRoute) {
        this.router.navigateByUrl(lastRoute);
      } else {
        this.router.navigate(['/user-home']);
      }

      this.loadGoogleTranslate(); // ✅ Call Google Translate loader
    }
  }

  loadGoogleTranslate() {
    (window as any).googleTranslateElementInit = () => {
      new (window as any).google.translate.TranslateElement({
        pageLanguage: 'en',
        includedLanguages: 'en,sw',
        layout: (window as any).google.translate.TranslateElement.InlineLayout.SIMPLE
      }, 'google_translate_element');
    };

    const script = document.createElement('script');
    script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    document.body.appendChild(script);
  }
}
