// Všechna čísla hry: rasy, jednotky, budovy, vylepšení, speciální zbraně. Délky v metrech, časy v sekundách.
export const TPS = 15, POLE = 2; // tiků za sekundu, strana políčka
export const RASY = {
  lide: { n: 'Aliance', popis: 'Lidé. Ocel, dělostřelectvo a hustá palba. Ženisté staví rychleji ve skupině a opravují stroje i budovy.', barva: '#6f7f52' },
  mloci: { n: 'Mloci', popis: 'Národ z mořského dna. Plavou, na mokřadu se hojí a jejich budovy dorůstají samy. Mimo mokřad staví jen Hnízdo a jímku.', barva: '#2f6f68' },
  zahr: { n: 'Zahradníci', popis: 'Stroje, které kdysi zasely krakatit. Vznášejí se nad vodou, chrání je štíty a budovy zapínají v dosahu Kořenu.', barva: '#e8e2d2' },
};
// zbraň: poškození, prodleva, dosah; b násobky proti druhům, sp plošný dosah, c cíl (z země, v vzduch, o obojí), t vzhled, min nejmenší dosah
const Z = (d, cd, dos, o = {}) => ({ d, cd, dos, c: 'z', t: 'kulka', b: {}, ...o });
// jednotka: role, jméno, kde vzniká, stupeň, cena [krakatit, metan], čas, místa, hp, štít, pancíř, rychlost, poloměr, pohyb, druh, zbraně
const J = (role, n, kde, ts, c, t, pop, hp, st, ar, v, r, kl, tag, z, o = {}) => ({ role, n, kde, ts, c, t, pop, hp, st, ar, v, r, kl, tag, z, vid: 24, vys: 2, ...o });
export const JED = {
  // --- Aliance
  zenista: J('delnik', 'Ženista', 'hq', 1, [50, 0], 11, 1, 50, 0, 0, 5.2, .7, 'zem', ['leh', 'bio'], [Z(5, 1, 6)], { p: 'Těží, staví a opravuje.' }),
  strelec: J('pech', 'Střelec', 'kas', 1, [50, 0], 11, 1, 66, 0, 0, 4.9, .65, 'zem', ['leh', 'bio'], [Z(7.4, .7, 13, { c: 'o', b: { leh: 1.2 } })], { p: 'Levná pěchota, střílí i na letce.' }),
  raketnik: J('prot', 'Raketník', 'kas', 1, [75, 25], 17, 2, 75, 0, 0, 4.4, .7, 'zem', ['leh', 'bio'], [Z(24, 1.9, 16, { c: 'o', t: 'raketa', b: { tez: 1.7, vzd: 1.4, tit: 1.5, leh: .55 } })], { p: 'Rakety proti strojům, letcům a titánům.' }),
  medik: J('podp', 'Medik', 'kas', 2, [60, 50], 19, 1, 65, 0, 0, 5, .65, 'zem', ['leh', 'bio'], [], { lec: { d: 9, dos: 9, tag: 'bio' }, p: 'Léčí živé jednotky v okolí.' }),
  vlk: J('rychl', 'Průzkumné vozidlo Vlk', 'tov', 1, [90, 0], 17, 2, 130, 0, 1, 11.5, 1.25, 'zem', ['leh', 'mech'], [Z(9, .5, 12, { b: { leh: 1.5, tez: .7 } })], { vez: 1, vid: 32, p: 'Rychlý průzkum, dobrý na pěchotu a dělníky.' }),
  zizka: J('tank', 'Tank Žižka', 'tov', 1, [150, 75], 27, 3, 345, 0, 4, 5.8, 1.9, 'zem', ['tez', 'mech'], [Z(34, 1.7, 17, { t: 'kanon', sp: 1.6, b: { tez: 1.3, bud: 1.2, leh: .75 } }), Z(5, .4, 11, { b: { leh: 1.4 } })], { vez: 1, p: 'Páteř Aliance. Střílí za jízdy.' }),
  krahujec: J('aa', 'Protiletadlový Krahujec', 'tov', 2, [120, 60], 23, 2, 210, 0, 2, 6.5, 1.7, 'zem', ['tez', 'mech'], [Z(14, .5, 21, { c: 'v', t: 'flak', sp: 2.5, b: { tit: .6 } })], { vez: 1, p: 'Sestřeluje letectvo plošnou palbou.' }),
  vitkov: J('art', 'Houfnice Vítkov', 'tov', 2, [160, 125], 34, 3, 170, 0, 1, 4.2, 1.9, 'zem', ['tez', 'mech'], [Z(62, 4.2, 38, { t: 'granat', sp: 4.2, min: 11, b: { bud: 1.7 } })], { vez: 1, p: 'Střílí přes půl bojiště, zblízka je bezbranná.' }),
  kane: J('letec', 'Vrtulník Káně', 'let', 2, [150, 100], 28, 2, 190, 0, 1, 10, 1.6, 'vzduch', ['tez', 'mech', 'vzd'], [Z(15, .8, 14, { c: 'o', t: 'raketa', b: { tez: 1.3 } })], { vys: 11, p: 'Útočí na zemi i ve vzduchu.' }),
  orel: J('letT', 'Bombardér Orel', 'let', 3, [250, 200], 44, 4, 340, 0, 3, 11, 2.6, 'vzduch', ['tez', 'mech', 'vzd'], [Z(85, 2.8, 5, { t: 'puma', sp: 5.5, b: { bud: 1.5 } })], { vys: 14, p: 'Shazuje pumy, proti letcům je bezbranný.' }),
  golem: J('titan', 'Titán Golem', 'tov', 3, [600, 450], 85, 10, 2400, 0, 7, 3.6, 4, 'chod', ['tez', 'mech', 'tit'], [Z(75, 1.8, 20, { t: 'kanon', sp: 3, b: { tez: 1.25, tit: 1.2 } }), Z(12, .3, 16, { b: { leh: 1.4 } })], { vys: 15, vid: 32, p: 'Kráčející pevnost. Projde vodou i přes útesy, pěchotu zašlape.',
    mod: [{ n: 'Raketové baterie', p: 'Salvy raket na zem i vzduch.', c: [150, 100], z: Z(26, .9, 26, { c: 'o', t: 'raketa', sp: 1.5, b: { vzd: 1.6 } }) }, { n: 'Těžké pláty', p: '+900 zdraví a silnější pancíř.', c: [150, 100], hp: 900, ar: 3 }, { n: 'Tesla cívka', p: 'Blesk zasáhne vše kolem.', c: [200, 150], z: Z(38, 1.4, 14, { t: 'blesk', sp: 4, b: { leh: 1.5 } }) }] }),
  hana: J('hrdina', 'Kapitánka Hana Povondrová', 'hq', 1, [250, 100], 40, 4, 620, 0, 3, 6.4, 1.5, 'zem', ['tez', 'mech', 'hrd'], [Z(22, .6, 15, { c: 'o', b: { tez: 1.2 } })], { p: 'Hrdinka v bojovém exoskeletu.', en: 1,
    sch: [{ n: 'Dělostřelecká podpora', p: 'Salva granátů na označené místo.', typ: 'salva', dos: 34, r: 6, d: 55, poc: 8, cd: 38 }, { n: 'Rozkaz k palbě', p: 'Spojenci kolem střílejí o 50 % rychleji, 10 s.', typ: 'zapal', r: 18, dur: 10, cd: 45 }, { n: 'Polní oprava', p: 'Okamžitě vyléčí a opraví 180 zdraví v okolí.', typ: 'lec', r: 16, d: 180, cd: 50 }] }),
  // --- Mloci
  kopac: J('delnik', 'Kopáč', 'hq', 1, [50, 0], 11, 1, 55, 0, 0, 5.2, .7, 'oboj', ['leh', 'bio'], [Z(6, 1, 1.6, { t: 'seky' })], { p: 'Těží a zakládá budovy, které pak dorůstají samy.' }),
  bojovnik: J('pech', 'Mločí bojovník', 'kas', 1, [50, 0], 12, 1, 66, 0, 1, 5.3, .7, 'oboj', ['leh', 'bio'], [Z(9, .75, 2.2, { t: 'seky' })], { p: 'Laciný útočník na blízko, přijde ve velkém počtu.' }),
  harpunar: J('prot', 'Harpunář', 'kas', 1, [70, 25], 16, 1, 80, 0, 0, 4.8, .7, 'oboj', ['leh', 'bio'], [Z(20, 1.6, 14, { c: 'o', t: 'harpuna', b: { tez: 1.6, vzd: 1.5, tit: 1.5, leh: .7 } })], { p: 'Harpuny proti strojům a letcům.' }),
  jikernacka: J('podp', 'Jikernačka', 'kas', 2, [70, 60], 20, 2, 110, 0, 0, 5, .9, 'oboj', ['leh', 'bio'], [], { lec: { d: 11, dos: 10, tag: 'bio' }, p: 'Hojí své druhy slizem.' }),
  uhor: J('rychl', 'Úhoř', 'kas', 1, [75, 20], 15, 1, 95, 0, 0, 10.5, .9, 'oboj', ['leh', 'bio'], [Z(12, .8, 3, { t: 'blesk', b: { leh: 1.3 } })], { vid: 30, p: 'Rychlý lovec s elektrickým výbojem.' }),
  krab: J('tank', 'Pancéřový krab', 'tov', 1, [150, 70], 28, 3, 345, 0, 3, 5, 2, 'oboj', ['tez', 'bio'], [Z(30, 1.5, 10, { t: 'slina', sp: 1.8, b: { tez: 1.3, bud: 1.2 } }), Z(18, 1.1, 2.6, { t: 'seky' })], { p: 'Odolný krunýř, plive kyselinu.' }),
  bahnik: J('aa', 'Bahník', 'tov', 2, [110, 60], 22, 2, 230, 0, 1, 5.5, 1.4, 'oboj', ['tez', 'bio'], [Z(13, .55, 20, { c: 'v', t: 'slina', sp: 2.4 }), Z(8, .8, 9, { t: 'slina', b: { leh: 1.5 } })], { p: 'Spršky slizu proti letcům, slabší i na zem.' }),
  trubac: J('art', 'Hromová trouba', 'tov', 2, [150, 130], 34, 3, 200, 0, 1, 4.2, 1.8, 'oboj', ['tez', 'bio'], [Z(56, 3.9, 35, { t: 'sonar', sp: 5, min: 9, b: { bud: 1.8 } })], { p: 'Zvuková vlna, která drtí zdi na velkou dálku.' }),
  rejnok: J('letec', 'Rejnok', 'let', 2, [130, 90], 25, 2, 175, 0, 0, 11.5, 1.8, 'vzduch', ['leh', 'bio', 'vzd'], [Z(12, .7, 11, { c: 'o', t: 'blesk', b: { vzd: 1.3 } })], { vys: 9, p: 'Hbitý letec plněný vodíkem.' }),
  meduza: J('letT', 'Obří medúza', 'let', 3, [230, 200], 42, 4, 460, 0, 1, 6.5, 2.8, 'vzduch', ['tez', 'bio', 'vzd'], [Z(16, .5, 6, { t: 'blesk', sp: 5, b: { bud: 1.4 } })], { vys: 12, p: 'Pomalá, smaží vše, nad čím pluje.' }),
  leviatan: J('titan', 'Titán Leviatan', 'tov', 3, [550, 450], 85, 10, 2900, 0, 5, 3.9, 4.4, 'chod', ['tez', 'bio', 'tit'], [Z(90, 2, 9, { t: 'seky', sp: 4, b: { bud: 1.4, tit: 1.2 } }), Z(40, 2.2, 19, { t: 'slina', sp: 3.5 })], { vys: 13, vid: 32, reg: 6, p: 'Šestinohý kolos z hlubin, sám se hojí.',
    mod: [{ n: 'Líheň', p: 'Každých 14 s vypustí bojovníka zdarma.', c: [150, 100], lihen: 14 }, { n: 'Ostny', p: 'Déšť ostnů proti letcům i pěchotě.', c: [150, 100], z: Z(18, .6, 22, { c: 'o', t: 'harpuna', b: { vzd: 1.7 } }) }, { n: 'Korálový krunýř', p: '+1100 zdraví.', c: [150, 100], hp: 1100, ar: 1 }] }),
  andrias: J('hrdina', 'Andrias', 'hq', 1, [250, 100], 40, 4, 740, 0, 2, 6.6, 1.5, 'oboj', ['tez', 'bio', 'hrd'], [Z(34, .85, 3.2, { t: 'seky', sp: 1.5 })], { p: 'Velitel mloků, který umí mluvit s lidmi.', en: 1, reg: 3,
    sch: [{ n: 'Přílivová vlna', p: 'Vlna zraní a odhodí vše před Andriasem.', typ: 'vlna', dos: 16, r: 7, d: 90, cd: 32 }, { n: 'Hlas hlubin', p: 'Přivolá na 40 s čtyři bojovníky.', typ: 'privolej', kdo: 'bojovnik', poc: 4, dur: 40, cd: 48 }, { n: 'Regenerace', p: 'Vyhojí 220 zdraví v okolí.', typ: 'lec', r: 14, d: 220, cd: 52 }] }),
  // --- Zahradníci
  pecka: J('delnik', 'Pecka', 'hq', 1, [50, 0], 11, 1, 25, 25, 0, 5.4, .65, 'hover', ['leh', 'mech'], [Z(5, 1, 5, { t: 'laser' })], { p: 'Těží a zasévá budovy.' }),
  trn: J('pech', 'Trn', 'kas', 1, [80, 0], 16, 2, 70, 62, 1, 5, .8, 'hover', ['leh', 'mech'], [Z(14, .78, 12, { c: 'o', t: 'laser' })], { p: 'Základní strážce se štítem, střílí i na letce.' }),
  zabka: J('prot', 'Žabka', 'kas', 1, [105, 40], 21, 2, 70, 66, 1, 4.6, .85, 'hover', ['leh', 'mech'], [Z(32, 1.7, 15, { c: 'o', t: 'paprsek', b: { tez: 1.6, tit: 1.5, vzd: 1.2, leh: .55 } })], { p: 'Řezný paprsek proti pancířům.' }),
  rosa: J('podp', 'Rosa', 'kas', 2, [80, 80], 23, 1, 50, 70, 0, 5, .75, 'hover', ['leh', 'mech'], [], { lec: { d: 13, dos: 10, stit: 1 }, p: 'Dobíjí spojencům štíty.' }),
  vosa: J('rychl', 'Vosa', 'tov', 1, [110, 20], 19, 2, 80, 65, 1, 11.5, 1.1, 'hover', ['leh', 'mech'], [Z(12, .6, 10, { t: 'laser', b: { leh: 1.5, tez: .7 } })], { vid: 32, p: 'Rychlý skútr na dělníky a pěchotu.' }),
  kosa: J('tank', 'Kosa', 'tov', 1, [175, 75], 28, 3, 220, 190, 3, 5.6, 1.8, 'hover', ['tez', 'mech'], [Z(40, 1.8, 14, { t: 'paprsek', sp: 1.5, b: { tez: 1.3, bud: 1.2 } })], { p: 'Trojnožka se žhavým ostřím.' }),
  sprcha: J('aa', 'Sprcha', 'tov', 2, [140, 70], 25, 2, 130, 110, 2, 6, 1.4, 'hover', ['tez', 'mech'], [Z(18, .7, 21, { c: 'v', t: 'plazma', sp: 2.6 })], { p: 'Roj plazmy proti letcům.' }),
  konev: J('art', 'Konev', 'tov', 2, [180, 150], 37, 3, 100, 120, 1, 4.2, 1.7, 'hover', ['tez', 'mech'], [Z(70, 4.4, 36, { t: 'plazmaG', sp: 4.6, min: 11, b: { bud: 1.6 } })], { p: 'Zalévá plazmou vzdálené cíle.' }),
  vcela: J('letec', 'Včela', 'let', 2, [170, 100], 29, 2, 110, 100, 1, 11, 1.4, 'vzduch', ['leh', 'mech', 'vzd'], [Z(16, .75, 12, { c: 'o', t: 'laser', b: { vzd: 1.3 } })], { vys: 11, p: 'Stíhací stroj se štítem.' }),
  cmelak: J('letT', 'Čmelák', 'let', 3, [300, 220], 48, 5, 260, 260, 3, 6.5, 2.7, 'vzduch', ['tez', 'mech', 'vzd'], [Z(60, 2.2, 15, { c: 'o', t: 'plazma', sp: 3, b: { tez: 1.2, bud: 1.2 } })], { vys: 14, p: 'Těžký křižník.' }),
  sekac: J('titan', 'Titán Sekáč', 'tov', 3, [650, 500], 90, 10, 1500, 1200, 5, 3.8, 4, 'chod', ['tez', 'mech', 'tit'], [Z(60, .9, 22, { t: 'paprsekV', sp: 2.5, b: { tez: 1.2, tit: 1.2, bud: 1.2 } })], { vys: 19, vid: 34, p: 'Trojnohý žací stroj, paprskem seče celé řady.',
    mod: [{ n: 'Úlový roj', p: 'Plazma proti letcům i pozemním cílům.', c: [150, 100], z: Z(24, .7, 24, { c: 'o', t: 'plazma', sp: 1.5, b: { vzd: 1.6 } }) }, { n: 'Květ štítu', p: '+900 štítu.', c: [150, 100], st: 900 }, { n: 'Druhá čočka', p: 'O polovinu rychlejší palba.', c: [200, 150], rych: 1.5 }] }),
  stepnice: J('hrdina', 'Štěpnice', 'hq', 1, [250, 100], 40, 4, 330, 380, 2, 6.6, 1.5, 'hover', ['tez', 'mech', 'hrd'], [Z(26, .7, 15, { c: 'o', t: 'paprsek', b: { tez: 1.2 } })], { p: 'Zahradnice, která začala pochybovat.', en: 1,
    sch: [{ n: 'Jarní mráz', p: 'Zmrazí nepřátele v oblasti na 5 s.', typ: 'mraz', dos: 26, r: 7, dur: 5, cd: 40 }, { n: 'Roub', p: 'Okamžitý skok na místo.', typ: 'skok', dos: 28, cd: 16 }, { n: 'Rozkvět', p: 'Spojencům kolem dobije 200 štítu.', typ: 'stit', r: 16, d: 200, cd: 48 }] }),
};
// budova: role, jméno, rozměr v políčkách, cena, čas, hp, štít, stupeň, potřebuje
const B = (role, n, s, c, t, hp, st, ts, o = {}) => ({ role, n, s, c, t, hp, st, ts, ar: 3, vid: 22, tag: ['bud'], z: [], pop: 0, ...o });
const sada = (r, L) => Object.fromEntries(Object.entries(L).map(([k, v]) => [r + '_' + k, { ...v, r }]));
export const BUD = {
  ...sada('lide', {
    hq: B('hq', 'Velitelství', 5, [400, 0], 80, 1700, 0, 1, { dop: 12, p: 'Cvičí ženisty, přijímá suroviny, zvyšuje stupeň základny.' }),
    zas: B('zas', 'Zásobovací sklad', 2, [100, 0], 20, 450, 0, 1, { dop: 10, p: 'Uživí dalších 10 jednotek.' }),
    tez: B('tez', 'Metanový vrt', 3, [75, 0], 22, 550, 0, 1, { p: 'Staví se na vývěr metanu.' }),
    kas: B('kas', 'Kasárna', 4, [150, 0], 36, 1000, 0, 1, { po: 'hq', p: 'Cvičí pěchotu.' }),
    tov: B('tov', 'Tankovka', 4, [200, 100], 46, 1250, 0, 1, { po: 'kas', p: 'Vyrábí stroje a titána.' }),
    vyz: B('vyz', 'Ústav doktora Prokopa', 3, [150, 100], 36, 850, 0, 2, { po: 'kas', p: 'Vylepšení zbraní a pancířů, odemyká nálet.' }),
    let: B('let', 'Letiště', 4, [200, 150], 46, 1050, 0, 2, { po: 'tov', p: 'Vrtulníky a bombardéry.' }),
    vez: B('vez', 'Kulometná věž', 2, [100, 0], 22, 500, 0, 1, { po: 'kas', vid: 26, z: [Z(10, .4, 16, { c: 'o', b: { leh: 1.2 } })], vz: 1, p: 'Obrana proti pěchotě a letcům.' }),
    vez2: B('vez2', 'Dělová pevnost', 3, [175, 75], 36, 900, 0, 2, { po: 'vyz', vid: 28, ar: 5, z: [Z(50, 1.8, 22, { t: 'kanon', sp: 2.5, b: { tez: 1.4, tit: 1.4 } })], vz: 1, p: 'Těžká obrana proti strojům.' }),
    sup: B('sup', 'Krakatitové silo', 4, [500, 500], 100, 1500, 0, 3, { po: 'vyz', p: 'Odpaluje krakatitovou pumu.' }),
  }),
  ...sada('mloci', {
    hq: B('hq', 'Hnízdo', 5, [400, 0], 80, 1800, 0, 1, { dop: 12, mok: 13, p: 'Líhne kopáče, přijímá suroviny, zvyšuje stupeň základny.' }),
    zas: B('zas', 'Čerpadlo', 2, [90, 0], 20, 400, 0, 1, { dop: 10, mok: 9, p: 'Rozlévá mokřad a uživí dalších 10 jednotek.' }),
    tez: B('tez', 'Jímka', 3, [75, 0], 22, 550, 0, 1, { mok: 5, p: 'Staví se na vývěr metanu.' }),
    kas: B('kas', 'Trdliště', 4, [150, 0], 34, 1050, 0, 1, { po: 'hq', mok: 6, p: 'Líhne pěchotu a úhoře.' }),
    tov: B('tov', 'Krunýřovna', 4, [200, 80], 46, 1300, 0, 1, { po: 'kas', mok: 6, p: 'Velcí tvorové a titán.' }),
    vyz: B('vyz', 'Mušle vědění', 3, [150, 100], 36, 850, 0, 2, { po: 'kas', mok: 5, p: 'Vylepšení a odemčení kyselého deště.' }),
    let: B('let', 'Vodíková jeskyně', 4, [180, 150], 46, 1050, 0, 2, { po: 'tov', mok: 5, p: 'Rejnoci a medúzy.' }),
    vez: B('vez', 'Ostnatec', 2, [100, 0], 22, 550, 0, 1, { po: 'kas', mok: 4, vid: 26, z: [Z(17, .8, 16, { c: 'o', t: 'harpuna' })], vz: 1, p: 'Obranný polyp proti všemu.' }),
    vez2: B('vez2', 'Kyselinový gejzír', 3, [170, 75], 36, 950, 0, 2, { po: 'vyz', mok: 5, vid: 28, z: [Z(46, 1.9, 21, { t: 'slina', sp: 3.2, b: { tez: 1.4, tit: 1.3 } })], vz: 1, p: 'Těžká obrana proti strojům.' }),
    sup: B('sup', 'Oko Lemurie', 4, [500, 500], 100, 1500, 0, 3, { po: 'vyz', mok: 6, p: 'Vyvolává Potopu.' }),
  }),
  ...sada('zahr', {
    hq: B('hq', 'Semeniště', 5, [400, 0], 80, 950, 850, 1, { dop: 12, pole: 24, p: 'Vyrábí Pecky, přijímá suroviny, zvyšuje stupeň základny.' }),
    zas: B('zas', 'Kořen', 2, [100, 0], 19, 220, 220, 1, { dop: 10, pole: 17, p: 'Napájí okolní budovy a uživí 10 jednotek.' }),
    tez: B('tez', 'Sosák', 3, [75, 0], 22, 300, 280, 1, { p: 'Staví se na vývěr metanu.' }),
    kas: B('kas', 'Pařeniště', 4, [150, 0], 36, 520, 500, 1, { po: 'hq', p: 'Vyrábí strážce.' }),
    tov: B('tov', 'Štěpkovna', 4, [200, 100], 46, 650, 620, 1, { po: 'kas', p: 'Vyrábí těžké stroje a titána.' }),
    vyz: B('vyz', 'Herbář', 3, [150, 100], 36, 430, 430, 2, { po: 'kas', p: 'Vylepšení a odemčení stáze.' }),
    let: B('let', 'Úl', 4, [200, 150], 46, 540, 520, 2, { po: 'tov', p: 'Vyrábí letce.' }),
    vez: B('vez', 'Bodlák', 2, [120, 0], 24, 250, 260, 1, { po: 'kas', vid: 26, z: [Z(20, .9, 17, { c: 'o', t: 'laser' })], vz: 1, p: 'Obrana proti všemu.' }),
    vez2: B('vez2', 'Slunečnice', 3, [190, 90], 38, 450, 480, 2, { po: 'vyz', vid: 28, z: [Z(56, 1.9, 22, { t: 'paprsek', sp: 1.5, b: { tez: 1.4, tit: 1.4 } })], vz: 1, p: 'Těžká obrana proti strojům.' }),
    sup: B('sup', 'Srpek', 4, [500, 500], 100, 800, 750, 3, { po: 'vyz', p: 'Přivolá Sklizeň z oběžné dráhy.' }),
  }),
};
for (const k in BUD) { const b = BUD[k]; b.typ = k; b.bud = 1; b.reg = b.r == 'mloci' ? 1.2 : 0; b.vys = b.s * 1.6; }
const RS = { zenista: 'lide', kopac: 'mloci', pecka: 'zahr' }; { let r = ''; for (const k in JED) { r = RS[k] || r; JED[k].r0 = JED[k].r; JED[k].r = r; JED[k].typ = k; JED[k].reg ??= r == 'mloci' ? .6 : 0; } }
export const D = { ...JED, ...BUD };
export const role = {}; for (const k in D) (role[D[k].r] ??= {})[D[k].role] = k; // role.lide.tank = 'zizka'
// vylepšení: ef [koho (role nebo druh nebo *), co, násobek, přídavek]
const stup = (n, p, ef, c = 100) => ({ n, p, ef, max: 3, c: [c, c], t: 55 });
const UPS = {
  utok: ['Zbraně', '+12 % poškození za stupeň.'], pan: ['Pancíř', '+1 pancíř a +5 % zdraví za stupeň.'],
};
export const VYL = {
  utok: stup(...UPS.utok, [['*', 'd', 1.12, 0]]), pan: stup(...UPS.pan, [['*', 'ar', 1, 1], ['*', 'hp', 1.05, 0]]),
  lide_1: { r: 'lide', n: 'Automatické závěry', p: 'Střelci a raketníci pálí o 25 % rychleji.', max: 1, c: [125, 125], t: 60, ef: [['pech', 'cd', .8, 0], ['prot', 'cd', .8, 0]] },
  lide_2: { r: 'lide', n: 'Dálkoměry', p: 'Tanky, houfnice a pevnosti dostřelí o 3 m dál.', max: 1, c: [150, 150], t: 70, ts: 2, ef: [['tank', 'dos', 1, 3], ['art', 'dos', 1, 3], ['vez2', 'dos', 1, 3]] },
  lide_3: { r: 'lide', n: 'Samoopravné pláty', p: 'Stroje se samy opravují.', max: 1, c: [200, 200], t: 80, ts: 3, ef: [['mech', 'reg', 1, 2.5]] },
  mloci_1: { r: 'mloci', n: 'Ploutve', p: 'Živí tvorové se pohybují o 18 % rychleji.', max: 1, c: [125, 125], t: 60, ef: [['bio', 'v', 1.18, 0]] },
  mloci_2: { r: 'mloci', n: 'Žíravý sliz', p: 'Krabi a gejzíry mají o 25 % silnější kyselinu.', max: 1, c: [150, 150], t: 70, ts: 2, ef: [['tank', 'd', 1.25, 0], ['vez2', 'd', 1.25, 0]] },
  mloci_3: { r: 'mloci', n: 'Věčná obnova', p: 'Všechno živé se hojí mnohem rychleji.', max: 1, c: [200, 200], t: 80, ts: 3, ef: [['bio', 'reg', 1, 2.2]] },
  zahr_1: { r: 'zahr', n: 'Hustý lak', p: 'O 25 % silnější štíty.', max: 1, c: [150, 150], t: 65, ef: [['*', 'st', 1.25, 0]] },
  zahr_2: { r: 'zahr', n: 'Broušená čočka', p: 'Žabky a Kosy dostřelí o 3 m dál.', max: 1, c: [150, 150], t: 70, ts: 2, ef: [['prot', 'dos', 1, 3], ['tank', 'dos', 1, 3]] },
  zahr_3: { r: 'zahr', n: 'Fotosyntéza', p: 'Štíty se začnou dobíjet dvakrát dřív.', max: 1, c: [200, 200], t: 80, ts: 3, ef: [['*', 'sreg', 1, 1]] },
};
export const STUPEN = { 2: { n: 'Druhý stupeň', c: [200, 150], t: 65 }, 3: { n: 'Třetí stupeň', c: [350, 300], t: 90 } };
// tři speciální zbraně každé rasy; po = která budova musí stát
export const MOC = {
  lide: [
    { n: 'Kobercový nálet', p: 'Bombardéry zasypou pás dlouhý 40 metrů.', typ: 'nalet', po: 'vyz', ts: 2, cd: 130, r: 6, del: 40, d: 120, vyb: 9 },
    { n: 'Výsadek', p: 'Osm střelců a dva raketníci seskočí kamkoli, kam vidíš.', typ: 'vysadek', po: 'let', ts: 2, cd: 170, r: 7, kdo: ['strelec', 8, 'raketnik', 2] },
    { n: 'Krakatitová puma', p: 'Jediná rána smete celou základnu.', typ: 'puma', po: 'sup', ts: 3, cd: 300, r: 21, d: 1700, sup: 1 }],
  mloci: [
    { n: 'Kyselý déšť', p: 'Mrak 14 s leptá vše pod sebou.', typ: 'dest', po: 'vyz', ts: 2, cd: 130, r: 12, d: 17, dur: 14 },
    { n: 'Podzemní průval', p: 'Ze země vyrazí deset bojovníků a dva krabi.', typ: 'pruval', po: 'tov', ts: 2, cd: 170, r: 7, kdo: ['bojovnik', 10, 'krab', 2] },
    { n: 'Potopa', p: 'Země klesne pod hladinu. Lidské pozemní jednotky se utopí, voda opadne za 45 s.', typ: 'potopa', po: 'sup', ts: 3, cd: 300, r: 20, d: 1250, dur: 45, sup: 1 }],
  zahr: [
    { n: 'Stáze', p: 'Čas se v kruhu zastaví na 9 s. Zmrazené jednotky dostávají dvojnásobné poškození.', typ: 'staze', po: 'vyz', ts: 2, cd: 130, r: 11, dur: 9 },
    { n: 'Přesazení', p: 'Přenese vybrané jednotky (až 24) kamkoli, kam vidíš.', typ: 'presun', po: 'let', ts: 2, cd: 150, r: 9 },
    { n: 'Sklizeň', p: 'Orbitální paprsek 12 s seče pás krajiny.', typ: 'sklizen', po: 'sup', ts: 3, cd: 300, r: 8, del: 55, d: 230, dur: 12, sup: 1 }],
};
export const POP_MAX = 160, NOSI = 6, NOSI_M = 5;
