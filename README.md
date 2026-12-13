# Pricely

Pricely është aplikacion në shqip për të krahasuar çmimet e produkteve të përditshme në dyqanet e Mitrovicës. Shfaqen vetëm raportimet e miratuara; aplikacioni nuk përfshin çmime apo oferta shembull.

## Zhvillimi

```bash
npm install
npx expo start
```

Skanimi përdor Expo Camera, ndërsa GPS kërkohet vetëm kur kontribuesi raporton çmim. Projekti përdor Expo SDK 58.

## Lidhja me Supabase

1. Kopjo `.env.example` në `.env` dhe vendos URL-në e projektit dhe çelësin **publishable**.
2. Ekzekuto `supabase/setup.sql` në Supabase SQL Editor. Skripti krijon skemën, pa produkte ose çmime demonstrimi.
3. Shto produkte të mbledhura realisht në tabelën `products`; raportimet nisin me statusin `pending` dhe shfaqen publikisht vetëm pas miratimit.
4. Rinis Expo me `npx expo start --clear`.

Mos vendos kurrë çelës sekret ose `service_role` në aplikacion. Mbaje `.env` jashtë Git-it.

## Ndërtimi Android

Profili `preview` krijon APK për instalim direkt në telefon:

```bash
npx eas-cli@latest build --platform android --profile preview
```

Profili `production` krijon AAB për Google Play:

```bash
npx eas-cli@latest build --platform android --profile production
```

Për cloud build vendosi `EXPO_PUBLIC_SUPABASE_URL` dhe `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` te variablat e projektit Expo.
