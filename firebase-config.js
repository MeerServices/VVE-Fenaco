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

// Hoofdbeheerder(s): hebben altijd toegang, beheren de toegang en zien het logboek.
// Staat ook in firestore.rules (functie superB()).
export const SUPER = ["meersamsung@gmail.com"];
