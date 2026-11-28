# Lékařská psychologie

Statický studijní web k zápočtu: 14 tematických částí, klinické příklady, hledání v textu, procvičovací otázky s vysvětlením a PDF ke stažení.

Web tvoří HTML, CSS a JavaScript. Nevyžaduje instalaci, sestavení ani serverovou databázi. Text a navigace jsou dostupné i bez JavaScriptu; JavaScript doplňuje hledání, mobilní nabídku a zvýraznění aktuální kapitoly. Fonty a ostatní soubory se načítají z tohoto repozitáře.

## GitHub Pages

V repozitáři otevřete **Settings → Pages**, vyberte **Deploy from a branch**, větev **main** a složku **/(root)** a potvrďte **Save**. Soubor `.nojekyll` ponechte v kořeni.

Oficiální návod: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Úpravy

- `index.html` – celý studijní text, obsah a otázky.
- `assets/style.css` – vzhled, typografie, mobilní a tisková sazba.
- `assets/app.js` – hledání a navigace; bez externích knihoven.
- `assets/studijni-pruvodce.pdf` – aktuální PDF studijního materiálu.
- `assets/fonts/` – místní fonty a jejich licenční informace.

Odkazy a cesty jsou relativní, aby web fungoval i na adrese projektu `uzivatel.github.io/repozitar/`.

## Fonty a obsah

Použity jsou Noto Serif a Open Sans. Licenční podmínky fontů jsou přiloženy v `assets/fonts/`. Bibliografie studijního obsahu je uvedena přímo na webu v kapitole Zdroje a další četba. Toto zveřejnění nepřisuzuje třetím stranám žádné autorství ani schválení materiálu.
