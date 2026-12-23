# Atelier Igła & Nitka

Strona rzemieślniczego atelier krawieckiego zbudowana w React, Vite i Tailwind CSS.

## Wdrożenie na GitHub Pages

Projekt jest gotowy do automatycznej publikacji na GitHub Pages:

1. Wypchnij pliki repozytorium na gałąź `main` (lub `master`) na GitHubie.
2. W ustawieniach repozytorium przejdź do **Settings → Pages**.
3. W sekcji **Build and deployment** wybierz **Source: GitHub Actions**.
4. Workflow `.github/workflows/deploy.yml` automatycznie zbuduje aplikację i opublikuje ją pod adresem `https://<twoj-login>.github.io/<nazwa-repozytorium>/`.

## Lokalny start

```bash
npm install
npm run dev
```

## Budowanie produkcyjne

```bash
npm run build
npm run preview
```

Panel właściciela dostępny jest pod adresem z hash `#admin` (np. `/#admin`) lub przyciskiem **Panel Właściciela** w stopce strony.
