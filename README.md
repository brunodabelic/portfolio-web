# Portfolio Bruno Dabelić

Osobni portfolio web: grafički dizajn, video i fotografija.
Objavljeno na: https://brunodabelic.pages.dev

Projektni zadatak iz kolegija Web dizajn, Sveučilište Sjever, 2026./2027.

## Stranice
- `index.html`: početna
- `radovi.html`: 20 radova s filterom (6 dizajn, 9 video, 5 fotografija)
- `o-meni.html`: životopis
- `kontakt.html`: kontakt obrazac (Web3Forms)

## Tehnologije
- HTML5
- Tailwind CSS (`assets/css/style.css`, mobile-first: 1 stupac, od 768 px 2, od 1024 px 3)
- GSAP i ScrollTrigger (animacije)
- JavaScript (`assets/js/main.js`: izbornik, filter, galerija)
- Fontovi Inter i JetBrains Mono (Google Fonts)
- Slike u WebP formatu, videi s YouTubea
- Hosting: Cloudflare Pages

## Izrada
Kod je pisao Claude (Anthropic) u Claude Codeu prema mojim uputama. Radovi, sadržaj i odluke o izgledu su moji.

- Claude radi izravno u mapi projekta na mom računalu.
- Repozitorij sam napravio ja na GitHubu. Kod je u njega poslan gitom iz terminala (`git push` preko SSH ključa), također preko Claude Codea. Visual Studio Code koristim za pregled koda.
- Web je objavljen na Cloudflare Pages (brunodabelic.pages.dev). Kad promijenim kod, ručno ga ponovno objavim na Cloudflare i pošaljem isti kod na GitHub, pa su web i GitHub uvijek iste verzije.
