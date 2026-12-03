# FENACO VvE

Webapp (PWA) voor de Vereniging van Eigenaars Fenacoliuslaan 18A en 18B te Maassluis:
overzicht, berichten (chat), kosten en contracten, energiecheck, balans, voorschieten, besluiten met handtekening,
taken met antwoorden, documenten, contacten en meterstanden. Werkt op iPhone en Android en kan op het beginscherm.

Inloggen gaat met **gebruikersnaam en wachtwoord** (net als de Gezinsagenda).
Zonder Firebase-instellingen draait de app in **demomodus** (alleen lokaal op het toestel).

## 1. GitHub Pages
Repository → **Settings → Pages** → *Deploy from a branch* → `main` / `/ (root)` → Save.
De app staat daarna op `https://meerservices.github.io/VVE-Fenaco/`.

## 2. Firebase koppelen
1. <https://console.firebase.google.com> → **Project toevoegen** → `FENACO VvE`.
2. **Firestore Database → Database maken** → `eur3 (europe-west)` → productiemodus.
3. **Authentication → Aan de slag → E-mail/wachtwoord** inschakelen (alleen het eerste schuifje).
4. **Authentication → Users → Gebruiker toevoegen**: maak het beheeraccount aan met het
   beheerdersadres uit `firebase-config.js` (net als bij GA) en een wachtwoord.
5. **Authentication → Instellingen → Geautoriseerde domeinen** → voeg `meerservices.github.io` toe.
6. **Firestore → Regels**: plak `firestore.rules` en klik **Publiceren**.
7. **Projectinstellingen → Je apps → Web (`</>`)** → kopieer `firebaseConfig` naar `firebase-config.js`.

## 3. Eerste keer
1. Log in met het beheerdersadres en je wachtwoord.
2. Tabblad **Toegang** → *Gegevens importeren* → kies `fenaco-export.json` (eenmalig).
3. Maak accounts voor Rick en Linda met de rol **Alleen lezen** en geef ze hun gebruikersnaam en wachtwoord.

## Rollen
- **Beheerder**: alles, ook documenten, instellingen, accounts, energieaanbiedingen en het logboek.
- **Lid**: lezen en invoeren; verrekenen alleen wat je zelf hebt voorgeschoten.
- **Alleen lezen**: alles bekijken, niets wijzigen (afgedwongen in de Firestore-regels);
  wel berichten plaatsen en antwoorden bij taken geven.

Iedereen kan zijn eigen wachtwoord wijzigen via het logo linksboven.
Wachtwoord vergeten: Firebase → Authentication → Users → ⋮ → wachtwoord opnieuw instellen.

## Handleiding in het kort
De volledige handleiding staat in de app: tik op het **logo linksboven** (elk onderdeel kan worden voorgelezen).

- **Menubalk:** op de telefoon vegen; op de pc de pijltjes ‹ ›, het muiswiel of de schuifbalk.
- **Wie ben ik:** rechtsboven staat je naam met *Beheerder* of *Lid*; bij alleen lezen een oogje.
- **Berichten:** gezamenlijke chat voor iedereen met toegang (ook alleen lezen). Rood getal = nieuwe berichten.
  Eigen berichten verwijderen kan; de beheerder kan elk bericht verwijderen. Ctrl+Enter verstuurt op de pc.
- **Inspreken:** knop *Inspreken* bij notities, antwoorden en berichten. Werkt het niet (soms op iPhone),
  gebruik dan de microfoon van het toetsenbord.
- **Contacten:** meerdere telefoonnummers en e-mailadressen per contact, één per regel, eventueel met naam
  (`Rick 06 12345678`). Ronde knoppen om te bellen, WhatsApp, sms of e-mail.
- **Energie:** vergelijking van het huidige contract met aanbiedingen, met advies. Elk kwartaal (5 jan/apr/jul/okt)
  komt er een melding; de beheerder werkt de aanbiedingen bij.
- **Voorschieten:** alleen wie het voorschoot (of de beheerder) kan verrekenen, met datum; daarna op slot.
- **Logboek (beheerders):** alles wat wordt toegevoegd, gewijzigd (oude → nieuwe waarde), verwijderd, getekend,
  verrekend, geopend, geplaatst of in-/uitgelogd, met naam en tijd. Zoeken en filteren op persoon.

## Installeren
Link: <https://meerservices.github.io/VVE-Fenaco/> (stap voor stap ook in de app: inlogscherm en handleiding).

**iPhone / iPad (Safari)**
1. Open de link in **Safari**.
2. Tik onderin op de deelknop (vierkantje met pijl omhoog). Niet te zien? Eerst rechtsonder op **…**, dan **Deel**.
3. Veeg omhoog en tik op **Zet op beginscherm** (soms eerst **Meer**).
4. Laat de naam **FENACO** staan en tik op **Voeg toe**.
5. Open de app via het icoon en log in.

**Android (Chrome)**
1. Open de link in **Chrome**.
2. Tik op de melding **Installeren** als die verschijnt; anders menu **⋮** rechtsboven → **App installeren** / **Toevoegen aan startscherm**.
3. Bevestig met **Installeren** en open de app via het icoon.
   Samsung Internet: menu → **Pagina toevoegen aan** → **Startscherm**.

**Pc (Chrome / Edge):** installeer-icoon rechts in de adresbalk, of menu → *Opslaan en delen* → *Installeren*.

© VipWare
