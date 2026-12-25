# Licznik kalorii

Prywatny licznik kalorii na telefon: posiłki i treningi, bilans dnia, białko, tłuszcz i węglowodany, pomiary ciała, historia. Jeden plik `index.html`, bez serwera i bez kont. Dane są w pamięci przeglądarki (`localStorage`, klucz `kcal-app-v1`), szacowanie robi Gemini API na własnym kluczu.

Adres: https://pawel-star.github.io/kalorie/ (GitHub Pages z gałęzi `main`).

## Pliki

- `index.html`: cała aplikacja (HTML, CSS, JavaScript). Wersja w stałych `APP_VER` i `APP_DATE`.
- `manifest.webmanifest`, `icon-*.png`, `apple-touch-icon.png`: ikona i tryb pełnoekranowy po dodaniu do ekranu początkowego.
- `sw.js`: start bez internetu. Pliki aplikacji bierze najpierw z sieci, więc nowa wersja wchodzi sama.
- `tools/ikona.py`: rysuje ikony (`python3 tools/ikona.py`).

## Jak liczy

- Posiłek: AI podaje składniki z gramami i wartościami na 100 g, a mnoży i sumuje aplikacja. Gramy można poprawić przed zapisem.
- Etykieta: zdjęcie tabeli wartości odżywczych, wartości są przepisywane z opakowania.
- Trening: AI podaje MET i czas, aplikacja liczy (MET − 1) × waga × godziny, czyli bez kalorii spoczynkowych, które są już w limicie.
- Wpis z „kcal” na końcu („obiad 650 kcal”) zapisuje się bez AI.
- Limit: Mifflin-St Jeor, deficyt najwyżej 400 kcal i 20% zapotrzebowania, nie mniej niż 1200 kcal (kobieta) albo 1500 kcal (mężczyzna).

## Dane

Format jest zgodny wstecz z wersją 1: te same pola, nowe są dopisane (`entries` w dniach historii, `b`/`t`/`w` we wpisach, `favorites`, `lastBackup`). Kopia danych: Ustawienia → „Zapisz kopię” i „Wczytaj kopię”. Klucz API trafia do kopii tylko po zaznaczeniu pola.

## Podgląd lokalny

```bash
python3 -m http.server 8772 --bind 127.0.0.1
```

Potem http://localhost:8772.
