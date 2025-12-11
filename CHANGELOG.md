# Dixionary - Development Log

## v0.5 - Hotseat Alpha (Huidige Versie)
**Datum:** 12 Dec 2025
**Status:** Speelbaar op 1 apparaat (Pass & Play)

### Features
- **Spelbord:** 15x15 raster met Scrabble-achtige bonusvakjes (3W, 2W, 3L, 2L).
- **Tegels:** Realistische weergave met letterwaarde en "hout" look.
- **Rack:** Plankje met 7 posities, letters "zweven" bij selectie.
- **Spelregels:**
  - Validatie van zetten (rechte lijn, aansluiting).
  - Puntentelling inclusief multipliers.
  - Joker (*) functionaliteit met letter-keuze menu.
  - Mogelijkheid om gelegde stenen terug te nemen (klik op bord).
- **Dixionary Twist (USP):**
  - Woorden die niet in de lijst staan geven een "Challenge" pop-up.
  - Tegenstander kan goedkeuren ("DIXIONARY!") of afkeuren.
  - Goedgekeurde woorden worden toegevoegd aan de sessie-woordenlijst.
- **Startscherm:**
  - Logo "DiXionary" (Serif stijl met gouden X).
  - Slogan "more (than) words".
  - Naam invoer.
  - Keuze: Nieuw Spel / Join Spel.
- **Techniek:**
  - React Native + Expo.
  - Firebase config toegevoegd (gereed voor online).
  - GameManager opgezet (gereed voor online).

### Keuzes & Overwegingen
- **Design:** Gekozen voor een klassieke "bibliotheek/leder" uitstraling (Serif fonts, bruin/goud/crème) om de autoriteit van een woordenboek uit te stralen, met een rebelse "X".
- **Woordenlijst:** Tijdelijk een 'Mock Dictionary' gebruikt. Voor productie gaan we over op een online check (OpenTaal) via Firebase om de app klein te houden.
- **Multiplayer:** Eerst gebouwd als "Hotseat" om de logica te testen. Nu klaar voor de transitie naar "Online Real-time" via Firebase.

---

## v0.1 - v0.4 (De weg hiernaartoe)
- Opzetten projectstructuur.
- Basis drag-and-drop logica.
- Implementatie beurtwissels.
- Toevoegen visuele feedback (kleuren, popups).

