/* Lieferdienst Bergheim — DE/EN i18n.
   HTML elements carry data-i18n / data-i18n-html / data-i18n-ph keys.
   Default language is German; English overrides come from the dictionary below.
   Choice persists in localStorage. shop.html also reads window.appLang + listens to 'langchange'. */
const I18N = {
  de: {
    nav_shop:"Shop", nav_how:"So geht's", nav_parcels:"Pakete", nav_kiosk:"Für Kioske", nav_order:"🛒 Bestellen",
    // PARCELS page
    pk_pill:"📦 Paketlieferung", pk_h1:"Dein Paket – von der Station an die Haustür.",
    pk_tagline:"Kein Bock auf den Weg zur Paketstation? Schick uns deinen Abholcode, wir scootern hin und bringen dein Paket direkt zu dir nach Hause.",
    pk_cta:"💬 Abholcode schicken", pk_prices_h2:"Was kostet's?", pk_steps_h2:"So läuft's ab", pk_faq_h2:"Häufige Fragen",
    pk_final_h2:"Paket wartet?", pk_final_p:"Schick uns deinen Abholcode – wir bringen's dir.", pk_final_cta:"💬 Per WhatsApp melden",
    // KIOSK page
    ks_pill:"🏪 Für Kiosk-Betreiber", ks_h1:"Mehr Umsatz – ohne Vorkosten.",
    ks_tagline:"Wir liefern deine Waren an Kunden, die sonst nicht zu dir kämen. Du behältst deine Preise und zahlst nichts im Voraus – wir verdienen über die Liefergebühr der Kunden.",
    ks_form_h:"Kiosk eintragen", ks_form_sub:"In 2 Minuten erledigt. Wir melden uns persönlich bei dir.",
    // INDEX hero
    hero_pill:"🏪 HIT-Markt + Kiosk · an deine Tür",
    hero_h1:'Die großen Apps sind nicht in&nbsp;Bergheim.<br><span style="color:var(--green-d)">Wir schon.</span>',
    hero_tagline:'Der ganze <b>HIT-Supermarkt</b> & Kiosk an deine Haustür – Lebensmittel, Getränke, Snacks und sogar deine <b>Pakete</b>. Oder schick einfach deine Einkaufsliste. Klimafreundlich per E-Scooter, von jemandem aus deiner Stadt.',
    cta_shop:"🛒 Zum Shop", cta_wa:"💬 Per WhatsApp",
    hero_note:"⚡ Lieferung per E-Scooter · 🕓 Aktuell 8–19 Uhr (Intro Kiosk) · 🌙 Spätshift bis 1–2 Uhr folgt · 📍 Bergheim",
    // why
    why_eyebrow:"Warum Lieferdienst Bergheim", why_h2:"Lokal. Schnell. Persönlich.",
    why_sub:"Kein gesichtsloser Konzern – sondern jemand aus Bergheim, der die Stadt und die Kioske kennt.",
    c1h:"Klimafreundlich", c1p:"Geliefert per E-Scooter. Leise, sauber und in einer kleinen Stadt oft schneller als das Auto.",
    c2h:"Persönlich", c2p:"Du bestellst bei einem echten Menschen aus der Stadt – nicht bei einer App-Hotline.",
    c3h:"Auch deine Pakete", c3p:"Paket an der Paketstation? Wir holen es ab und bringen es dir nach Hause.",
    c4h:"Vom Kiosk um die Ecke", c4p:"Getränke, Snacks, Tabak & mehr – aus den Kiosken, die du sowieso schon kennst.",
    c5h:"Schnell da", c5p:"Kurze Wege in Bergheim heißen kurze Wartezeit. Meist in Minuten bei dir.",
    c6h:"Fair & transparent", c6p:"Klare Liefergebühr, kleine Servicepauschale, keine versteckten Kosten.",
    // how
    how_eyebrow:"In 3 Schritten", how_h2:"So funktioniert's",
    s1h:"Schreib uns, was du brauchst", s1p:"Per WhatsApp: dein Wunsch-Kiosk und deine Artikel – oder einfach in eigenen Worten, was du brauchst.",
    s2h:"Adresse & Zahlung", s2p:"Du gibst Adresse und Telefon an und zahlst bequem bei Lieferung (bar). Karte & PayPal folgen bald.",
    s3h:"Wir scootern los", s3p:"Wir holen alles am Kiosk ab und bringen es dir an die Haustür. Bei Tabak & Alkohol prüfen wir den Ausweis (ab 18).",
    how_cta:"💬 Jetzt bestellen",
    // zone
    zone_eyebrow:"Liefergebiet", zone_h2:"Wir liefern in Bergheim",
    zone_sub:"Das Liefergebiet wächst mit jedem neuen Kiosk. Außerhalb? Frag einfach nach – per Auto liefern wir auf Anfrage auch weiter.",
    z1h:"Kernzone", z1p:"Immer verfügbar · Standard-Liefergebühr",
    z2h:"Erweitert", z2p:"Verfügbar · etwas höhere Gebühr",
    z3h:"Außenbereich", z3p:"Auf Anfrage · ggf. per Auto",
    // pricing
    price_eyebrow:"Preise", price_h2:"Faire, einfache Preise",
    price_sub:"Du zahlst den Kioskpreis der Artikel + eine kleine Servicepauschale + die Liefergebühr. Trinkgeld ist willkommen, aber freiwillig.",
    pr1h:"Kernzone", pr1a:"Lieferung", pr1l1:"0–2 km", pr1l2:"Mindestbestellwert 10 €", pr1l3:"Lieferung in Minuten",
    pr2h:"Bestellung + Paket", pr2a:"pro Paket", pr2l1:"Paket von der Station mitbringen", pr2l2:"Wenn wir eh schon kommen", pr2l3:"Spart dir den Weg", pr2tag:"Beliebt",
    pr3h:"Erweitert", pr3a:"Lieferung", pr3l1:"2–4 km", pr3l2:"Mindestbestellwert 10 €", pr3l3:"Kleine Bestellung < 10 €: +2 €",
    price_callout:'💡 <b>Transparenz:</b> Auf die Artikelpreise kommt eine kleine Servicepauschale (Convenience-Aufschlag) – dafür musst du nicht selbst los, bei Wind und Wetter. Alles wird dir vor der Bestellung angezeigt.',
    // parcel teaser
    pt_eyebrow:"📦 Paketlieferung", pt_h2:"Paket an der Station? Wir bringen's dir.",
    pt_p:'Kein Bock, zur Paketstation zu laufen? Schick uns deinen Abholcode – wir scootern hin und bringen dein Paket an die Haustür. <b>3,99 € pro Paket</b>, oder nur <b>2,49 €</b>, wenn du es zu einer Bestellung dazu nimmst.',
    pt_btn:"Mehr zur Paketlieferung →", pt_card:"Von der Station an deine Tür.",
    // kiosk cta
    kc_eyebrow:"Für Kiosk-Betreiber", kc_h2:"Du hast einen Kiosk in Bergheim?",
    kc_p:"Wir bringen dir Umsatz, den du sonst nie hättest – ganz ohne Vorkosten. Du behältst deine Preise, wir kümmern uns um die Lieferung. Trag deinen Laden in 2 Minuten ein.",
    kc_btn:"🏪 Kiosk eintragen",
    // final + footer
    final_h2:"Hunger? Durst? Paket wartet?", final_p:"Schreib uns einfach – wir kümmern uns drum.", final_cta:"💬 Per WhatsApp bestellen",
    foot_tagline:"Der lokale Lieferdienst für Bergheim. Kiosk, Getränke & Pakete an die Haustür.",
    foot_order_h:"Bestellen", foot_join_h:"Mitmachen", foot_legal_h:"Rechtliches",
    foot_legal:"© 2026 Lieferdienst Bergheim · Alkohol & Tabak nur an Personen ab 18 Jahren – Ausweiskontrolle bei Lieferung.",
    // SHOP (used by shop.html JS too)
    shop_pill:"🛒 Der Bergheim-Automat", shop_h1:"Der ganze Supermarkt. Geliefert.",
    shop_tagline:"Über 150 Artikel aus dem HIT-Markt und dem Kiosk – oder schick einfach deine eigene Einkaufsliste. Wir kaufen ein und bringen alles an deine Haustür.",
    shop_kiosk:'<b>HIT-Markt · Intro Kiosk</b> · Bergheim &nbsp;<span class="muted" style="font-size:14px">– geöffnet 8–19 Uhr · weitere Kioske folgen (viele bis 1–2 Uhr)</span>',
    list_h:"🛒 Eigene HIT-Einkaufsliste",
    list_p:"Du findest etwas nicht in der Liste? Schreib einfach auf, was du brauchst – wir kaufen es im HIT-Markt und liefern es dir. Wie dein persönlicher Einkäufer.",
    list_ph:"z. B.\n2x Milch\n1x Packung Hähnchenbrust\nSpülmaschinentabs\nBananen",
    list_budget_ph:"Budget € (optional)", list_send:"💬 Liste senden",
    list_small:"Du zahlst den HIT-Kassenpreis + Service (15 %, mind. 3,00 €) + Lieferung. Den genauen Betrag bestätigen wir, bevor wir losfahren. Bezahlung bar bei Lieferung.",
    search_ph:"🔎 Produkt suchen … (z. B. Cola, Milch, Pizza)",
    age_note:"🔞 Tabak, Vapes & Alkohol nur ab 18 – Ausweiskontrolle bei Lieferung. Produktfotos: Open Food Facts / Wikimedia. Preise sind Beispielwerte (HIT/REWE-Niveau) und werden bestätigt.",
    cart_h:"🛒 Dein Warenkorb", cart_empty:"Noch nichts ausgewählt.",
    cart_sub:"Zwischensumme", cart_del:"Lieferung", cart_total:"Gesamt",
    cart_btn:"💬 Per WhatsApp bestellen", cart_addrhint:"Adresse & Zahlung im nächsten Schritt.",
    add_btn:"+ Korb", min_warn:"Mindestbestellwert {MIN} – Kleinmengenzuschlag {FEE} kommt dazu.",
    items_word:"Artikel", noresult:"Nichts gefunden für „{q}“. Schick uns einfach deine HIT-Einkaufsliste oben! 🛒",
    // CHECKOUT
    co_checkout:"Zur Kasse", co_title:"Kasse", co_delivery:"Lieferdaten",
    co_name_ph:"Name", co_addr_ph:"Straße, Hausnr., Etage", co_phone_ph:"Telefon",
    co_pay:"Zahlung im Voraus", co_pay_sub:"Bezahl per PayPal oder Krypto. Wir liefern, sobald die Zahlung da ist.",
    co_copy:"Kopieren", co_copied:"Kopiert!",
    co_paypal_note:'Sende den Gesamtbetrag als „Freunde & Familie“ an:',
    co_crypto_note:"Sende den Gegenwert von {T} an diese Adresse:",
    co_btc_warn:"⚠️ Bitcoin kann bis zu 1 Stunde dauern, bis die Zahlung bestätigt ist.",
    co_send:"Bezahlt? Bestellung senden", co_need:"Bitte Name, Adresse und Telefon ausfüllen.", co_pick_pay:"Bitte Zahlungsart wählen.",
    co_method_cash:"Bar bei Lieferung", co_cash_note:"Du zahlst bar bei Lieferung. Bei Tabak/Alkohol bitte Ausweis bereithalten.",
    // categories
    "cat_Vapes & Tabak":"Vapes & Tabak","cat_Getränke":"Getränke","cat_Säfte & Eistee":"Säfte & Eistee",
    "cat_Bier, Wein & Spirituosen":"Bier, Wein & Spirituosen","cat_Snacks & Chips":"Snacks & Chips","cat_Süßigkeiten":"Süßigkeiten",
    "cat_Milch & Käse":"Milch & Käse","cat_Brot & Backwaren":"Brot & Backwaren","cat_Obst & Gemüse":"Obst & Gemüse",
    "cat_Tiefkühl & Eis":"Tiefkühl & Eis","cat_Frühstück":"Frühstück","cat_Nudeln, Reis & Kochen":"Nudeln, Reis & Kochen",
    "cat_Konserven":"Konserven","cat_Kaffee & Tee":"Kaffee & Tee","cat_Haushalt & Drogerie":"Haushalt & Drogerie",
  },
  en: {
    nav_shop:"Shop", nav_how:"How it works", nav_parcels:"Parcels", nav_kiosk:"For Kiosks", nav_order:"🛒 Order",
    // PARCELS page
    pk_pill:"📦 Parcel delivery", pk_h1:"Your parcel – from the station to your door.",
    pk_tagline:"Don't feel like walking to the pickup point? Send us your pickup code, we scoot over and bring your parcel right to your home.",
    pk_cta:"💬 Send pickup code", pk_prices_h2:"What's the cost?", pk_steps_h2:"How it works", pk_faq_h2:"FAQ",
    pk_final_h2:"Parcel waiting?", pk_final_p:"Send us your pickup code – we'll bring it.", pk_final_cta:"💬 Message via WhatsApp",
    // KIOSK page
    ks_pill:"🏪 For kiosk owners", ks_h1:"More sales – with no upfront cost.",
    ks_tagline:"We deliver your goods to customers who otherwise wouldn't come to you. You keep your prices and pay nothing upfront – we earn from the customer's delivery fee.",
    ks_form_h:"Add your kiosk", ks_form_sub:"Done in 2 minutes. We'll get in touch personally.",
    hero_pill:"🏪 HIT supermarket + kiosk · to your door",
    hero_h1:'The big apps aren\'t in&nbsp;Bergheim.<br><span style="color:var(--green-d)">We are.</span>',
    hero_tagline:'The whole <b>HIT supermarket</b> & kiosk to your door – groceries, drinks, snacks and even your <b>parcels</b>. Or just send your shopping list. Eco-friendly by e-scooter, from someone in your town.',
    cta_shop:"🛒 Go to shop", cta_wa:"💬 Via WhatsApp",
    hero_note:"⚡ Delivered by e-scooter · 🕓 Currently 8 am–7 pm (Intro Kiosk) · 🌙 Late shift until 1–2 am coming · 📍 Bergheim",
    why_eyebrow:"Why Lieferdienst Bergheim", why_h2:"Local. Fast. Personal.",
    why_sub:"Not a faceless corporation – someone from Bergheim who knows the town and the kiosks.",
    c1h:"Eco-friendly", c1p:"Delivered by e-scooter. Quiet, clean and in a small town often faster than a car.",
    c2h:"Personal", c2p:"You order from a real person in town – not an app hotline.",
    c3h:"Your parcels too", c3p:"Parcel waiting at the pickup point? We collect it and bring it to your home.",
    c4h:"From the kiosk nearby", c4p:"Drinks, snacks, tobacco & more – from the kiosks you already know.",
    c5h:"Fast delivery", c5p:"Short distances in Bergheim mean short waits. Usually at your door in minutes.",
    c6h:"Fair & transparent", c6p:"Clear delivery fee, a small service charge, no hidden costs.",
    how_eyebrow:"In 3 steps", how_h2:"How it works",
    s1h:"Tell us what you need", s1p:"Via WhatsApp: your preferred kiosk and items – or just describe what you need in your own words.",
    s2h:"Address & payment", s2p:"Give your address and phone and pay easily on delivery (cash). Card & PayPal coming soon.",
    s3h:"We scoot off", s3p:"We collect everything at the kiosk and bring it to your door. For tobacco & alcohol we check ID (18+).",
    how_cta:"💬 Order now",
    zone_eyebrow:"Delivery area", zone_h2:"We deliver across Bergheim",
    zone_sub:"The delivery area grows with every new kiosk. Outside it? Just ask – we also deliver further by car on request.",
    z1h:"Core zone", z1p:"Always available · standard delivery fee",
    z2h:"Extended", z2p:"Available · slightly higher fee",
    z3h:"Outer area", z3p:"On request · possibly by car",
    price_eyebrow:"Prices", price_h2:"Fair, simple prices",
    price_sub:"You pay the kiosk price of the items + a small service charge + the delivery fee. Tips are welcome but optional.",
    pr1h:"Core zone", pr1a:"delivery", pr1l1:"0–2 km", pr1l2:"Minimum order €10", pr1l3:"Delivered in minutes",
    pr2h:"Order + parcel", pr2a:"per parcel", pr2l1:"Bring a parcel from the station", pr2l2:"When we're coming anyway", pr2l3:"Saves you the trip", pr2tag:"Popular",
    pr3h:"Extended", pr3a:"delivery", pr3l1:"2–4 km", pr3l2:"Minimum order €10", pr3l3:"Small order < €10: +€2",
    price_callout:'💡 <b>Transparency:</b> a small service charge (convenience markup) is added to item prices – so you don\'t have to head out in any weather. Everything is shown before you order.',
    pt_eyebrow:"📦 Parcel delivery", pt_h2:"Parcel at the station? We'll bring it.",
    pt_p:'Don\'t feel like walking to the pickup point? Send us your pickup code – we scoot over and bring your parcel to your door. <b>€3.99 per parcel</b>, or just <b>€2.49</b> when added to an order.',
    pt_btn:"More about parcel delivery →", pt_card:"From the station to your door.",
    kc_eyebrow:"For kiosk owners", kc_h2:"Got a kiosk in Bergheim?",
    kc_p:"We bring you sales you'd never get otherwise – with no upfront cost. You keep your prices, we handle delivery. Add your shop in 2 minutes.",
    kc_btn:"🏪 Add your kiosk",
    final_h2:"Hungry? Thirsty? Parcel waiting?", final_p:"Just message us – we'll take care of it.", final_cta:"💬 Order via WhatsApp",
    foot_tagline:"The local delivery service for Bergheim. Kiosk, drinks & parcels to your door.",
    foot_order_h:"Order", foot_join_h:"Join in", foot_legal_h:"Legal",
    foot_legal:"© 2026 Lieferdienst Bergheim · Alcohol & tobacco only to people aged 18+ – ID check on delivery.",
    shop_pill:"🛒 The Bergheim machine", shop_h1:"The whole supermarket. Delivered.",
    shop_tagline:"150+ items from the HIT market and the kiosk – or just send your own shopping list. We shop for you and bring it all to your door.",
    shop_kiosk:'<b>HIT market · Intro Kiosk</b> · Bergheim &nbsp;<span class="muted" style="font-size:14px">– open 8 am–7 pm · more kiosks coming (many until 1–2 am)</span>',
    list_h:"🛒 Your own HIT shopping list",
    list_p:"Can't find something in the list? Just write down what you need – we'll buy it at the HIT market and deliver it. Like your personal shopper.",
    list_ph:"e.g.\n2x milk\n1x pack of chicken breast\ndishwasher tabs\nbananas",
    list_budget_ph:"Budget € (optional)", list_send:"💬 Send list",
    list_small:"You pay the HIT till price + service (15%, min €3.00) + delivery. We confirm the exact amount before we set off. Payment cash on delivery.",
    search_ph:"🔎 Search products … (e.g. cola, milk, pizza)",
    age_note:"🔞 Tobacco, vapes & alcohol only 18+ – ID check on delivery. Product photos: Open Food Facts / Wikimedia. Prices are sample values (HIT/REWE level) and will be confirmed.",
    cart_h:"🛒 Your cart", cart_empty:"Nothing selected yet.",
    cart_sub:"Subtotal", cart_del:"Delivery", cart_total:"Total",
    cart_btn:"💬 Order via WhatsApp", cart_addrhint:"Address & payment in the next step.",
    add_btn:"+ Cart", min_warn:"Minimum order {MIN} – a small-order surcharge of {FEE} applies.",
    items_word:"items", noresult:"Nothing found for “{q}”. Just send us your HIT shopping list above! 🛒",
    co_checkout:"Checkout", co_title:"Checkout", co_delivery:"Delivery details",
    co_name_ph:"Name", co_addr_ph:"Street, no., floor", co_phone_ph:"Phone",
    co_pay:"Pay in advance", co_pay_sub:"Pay by PayPal or crypto. We deliver as soon as payment arrives.",
    co_copy:"Copy", co_copied:"Copied!",
    co_paypal_note:'Send the total as “Friends & Family” to:',
    co_crypto_note:"Send the equivalent of {T} to this address:",
    co_btc_warn:"⚠️ Bitcoin can take up to 1 hour for the payment to confirm.",
    co_send:"Paid? Send order", co_need:"Please fill in name, address and phone.", co_pick_pay:"Please choose a payment method.",
    co_method_cash:"Cash on delivery", co_cash_note:"Pay cash on delivery. Have ID ready for tobacco/alcohol.",
    "cat_Vapes & Tabak":"Vapes & Tobacco","cat_Getränke":"Drinks","cat_Säfte & Eistee":"Juices & Iced Tea",
    "cat_Bier, Wein & Spirituosen":"Beer, Wine & Spirits","cat_Snacks & Chips":"Snacks & Chips","cat_Süßigkeiten":"Sweets",
    "cat_Milch & Käse":"Dairy & Cheese","cat_Brot & Backwaren":"Bread & Bakery","cat_Obst & Gemüse":"Fruit & Veg",
    "cat_Tiefkühl & Eis":"Frozen & Ice Cream","cat_Frühstück":"Breakfast","cat_Nudeln, Reis & Kochen":"Pasta, Rice & Cooking",
    "cat_Konserven":"Canned Goods","cat_Kaffee & Tee":"Coffee & Tea","cat_Haushalt & Drogerie":"Household & Toiletries",
  }
};

