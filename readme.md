## Uruchomienie
- git clone https://github.com/marcel-212/activity-tracker.git / git pull
- cd activity-trakcer/backend
  - npm i
  - docker compose up -d
  - npx prisma migration plan --from "@empty" **Przy pierwszym odpaleniu**
  - node main.js
- cd ../frontend
  - npm i
  - npm run dev

## Git

### Nowe zadanie

```bash
git checkout main
git pull
git checkout -b feature/nazwa-zadania
```

### Zapis i wysłanie zmian

```bash
git status # sprawdź, co dodajesz
git add .
git commit -m "feat: opis zmiany"
git push -u origin feature/nazwa-zadania
```

## Biblioteki

### Frontend
- `React` - UI
- `TypeScript` - Typowanie
- `Vite` - Dev server i bundler
- `Sass` - Style SCSS
- `React Router` - Routing
- `Redux Toolkit` - Konfiguracja RTK Query
- `RTK Query` - API, cache, fetching
- `React Redux` - Provider i integracja
- `Zustand` - Globalny stan aplikacji

### Backend
- `Node.js` - Środowisko uruchomieniowe JavaScript
- `Express` - Framework do tworzenia REST API
- `TypeScript` - Typowanie
- `PostgreSQL` - Relacyjna baza danych
- `Prisma ORM 8` - Komunikacja z bazą danych
- `class-validator` - Walidacja danych DTO
- `class-transformer` - Transformacja danych do obiektów DTO
- `bcrypt` - Hashowanie haseł
- `jsonwebtoken` - Autoryzacja za pomocą JWT
- `dotenv` - Zarządzanie zmiennymi środowiskowymi
- `reflect-metadata` - Metadane wykorzystywane przez dekoratory

### Aplikacja mobilna
- `React Native` - Framework do tworzenia aplikacji mobilnych

## Przedatne komendy
- `npm i` - po pobraniu repo (instaluje paczki)
- `npm run dev` - postawienie backendu. 
- `npx prisma contract emit` - migracja bazy (po dodaniu modelu prisma np user.prisma) -> `npx prisma migration plan` -> `npx prisma db migrate` - i baza powinna być aktualna

## Docker – podstawowe komendy
### Uruchamianie i zatrzymywanie

- `docker compose up -d` – uruchamia kontenery w tle.
- `docker compose up` – uruchamia kontenery i wyświetla logi w terminalu.
- `docker compose down` – zatrzymuje i usuwa kontenery projektu, zachowując dane w wolumenach.
- `docker compose stop` – zatrzymuje kontenery bez ich usuwania.
- `docker compose start` – uruchamia wcześniej zatrzymane kontenery.
- `docker compose restart` – restartuje kontenery projektu.

### Sprawdzanie statusu i logów

- `docker compose ps` – wyświetla kontenery i ich status.
- `docker compose logs` – wyświetla logi wszystkich usług.
- `docker compose logs -f` – wyświetla logi na bieżąco.
- `docker compose logs -f postgres` – wyświetla logi PostgreSQL na bieżąco.
- `docker compose config` – sprawdza konfigurację Docker Compose.

## Migracje bazy danych
- `npx prisma migration plan --from "@empty"` - Tworzy plan pierwszej migracji dla pustej bazy danych - **do wykonania raz jako pierwsze, potem db migrate**.
- `npx prisma migration list` - Wyświetla listę dostępnych migracji.
- `npx prisma migration show <bundle>` - Wyświetla szczegóły wskazanej migracji.
- `npx prisma migration inspect` - Sprawdza szczegóły migracji.
- `npx prisma db migrate` - Wykonuje zaplanowane migracje i aktualizuje bazę danych.
- `npx prisma db verify` - Weryfikuje stan bazy danych.
- `npx prisma migration check` - Sprawdza poprawność grafu migracji.

### PostgreSQL
- `docker compose exec postgres psql -U tracker -d tracker_db` – otwiera konsolę PostgreSQL wewnątrz kontenera.
- `\dt` – wyświetla tabele w bazie danych.
- `\l` – wyświetla dostępne bazy danych.
- `\d "User"` – wyświetla strukturę tabeli User.
- `\q` – zamyka konsolę PostgreSQL.

### Czyszczenie
- `docker compose down -v` – zatrzymuje i usuwa kontenery oraz wolumeny, co powoduje **usunięcie** danych PostgreSQL.
- `docker volume ls` – wyświetla dostępne wolumeny.
- `docker volume rm NAZWA_WOLUMENU` – usuwa wskazany wolumen.

## Narzędzia

### Programy
- `Visual Studio Code` - edytor kodu
- `Node.js (LTS)` - środowisko uruchomieniowe
- `Docker Desktop` - uruchamianie PostgreSQL w kontenerze
- `HeidiSQL` - zarządzanie bazą PostgreSQL, może być jakiś inny który połączy z postgresem lokalnym 
- `ThunderClient lub Postman` - testowanie API
- `Git` - kontrola wersji

### Rozszerzenia VS Code
- `Prisma` - obsługa plików Prisma
- `Docker` - obsługa kontenerów i Docker Compose
- `ES7+ React/Redux/React-Native snippets` - skróty dla React i Redux
- `Sass` - podpowiedzi i wsparcie dla SCSS/Sass
