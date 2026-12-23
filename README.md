# Pricely

Pricely është aplikacion në shqip për të krahasuar çmimet e produkteve të përditshme në dyqanet e Mitrovicës. Shfaqen vetëm çmimet nga burime të verifikueshme dhe raportimet e miratuara; ofertat hiqen kur u kalon afati.

## Zhvillimi

```bash
npm install
npx expo start
```

Skanimi përdor Expo Camera, ndërsa GPS kërkohet vetëm kur kontribuesi raporton çmim. Projekti përdor Expo SDK 58.

## Lidhja me Supabase

1. Kopjo `.env.example` në `.env` dhe vendos URL-në e projektit dhe çelësin **publishable**.
2. Ekzekuto `supabase/setup.sql` në Supabase SQL Editor për të krijuar skemën.
3. Ekzekuto `supabase/migrations/20261222_verified_mitrovica_offers.sql` për katalogun dhe ofertat e verifikuara, me burim dhe datë skadimi.
4. Raportimet e përdoruesve nisin me statusin `pending` dhe shfaqen publikisht vetëm pas miratimit.
5. Rinis Expo me `npx expo start --clear`.

`ANALIZA_KURSIMIT.md` përmbledh llogaritjen për një shportë ilustruese me 30 produkte dhe burimet e çmimeve. Rruga `/privacy` përmban politikën dygjuhëshe; për listimin publik në Play Store duhet publikuar aplikacioni web dhe përdorur URL-ja e faqes së politikës.

Mos vendos kurrë çelës sekret ose `service_role` në aplikacion. Mbaje `.env` jashtë Git-it.

## Ndërtimi Android

Profili `preview` krijon APK për instalim direkt në telefon:

APK-ja më e fundit për provë, versioni 3: [Shkarko Pricely për Android](https://expo.dev/artifacts/eas/MRRi6VSlmhWDPJz7Jx7eN5pOF2UEAq2HxUND4V2MdpM.apk). [Detajet e build-it në Expo](https://expo.dev/accounts/fionakika/projects/pricely/builds/a326d3e0-9b81-4055-8098-f2c201488b78).

```bash
npx eas-cli@latest build --platform android --profile preview
```

Profili `production` krijon AAB për Google Play:

```bash
npx eas-cli@latest build --platform android --profile production
```

Për cloud build vendosi `EXPO_PUBLIC_SUPABASE_URL` dhe `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` te variablat e projektit Expo.