function currentLang(){ try{ return localStorage.getItem('lang') || 'de'; }catch(e){ return 'de'; } }
function t(key){ const l=window.appLang||currentLang(); return (I18N[l] && I18N[l][key]!=null) ? I18N[l][key] : (I18N.de[key]!=null?I18N.de[key]:key); }

function applyI18n(lang){
  window.appLang = lang;
  document.documentElement.lang = lang;
  try{ localStorage.setItem('lang', lang); }catch(e){}
  document.querySelectorAll('[data-i18n]').forEach(el=>{ const v=I18N[lang][el.getAttribute('data-i18n')]; if(v!=null) el.textContent=v; });
  document.querySelectorAll('[data-i18n-html]').forEach(el=>{ const v=I18N[lang][el.getAttribute('data-i18n-html')]; if(v!=null) el.innerHTML=v; });
  document.querySelectorAll('[data-i18n-ph]').forEach(el=>{ const v=I18N[lang][el.getAttribute('data-i18n-ph')]; if(v!=null) el.placeholder=v; });
  document.querySelectorAll('.lang-toggle').forEach(b=> b.textContent = (lang==='de'?'🌐 EN':'🌐 DE'));
  window.dispatchEvent(new CustomEvent('langchange',{detail:lang}));
}
function toggleLang(){ applyI18n(currentLang()==='de'?'en':'de'); }
document.addEventListener('DOMContentLoaded', ()=>applyI18n(currentLang()));
