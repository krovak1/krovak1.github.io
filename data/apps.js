window.SITE = {"owner": "krovak1", "author": "Marek Chromý", "site_title": "Marek Chromý – aplikace", "contact_email": "marekchromy@seznam.cz", "categories": {"media": "Multimédia", "cloud": "Cloud a synchronizace", "system": "Systém a zdraví", "work": "Práce a firma", "games": "Hry", "education": "Výuka"}, "donate": {"account": "1945649073/0800", "bank": "Česká spořitelna", "iban": "CZ2408000000001945649073", "bic": "GIBACZPX", "message": "Podpora aplikací", "qr": "assets/qr-platba.svg"}, "promos": [{"app": "mloci", "title": "Mloci", "genre": "Strategie v reálném čase", "text": "Hlídka na Tana Mase už tři dny mlčí. Vyber si jeden ze tří národů a rozhodni, komu bude patřit pobřeží.", "image": "mloci/foto/priliv.webp", "accent": "#f5cb91"}, {"app": "lomnice", "title": "Lomnice 3D", "genre": "Detektivní RPG", "text": "Projeď se po Lomnici u Tišnova, vyslechni svědky a poskládej stopy. Po službě si můžeš zahrát fotbal nebo vzít směnu v JZD.", "image": "assets/shots/lomnice-jzd.webp", "accent": "#a8edbe"}, {"app": "mujdoom", "title": "MujDoom: Invaze", "genre": "Akční střílečka", "text": "Nad parkem se vznáší mateřská loď. Odraz vlny ufounů sám nebo pozvi kamarády do hry pomocí QR kódu.", "image": "assets/shots/mujdoom-2-new-desert.webp", "accent": "#ffb18a"}, {"app": "tiskanek", "title": "Tiskánek", "genre": "Android · Čtení a psaní", "text": "Vyber si jednu z 50 ilustrovaných pohádek. Poslouchej české předčítání, sleduj zvýrazněná slova a zkus si je přečíst sám.", "image": "assets/shots/tiskanek-3.webp", "accent": "#ffc09a", "format": "tablet"}, {"app": "matematikanek", "title": "Matematikánek", "genre": "Android · Matematika", "text": "Vydej se do Hor násobilky nebo si procvič zlomky. Na mapě tě čeká 116 témat od první až po devátou třídu.", "image": "assets/shots/matematikanek-1.webp", "accent": "#a4f3cd", "format": "tablet"}, {"app": "anglictinek", "title": "Angličtínek", "genre": "Android · Angličtina", "text": "S pandou Pip se naučíš první anglické pozdravy. Pak si vyzkoušej poslech, přečti si příběh nebo si zahraj jednu ze sedmi her.", "image": "assets/shots/anglictinek-0.webp", "accent": "#8adfff", "format": "phone"}, {"app": "vedanek", "title": "Vědánek", "genre": "Android · Věda a technika", "text": "Proč žárovka svítí a jak zapojit obvod? S Otou prozkoumej fyziku, chemii, elektroniku i elektrotechniku v krátkých lekcích.", "image": "assets/shots/vedanek-home.png", "accent": "#c9b5ff", "format": "phone"}], "generated": "2027-01-02T12:13"};
window.APPS = [
 {
  "id": "audioforge",
  "name": "AudioForge",
  "tagline": "Přehrávač hudby a rádií jako moderní Winamp – karta Domů s Daily Mixy, knihovna, texty, Auto DJ a DJ pult. Pro Linux, Windows i Android.",
  "category": "media",
  "platforms": [
   "linux",
   "windows",
   "android"
  ],
  "color": "#14b8a6",
  "repos": [
   {
    "repo": "audioforge",
    "label": "Linux a Windows",
    "tag": "v1.8.2",
    "updated": "2026-12-27T07:38:12Z"
   },
   {
    "repo": "audioforge-android",
    "label": "Android",
    "tag": "v1.6.2",
    "updated": "2026-12-28T12:26:42Z"
   }
  ],
  "features": [
   "Karta Domů: Proud, šest Daily Mixů, oblíbené, náhodná alba a měsíční i roční Best of",
   "Společné s mobilem přes cloud: playlisty, oblíbené, historie, nastavení, pokračování v poslechu a obnova po přeinstalaci",
   "MP3, FLAC, OGG, Opus, M4A, WAV… bez mezery mezi skladbami, prolínání, ReplayGain",
   "Knihovna podle ID3, editor značek a rozpoznání hudby podle zvuku",
   "Rádia z celého světa a nahrávání rádia do MP3 rozdělené na skladby",
   "Texty skladeb běžící s hudbou",
   "Auto DJ (tempo, tónina, výměna basů) a DJ pult se scratchem",
   "Ekvalizér, vizualizace, skiny i původní skiny Winampu .wsz",
   "Android: pCloud, OneDrive, WebDAV, offline stahování, widgety a auto"
  ],
  "tech": [
   "Python",
   "PyQt6",
   "ffmpeg",
   "Kotlin (Android)"
  ],
  "pdf": {
   "repo": "audioforge",
   "path": "docs/AudioForge-prirucka.pdf"
  },
  "iconPath": "assets/icons/audioforge.svg",
  "icon2Path": "",
  "pdfPath": "assets/docs/audioforge-prirucka.pdf",
  "shots": [
   {
    "src": "assets/shots/audioforge-0.webp",
    "caption": "Domů – náhodné album, playlist a řady"
   },
   {
    "src": "assets/shots/audioforge-1.webp",
    "caption": "Playlist a přehrávač"
   },
   {
    "src": "assets/shots/audioforge-2.webp",
    "caption": "Knihovna podle interpretů a alb"
   },
   {
    "src": "assets/shots/audioforge-3.webp",
    "caption": "Rádia z celého světa"
   },
   {
    "src": "assets/shots/audioforge-4.webp",
    "caption": "Texty běžící s hudbou"
   },
   {
    "src": "assets/shots/audioforge-5.webp",
    "caption": "DJ pult"
   }
  ],
  "updated": "2026-12-28T12:26:42Z",
  "manual": "manual/audioforge.html"
 },
 {
  "id": "linamp",
  "name": "LinAmp",
  "tagline": "Testovací hudební přehrávač založený na Qmmp – vývoj je ukončený, nové verze už nevyjdou.",
  "category": "media",
  "platforms": [
   "linux",
   "windows"
  ],
  "color": "#1bada0",
  "repos": [
   {
    "repo": "LinAmp",
    "label": "Linux a Windows",
    "tag": "v2.0.0",
    "updated": "2026-12-23T06:30:15Z"
   }
  ],
  "features": [
   "Vývoj ukončen – šlo o testovací projekt, doporučuji AudioForge",
   "Knihovna médií s hledáním a chytrými výběry",
   "Česká a chorvatská internetová rádia",
   "Vzhledy Midnight a Mušle, klasické skiny Winampu",
   "Integrace s Dolphinem a podpora Last.fm"
  ],
  "tech": [
   "C++",
   "Qt 6",
   "Qmmp"
  ],
  "iconPath": "assets/icons/linamp.png",
  "icon2Path": "",
  "shots": [
   {
    "src": "assets/shots/linamp-0.webp",
    "caption": "Vzhled Midnight"
   },
   {
    "src": "assets/shots/linamp-1.webp",
    "caption": "Vzhled Mušle"
   },
   {
    "src": "assets/shots/linamp-2.webp",
    "caption": "Knihovna médií"
   }
  ],
  "updated": "2026-12-23T06:30:15Z",
  "manual": "manual/linamp.html"
 },
 {
  "id": "tagforge",
  "name": "TagForge",
  "tagline": "Rozpozná hudbu podle zvuku i textu a opraví ID3 tagy – interpreta, název, album, obal. Nic nezapíše bez potvrzení a každou opravu jde vrátit.",
  "category": "media",
  "platforms": [
   "linux",
   "windows"
  ],
  "color": "#14b8a6",
  "repos": [
   {
    "repo": "tagforce",
    "label": "Linux a Windows",
    "tag": "v1.1.0",
    "updated": "2026-12-27T06:45:58Z"
   }
  ],
  "features": [
   "Rozpoznání podle zvuku (AcoustID) – i u souborů „No Title / No Artist“",
   "Hledání podle textu v MusicBrainz a Deezeru, i s překlepy a prohozeným pořadím",
   "Oprava rozbité češtiny a odstranění „Official Video“ a reklam webů",
   "Změny barevně v tabulce, filtry Rozpoznané / Ke kontrole / Nenalezené",
   "Doplnění obalu, přejmenování souborů, jen doplnit chybějící",
   "Vrácení opravy i po restartu, nabídka v Dolphinu a Průzkumníku"
  ],
  "tech": [
   "Python",
   "PyQt6",
   "mutagen",
   "Chromaprint"
  ],
  "pdf": {
   "repo": "tagforce",
   "path": "docs/TagForge-prirucka.pdf"
  },
  "iconPath": "assets/icons/tagforge.svg",
  "icon2Path": "",
  "pdfPath": "assets/docs/tagforge-prirucka.pdf",
  "shots": [
   {
    "src": "assets/shots/tagforge-0.webp",
    "caption": "Návrhy oprav v tabulce"
   },
   {
    "src": "assets/shots/tagforge-1.webp",
    "caption": "Prázdné okno – přetáhni hudbu"
   }
  ],
  "updated": "2026-12-27T06:45:58Z",
  "manual": "manual/tagforge.html"
 },
 {
  "id": "newsforge",
  "name": "NewsForge",
  "tagline": "České a slovenské zprávy, sport a počasí s radarem na jednom místě – 93 zdrojů s hodnocením, bez reklam a sledování, společné s mobilem.",
  "category": "media",
  "platforms": [
   "linux",
   "windows",
   "android"
  ],
  "color": "#0ea5e9",
  "repos": [
   {
    "repo": "newsforge",
    "label": "Linux, Windows a Android",
    "tag": "v1.4.1",
    "updated": "2026-12-28T12:25:49Z"
   }
  ],
  "features": [
   "93 českých a slovenských zdrojů, vlastní podle adresy webu nebo RSS",
   "Stejné zprávy z různých médií v jedné kartě – kdo o tom píše",
   "Domů se svátkem, počasím, kurzy ČNB, výběrem Pro vás a zprávami z okolí",
   "Počasí: radar a výstrahy ČHMÚ, srovnání pěti předpovědí, vítr, ovzduší, pyl",
   "Hvězdičky zdrojů podle MediaRatingu NFNZ, filtry, skrytá slova, uložené zprávy",
   "Společné s mobilem přes OneDrive / pCloud, na Androidu 22 widgetů",
   "Finance: kurzy, burza, zprávy o firmách a jejich výsledky"
  ],
  "tech": [
   "Python",
   "PyQt6",
   "Kotlin",
   "Android"
  ],
  "pdf": {
   "repo": "newsforge",
   "path": "docs/NewsForge-prirucka.pdf"
  },
  "iconPath": "assets/icons/newsforge.svg",
  "icon2Path": "",
  "pdfPath": "assets/docs/newsforge-prirucka.pdf",
  "shots": [
   {
    "src": "assets/shots/newsforge-0.webp",
    "caption": "Domů – hlavní zprávy dne"
   },
   {
    "src": "assets/shots/newsforge-1.webp",
    "caption": "Počasí s výstrahami a grafem po hodinách"
   },
   {
    "src": "assets/shots/newsforge-2.webp",
    "caption": "Zdroje s hvězdičkami"
   },
   {
    "src": "assets/shots/newsforge-3.webp",
    "caption": "Widgety se zprávami na Androidu"
   },
   {
    "src": "assets/shots/newsforge-4.webp",
    "caption": "Widgety s počasím"
   }
  ],
  "updated": "2026-12-28T12:25:49Z",
  "manual": "manual/newsforge.html"
 },
 {
  "id": "tvwatch",
  "name": "TV Watch",
  "tagline": "IPTV přehrávač s programem, nahráváním a ovládáním z mobilu.",
  "category": "media",
  "platforms": [
   "linux",
   "windows",
   "android"
  ],
  "color": "#ff5a5f",
  "repos": [
   {
    "repo": "tvwatch-desktop",
    "label": "Desktop (Linux, Windows)",
    "tag": "v6.1",
    "updated": "2026-12-27T22:10:26Z"
   },
   {
    "repo": "tvwatch-android",
    "label": "Android, Android TV",
    "tag": "v6.1.1",
    "updated": "2026-12-28T12:26:05Z"
   }
  ],
  "features": [
   "Domů s řadami jako Právě běží, Večer v televizi nebo Pro děti",
   "Synchronizace oblíbených a nahrávek přes pCloud nebo OneDrive, nahrávací server",
   "Tisíce volných kanálů (Free-TV, iptv-org) i vlastní M3U playlisty",
   "Program (EPG) jako časová osa, hledání pořadů, nahrání celé série",
   "Nahrávání s GPU (VAAPI, NVENC, AMF, QSV), H.265/H.264, plánovač",
   "Automatická kontrola funkčnosti kanálů, filtry, oblíbené, vlastní seznamy",
   "Mobil jako dálkový ovladač PC a přehrávání na TV přes DLNA",
   "Android TV – ovládání dálkovým ovladačem"
  ],
  "tech": [
   "Python",
   "PyQt6",
   "Kotlin",
   "Jetpack Compose",
   "ExoPlayer",
   "ffmpeg"
  ],
  "pdf": {
   "repo": "tvwatch-desktop",
   "path": "docs/TV-Watch-prirucka.pdf"
  },
  "iconPath": "assets/icons/tvwatch.png",
  "icon2Path": "",
  "pdfPath": "assets/docs/tvwatch-prirucka.pdf",
  "shots": [],
  "updated": "2026-12-28T12:26:05Z",
  "manual": "manual/tvwatch.html"
 },
 {
  "id": "kinosal",
  "name": "Kinosál",
  "tagline": "Domácí kino ve stylu Infuse – filmy a seriály z NASu s plakáty, popisy a herci. PC i Android.",
  "category": "media",
  "platforms": [
   "linux",
   "windows",
   "android"
  ],
  "color": "#ff8a1f",
  "repos": [
   {
    "repo": "kinosal",
    "label": "Desktop (Linux, Windows)",
    "tag": "v2.7.5",
    "updated": "2026-12-26T11:46:12Z"
   },
   {
    "repo": "kinosal-android",
    "label": "Android, Android TV",
    "tag": "v2.6.4",
    "updated": "2026-12-28T12:26:12Z"
   }
  ],
  "features": [
   "Filmy a seriály ze Samba serveru (NAS, sdílená složka ve Windows)",
   "Sám rozpozná tituly a stáhne plakáty, popisy, herce a názvy dílů z TMDB",
   "Další díl s odpočtem, přeskočení úvodu, paměť zvuku a titulků",
   "Přehrát v televizi (DLNA, Chromecast), titulky z OpenSubtitles, kolekce",
   "Domů: Pokračovat ve sledování, Další díly, Nově přidané",
   "Přehrávač přímo v okně – MKV, HEVC, 4K, HDR, DTS, titulky, mini přehrávač",
   "Řazení, filtry (nezhlédnuté, rozkoukané), stránka herce, oprava a úprava metadat",
   "Android: hledání serverů v síti, Chromecast, obraz v obraze, stahování do telefonu",
   "Mimo domov: film se přes pCloud nebo OneDrive přehraje i na cestách, počítač doma ho nahraje sám",
   "Společná data pro PC i Android (na NASu nebo v cloudu): rozkoukané, knihovna, plakáty, nastavení, obnova po přeinstalaci",
   "Motivy Tmavý / Světlý / Mušle, nastavitelná Domů, plakáty i seznam"
  ],
  "tech": [
   "Python",
   "PyQt6",
   "libmpv",
   "Kotlin",
   "Jetpack Compose",
   "LibVLC",
   "TMDB"
  ],
  "pdf": {
   "repo": "kinosal",
   "path": "docs/Kinosal-prirucka.pdf"
  },
  "iconPath": "assets/icons/kinosal.svg",
  "icon2Path": "",
  "pdfPath": "assets/docs/kinosal-prirucka.pdf",
  "shots": [],
  "updated": "2026-12-28T12:26:12Z",
  "manual": "manual/kinosal.html"
 },
 {
  "id": "mediaforge",
  "name": "MediaForge",
  "tagline": "Převod videa a zvuku s GPU akcelerací, titulky a ID3 tagy v jednom.",
  "category": "media",
  "platforms": [
   "linux",
   "windows"
  ],
  "color": "#f59e0b",
  "repos": [
   {
    "repo": "mediaforge",
    "label": "Linux, Windows",
    "tag": "v2.5.2",
    "updated": "2026-12-25T13:06:30Z"
   }
  ],
  "features": [
   "Video converter s GPU akcelerací (VAAPI, NVENC, AMF), audio stopy u každého videa zvlášť",
   "Vypalování titulků do videa s náhledem 720p / 1080p / 4K",
   "Audio converter pro soubory i celé složky, profily a doplnění ID3 tagů",
   "MKV titulky: vytažení, přibalení a odebrání stop",
   "Překlad titulků: Gemini AI, DeepL, Microsoft, Ollama, Google – s pamětí překladů",
   "Ořez (vystřihnout reklamy) a spojení klipů bez ztráty kvality",
   "Motivy Tmavý, Světlý, Mušle, Retro 97, Jantar, Neon; přetažení souborů do okna",
   "Windows verze má ffmpeg přibalený – nic se nestahuje"
  ],
  "tech": [
   "Python",
   "PyQt6",
   "ffmpeg"
  ],
  "pdf": {
   "repo": "mediaforge",
   "path": "docs/MediaForge-prirucka.pdf"
  },
  "iconPath": "assets/icons/mediaforge.png",
  "icon2Path": "",
  "pdfPath": "assets/docs/mediaforge-prirucka.pdf",
  "shots": [
   {
    "src": "assets/shots/mediaforge-0.webp",
    "caption": "Video – převod s GPU"
   },
   {
    "src": "assets/shots/mediaforge-1.webp",
    "caption": "Vypálení titulků s náhledem"
   },
   {
    "src": "assets/shots/mediaforge-2.webp",
    "caption": "Audio – soubory i celé složky"
   },
   {
    "src": "assets/shots/mediaforge-3.webp",
    "caption": "MKV titulky"
   },
   {
    "src": "assets/shots/mediaforge-4.webp",
    "caption": "Překlad titulků přes AI"
   },
   {
    "src": "assets/shots/mediaforge-5.webp",
    "caption": "Ořez a spojení"
   }
  ],
  "updated": "2026-12-25T13:06:30Z",
  "manual": "manual/mediaforge.html"
 },
 {
  "id": "fototisk",
  "name": "FotoTisk",
  "tagline": "Tisk fotek jako ve Windows – označ fotky, pravé tlačítko, Vytisknout fotky. 10×15, pasové fotky i PDF.",
  "category": "media",
  "platforms": [
   "linux",
   "windows"
  ],
  "color": "#4f8ef0",
  "repos": [
   {
    "repo": "fototisk",
    "label": "Linux, Windows",
    "tag": "v1.3.0",
    "updated": "2026-12-20T16:06:22Z"
   }
  ],
  "features": [
   "Rozvržení 10×15, 13×18, 15×21, 9×13, peněženka, pasové fotky 3,5×4,5, 2–20 na stránku, kontaktní list",
   "Automaticky spočítá, kolik fotek se vejde na papír",
   "Tisk na jakoukoli tiskárnu nebo uložení do PDF (150/300/600 DPI)",
   "Papír A4, A5, A3, Letter i fotopapíry; ořez, otáčení, okraje, popisky, vodítka pro stříhání",
   "Živý náhled se stránkováním, pořadí fotek přetažením",
   "Položka „Vytisknout fotky…“ v pravém tlačítku (Dolphin, Nautilus, Nemo, Caja, Průzkumník)"
  ],
  "tech": [
   "Python",
   "PyQt6",
   "CUPS",
   "NSIS"
  ],
  "pdf": {
   "repo": "fototisk",
   "path": "docs/FotoTisk-prirucka.pdf"
  },
  "iconPath": "assets/icons/fototisk.svg",
  "icon2Path": "",
  "pdfPath": "assets/docs/fototisk-prirucka.pdf",
  "shots": [],
  "updated": "2026-12-20T16:06:22Z",
  "manual": "manual/fototisk.html"
 },
 {
  "id": "mrviewer",
  "name": "MR Viewer",
  "tagline": "Prohlížeč lékařských snímků (MR, CT, DICOM) pro lékaře i laiky – otevře CD z nemocnice a ukáže řez po řezu.",
  "category": "media",
  "platforms": [
   "linux",
   "windows"
  ],
  "color": "#0ea5e9",
  "repos": [
   {
    "repo": "mrviewer",
    "label": "Linux, Windows",
    "tag": "v1.3.0",
    "updated": "2026-12-14T09:15:17Z"
   }
  ],
  "features": [
   "DICOM (GE, Siemens, Philips), NIfTI, NRRD, MetaImage, MINC a obrázky",
   "Režim pro lékaře i zjednodušený režim pro laiky",
   "Listování, zoom, jas a kontrast myší",
   "Roviny axiální, koronální a sagitální u 3D objemů",
   "Export do PNG a PDF s anonymizací",
   "Pouze pro prohlížení, ne pro diagnostiku"
  ],
  "tech": [
   "Python",
   "PyQt6",
   "pydicom",
   "nibabel"
  ],
  "pdf": {
   "repo": "mrviewer",
   "path": "docs/MR-Viewer-prirucka.pdf"
  },
  "iconPath": "assets/icons/mrviewer.svg",
  "icon2Path": "",
  "pdfPath": "assets/docs/mrviewer-prirucka.pdf",
  "shots": [],
  "updated": "2026-12-14T09:15:17Z",
  "manual": "manual/mrviewer.html"
 },
 {
  "id": "casovaosa",
  "name": "Časová osa",
  "tagline": "Kde jsem byl den po dni – historie polohy na mapě OpenStreetMap s vlastními fotkami, statistikami a vzpomínkami. Bez služeb Google, pro PC i Android.",
  "category": "media",
  "platforms": [
   "linux",
   "windows",
   "android"
  ],
  "color": "#14b8a6",
  "repos": [
   {
    "repo": "casovaosa",
    "label": "Linux a Windows",
    "tag": "v1.2.2",
    "updated": "2026-12-26T09:34:33Z"
   },
   {
    "repo": "casovaosa-android",
    "label": "Android",
    "tag": "v1.2.3",
    "updated": "2026-12-28T12:23:34Z"
   }
  ],
  "features": [
   "Telefon zapisuje polohu sám – pobyty, cesty i dopravu, úsporně na baterii",
   "Načte export Časové osy Google (Timeline.json), Takeout i GPX – bez zdvojení",
   "Den po dni: kalendář, trasa podle dopravy, přehrání dne, fotky na trase, export GPX",
   "Rok po roku přehraný na mapě, místa s historií návštěv",
   "Fotky z OneDrivu, pCloudu, telefonu nebo složky v počítači",
   "Statistiky: kilometry, doprava, čas doma a v práci, rekordy",
   "Domů: tento den v historii, vzpomínky a zajímavosti",
   "Jedna databáze v tvém cloudu (OneDrive, pCloud, WebDAV) pro PC i telefon"
  ],
  "tech": [
   "Python",
   "PyQt6 WebEngine",
   "Leaflet",
   "Java (Android)"
  ],
  "pdf": {
   "repo": "casovaosa",
   "path": "docs/CasovaOsa-prirucka.pdf"
  },
  "iconPath": "assets/icons/casovaosa.svg",
  "icon2Path": "",
  "pdfPath": "assets/docs/casovaosa-prirucka.pdf",
  "shots": [
   {
    "src": "assets/shots/casovaosa-0.webp",
    "caption": "Domů – tento den v historii a vzpomínky"
   },
   {
    "src": "assets/shots/casovaosa-1.webp",
    "caption": "Den po dni – trasa a přehrávání dne"
   },
   {
    "src": "assets/shots/casovaosa-2.webp",
    "caption": "Rok po roku"
   },
   {
    "src": "assets/shots/casovaosa-3.webp",
    "caption": "Místa"
   },
   {
    "src": "assets/shots/casovaosa-4.webp",
    "caption": "Fotky na mapě"
   },
   {
    "src": "assets/shots/casovaosa-5.webp",
    "caption": "Statistiky"
   },
   {
    "src": "assets/shots/casovaosa-6.webp",
    "caption": "Cloud – společná databáze"
   },
   {
    "src": "assets/shots/casovaosa-7.webp",
    "caption": "Nastavení"
   }
  ],
  "updated": "2026-12-28T12:23:34Z",
  "manual": "manual/casovaosa.html"
 },
 {
  "id": "stahovac",
  "name": "Stahovač",
  "tagline": "Univerzální stahovač ve stylu JDownloaderu – videa z iVysílání, iPrimy a 1800+ webů, soubory, hostingy i torrenty.",
  "category": "media",
  "platforms": [
   "linux",
   "windows"
  ],
  "color": "#4f8cff",
  "repos": [
   {
    "repo": "stahovac",
    "label": "Linux, Windows",
    "tag": "v3.9.2",
    "updated": "2026-12-24T11:12:28Z"
   }
  ],
  "features": [
   "Videa z České televize, iPrimy, STVR a 1800+ dalších webů – kvalita, CZ/SK dabing, titulky, celé seriály",
   "Rychlé stahování souborů s navazováním (aria2c)",
   "Torrenty přes libtorrent: magnety s DHT/PEX, navazování, seedování do poměru i u privátních trackerů",
   "Hostingy: Webshare, Google Drive, Dropbox, OneDrive, pCloud, MediaFire, Mega",
   "Moje úložiště: soubory i celé složky z cloudů a ze síťového disku",
   "Fronta jako karty s filtry a grafem rychlosti, sledování schránky i na pozadí",
   "Rozbalení archivů po stažení, tmavý i světlý motiv"
  ],
  "tech": [
   "Python",
   "PyQt6",
   "yt-dlp",
   "aria2",
   "rclone",
   "ffmpeg"
  ],
  "pdf": {
   "repo": "stahovac",
   "path": "docs/Stahovac-prirucka.pdf"
  },
  "iconPath": "assets/icons/stahovac.png",
  "icon2Path": "",
  "pdfPath": "assets/docs/stahovac-prirucka.pdf",
  "shots": [],
  "updated": "2026-12-24T11:12:28Z",
  "manual": "manual/stahovac.html"
 },
 {
  "id": "onedrive-klient",
  "name": "OneDrive Klient",
  "tagline": "Synchronizace s OneDrivem na Linuxu a Windows. Na Androidu můžeš spravovat soubory, prohlížet fotky a zapnout automatické zálohování.",
  "category": "cloud",
  "platforms": [
   "linux",
   "windows",
   "android"
  ],
  "color": "#3b82f6",
  "repos": [
   {
    "repo": "onedrive-pcloud-klient",
    "label": "Linux, Windows",
    "match": "^onedrive-klient",
    "tag": "v4.1.6",
    "updated": "2026-12-03T22:14:25Z"
   },
   {
    "repo": "onedrive-android",
    "label": "Android",
    "tag": "v1.0.3",
    "updated": "2027-01-01T10:46:33Z"
   }
  ],
  "features": [
   "Obousměrná synchronizace bez externího enginu (Microsoft Graph)",
   "Řešení konfliktů – porovnání vedle sebe, sloučení textových verzí",
   "Ochrana proti hromadnému mazání, selektivní synchronizace složek",
   "Paralelní přenosy, omezení rychlosti, rozpoznání přesunů",
   "Overlay ikony stavu a „Sdílený odkaz“ v Dolphinu i Průzkumníku Windows",
   "Historie s exportem do CSV, logy, tmavý i světlý motiv",
   "Android – správce souborů, galerie a automatické zálohování"
  ],
  "tech": [
   "Python",
   "PyQt6",
   "C++ (KDE Frameworks 6)",
   "OAuth2 PKCE"
  ],
  "pdf": {
   "repo": "onedrive-pcloud-klient",
   "path": "docs/OneDrive-Klient-prirucka.pdf"
  },
  "iconPath": "assets/icons/onedrive-klient.png",
  "icon2Path": "",
  "pdfPath": "assets/docs/onedrive-klient-prirucka.pdf",
  "shots": [],
  "updated": "2027-01-01T10:46:33Z",
  "manual": "manual/onedrive-klient.html"
 },
 {
  "id": "pcloud-klient",
  "name": "pCloud Klient",
  "tagline": "Synchronizace s pCloudem na Linuxu a Windows. Na Androidu můžeš spravovat soubory, prohlížet fotky a zapnout automatické zálohování.",
  "category": "cloud",
  "platforms": [
   "linux",
   "windows",
   "android"
  ],
  "color": "#f59e0b",
  "repos": [
   {
    "repo": "onedrive-pcloud-klient",
    "label": "Linux, Windows",
    "match": "^pcloud-klient",
    "tag": "v4.1.6",
    "updated": "2026-12-03T22:14:25Z"
   },
   {
    "repo": "pcloud-android",
    "label": "Android",
    "tag": "v1.0.3",
    "updated": "2027-01-01T10:46:38Z"
   }
  ],
  "features": [
   "Obousměrná synchronizace bez externího enginu (pCloud API), přihlášení i s dvoufázovým ověřením",
   "Řešení konfliktů – porovnání vedle sebe, sloučení textových verzí",
   "Ochrana proti hromadnému mazání, selektivní synchronizace složek",
   "Paralelní přenosy, omezení rychlosti, rozpoznání přesunů",
   "Overlay ikony stavu a „Sdílený odkaz“ v Dolphinu i Průzkumníku Windows",
   "Historie s exportem do CSV, logy, tmavý i světlý motiv",
   "Android – správce souborů, galerie a automatické zálohování"
  ],
  "tech": [
   "Python",
   "PyQt6",
   "C++ (KDE Frameworks 6)"
  ],
  "pdf": {
   "repo": "onedrive-pcloud-klient",
   "path": "docs/pCloud-Klient-prirucka.pdf"
  },
  "iconPath": "assets/icons/pcloud-klient.png",
  "icon2Path": "",
  "pdfPath": "assets/docs/pcloud-klient-prirucka.pdf",
  "shots": [],
  "updated": "2027-01-01T10:46:38Z",
  "manual": "manual/pcloud-klient.html"
 },
 {
  "id": "gdrive",
  "name": "GDrive Klient",
  "tagline": "Český klient Disku Google pro Linux, Windows a Android: synchronizace, správa souborů, galerie a zálohování.",
  "category": "cloud",
  "platforms": [
   "linux",
   "windows",
   "android"
  ],
  "color": "#1a73e8",
  "repos": [
   {
    "repo": "gdrive",
    "label": "Linux, Windows a Android",
    "tag": "v1.0.0",
    "updated": "2027-01-01T15:45:47Z"
   }
  ],
  "features": [
   "Obousměrná synchronizace složky Můj disk na počítači",
   "Android: správce souborů, galerie, offline kopie a záloha fotek",
   "Sdílení souborů odkazem",
   "Přihlášení v prohlížeči, údaje zůstávají v zařízení"
  ],
  "tech": [
   "Python",
   "PyQt6",
   "Android"
  ],
  "website": "/gdrive/",
  "websiteLabel": "O aplikaci a soukromí",
  "pdf": {
   "repo": "gdrive",
   "path": "docs/GDrive-Klient-prirucka.pdf"
  },
  "iconPath": "assets/icons/gdrive.svg",
  "icon2Path": "",
  "pdfPath": "assets/docs/gdrive-prirucka.pdf",
  "shots": [
   {
    "src": "assets/shots/gdrive-0.webp",
    "caption": "Přihlášení"
   }
  ],
  "updated": "2027-01-01T15:45:47Z",
  "manual": "manual/gdrive.html"
 },
 {
  "id": "rclone-klient",
  "name": "RClone Klient",
  "tagline": "Grafická nadstavba nad rclone – pCloud, Google Drive, Dropbox, MEGA a desítky dalších.",
  "category": "cloud",
  "platforms": [
   "linux",
   "windows"
  ],
  "color": "#10b981",
  "repos": [
   {
    "repo": "rclone-klient",
    "label": "Linux, Windows",
    "tag": "v1.2.2",
    "updated": "2026-12-02T16:44:47Z"
   }
  ],
  "features": [
   "Průvodce účty – dlaždice oblíbených služeb + všechny služby rclone",
   "Režimy: obousměrná sync, jen stahovat, jen nahrávat, záloha, připojit jako disk",
   "Volba vítěze konfliktu, poražená verze se nikdy nesmaže",
   "Výběr složek, vyloučené vzory, pozastavení na 2/8/24 h",
   "Integrace do Dolphinu a Průzkumníka Windows",
   "rclone si umí stáhnout a aktualizovat sám (ověření SHA256)"
  ],
  "tech": [
   "Python",
   "PyQt6",
   "rclone"
  ],
  "pdf": {
   "repo": "rclone-klient",
   "path": "docs/RClone-Klient-prirucka.pdf"
  },
  "iconPath": "assets/icons/rclone-klient.png",
  "icon2Path": "",
  "pdfPath": "assets/docs/rclone-klient-prirucka.pdf",
  "shots": [
   {
    "src": "assets/shots/rclone-klient-0.png",
    "caption": "Přehled"
   },
   {
    "src": "assets/shots/rclone-klient-1.png",
    "caption": "Nastavení složky"
   }
  ],
  "updated": "2026-12-02T16:44:47Z",
  "manual": "manual/rclone-klient.html"
 },
 {
  "id": "linuxstore",
  "name": "Linux Store / WinStore",
  "tagline": "Jeden obchod pro Flatpak, Snap, AppImage, RPM/DEB i webové aplikace. Pro Windows přes winget a Chocolatey.",
  "category": "system",
  "platforms": [
   "linux",
   "windows"
  ],
  "color": "#5aa2ff",
  "repos": [
   {
    "repo": "linuxstore",
    "label": "Linux Store + WinStore",
    "tag": "v2.0.1",
    "updated": "2026-12-20T16:29:27Z"
   }
  ],
  "features": [
   "Flatpak, systémové balíčky, Snap, AppImage (~1500) a webové aplikace v jednom katalogu",
   "Doporučené must-have aplikace a řazení podle oblíbenosti napříč zdroji",
   "GitHub jako zdroj aplikací – všechny aplikace krovak1 i další repozitáře s instalací a aktualizacemi",
   "Fedora, Atomic, openSUSE, Debian/Ubuntu/Mint, Arch + AUR",
   "Hromadná instalace a aktualizace jedním zadáním hesla",
   "Slučování duplicit – jedna karta, volba zdroje v detailu",
   "Odinstalace všech aplikací z nabídky s náhledem závislostí",
   "Instalace ze souboru dvojklikem (.rpm, .deb, .flatpak, .snap…)",
   "WinStore pro Windows 10/11: winget + Chocolatey, .msi/.exe/.msix"
  ],
  "tech": [
   "Python",
   "PyQt6",
   "AppStream",
   "winget",
   "Chocolatey"
  ],
  "pdf": {
   "repo": "linuxstore",
   "path": "docs/Linux-Store-prirucka.pdf"
  },
  "iconPath": "assets/icons/linuxstore.svg",
  "icon2Path": "",
  "pdfPath": "assets/docs/linuxstore-prirucka.pdf",
  "shots": [],
  "updated": "2026-12-20T16:29:27Z",
  "manual": "manual/linuxstore.html"
 },
 {
  "id": "appforge",
  "name": "AppForge",
  "tagline": "Vlastní obchod pro Android: instaluje aplikace z GitHubu, hlídá aktualizace a sám najde nové.",
  "category": "system",
  "platforms": [
   "android"
  ],
  "color": "#14b8a6",
  "repos": [
   {
    "repo": "android-obchod",
    "label": "Android 8 a novější",
    "tag": "v1.1.1",
    "updated": "2026-12-28T12:23:50Z"
   }
  ],
  "features": [
   "Všechny moje Android aplikace na jednom místě, nové přibývají samy",
   "Aktualizace jedním klepnutím, všechny najednou nebo samy přes Wi-Fi",
   "Další GitHub účty a repozitáře, volitelně F-Droid a IzzyOnDroid",
   "Před instalací kontroluje otisk souboru, podpis a místo v telefonu",
   "Hodnocení, hledání, řazení a šest motivů",
   "Sám se aktualizuje"
  ],
  "tech": [
   "Java",
   "Android"
  ],
  "iconPath": "assets/icons/appforge.svg",
  "icon2Path": "",
  "shots": [],
  "updated": "2026-12-28T12:23:50Z",
  "manual": "manual/appforge.html"
 },
 {
  "id": "healthforge",
  "name": "HealthForge",
  "tagline": "Kroky, spánek, cvičení i čas u obrazovky na jednom místě. Sestav si vlastní přehled a vyber si z 26 widgetů.",
  "category": "system",
  "platforms": [
   "android"
  ],
  "color": "#0cbba1",
  "features": [
   "Propojení s Health Connect na podporovaných zařízeních",
   "Denní kruhy pro kroky, svižný pohyb a aktivní hodiny",
   "Vlastní pořadí karet na třech obrazovkách",
   "Digitální rovnováha, časové limity a přestávky",
   "Deset druhů cvičení a záznam trasy přes GPS",
   "26 widgetů na plochu"
  ],
  "tech": [
   "Android",
   "Health Connect"
  ],
  "repos": [
   {
    "repo": "healthforge",
    "label": "Android 8 a novější",
    "tag": "v1.2.0",
    "updated": "2026-12-31T12:46:44Z"
   }
  ],
  "pdf": {
   "repo": "healthforge",
   "path": "docs/HealthForge-prirucka.pdf"
  },
  "iconPath": "assets/icons/healthforge.svg",
  "icon2Path": "",
  "pdfPath": "assets/docs/healthforge-prirucka.pdf",
  "shots": [
   {
    "src": "assets/shots/healthforge-obrazovky.png",
    "caption": "Přehledy v aplikaci"
   },
   {
    "src": "assets/shots/healthforge-widgety-tmavy.png",
    "caption": "Tmavý motiv widgetů"
   },
   {
    "src": "assets/shots/healthforge-widgety-motiv.png",
    "caption": "Motiv Mušle"
   }
  ],
  "updated": "2026-12-31T12:46:44Z",
  "manual": "manual/healthforge.html"
 },
 {
  "id": "widgetforge",
  "name": "WidgetForge",
  "tagline": "WidgetForge vznikl jako testovací aplikace. Vývoj je ukončen. Poslední verze 2.4 zůstává ke stažení.",
  "category": "system",
  "platforms": [
   "android"
  ],
  "color": "#4899ef",
  "features": [
   "21 sestav widgetů pro zdraví a využití telefonu",
   "Vlastní kombinace dvou až osmi údajů",
   "Čas u obrazovky, odemčení a přehled aplikací",
   "Změna velikosti, obsahu a motivu přímo na ploše"
  ],
  "tech": [
   "Android",
   "Health Connect"
  ],
  "repos": [
   {
    "repo": "WidgetForge",
    "label": "Android 14 a novější",
    "tag": "v2.4",
    "updated": "2026-12-30T13:54:32Z"
   }
  ],
  "related": "healthforge",
  "iconPath": "assets/icons/widgetforge.svg",
  "icon2Path": "",
  "shots": [],
  "updated": "2026-12-30T13:54:32Z",
  "manual": "manual/widgetforge.html"
 },
 {
  "id": "netpanel",
  "name": "NetPanel",
  "tagline": "Ovládací panel sítě pro Linux – NAS, Samba, DLNA, Wi‑Fi a doplňkový software srozumitelně.",
  "category": "system",
  "platforms": [
   "linux"
  ],
  "color": "#8b5cf6",
  "repos": [
   {
    "repo": "netpanel",
    "label": "Linux",
    "tag": "v2.0.0",
    "updated": "2026-12-20T16:53:35Z"
   }
  ],
  "features": [
   "Průvodci: připojení složek z NASu, připojení disku, sdílení složky",
   "Stav sítě, Wi‑Fi, vlastní DNS, statistiky a zařízení v síti",
   "Samba klient i server, editor fstab",
   "DLNA server pro televize (minidlna)",
   "Jedním klikem RPM Fusion, Flathub, Steam, Mesa + VA‑API, ffmpeg, Wine",
   "Fedora, Debian/Ubuntu/Mint, Arch/Manjaro, openSUSE"
  ],
  "tech": [
   "Python",
   "PyQt6",
   "NetworkManager",
   "pkexec"
  ],
  "pdf": {
   "repo": "netpanel",
   "path": "docs/NetPanel-prirucka.pdf"
  },
  "iconPath": "assets/icons/netpanel.png",
  "icon2Path": "",
  "pdfPath": "assets/docs/netpanel-prirucka.pdf",
  "shots": [],
  "updated": "2026-12-20T16:53:35Z",
  "manual": "manual/netpanel.html"
 },
 {
  "id": "diskforge",
  "name": "DiskForge",
  "tagline": "Virtuální mechanika a vypalování disků – připoj ISO, vypal CD/DVD, převeď audio CD a DVD.",
  "category": "system",
  "platforms": [
   "linux",
   "windows"
  ],
  "color": "#06b6d4",
  "repos": [
   {
    "repo": "diskforge",
    "label": "Linux, Windows",
    "tag": "v2.3.6",
    "updated": "2026-12-27T10:00:40Z"
   }
  ],
  "features": [
   "Připojení ISO, IMG, BIN/CUE, MDF, NRG bez hesla správce",
   "Vytvoření obrazu z CD/DVD/BD, kopie disku i s jednou mechanikou",
   "Vypalování obrazů, datových disků s ověřením bajt po bajtu",
   "MP3 → Audio CD s CD-Text, Audio CD → MP3 s názvy skladeb",
   "MP4 → DVD Video, převod DVD do videa (H.264 nebo Xvid)",
   "Katalog obrazů, kontrolní součty, mazání RW disků"
  ],
  "tech": [
   "Python",
   "PyQt6",
   "udisks2",
   "xorriso",
   "ffmpeg"
  ],
  "pdf": {
   "repo": "diskforge",
   "path": "docs/DiskForge-prirucka.pdf"
  },
  "iconPath": "assets/icons/diskforge.svg",
  "icon2Path": "",
  "pdfPath": "assets/docs/diskforge-prirucka.pdf",
  "shots": [],
  "updated": "2026-12-27T10:00:40Z",
  "manual": "manual/diskforge.html"
 },
 {
  "id": "strazce",
  "name": "Strážce",
  "tagline": "Internet Security pro Linux: antivirus, firewall, bezpečné DNS, hlídání kamery a skóre zabezpečení. Jednoduše jako ESET.",
  "category": "system",
  "platforms": [
   "linux"
  ],
  "color": "#0284c7",
  "repos": [
   {
    "repo": "strazce",
    "label": "Linux",
    "tag": "v2.1.0",
    "updated": "2026-12-13T13:34:21Z"
   }
  ],
  "features": [
   "Antivirus na jádře ClamAV s ochranou v reálném čase",
   "Firewall s profily Domácí / Pracovní / Veřejná síť a režimem úkrytu",
   "Bezpečné DNS – blokuje podvodné stránky i reklamy",
   "Upozornění, když aplikace zapne kameru nebo mikrofon",
   "Skóre zabezpečení 0–100 s tlačítkem Opravit",
   "Antispyware a kontrola rootkitů",
   "Průvodce prvním spuštěním, karanténa, plánované kontroly",
   "Podrobná příručka v PDF"
  ],
  "tech": [
   "Python",
   "PyQt6",
   "ClamAV",
   "systemd"
  ],
  "pdf": {
   "repo": "strazce",
   "path": "docs/Strazce-prirucka.pdf"
  },
  "iconPath": "assets/icons/strazce.svg",
  "icon2Path": "",
  "pdfPath": "assets/docs/strazce-prirucka.pdf",
  "shots": [],
  "updated": "2026-12-13T13:34:21Z",
  "manual": "manual/strazce.html"
 },
 {
  "id": "cistic",
  "name": "Čistič",
  "tagline": "Uklízeč počítače pro Linux i Windows jako CCleaner – uvolní místo jedním klikem, najde duplicity a podobné fotky, ukáže mapu disku.",
  "category": "system",
  "platforms": [
   "linux",
   "windows"
  ],
  "color": "#10b981",
  "repos": [
   {
    "repo": "cistic",
    "label": "Linux, Windows",
    "tag": "v1.6.1",
    "updated": "2026-12-19T07:36:59Z"
   }
  ],
  "features": [
   "Úklid jedním klikem: koš, dočasné soubory, cache prohlížečů a aplikací, logy, cache balíčků",
   "Pokročilý režim s výběrem položek a vysvětlením",
   "Duplicity podle obsahu i podobné fotky, chráněné složky, náhled",
   "Mapa disku a největší soubory",
   "Správce spouštění a odinstalace aplikací",
   "Plánované čištění na pozadí, historie, česky i anglicky"
  ],
  "tech": [
   "Python",
   "PyQt6",
   "systemd"
  ],
  "pdf": {
   "repo": "cistic",
   "path": "docs/Cistic-prirucka.pdf"
  },
  "iconPath": "assets/icons/cistic.svg",
  "icon2Path": "",
  "pdfPath": "assets/docs/cistic-prirucka.pdf",
  "shots": [],
  "updated": "2026-12-19T07:36:59Z",
  "manual": "manual/cistic.html"
 },
 {
  "id": "dochazka",
  "name": "Docházka",
  "tagline": "Univerzální evidence docházky pro firmy – data klidně na síťovém disku.",
  "category": "work",
  "platforms": [
   "linux",
   "windows"
  ],
  "color": "#22c55e",
  "repos": [
   {
    "repo": "dochazka-app",
    "label": "Linux, Windows",
    "tag": "v2.2.3",
    "updated": "2026-12-04T10:50:17Z"
   }
  ],
  "features": [
   "Při prvním spuštění název firmy a admin heslo – žádné výchozí heslo",
   "Data v jednom JSON souboru, i na sdíleném síťovém disku",
   "Windows instalátor bez práv správce i portable EXE",
   "Balíčky DEB, RPM, Arch (pacman) a AUR",
   "Volitelná barva aplikace"
  ],
  "tech": [
   "Python",
   "PyQt6",
   "PyInstaller",
   "NSIS"
  ],
  "pdf": {
   "repo": "dochazka-app",
   "path": "docs/Dochazka-prirucka.pdf"
  },
  "iconPath": "assets/icons/dochazka.png",
  "icon2Path": "",
  "pdfPath": "assets/docs/dochazka-prirucka.pdf",
  "shots": [],
  "updated": "2026-12-04T10:50:17Z",
  "manual": "manual/dochazka.html"
 },
 {
  "id": "rozpocet",
  "name": "Rozpočet",
  "tagline": "Domácí účetnictví – příjmy a výdaje po měsících, kategorie s ikonami, opakované platby, šablony a hezký výtisk do PDF.",
  "category": "work",
  "platforms": [
   "linux",
   "windows"
  ],
  "color": "#f59e0b",
  "repos": [
   {
    "repo": "rozpocet",
    "label": "Linux, Windows",
    "tag": "v1.0.1",
    "updated": "2026-12-19T07:02:09Z"
   }
  ],
  "features": [
   "Roční přehled se saldem a grafy, výdaje podle kategorií",
   "Měsíce s odhadovaným i skutečným příjmem",
   "Opakované platby a šablony měsíců",
   "Hromadné zadání víc výdajů najednou",
   "Hledání napříč roky, zpět/znovu",
   "Export do PDF, CSV a JSON, import z Excelu, automatické zálohy"
  ],
  "tech": [
   "Python",
   "PyQt6",
   "SQLite",
   "ReportLab"
  ],
  "pdf": {
   "repo": "rozpocet",
   "path": "docs/Rozpocet-prirucka.pdf"
  },
  "iconPath": "assets/icons/rozpocet.png",
  "icon2Path": "",
  "pdfPath": "assets/docs/rozpocet-prirucka.pdf",
  "shots": [],
  "updated": "2026-12-19T07:02:09Z",
  "manual": "manual/rozpocet.html"
 },
 {
  "id": "mailforge",
  "name": "MailForge",
  "tagline": "Pošta, kalendář a kontakty v jedné české aplikaci pro Linux, Windows a Android. Všechny schránky pohromadě, widgety a ochrana před spamem.",
  "category": "work",
  "platforms": [
   "linux",
   "windows",
   "android"
  ],
  "color": "#14b8a6",
  "repos": [
   {
    "repo": "mailforge",
    "label": "Linux, Windows",
    "tag": "v1.2.0",
    "updated": "2027-01-02T08:28:12Z"
   },
   {
    "repo": "mailforge-android",
    "label": "Android",
    "tag": "v1.3.0",
    "updated": "2027-01-02T08:31:13Z"
   }
  ],
  "features": [
   "Outlook.com, Gmail, Seznam, Centrum a další přes IMAP nebo POP3",
   "Společná doručená pošta, konverzace, odeslat později a vrácení odeslané zprávy",
   "Kalendář: den, 3 dny, týden, měsíc a program",
   "Kontakty z Googlu a Microsoftu s našeptáváním adres",
   "Pravidla pro příchozí poštu a ochrana před spamem přímo v zařízení",
   "Widgety na plochu, na Androidu 21 druhů"
  ],
  "tech": [
   "Python",
   "PyQt6",
   "Kotlin/Java"
  ],
  "website": "/mailforge/",
  "websiteLabel": "O aplikaci pro Android a soukromí",
  "pdf": {
   "static": "assets/docs/mailforge-prirucka.pdf"
  },
  "iconPath": "assets/icons/mailforge.svg",
  "icon2Path": "",
  "pdfPath": "assets/docs/mailforge-prirucka.pdf",
  "shots": [
   {
    "src": "assets/shots/mailforge-0.webp",
    "caption": "Pošta"
   },
   {
    "src": "assets/shots/mailforge-1.webp",
    "caption": "Kalendář"
   },
   {
    "src": "assets/shots/mailforge-2.webp",
    "caption": "Dnes"
   }
  ],
  "updated": "2027-01-02T08:31:13Z",
  "manual": "manual/mailforge.html"
 },
 {
  "id": "officeforge",
  "name": "OfficeForge",
  "tagline": "Dokumenty, tabulky a prezentace v jedné aplikaci pro Android. Otevírá soubory Word, Excel a PowerPoint z OneDrivu, pCloudu i telefonu.",
  "category": "work",
  "platforms": [
   "android"
  ],
  "color": "#14b8a6",
  "repos": [
   {
    "repo": "officeforge-android",
    "label": "Android",
    "tag": "v0.1.0",
    "updated": "2027-01-02T11:11:09Z"
   }
  ],
  "features": [
   "Dokumenty, tabulky a prezentace v jedné aplikaci",
   "OneDrive a pCloud: otevření, úpravy bez připojení a uložení zpět",
   "Před první úpravou se originál odloží do záloh",
   "České názvy funkcí v tabulkách, promítání prezentací",
   "Export do PDF a tisk",
   "Zkušební verze – složité prvky se po uložení můžou změnit"
  ],
  "tech": [
   "Kotlin",
   "Rust"
  ],
  "pdf": {
   "static": "assets/docs/officeforge-prirucka.pdf"
  },
  "iconPath": "assets/icons/officeforge.svg",
  "icon2Path": "",
  "pdfPath": "assets/docs/officeforge-prirucka.pdf",
  "shots": [
   {
    "src": "assets/shots/officeforge-0.webp",
    "caption": "Dokumenty"
   },
   {
    "src": "assets/shots/officeforge-1.webp",
    "caption": "Tabulky"
   },
   {
    "src": "assets/shots/officeforge-2.webp",
    "caption": "Prezentace"
   },
   {
    "src": "assets/shots/officeforge-3.webp",
    "caption": "Uložení a sdílení"
   }
  ],
  "updated": "2027-01-02T11:11:09Z",
  "manual": "manual/officeforge.html"
 },
 {
  "id": "vykresy",
  "name": "Výkres pracovní desky",
  "tagline": "Výkresy kuchyňských pracovních desek s výřezy a LDTD desek s otvory pro panty. V prohlížeči i jako program, s průvodkou do PDF.",
  "category": "work",
  "platforms": [
   "linux",
   "windows"
  ],
  "color": "#b08968",
  "repos": [
   {
    "repo": "vykresy",
    "label": "Linux a Windows",
    "tag": "v1.1.1",
    "updated": "2027-01-01T22:39:36Z"
   }
  ],
  "features": [
   "Webová verze bez instalace, program pro Windows a Linux funguje i offline",
   "Rovná deska, levé a pravé L, tvar U a až 8 desek s panty",
   "Výběr dřezu a dekoru ze sortimentu HORNBACH Brno, hledání i podle čísla zboží",
   "Automatické kóty, výpočet délek s frézováním a upozornění před výrobou",
   "Zakázky, krok zpět a vpřed, automatické ukládání",
   "Průvodka A4 do PDF, podle potřeby na více listech"
  ],
  "tech": [
   "Electron",
   "JavaScript"
  ],
  "pdf": {
   "repo": "vykresy",
   "path": "docs/Vykresy-prirucka.pdf"
  },
  "play": "/vykresy/",
  "playLabel": "Otevřít v prohlížeči",
  "manualLive": true,
  "iconPath": "assets/icons/vykresy.png",
  "icon2Path": "",
  "pdfPath": "assets/docs/vykresy-prirucka.pdf",
  "shots": [
   {
    "src": "assets/shots/vykresy-0.webp",
    "caption": "Levé L s dřezem, baterií a kótami"
   },
   {
    "src": "assets/shots/vykresy-1.webp",
    "caption": "Panty"
   },
   {
    "src": "assets/shots/vykresy-2.webp",
    "caption": "Průvodka v PDF"
   }
  ],
  "updated": "2027-01-01T22:39:36Z",
  "manual": "manual/vykresy.html"
 },
 {
  "id": "pruvodka",
  "name": "Průvodka zboží",
  "tagline": "Průvodky řezaného materiálu – desky, hrany, parapety. Desktop i Android, tisk po síti.",
  "category": "work",
  "platforms": [
   "linux",
   "windows",
   "android"
  ],
  "color": "#2563eb",
  "repos": [
   {
    "repo": "pruvodka-generic",
    "label": "Desktop (Linux, Windows)",
    "tag": "v3.22",
    "updated": "2026-12-27T07:05:29Z"
   },
   {
    "repo": "pruvodka-android",
    "label": "Android",
    "tag": "v1.2.3",
    "updated": "2026-12-28T12:42:36Z"
   }
  ],
  "features": [
   "Průvodky pro překližky, OSB, DTD, LDTD s ABS hranou, parapety, pracovní desky a celé kusy",
   "QR kódy pro pokladnu, služby (řez, lepení, frézování, panty…) s kódy v databázi",
   "Hlídání maximálního rozměru desky a směru let u dekorových desek",
   "Archiv průvodek se zákazníkem, hledáním a opětovným otevřením",
   "Databáze na síťovém disku – volba složky při prvním spuštění, sedm motivů vzhledu",
   "Android: seznam průvodek s hledáním, kopírováním a vrácením smazání, tisk přes IPP / RAW TCP"
  ],
  "tech": [
   "Electron",
   "JavaScript",
   "React Native",
   "Expo"
  ],
  "pdf": {
   "repo": "pruvodka-generic",
   "path": "docs/Pruvodka-prirucka.pdf"
  },
  "iconPath": "assets/icons/pruvodka.png",
  "icon2Path": "",
  "pdfPath": "assets/docs/pruvodka-prirucka.pdf",
  "shots": [],
  "updated": "2026-12-28T12:42:36Z",
  "manual": "manual/pruvodka.html"
 },
 {
  "id": "herna",
  "name": "Herna",
  "tagline": "Windows hry na Linuxu přes Proton nebo Wine – přetáhni instalátor nebo ISO a hraj. Lutris bez složitostí.",
  "category": "games",
  "platforms": [
   "linux"
  ],
  "color": "#5a6cf3",
  "repos": [
   {
    "repo": "herna",
    "label": "Linux (Fedora, Kubuntu, Arch)",
    "tag": "v1.4.1",
    "updated": "2026-12-12T05:18:58Z"
   }
  ],
  "features": [
   "Přetáhni instalátor (.exe/.msi), ISO nebo složku – nebo vlož disk do mechaniky",
   "Obal, popis a žánr ze Steamu, GOGu, Wikipedie, IGDB a SteamGridDB + hodnocení ProtonDB, vlastní obal",
   "Proton i Wine: GE-Proton, CachyOS, EM, Sarek, Wine-GE, Kron4ek stáhne sám, najde i verze ze Steamu a Lutrisu",
   "ISO připojí bez hesla jako mechaniku D:, výměna disků u vícediskových her",
   "Po instalaci sám najde spouštěcí soubor a vytvoří ikonu v nabídce Start",
   "Tlačítko Hrát / Spouštím / Zastavit ukazuje stav hry",
   "Knihovna s herním časem, DXVK/esync/fsync/NVAPI, MangoHud, GameMode, winetricks"
  ],
  "tech": [
   "Python",
   "PyQt6",
   "Proton-GE",
   "umu-launcher",
   "udisks2"
  ],
  "pdf": {
   "repo": "herna",
   "path": "docs/Herna-prirucka.pdf"
  },
  "iconPath": "assets/icons/herna.svg",
  "icon2Path": "",
  "pdfPath": "assets/docs/herna-prirucka.pdf",
  "shots": [],
  "updated": "2026-12-12T05:18:58Z",
  "manual": "manual/herna.html"
 },
 {
  "id": "alchymie",
  "name": "Alchymie",
  "tagline": "Česká hra na míchání prvků. Ze čtyř živlů objev 210 dalších – až ke kameni mudrců.",
  "category": "games",
  "platforms": [
   "android"
  ],
  "color": "#4fd1a5",
  "repos": [
   {
    "repo": "alchymie",
    "label": "Android",
    "tag": "v1.1.6",
    "updated": "2026-12-28T12:23:43Z"
   }
  ],
  "features": [
   "214 prvků a 224 receptů",
   "Nápověda – nejdřív jedna přísada, pak celý recept",
   "Vybledlé prvky = už nemají neobjevenou kombinaci",
   "Automatické ukládání, bez reklam, bez internetu"
  ],
  "tech": [
   "Android",
   "HTML5",
   "JavaScript"
  ],
  "iconPath": "assets/icons/alchymie.svg",
  "icon2Path": "",
  "shots": [],
  "updated": "2026-12-28T12:23:43Z",
  "manual": "manual/alchymie.html"
 },
 {
  "id": "tiskanek",
  "name": "Tiskánek",
  "tagline": "Psaní, slabikář a 50 ilustrovaných pohádek s českým předčítáním. Pro děti na Android – bez reklam, plateb a internetu.",
  "category": "games",
  "platforms": [
   "android"
  ],
  "color": "#ec4899",
  "repos": [
   {
    "repo": "tiskanek",
    "label": "Android",
    "tag": "v4.0.1",
    "updated": "2026-12-28T12:22:47Z"
   }
  ],
  "features": [
   "Písmena – obtahování se šipkami, bez šipek a samostatně",
   "Slova – psaní 129 slov od krátkých po dlouhá",
   "Slabikář – 30 lekcí, čtení po slabikách",
   "Kouzelná knihovna – 50 pohádek, předčítání se zvýrazněním slov a otázky",
   "Svět čísel – čísla do 10, sčítání, odčítání, tvary",
   "15 her, až 6 dětí, odměny, zálohy pokroku a tisk omalovánek",
   "Kompletní český dabing"
  ],
  "tech": [
   "Android",
   "JavaScript"
  ],
  "pdf": {
   "repo": "tiskanek",
   "path": "docs/Tiskanek-prirucka.pdf"
  },
  "education": true,
  "iconPath": "assets/icons/tiskanek.png",
  "icon2Path": "",
  "pdfPath": "assets/docs/tiskanek-prirucka.pdf",
  "shots": [
   {
    "src": "assets/shots/tiskanek-0.webp",
    "caption": "Hlavní nabídka"
   },
   {
    "src": "assets/shots/tiskanek-1.webp",
    "caption": "Psaní písmen"
   },
   {
    "src": "assets/shots/tiskanek-2.webp",
    "caption": "Slabikář"
   },
   {
    "src": "assets/shots/tiskanek-3.webp",
    "caption": "Pohádky"
   },
   {
    "src": "assets/shots/tiskanek-4.webp",
    "caption": "Předčítání se zvýrazněním"
   },
   {
    "src": "assets/shots/tiskanek-5.webp",
    "caption": "Herní svět"
   }
  ],
  "updated": "2026-12-28T12:22:47Z",
  "manual": "manual/tiskanek.html"
 },
 {
  "id": "matematikanek",
  "name": "Matematikánek",
  "tagline": "Matematika pro děti jako hra – 1. až 9. třída, 116 témat, mapa s cestami, dětské profily a trénink slabších míst. Bez reklam a internetu.",
  "category": "games",
  "platforms": [
   "android"
  ],
  "color": "#eab308",
  "repos": [
   {
    "repo": "matematikanek",
    "label": "Android",
    "tag": "v4.0.1",
    "updated": "2026-12-28T12:23:12Z"
   }
  ],
  "features": [
   "1. až 9. třída a 116 témat, každé s pěti úrovněmi",
   "Medvídek, mapa s cestami mezi tématy, medaile a diplomy",
   "Učebnice s výkladem a ukázkou ke každému tématu",
   "Pro starší žáky přehled témat a číselná klávesnice",
   "Dětské profily, rodičovský PIN, výsledky a trénink slabších míst",
   "Zálohování všech profilů do souboru",
   "Český dabing, funguje offline a bez reklam"
  ],
  "tech": [
   "Android",
   "HTML5",
   "JavaScript"
  ],
  "pdf": {
   "repo": "matematikanek",
   "path": "docs/Matematikanek-prirucka.pdf"
  },
  "education": true,
  "iconPath": "assets/icons/matematikanek.svg",
  "icon2Path": "",
  "pdfPath": "assets/docs/matematikanek-prirucka.pdf",
  "shots": [
   {
    "src": "assets/shots/matematikanek-0.webp",
    "caption": "Výběr třídy"
   },
   {
    "src": "assets/shots/matematikanek-1.webp",
    "caption": "Mapa s tématy"
   },
   {
    "src": "assets/shots/matematikanek-2.webp",
    "caption": "Příklad"
   },
   {
    "src": "assets/shots/matematikanek-3.webp",
    "caption": "Nápověda při chybě"
   },
   {
    "src": "assets/shots/matematikanek-4.webp",
    "caption": "Seznam témat pro starší"
   },
   {
    "src": "assets/shots/matematikanek-5.webp",
    "caption": "Číselná klávesnice"
   }
  ],
  "updated": "2026-12-28T12:23:12Z",
  "manual": "manual/matematikanek.html"
 },
 {
  "id": "anglictinek",
  "name": "Angličtínek",
  "tagline": "Český trenažér angličtiny pro školáky s pandou Pip – 48 témat, hry, příběhy a poslech. Bez účtu a reklam.",
  "category": "games",
  "platforms": [
   "android"
  ],
  "color": "#f59e0b",
  "repos": [
   {
    "repo": "anglictinek",
    "label": "Android 7 a novější",
    "tag": "v1.0.0",
    "updated": "2026-12-30T23:24:04Z"
   }
  ],
  "features": [
   "48 témat od pozdravů po úlohy B1, každé s výkladem a lekcemi",
   "Učebna po ročnících: slovíčka a diktáty",
   "Gramatika, čítárna, mluvení a maturitní trénink",
   "Sedm her, mapa světů, hvězdy a odměny",
   "Více dětí, rodičovská sekce s PINem, záloha pokroku",
   "Bez účtu, síťových oprávnění, plateb a reklam"
  ],
  "tech": [
   "JavaScript",
   "Android"
  ],
  "pdf": {
   "repo": "anglictinek",
   "path": "docs/Anglictinek-prirucka.pdf"
  },
  "education": true,
  "iconPath": "assets/icons/anglictinek.png",
  "icon2Path": "",
  "pdfPath": "assets/docs/anglictinek-prirucka.pdf",
  "shots": [
   {
    "src": "assets/shots/anglictinek-0.webp",
    "caption": "Úvod"
   },
   {
    "src": "assets/shots/anglictinek-1.webp",
    "caption": "Cesta"
   },
   {
    "src": "assets/shots/anglictinek-2.webp",
    "caption": "Lekce"
   },
   {
    "src": "assets/shots/anglictinek-3.webp",
    "caption": "Hry"
   }
  ],
  "updated": "2026-12-30T23:24:04Z",
  "manual": "manual/anglictinek.html"
 },
 {
  "id": "vedanek",
  "name": "Vědánek",
  "tagline": "Fyzika, chemie, elektronika a elektrotechnika v krátkých lekcích pro ZŠ a SŠ. Uč se offline v telefonu i v prohlížeči.",
  "category": "games",
  "platforms": [
   "android"
  ],
  "color": "#8b5cf6",
  "features": [
   "Čtyři předměty, každý s 52 tématy po třech lekcích",
   "Kartičky, slovní úlohy a zkoušky",
   "Hvězdy, diplomy a zvukové efekty",
   "Samostatné profily a vlastní denní cíle",
   "Předčítání pomocí hlasu zařízení",
   "Bez účtu a bez reklam"
  ],
  "tech": [
   "JavaScript",
   "Android"
  ],
  "repos": [
   {
    "repo": "vedanek",
    "label": "Android 7+ a offline HTML",
    "tag": "v1.1.0",
    "updated": "2027-01-01T05:50:22Z"
   }
  ],
  "education": true,
  "pdf": {
   "repo": "vedanek",
   "path": "docs/Vedanek-prirucka.pdf"
  },
  "iconPath": "assets/icons/vedanek.svg",
  "icon2Path": "",
  "pdfPath": "assets/docs/vedanek-prirucka.pdf",
  "shots": [
   {
    "src": "assets/shots/vedanek-home.png",
    "caption": "Fyzika s Otou"
   }
  ],
  "updated": "2027-01-01T05:50:22Z",
  "manual": "manual/vedanek.html"
 },
 {
  "id": "cestinanek",
  "education": true,
  "name": "Češtinánek",
  "tagline": "Čeština, sloh a literatura od 2. třídy po maturitu – diktáty, čtenářský deník a český hlas. Offline a bez reklam.",
  "category": "games",
  "platforms": [
   "android"
  ],
  "color": "#e8590c",
  "repos": [
   {
    "repo": "cestinanek",
    "label": "Android 7+ a offline HTML",
    "tag": "v1.0.0",
    "updated": "2027-01-01T10:52:17Z"
   }
  ],
  "features": [
   "54 kapitol, 216 témat a 1 296 lekcí",
   "Diktáty ve čtyřech obtížnostech",
   "Sloh s ukázkovou odpovědí a čtenářský deník",
   "Český hlas zařízení s volitelným automatickým čtením",
   "Profily a záloha do souboru",
   "Bez účtu, síťového oprávnění a reklam"
  ],
  "tech": [
   "JavaScript",
   "Android"
  ],
  "pdf": {
   "repo": "cestinanek",
   "path": "docs/Cestinanek-prirucka.pdf"
  },
  "iconPath": "assets/icons/cestinanek.svg",
  "icon2Path": "",
  "pdfPath": "assets/docs/cestinanek-prirucka.pdf",
  "shots": [
   {
    "src": "assets/shots/cestinanek-0.webp",
    "caption": "Úvod"
   },
   {
    "src": "assets/shots/cestinanek-1.webp",
    "caption": "Učebna"
   }
  ],
  "updated": "2027-01-01T10:52:17Z",
  "manual": "manual/cestinanek.html"
 },
 {
  "id": "mazlicek",
  "name": "Mazlíček",
  "tagline": "Virtuální zvířátko pro děti na Android – krmení, koupání, mazlení, mluvení a minihry. Bez reklam, nákupů a internetu.",
  "category": "games",
  "platforms": [
   "android"
  ],
  "color": "#f97316",
  "repos": [
   {
    "repo": "mazlicek",
    "label": "Android",
    "tag": "v2.0.2",
    "updated": "2026-12-28T12:22:58Z"
   }
  ],
  "features": [
   "6 zvířátek: Bertík, Micka, Ušák, Rézka, Křupka a Fíček",
   "Krmení, koupání, zoubky, spaní, hlazení, lechtání a míček",
   "Zopakuje, co slyší – mikrofon jen na tlačítko, nic se neukládá",
   "10 miniher, šatník a zařizování pokojíčku za hvězdičky",
   "Živé pokoje, zahrada se záhonkem, den, noc a roční období",
   "Denní limit hraní pro rodiče, žádný internet"
  ],
  "tech": [
   "Android",
   "JavaScript"
  ],
  "iconPath": "assets/icons/mazlicek.png",
  "icon2Path": "",
  "shots": [],
  "updated": "2026-12-28T12:22:58Z",
  "manual": "manual/mazlicek.html"
 },
 {
  "id": "farma-zvirat",
  "name": "Farma zvířat",
  "tagline": "Detektivní point-and-click adventura s černým humorem z jižní Moravy, volně podle Orwella. Čtyři akty, pět konců.",
  "category": "games",
  "platforms": [
   "linux",
   "windows",
   "android"
  ],
  "color": "#d97706",
  "repos": [
   {
    "repo": "farma-zvirat",
    "label": "Windows, Linux, Android",
    "tag": "v2.0.1",
    "updated": "2026-12-28T12:33:01Z"
   }
  ],
  "features": [
   "Inspektor Venda vyšetřuje podezřele dokonalou farmu Zlatý Klas",
   "13 malovaných místností – i kaplička a větrný mlýn",
   "Motivy z Orwellovy Farmy zvířat: mlýn, Sedm přikázání, „rovnější“ zvířata",
   "Inventář, dialogy, hádanky a tlačítko Nápověda",
   "Pět konců včetně skrytého a minihra Zastav traktor!",
   "Český dabing, hudba, úvodní menu a nastavení",
   "Open source, postavené v Godot 4"
  ],
  "tech": [
   "Godot 4",
   "GDScript"
  ],
  "iconPath": "assets/icons/farma-zvirat.png",
  "icon2Path": "",
  "shots": [],
  "updated": "2026-12-28T12:33:01Z",
  "manual": "manual/farma-zvirat.html"
 },
 {
  "id": "mujdoom",
  "name": "MUJDOOM: INVAZE",
  "tagline": "Verze 3.2 má nové zbraně i ruce a hru po síti přímo v prohlížeči. Hraj na PC, Androidu i ve webu.",
  "category": "games",
  "platforms": [
   "linux",
   "windows",
   "android"
  ],
  "color": "#22c55e",
  "repos": [
   {
    "repo": "mujdoom",
    "label": "Linux, Windows, Android, prohlížeč",
    "tag": "v3.2.0",
    "updated": "2026-12-31T00:32:04Z"
   }
  ],
  "features": [
   "Moderní HUD: zdraví, vesta, munice, radar a dotyková tlačítka",
   "Realistické textury a modely, skalnaté hřebeny a obloha",
   "Pět map: noční park, pouštní město, základna, obchodní dům ORBIT a Dům na louce",
   "Multiplayer po LAN i přímo v prohlížeči bez serveru (pozvánka kódem nebo QR)",
   "Boti, PC, telefon i prohlížeč dohromady",
   "5 druhů ufounů a boss VLÁDCE každou 5. vlnu",
   "Pistole, M4A1, brokovnice, plazma, raketomet, granáty a nůž",
   "Vylepšení mezi vlnami, 4 obtížnosti, nastavení grafiky"
  ],
  "tech": [
   "JavaScript",
   "Three.js",
   "Electron",
   "Capacitor"
  ],
  "play": "/mujdoom/hrat/",
  "website": "/mujdoom/",
  "iconPath": "assets/icons/mujdoom.png",
  "icon2Path": "",
  "shots": [
   {
    "src": "assets/shots/mujdoom-2-menu.webp",
    "caption": "Hlavní nabídka v hangáru"
   },
   {
    "src": "assets/shots/mujdoom-2-lobby.webp",
    "caption": "Výběr postavy v multiplayeru"
   },
   {
    "src": "assets/shots/mujdoom-2.jpg",
    "caption": "Park v noci"
   },
   {
    "src": "assets/shots/mujdoom-2-new-desert.webp",
    "caption": "Pouštní město a tržiště"
   },
   {
    "src": "assets/shots/mujdoom-2-new-base.webp",
    "caption": "Příjezd k základně"
   }
  ],
  "updated": "2026-12-31T00:32:04Z",
  "manual": "manual/mujdoom.html"
 },
 {
  "id": "dum-na-louce",
  "name": "Dům na louce",
  "tagline": "České RPG s otevřeným světem: dva roky na samotě a ve vesnici za lesem – zahrada, pole s traktorem, zvířata, 35 místních a přes 140 úkolů.",
  "category": "games",
  "platforms": [
   "linux",
   "windows",
   "android"
  ],
  "color": "#c2410c",
  "repos": [
   {
    "repo": "zahrada",
    "label": "Windows, Linux a Android",
    "tag": "v4.1.4",
    "updated": "2026-12-28T12:31:57Z"
   }
  ],
  "features": [
   "Otevřený svět: dům, chata s dílnou, záhony, pole s traktorem, včely, dvůr se zvířaty, les s hájovnou",
   "Vesnice Lipová: hospoda, kino, škola, úřad, kostel, sokolovna, obchody",
   "Přes 35 místních s denním rozvrhem a přes 140 úkolů s volbami a následky",
   "Temná strana: vloupání, požáry, pytlák – staneš se pomocníkem vyšetřovatele",
   "Roční období, slavnosti, nečekané události, auto, puška a fotoaparát, vlčák",
   "Český dabing, automatické ukládání a pět ručních pozic",
   "Volná prohlídka bez úkolů, funguje bez internetu"
  ],
  "tech": [
   "JavaScript",
   "three.js",
   "Electron",
   "Android"
  ],
  "iconPath": "assets/icons/dum-na-louce.png",
  "icon2Path": "",
  "shots": [
   {
    "src": "assets/shots/dum-na-louce-0.webp",
    "caption": "Hlavní nabídka"
   }
  ],
  "updated": "2026-12-28T12:31:57Z",
  "manual": "manual/dum-na-louce.html"
 },
 {
  "id": "lomnice",
  "name": "Lomnice 3D",
  "tagline": "Lomnice u Tišnova, Veselí a Veselský chlum ve 3D podle skutečných map – detektivní RPG, školní rozhlas, fotbal, pivovar i směny v JZD.",
  "category": "games",
  "platforms": [
   "linux",
   "windows",
   "android"
  ],
  "color": "#7c3aed",
  "repos": [
   {
    "repo": "lomnice",
    "label": "Windows, Linux a Android",
    "tag": "v1.8.0",
    "updated": "2027-01-02T09:56:31Z"
   }
  ],
  "features": [
   "Celý městys podle map ČÚZK: budovy, čísla domů, terén, cesty, rybníky a stromy",
   "Detektivní příběh v šesti kapitolách, celkem 293 úkolů a dabované mezihry",
   "Školní rozhlas, fotbal na hřištích, pivovar, hudba a směny v JZD v Sedlišti",
   "Auta, autobus, kolo a motorka",
   "141 obyvatel s denním režimem",
   "Výslechy s důkazy, detektivní instinkt, policejní dron, schopnosti a vybavení",
   "Hra i v prohlížeči a online, rychlé uložení F5/F9, volná prohlídka s dronem"
  ],
  "tech": [
   "JavaScript",
   "three.js",
   "Electron",
   "Android"
  ],
  "play": "/lomnice/hrat/",
  "website": "/lomnice/",
  "news": "/lomnice/#novinky",
  "newsLabel": "Novinky",
  "iconPath": "assets/icons/lomnice.png",
  "icon2Path": "",
  "shots": [
   {
    "src": "assets/shots/lomnice-jzd.webp",
    "caption": "Zelený traktor na dvoře JZD v Sedlišti"
   },
   {
    "src": "assets/shots/lomnice-0.webp",
    "caption": "Titulka – Nová hra, Načíst hru, Volná prohlídka, Letět dronem"
   }
  ],
  "updated": "2027-01-02T09:56:31Z",
  "manual": "manual/lomnice.html"
 },
 {
  "id": "mloci",
  "name": "Mloci: Válka po sto letech",
  "tagline": "Česká realtimová strategie na motivy Čapkovy Války s mloky. V roce 2036 se moře znovu hýbe – tři národy, příběhová kampaň a síťové bitvy.",
  "category": "games",
  "platforms": [
   "linux",
   "windows",
   "android"
  ],
  "color": "#0891b2",
  "features": [
   "Česky i anglicky namluvený prolog, epilog a deníky všech 18 misí ve třech dějstvích se třemi obtížnostmi",
   "Aliance, Mloci a Zahradníci: 36 jednotek, 30 budov a speciální zbraně",
   "Bitvy proti počítači na 21 místech skutečného světa s generovanými mapami",
   "Čtyři velikosti map, čtyři obtížnosti a nastavitelné zásoby krakatitu a metanu",
   "LAN s QR pozvánkami v prohlížeči i na počítači, dotykové ovládání a 3D galerie",
   "36 fotorealistických portrétů reagujících na hlas a rozkazy, nové modely pěchoty a Hana Povondrová v exoskeletu"
  ],
  "tech": [
   "JavaScript",
   "Node.js",
   "Electron"
  ],
  "play": "/mloci/hrat/",
  "website": "/mloci/",
  "news": "/mloci/#novinky",
  "repos": [
   {
    "repo": "mloci",
    "label": "Linux, Windows a Android",
    "tag": "v1.9.2",
    "updated": "2027-01-02T06:39:30Z"
   }
  ],
  "iconPath": "mloci/hrat/assets/ikona.png",
  "icon2Path": "",
  "shots": [
   {
    "src": "mloci/foto/praha.jpg",
    "caption": "Aliance v Praze"
   },
   {
    "src": "mloci/foto/sumatra.jpg",
    "caption": "Mloci na Sumatře"
   },
   {
    "src": "mloci/foto/giza.jpg",
    "caption": "Zahradníci u Gízy"
   }
  ],
  "updated": "2027-01-02T06:39:30Z",
  "manual": "manual/mloci.html"
 }
];
