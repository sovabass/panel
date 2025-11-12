# Next.js Admin Panel

Ovaj projekat je Next.js aplikacija koja služi kao admin panel. Uključuje sidebar navigaciju, top navbar, i stranice za kontrolnu tablu, podešavanja i tabele. Aplikacija koristi Bootstrap 5 za stilizaciju i implementira server-side rendering (SSR).

## Struktura projekta

```
nextjs-admin-panel
├── src
│   ├── app
│   │   ├── layout.tsx          # Osnovni raspored aplikacije
│   │   ├── page.tsx            # Početna stranica
│   │   ├── dashboard
│   │   │   └── page.tsx        # Stranica kontrolne table
│   │   ├── settings
│   │   │   └── page.tsx        # Stranica za podešavanja
│   │   └── tables
│   │       └── page.tsx        # Stranica sa tabelama
│   ├── components
│   │   ├── Sidebar.tsx         # Komponenta za sidebar navigaciju
│   │   ├── Navbar.tsx          # Komponenta za top navbar
│   │   └── Layout.tsx          # Layout aplikacije
│   ├── lib
│   │   ├── api.ts              # Funkcije za interakciju sa backend API-jem
│   │   └── auth.ts             # Funkcije za autentifikaciju
│   ├── store
│   │   ├── index.ts            # Redux store
│   │   └── slices
│   │       └── authSlice.ts    # Redux slice za autentifikaciju
│   └── types
│       └── index.ts            # TypeScript tipovi i interfejsi
├── public                       # Staticki resursi
├── package.json                 # Konfiguracija za npm
├── tsconfig.json               # Konfiguracija za TypeScript
├── next.config.js              # Konfiguracija za Next.js
└── README.md                   # Ovaj dokument
```

## Instalacija

1. Klonirajte ovaj repozitorij:
   ```
   git clone <URL_REPOZITORIJA>
   cd nextjs-admin-panel
   ```

2. Instalirajte zavisnosti:
   ```
   npm install
   ```

3. Pokrenite razvojni server:
   ```
   npm run dev
   ```

4. Otvorite aplikaciju u pretraživaču na `http://localhost:3000`.

## Korišćenje

- Navigirajte kroz aplikaciju koristeći sidebar i top navbar.
- Stranica "Dashboard" prikazuje osnovne informacije.
- Stranica "Settings" omogućava promenu konfiguracija.
- Stranica "Tables" prikazuje podatke u tabelarnom formatu.

## Tehnologije

- **Next.js**: Framework za React koji omogućava server-side rendering.
- **Bootstrap 5**: CSS framework za brzu i jednostavnu stilizaciju.
- **Redux**: Alat za upravljanje stanjem aplikacije.

## Autor

[Vaše ime] - [Vaša email adresa]