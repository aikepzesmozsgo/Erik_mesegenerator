# ⚡ ErikRun – 2D Adventure & Parkour Platformer

**Hivatalos weboldal címe:** [erikrun.hu](https://erikrun.hu/)  
**Böngészőfül:** `ErikRun – 2D Adventure Game`

Az **ErikRun** egy modern, látványos, részletes és professzionális 2D-s kaland- és parkourjáték. Gyors és gördülékeny fizika, mozgó lebegő platformok, forgó energiapengék, dinamikus napszakváltás (élő madarak, ragyogó Nap és Hold), több nehézségi szint, beépített hangkeverő, multitouch mobilos irányítás és a rettegett **ERIK BOSS** a maga látványos **BOOST MÓDJÁVAL** és magyar nyelvű beszédrendszerével!

---

## 🎮 Hogyan indítható a játék?

### 1. Helyi futtatás (Localhost):
- Kattints duplán a [`start-server.bat`](file:///c:/Users/Várdai Erik/Documents/GitHub/Erik_mesegenerator/start-server.bat) fájlra, amely automatikusan elindítja a natív helyi szervert és megnyitja a játékot:  
  👉 **[http://localhost:8080/](http://localhost:8080/)**

### 2. GitHub & Domain (erikrun.hu):
- A tárhely tartalmazza a [`CNAME`](file:///c:/Users/Várdai Erik/Documents/GitHub/Erik_mesegenerator/CNAME) fájlt (`erikrun.hu`) és a [`.github/workflows/deploy.yml`](file:///c:/Users/Várdai Erik/Documents/GitHub/Erik_mesegenerator/.github/workflows/deploy.yml) GitHub Actions automatikus publikáló munkafolyamatot.

---

## 🕹️ Irányítás

### Számítógépen (Billentyűzet & Egér):
| Művelet | Billentyű / Egér |
|---|---|
| **Mozgás balra** | `A` vagy `Balra nyíl (⬅️)` |
| **Mozgás jobbra** | `D` vagy `Jobbra nyíl (➡️)` |
| **Ugrás** | `W`, `Felfelé nyíl (⬆️)` vagy `Szóköz (Space)` |
| **Lövés (ha van fegyver)** | **Egér Bal Klikk** vagy `F` / `J` |
| **Hangbeállítások megnyitása** | `⚙️` gomb a jobb felső sarokban |
| **Gyors némítás** | `🔊` gomb |
| **Teljes képernyő (Fullscreen)** | `⛶` gomb |

### Mobiltelefonon & Tableten (Érintőképernyő):
- **Balra (◀)** és **Jobbra (▶)** érintőgombok a bal alsó sarokban.
- **Ugrás (▲)** és **Lövés (⚡)** akciógombok a jobb alsó sarokban.
- **Multitouch támogatás:** egyszerre futhatsz és ugorhatsz/lőhetsz akadásmentesen!

---

## 🌟 Főbb Fejlesztések és Funkciók

### 1. Kezdőképernyő & Nehézségi Szintek
- Látványos animált **ERIKRUN** felirat és `erikrun.hu` doménjelzés.
- Háromféle választható nehézségi szint:
  - **KÖNNYŰ:** Gyengébb ellenfelek, kevesebb sebződés, 4 játékos ÉP, Erik Boss 10 HP.
  - **NORMÁL:** Kiegyensúlyozott parkour, 3 játékos ÉP, Erik Boss 14 HP.
  - **NEHÉZ:** Gyorsabb ellenfelek, nagyobb kihívást jelentő parkour, erősebb Erik Boss 18 HP-val és dupla sebzéssel.
- Nagy, fényes **KEZDÉS** gomb.

### 2. Kijavított & Tökéletesített Ruhaszínek
- **Játékos (Hős):**
  - **Barna haj:** Természetes, telt gesztenyebarna ragyogó kiemelésekkel.
  - **Fekete póló:** Mélyfekete, tiszta grafitszürke árnyalás arany csillag emblémával.
  - **Szürke nadrág:** Modern pala-szürke szövetmintázat, övvel.
  - **Fehér cipő:** Hófehér sportcipő piros versenycsíkkal és gumitalppal.
- **Erik Boss:**
  - **Barna haj:** Sötétbarna, karakteres hajkorona.
  - **Királykék póló:** Élénk kobaltkék/királykék árnyalás izomzati kontúrokkal.
  - **Fekete nadrág:** Harci sötétfekete nadrág.
  - **Barna cipő:** Prémium bőrhatású barna lábbeli.

### 3. Változatos Parkour Akadályok
- **Vízszintesen mozgó platformok:** Lebegő, neon-kék rúnás liftek a lebegő szigetek között (a játékos velük mozog, miközben rájuk áll).
- **Függőleges liftek:** Emelkedő és süllyedő platformok a kastélyromoknál.
- **Forgó fűrészlap/energiapenge akadályok:** Forgó vörös veszélyzónák, melyeket pontos ugrásidőzítéssel kell kikerülni.
- **Ruganyos gomba ugródeszkák (Bounce pads):** Hatalmas ugrásokat lehetővé tévő katapult-gombák.

### 4. Élő Háttérvilág – Madarak, Nap, Hold és Napszakváltás
- **Repülő madarak:** Természetes szárnycsapkodással, különböző méretben és csoportokban szelik át az eget.
- **Nap és Hold ciklus:** Folyamatos, sima égbolt-átmenet: Nappali derűs kék égboltból aranyló naplementébe, majd csillagos éjszakába világító Holddal, végül hajnali pirkadatba.

### 5. Fejlesztett Varázspálca (Star Blaster)
- Pörgő energiakristály fej, arany markolat.
- Látványos előrecélzó animáció, fényrobbanás és energiacsóvás lövedékek.
- 2 másodperces újratöltési sáv a HUD-on.

### 6. ERIK BOSS – BOOST MÓD & Magyar Beszédrendszer
- **Fázisok:** 50% életerő alatt aktiválja a **BOOST MÓDOT**:
  - Hatalmas vörös-arany lángoló aura, villámok, képernyőrázkódás!
  - 35%-kal megnövekedett mozgási sebesség.
  - Dupla tűzgolyó támadások és földrengést okozó, talajon végigfutó sokkhullámok!
- **Magyar Beszédrendszer:** Képregényes szövegbuborékok és szintetizált beszédhang a boss feje felett a harci helyzetekre reagálva:
  - *„Na, készen állsz a vereségre?”*
  - *„Ez fájt, igaz?”*
  - *„HAHA! Lassan legyőzlek!”*
  - *„NINCS MENEKVÉS!”*
  - *„Ennyire félsz tőlem?”*
  - *„Ez még nem a végem!”*
  - *„MOST MEGMUTATOM AZ IGAZI ERŐMET!”*
  - *„NEEE! EZ NEM LEHET!”*
- **3 Másodperces Vereség:** 0 HP-nál azonnal leállnak a támadásai, teljesen vörössé válik, a földre zuhan csillagokkal, pontosan 3 másodpercig fekve marad, majd szétrobban és megnyílik a célív!

### 7. Hangbeállítások & Két Különböző Háttérzene
- **Normál pálya:** Kellemes, laza, chilles kalandzene.
- **Erik Boss Fight:** Intenzív, epikus harci ritmusok, amely BOOST módban még gyorsabbá és vadabbá válik!
- **Hangbeállítási menü (⚙️):** Zene és SFX hangerőszabályzó csúszkák, valamint ki/be kapcsolók.
