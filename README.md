# FENACO VvE

Webapp (PWA) voor de Vereniging van Eigenaars Fenacoliuslaan 18A en 18B te Maassluis:
overzicht, balans, kosten en contracten, voorschieten, besluiten met handtekening, taken,
documenten, contacten en meterstanden. Werkt op iPhone en Android en kan op het beginscherm.

Zonder Firebase-instellingen draait de app in **demomodus** (alleen lokaal op het toestel).

## 1. GitHub Pages
Repository → **Settings → Pages** → *Deploy from a branch* → `main` / `/ (root)` → Save.
De app staat daarna op `https://meerservices.github.io/fenaco/`.

## 2. Firebase koppelen
1. <https://console.firebase.google.com> → **Project toevoegen** → `FENACO VvE`.
2. **Firestore Database → Database maken** → `eur3 (europe-west)` → productiemodus.
3. **Authentication → Aan de slag** → zet **Google** aan en **E-mail/wachtwoord** met **E-maillink (inloggen zonder wachtwoord)**.
4. **Authentication → Instellingen → Geautoriseerde domeinen** → voeg `meerservices.github.io` toe.
5. **Firestore → Regels**: plak `firestore.rules` en klik **Publiceren**.
6. **Projectinstellingen → Je apps → Web (`</>`)** → kopieer `firebaseConfig` naar `firebase-config.js`.

## 3. Eerste keer
1. Log in met het beheerdersaccount (staat in `firebase-config.js` en `firestore.rules`).
2. Tabblad **Toegang** → *Gegevens importeren* → kies `fenaco-export.json` (eenmalig).
3. Voeg Rick en Linda toe met de rol **Alleen lezen**.

## Rollen
- **Beheerder**: alles, ook documenten, instellingen en toegang.
- **Lid**: lezen en invoeren; verrekenen alleen wat je zelf hebt voorgeschoten.
- **Alleen lezen**: alles bekijken, niets wijzigen (afgedwongen in de Firestore-regels).

## Installeren
- **iPhone (Safari):** deelknop → *Zet op beginscherm*.
- **Android (Chrome):** menu ⋮ → *App installeren*.

© VipWare
