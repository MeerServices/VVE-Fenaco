# FENACO VvE

Webapp (PWA) voor de Vereniging van Eigenaars Fenacoliuslaan 18A en 18B te Maassluis:
overzicht, balans, kosten en contracten, voorschieten, besluiten met handtekening, taken,
documenten, contacten en meterstanden. Werkt op iPhone en Android en kan op het beginscherm.

Inloggen gaat met **gebruikersnaam en wachtwoord** (net als de Gezinsagenda).
Zonder Firebase-instellingen draait de app in **demomodus** (alleen lokaal op het toestel).

## 1. GitHub Pages
Repository → **Settings → Pages** → *Deploy from a branch* → `main` / `/ (root)` → Save.
De app staat daarna op `https://meerservices.github.io/fenaco/`.

## 2. Firebase koppelen
1. <https://console.firebase.google.com> → **Project toevoegen** → `FENACO VvE`.
2. **Firestore Database → Database maken** → `eur3 (europe-west)` → productiemodus.
3. **Authentication → Aan de slag → E-mail/wachtwoord** inschakelen (alleen het eerste schuifje).
4. **Authentication → Users → Gebruiker toevoegen**: maak het beheeraccount aan.
   Vul bij e-mail `martin@fenaco.vve` in (gebruikersnaam *martin*) en kies een wachtwoord.
5. **Authentication → Instellingen → Geautoriseerde domeinen** → voeg `meerservices.github.io` toe.
6. **Firestore → Regels**: plak `firestore.rules` en klik **Publiceren**.
7. **Projectinstellingen → Je apps → Web (`</>`)** → kopieer `firebaseConfig` naar `firebase-config.js`.

## 3. Eerste keer
1. Log in met gebruikersnaam **martin** en je wachtwoord.
2. Tabblad **Toegang** → *Gegevens importeren* → kies `fenaco-export.json` (eenmalig).
3. Maak accounts voor Rick en Linda met de rol **Alleen lezen** en geef ze hun gebruikersnaam en wachtwoord.

## Rollen
- **Beheerder**: alles, ook documenten, instellingen en accounts.
- **Lid**: lezen en invoeren; verrekenen alleen wat je zelf hebt voorgeschoten.
- **Alleen lezen**: alles bekijken, niets wijzigen (afgedwongen in de Firestore-regels).

Iedereen kan zijn eigen wachtwoord wijzigen via het logo linksboven.
Wachtwoord vergeten: Firebase → Authentication → Users → ⋮ → wachtwoord opnieuw instellen.

## Installeren
- **iPhone (Safari):** deelknop → *Zet op beginscherm*.
- **Android (Chrome):** menu ⋮ → *App installeren*.

© VipWare
