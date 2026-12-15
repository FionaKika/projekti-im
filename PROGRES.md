# Pricely · Gjendja e projektit

## Çka është gati

- Katalogu, kërkimi, skaneri dhe krahasimi lexojnë të dhëna nga Supabase.
- Vetëm raportimet me statusin `approved` shfaqen si çmime publike.
- Blerësit mund të shfletojnë e krahasojnë pa krijuar llogari; llogaria kërkohet vetëm për të raportuar çmim.
- Raportimi përfshin produktin, dyqanin, çmimin dhe GPS-in; fotografia e etiketës është opsionale. Kamera/vendndodhja kërkohen vetëm kur përdoruesi nis funksionin përkatës.
- Raportet e reja ruhen si `pending`; fotot mbahen në bucket privat.
- Çmimet dhe produktet shembull janë hequr nga kodi i aplikacionit dhe seed-i SQL.
- `eas.json` ka profilin `preview` për APK dhe `production` për AAB.

## Para testimit me 12 persona

1. Mblidhni 30 produkte dhe çmime reale në 5 markete të Mitrovicës; mos plotësoni vlera të hamendësuara.
2. Ekzekutoni versionin aktual të `supabase/setup.sql` në Supabase dhe verifikoni politikat e leximit/raportimit.
3. Vendosni `EXPO_PUBLIC_SUPABASE_URL` dhe `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` te variablat e projektit Expo për cloud build.
4. Krijoni APK me profilin `preview`, instalojeni në telefon real dhe provoni hyrjen, skanimin, raportimin, foton dhe GPS-in.
5. Për Play/closed test përdorni profilin `production` (AAB), publikoni faqen e privatësisë dhe përgatitni 12 testues.

## Konfigurimi Android

- Application ID: `com.fionakika.pricely`
- `preview`: APK për instalim direkt ose test të brendshëm.
- `production`: AAB për Google Play.
- Cloud build kërkon hyrje në llogarinë Expo/EAS dhe variablat publike të Supabase.
