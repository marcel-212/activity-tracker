# Activity Tracker

## Uruchomienie projektu

### 1. Pobranie repozytorium

Pierwsze pobranie projektu:

```bash
git clone https://github.com/marcel-212/activity-tracker.git
cd activity-tracker
```

Aktualizacja istniejącego repozytorium:

```bash
git pull
```

### 2. Uruchomienie backendu

Przejdź do katalogu backendu i zainstaluj zależności:

```bash
cd backend
npm install
```

Uruchom bazę danych PostgreSQL przez Docker:

```bash
docker compose up -d
```

Przy pierwszym uruchomieniu projektu wykonaj inicjalną migrację bazy danych:

```bash
npx prisma migration plan --from "@empty"
```

Jeżeli trzeba, gdy są nowe migracje
```bash
npx prisma db migrate
```

Następnie uruchom backend:

```bash
npm run dev
```

Backend powinien być dostępny pod adresem `http://localhost:3000`.

### 3. Uruchomienie aplikacji mobilnej

Otwórz drugi terminal i przejdź do katalogu `mobile`:

```bash
cd mobile
npm install
```

Uruchom Expo:

```bash
npx expo start --clear
```

## Testowanie aplikacji przez Expo Go

Aplikację można testować na telefonie bez konieczności budowania osobnego pliku APK.

1. Zainstaluj **Expo Go** na telefonie:
   - Android – Google Play.
   - iOS – App Store.
2. Upewnij się, że komputer i telefon są podłączone do tej samej sieci Wi-Fi.
3. Uruchom backend na komputerze.
4. Uruchom aplikację poleceniem `npx expo start`.
5. Zeskanuj kod QR wyświetlony w terminalu lub przeglądarce:
   - Android – przez aplikację Expo Go.
   - iOS – przez aparat telefonu.
6. Ewentualnie można testować na desktopie na podanym adresie lokalnym (obsłużyłem taki przypadek w token.ts, żeby korzysał z localStorage na web zamiast secureStorage, jeżeli dodawane jest coś innego co korzysta ze storage to trzeba w tych dwóch przypadkach też ogarnąć żeby działało na web/tel)

### Konfiguracja adresu backendu na telefonie

na telefonie `localhost` oznacza sam telefon, a nie komputer, na którym działa backend.
Dlatego w pliku `mobile/.env` należy ustawić lokalny adres IP komputera, np.:

```env
EXPO_PUBLIC_API_URL=http://192.168.1.100:3000
```

Adres IP komputera można sprawdzić poleceniem:

```bash
ipconfig
```

Po zmianie pliku `.env` zrestartuj Expo:

```bash
npx expo start --clear
```

Jeżeli telefon nie może połączyć się z backendem, sprawdź zaporę systemu Windows i upewnij się, że port `3000` jest dostępny w sieci lokalnej.

## Git – praca z branchami

### 1. Rozpoczęcie nowego zadania

Przed rozpoczęciem pracy zaktualizuj główny branch:

```bash
git checkout main
git pull origin main
```

Utwórz nowy branch dla zadania:

```bash
git checkout -b feature/nazwa-zadania
```

Przykładowe nazwy branchy:

- `feature/user-profile`
- `feature/gps-tracking`
- `feature/login-validation`
- `fix/auth-error`

### 2. Zapisywanie i wysyłanie zmian

Sprawdź zmodyfikowane pliki:

```bash
git status
```

Dodaj zmiany i utwórz commit:

```bash
git add .
git commit -m "feat: opis zmiany"
```

Wyślij branch na GitHub:

```bash
git push -u origin feature/nazwa-zadania
```

### 3. Łączenie zmian z branchem main (merge)

Po zakończeniu zadania i wysłaniu zmian na GitHub:

1. Otwórz repozytorium na GitHubie.
2. Utwórz Pull Request z brancha zadaniowego do `main`.
3. Sprawdź zmiany i poczekaj na ich akceptację.
4. Wykonaj merge Pull Requesta.

### 4. Aktualizacja brancha zadaniowego

Jeżeli podczas pracy na branchu pojawiły się nowe zmiany na `main`, możesz je pobrać:

```bash
git checkout main
git pull origin main
git checkout feature/nazwa-zadania
git merge main
```

W przypadku konfliktów należy je rozwiązać, a następnie zatwierdzić i wysłać zmiany:

```bash
git add .
git commit -m "fix: resolve merge conflicts"
git push
```

## Biblioteki

### Frontend
- `Expo - React native` - UI
- `TypeScript` - Typowanie
- `Sass` - Style SCSS
- `Expo Router` - Routing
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
