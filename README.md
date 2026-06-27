# BergheimDelivery — Lieferdienst Bergheim

Statische Website (kein Build-Schritt) für den lokalen Liefer- & Einkaufsdienst in Bergheim.
Mobile-first, schnell, lokal-SEO-optimiert. Reines HTML/CSS + etwas Vanilla-JS. Bestellungen laufen
über **WhatsApp** (Klick-zum-Chat). Domain: **lieferdienst-bergheim.de**.

## Seiten
| Datei | Zweck | Ziel-Keyword |
|---|---|---|
| `index.html` | Startseite, Bestellung, Preise, Liefergebiet | *lieferdienst bergheim* |
| `shop.html` | Shop: **160+ Artikel** (15 Abteilungen) + Suche + Kategorie-Leiste + eigene HIT-Einkaufsliste → WhatsApp | *supermarkt lieferdienst bergheim* |
| `pakete.html` | Paketabholung von der Station | *paketlieferung bergheim* |
| `kiosk.html` | Anmeldeformular für Kiosk-Betreiber | *kiosk eintragen* |
| `impressum.html` / `datenschutz.html` | Pflichtangaben (DE) | — |

## Bestseller-Fokus: Vapes
Die Abteilung **„Vapes & Tabak"** steht bewusst vorn und ist breit aufgestellt — der umsatzstärkste Bereich:
- **Flerbar Einweg-Vapes** (12,25 €) in 12 Sorten (Mango Ice, Blueberry, Watermelon, Blue Razz, Banana, Cola, Grape, Peach, Strawberry, Mint, Cherry, Kiwi).
- **Flerbar Liquid** – Nikotinsalz 10 ml für Pod-Systeme (11,25 €) in 10 Sorten.
- Pod-Gerät, Zigaretten, Drehtabak.

> ⚖️ **Rechtlicher Hinweis (wichtig):** In DE ist Online-**Werbung** für Tabak & E-Zigaretten stark
> eingeschränkt (TabakerzG). Eine Produktliste im eigenen Shop ist etwas anderes als Werbung, aber die
> Grenze ist unscharf. Empfehlungen: (1) Vape-/Tabak-Artikel klar „nur ab 18, Ausweiskontrolle bei
> Lieferung" kennzeichnen (ist umgesetzt), (2) im Zweifel die Vape-Bilder durch **eigene Fotos deiner
> Kiosk-Ware** ersetzen (rechtlich am saubersten + am genauesten), (3) bei Unsicherheit kurz rechtlich
> beraten lassen. Die aktuell genutzten Vape-Bilder sind Recherche-/Platzhalterfotos von Händlerseiten.

## ✅ Status & noch auszufüllen (Platzhalter)
- [x] **WhatsApp-Nummer** eingetragen: `4915204602931` (alle Seiten + Shop-Script + JSON-LD).
- [ ] **Impressum** (`impressum.html`): alle `PLATZHALTER`-Felder mit echten Daten füllen — **gesetzlich Pflicht**.
- [ ] **Datenschutz** (`datenschutz.html`): Platzhalter prüfen.
- [ ] **Kiosk-Formular** (`kiosk.html`): Formspree-ID eintragen → `https://formspree.io/f/XXXXXXXX`
      (kostenloses Konto auf [formspree.io](https://formspree.io), Formular anlegen, ID kopieren).
      Der WhatsApp-Link darunter funktioniert sofort.
- [ ] **`og.png`** (1200×630) für schöne Vorschau beim Teilen — optional.
- [ ] **Preise prüfen** im Shop (`PRODUCTS`-Array in `shop.html`): Getränke/Snacks sind HIT/REWE-Beispielwerte.
      Liefergebühr/Mindestbestellwert stehen darunter als `FEE` / `MIN`.

## Produkte bearbeiten
Im `<script>` oben in `shop.html` das `PRODUCTS`-Array anpassen:
`{id, cat, name, price, img, emoji, age:true}`. `img` = Datei in `/images` (oder `null` → Emoji-Fallback).
`age:true` markiert 18+. Fehlt ein Bild, zeigt der Shop automatisch das Emoji.

## Sprache (DE/EN-Umschalter)
`i18n.js` enthält das Wörterbuch (`I18N.de` / `I18N.en`) und den 🌐-Umschalter (oben rechts), Auswahl in
`localStorage`. Übersetzbare Texte: `data-i18n` (bzw. `-html` / `-ph`). Vollständig übersetzt: Startseite +
Shop; teilweise (Nav + Überschriften): Pakete & Kiosk. Bestell-Nachrichten an WhatsApp bleiben auf
Deutsch (für dich als Fahrer).

## Produktbilder (`images/`)
- Lebensmittel/Getränke: Fotos aus **Open Food Facts** (offene Daten, meist CC-BY-SA), lokal gespeichert.
- Vape-Sorten: Recherche-/Platzhalterfotos von Händlerseiten — am besten durch eigene Fotos der Kiosk-Ware ersetzen.
- Fehlt eine Datei, greift automatisch der Emoji-Fallback (`onerror`). Attribution-Hinweis im Shop-Footer.

## Lokal ansehen
`index.html` im Browser öffnen, oder:
```bash
python -m http.server 8000   # → http://localhost:8000
```

## Deployen (kostenlos, empfohlen: Vercel)
1. Dieses Repo ist bereits auf GitHub (`BergheimDelivery`).
2. Auf [vercel.com](https://vercel.com) das Repo importieren → „Deploy" (kein Framework, kein Build).
3. Domain `lieferdienst-bergheim.de` unter *Settings → Domains* hinzufügen und die DNS-Einträge beim
   Domain-Anbieter setzen (Vercel zeigt sie an).

Alternativen: Netlify, Cloudflare Pages, GitHub Pages (alles statisch).

## SEO-Checkliste nach Go-Live
- [ ] **Google Business Profile** anlegen (kostenlos) — größter lokaler Hebel.
- [ ] Bing Places anlegen.
- [ ] Sitemap in der [Google Search Console](https://search.google.com/search-console) einreichen.
- [ ] Echte Adresse/Telefon überall identisch (NAP-Konsistenz).
