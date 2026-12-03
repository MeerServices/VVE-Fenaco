// ===================================================================
//  FENACO VvE – Firebase-instellingen
// ===================================================================
//  1. Maak in https://console.firebase.google.com een project aan ("FENACO VvE").
//  2. Projectinstellingen → "Je apps" → Web-app (</>) toevoegen.
//  3. Kopieer de waarden uit "firebaseConfig" hieronder.
//
//  Zolang apiKey "VUL-IN" is, draait de app in DEMOMODUS:
//  alles wordt dan alleen lokaal op dit toestel bewaard.
// ===================================================================
export const firebaseConfig = {
  apiKey: "VUL-IN",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};

// Inloggen gaat met gebruikersnaam en wachtwoord.
// Intern wordt een gebruikersnaam omgezet naar <naam>@fenaco.vve.
// Hoofdbeheerder(s): gebruikersnamen die altijd toegang hebben, de toegang beheren
// en het logboek zien. Staat ook in firestore.rules (functie superB()).
export const SUPER_NAMEN = ["martin"];
export const SUPER = SUPER_NAMEN.map(n => n + "@fenaco.vve");
