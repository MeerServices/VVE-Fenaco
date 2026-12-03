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
  apiKey: "AIzaSyA-sOjjSGWQpnsidr2oc3xitQTn3dH4chg",
  authDomain: "vve-fenaco.firebaseapp.com",
  projectId: "vve-fenaco",
  storageBucket: "vve-fenaco.firebasestorage.app",
  messagingSenderId: "20815902728",
  appId: "1:20815902728:web:908128b9adf3a994e039bd"
};

// Inloggen gaat met gebruikersnaam en wachtwoord.
// Intern wordt een gebruikersnaam omgezet naar <naam>@fenaco.vve.
// Hoofdbeheerder (net als bij GA): logt in met dit e-mailadres en een wachtwoord,
// heeft altijd toegang, beheert de accounts en ziet het logboek.
// Staat ook in firestore.rules (functie superB()).
export const SUPER = ["meersamsung@gmail.com"];
