
import os, sys
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT, TA_CENTER
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph, Spacer, PageBreak, Table, TableStyle,
                                KeepTogether, ListFlowable, ListItem, NextPageTemplate)
from reportlab.platypus.tableofcontents import TableOfContents

def _fontdir():
    for d in ('/usr/share/fonts/truetype/dejavu', '/usr/share/fonts/dejavu', '/usr/share/fonts/TTF'):
        if os.path.exists(os.path.join(d, 'DejaVuSans.ttf')):
            return d
    import matplotlib
    return os.path.join(os.path.dirname(matplotlib.__file__), 'mpl-data/fonts/ttf')
fd = _fontdir()
pdfmetrics.registerFont(TTFont('DV', os.path.join(fd, 'DejaVuSans.ttf')))
pdfmetrics.registerFont(TTFont('DVB', os.path.join(fd, 'DejaVuSans-Bold.ttf')))
_ob = os.path.join(fd, 'DejaVuSans-Oblique.ttf')
pdfmetrics.registerFont(TTFont('DVI', _ob if os.path.exists(_ob) else os.path.join(fd, 'DejaVuSans.ttf')))
from reportlab.pdfbase.pdfmetrics import registerFontFamily
registerFontFamily('DV', normal='DV', bold='DVB', italic='DVI', boldItalic='DVB')

class Doc(BaseDocTemplate):
    def __init__(self, path, title, version, color, dark_text=False, **kw):
        super().__init__(path, pagesize=A4, leftMargin=20*mm, rightMargin=20*mm, topMargin=24*mm, bottomMargin=20*mm,
                         title=title, author="Marek Chromý", **kw)
        self.title_s, self.version, self.color, self.dark_text = title, version, colors.HexColor(color), dark_text
        fr = Frame(self.leftMargin, self.bottomMargin, self.width, self.height, id='f')
        cover = Frame(20*mm, 20*mm, self.width, A4[1]-40*mm, id='c')
        self.addPageTemplates([PageTemplate(id='cover', frames=[cover], onPage=self.draw_cover),
                               PageTemplate(id='body', frames=[fr], onPage=self.draw_page)])
    def draw_cover(self, c, d):
        c.saveState()
        c.setFillColor(self.color); c.rect(0, A4[1]-95*mm, A4[0], 95*mm, stroke=0, fill=1)
        c.setFillColor(colors.HexColor('#1f2937') if self.dark_text else colors.white)
        c.setFont('DVB', 40); c.drawString(20*mm, A4[1]-55*mm, self.title_s)
        c.setFont('DV', 15); c.drawString(20*mm, A4[1]-68*mm, "Uživatelská příručka")
        c.setFont('DV', 12); c.drawString(20*mm, A4[1]-80*mm, f"Verze {self.version}")
        c.restoreState()
    def draw_page(self, c, d):
        c.saveState()
        c.setFillColor(self.color); c.rect(0, A4[1]-8*mm, A4[0], 8*mm, stroke=0, fill=1)
        c.setFont('DV', 8.5); c.setFillColor(colors.HexColor('#6b7280'))
        c.drawString(20*mm, 12*mm, f"{self.title_s} {self.version} – uživatelská příručka")
        c.drawRightString(A4[0]-20*mm, 12*mm, f"strana {d.page}")
        c.restoreState()
    def afterFlowable(self, f):
        if isinstance(f, Paragraph) and f.style.name in ('H1', 'H2'):
            lvl = 0 if f.style.name == 'H1' else 1
            key = 'k' + str(self.seq.nextf('toc'))
            self.canv.bookmarkPage(key)
            self.notify('TOCEntry', (lvl, f.getPlainText(), self.page, key))

def styles(color):
    c = colors.HexColor(color)
    S = {}
    S['body'] = ParagraphStyle('body', fontName='DV', fontSize=10.5, leading=14.8, spaceAfter=5, textColor=colors.HexColor('#1f2937'))
    S['H1'] = ParagraphStyle('H1', parent=S['body'], fontName='DVB', fontSize=20, leading=25, spaceBefore=6, spaceAfter=10, keepWithNext=1, textColor=colors.HexColor('#111827'))
    S['OBS'] = ParagraphStyle('OBS', parent=S['H1'])
    S['H2'] = ParagraphStyle('H2', parent=S['body'], fontName='DVB', fontSize=13.5, leading=18, spaceBefore=12, spaceAfter=5, keepWithNext=1, textColor=colors.HexColor('#111827'))
    S['cell'] = ParagraphStyle('cell', parent=S['body'], fontSize=9.5, leading=13, spaceAfter=0)
    S['cellb'] = ParagraphStyle('cellb', parent=S['cell'], fontName='DVB')
    S['lead'] = ParagraphStyle('lead', parent=S['body'], fontSize=12, leading=18, spaceAfter=10)
    S['toc1'] = ParagraphStyle('toc1', parent=S['body'], fontName='DVB', fontSize=10.5, leftIndent=0, spaceAfter=3)
    S['toc2'] = ParagraphStyle('toc2', parent=S['body'], fontSize=9.5, leftIndent=14, spaceAfter=1)
    S['color'] = c
    return S

def box(S, kind, title, text, color):
    bg = {'tip': '#ecfdf5', 'note': '#eff6ff', 'warn': '#fffbeb'}[kind]
    bar = {'tip': '#22c55e', 'note': '#3b82f6', 'warn': '#f59e0b'}[kind]
    t = Table([[Paragraph(f"<b>{title}</b><br/>{text}", S['cell'])]], colWidths=[170*mm])
    t.setStyle(TableStyle([('BACKGROUND', (0,0), (-1,-1), colors.HexColor(bg)), ('LINEBEFORE', (0,0), (0,-1), 3, colors.HexColor(bar)),
                           ('LEFTPADDING', (0,0), (-1,-1), 10), ('RIGHTPADDING', (0,0), (-1,-1), 10),
                           ('TOPPADDING', (0,0), (-1,-1), 7), ('BOTTOMPADDING', (0,0), (-1,-1), 7)]))
    return [t, Spacer(1, 8)]

def steps(S, items, color):
    rows = []
    for i, it in enumerate(items, 1):
        rows.append([Paragraph(f"<b>{i}</b>", ParagraphStyle('n', parent=S['cell'], alignment=TA_CENTER, textColor=colors.white, fontName='DVB')),
                     Paragraph(it, S['cell'])])
    t = Table(rows, colWidths=[9*mm, 161*mm])
    st = [('VALIGN', (0,0), (-1,-1), 'MIDDLE'), ('TOPPADDING', (0,0), (-1,-1), 5), ('BOTTOMPADDING', (0,0), (-1,-1), 5),
          ('LINEBELOW', (1,0), (1,-2), 0.4, colors.HexColor('#e5e7eb'))]
    for i in range(len(rows)):
        st.append(('BACKGROUND', (0,i), (0,i), colors.HexColor(color)))
    t.setStyle(TableStyle(st))
    return [t, Spacer(1, 8)]

def bullets(S, items):
    return [ListFlowable([ListItem(Paragraph(x, S['body']), leftIndent=14) for x in items], bulletType='bullet', start='•', leftIndent=14,
                         bulletFontName='DV', bulletFontSize=10), Spacer(1, 4)]

def table(S, header, rows, widths, color):
    data = [[Paragraph(h, S['cellb']) for h in header]] + [[Paragraph(c, S['cellb'] if j == 0 else S['cell']) for j, c in enumerate(r)] for r in rows]
    t = Table(data, colWidths=[w*mm for w in widths], repeatRows=1)
    t.setStyle(TableStyle([('BACKGROUND', (0,0), (-1,0), colors.HexColor('#f3f4f6')), ('GRID', (0,0), (-1,-1), 0.4, colors.HexColor('#d1d5db')),
                           ('VALIGN', (0,0), (-1,-1), 'TOP'), ('TOPPADDING', (0,0), (-1,-1), 5), ('BOTTOMPADDING', (0,0), (-1,-1), 5)]))
    return [t, Spacer(1, 10)]

def build(path, title, version, color, dark, intro, sections):
    S = styles(color)
    d = Doc(path, title, version, color, dark)
    f = [NextPageTemplate('body'), Spacer(1, 105*mm), Paragraph(intro, S['lead']), PageBreak()]
    f.append(Paragraph("Obsah", S['OBS']))
    toc = TableOfContents(); toc.levelStyles = [S['toc1'], S['toc2']]
    f += [toc, PageBreak()]
    for sec in sections:
        f += sec(S, color)
    d.multiBuild(f)


P = lambda t, S: Paragraph(t, S['body'])


# ------------------------------------------------------------------ Tiskánek 4.0
def t_s1(S, c):
    f = [Paragraph("Co je Tiskánek", S['H1'])]
    f += [P("Tiskánek je <b>aplikace pro děti na Android</b> (mobil i tablet), která učí <b>psát a číst tiskací písmo</b> a počítat. Obsahuje psaní písmen a celých slov, slabikář s 30 lekcemi, čtení vět, příběhů a pohádek a hry. Dítě slyší hlas Vlasty, takže si poradí i tehdy, když ještě neumí číst.", S),
          P("<b>Bez reklam, bez plateb a bez internetu.</b> Postup se ukládá jen v zařízení. Aplikace funguje na Androidu 7 a novějším.", S)]
    f += [Paragraph("Co je nového ve verzi 4.0", S['H2'])]
    f += bullets(S, ["<b>50 ilustrovaných pohádek</b>, každá s vlastní celostránkovou ilustrací.",
                     "<b>Předčítání se zvýrazněním slov</b> – v pohádkách hraje hlas Vlasty a čtené slovo se zvýrazňuje podle nahrávky.",
                     "Tlačítko <b>Čtu sám</b> přepne do samostatného čtení.",
                     "<b>Zálohy pokroku</b> a tisk v části Pro rodiče.",
                     "Nové rozhraní ve stylu Matematikánka 4.0 a kompaktní profil dítěte s průběhem lekcí.",
                     "Hlas Vlasty mluví o 5 % rychleji a nahrávky začínají dřív."])
    f += [PageBreak()]
    return f


def t_s2(S, c):
    f = [Paragraph("Instalace", S['H1']), Paragraph("Instalace v Androidu", S['H2'])]
    f += [P("Aplikace se neinstaluje z Obchodu Play, ale přímo ze souboru <b>APK</b>.", S)]
    f += steps(S, ["Na telefonu nebo tabletu otevři stránku <b>github.com/krovak1/tiskanek/releases/latest</b> a stáhni soubor <b>APK</b>.",
                   "Prohlížeč se může zeptat, jestli soubor opravdu stáhnout. Potvrď <b>Stáhnout</b> nebo <b>Přesto stáhnout</b>.",
                   "Po stažení klepni v oznámení na <b>Otevřít</b> (nebo soubor najdi v aplikaci <b>Soubory → Stažené</b>).",
                   "Pokud Android napíše, že instalace z tohoto zdroje není povolená, klepni na <b>Nastavení</b>, zapni <b>Povolit z tohoto zdroje</b> a vrať se zpět.",
                   "Klepni na <b>Instalovat</b>. Když se ozve Play Protect, zvol <b>Další podrobnosti → Přesto nainstalovat</b>.",
                   "Hotovo – ikona Tiskánku je mezi aplikacemi."], c)
    f += [Paragraph("Aktualizace", S['H2'])]
    f += [P("Novější verzi nainstaluješ stejným postupem přes starou. Postup dětí a nastavení zůstanou zachované.", S)]
    f += box(S, 'warn', "Přechod z testovací verze RC1", "Verze RC1 se instalovala vedle běžné aplikace a ukládala postup odděleně. Před přechodem v ní <b>exportuj zálohu</b>. V aplikaci 4.0 ji načti přes <b>Pro rodiče → Záloha pokroku</b>. Obnovení ze zálohy <b>nahradí všechny profily i nastavení</b>.", c)
    f += box(S, 'note', "Podpis aplikace", "Pokud Android při aktualizaci hlásí konflikt podpisu, starou verzi nejdřív odinstaluj. Nezapomeň předtím uložit zálohu pokroku – odinstalace smaže postup uložený v zařízení.", c)
    f += [PageBreak()]
    return f


def t_s3(S, c):
    f = [Paragraph("Hlavní nabídka", S['H1'])]
    f += [P("Po spuštění se Tiskánek ozve a nabídne činnosti. Za splněná cvičení dítě sbírá <b>hvězdy</b>.", S)]
    f += table(S, ["Činnost", "Co se dítě naučí"], [
        ["Písmena", "psát tiskací písmena (velká i malá, s háčky a čárkami), číslice, čáry a tvary"],
        ["Slova", "psát celá slova – 129 slov od třípísmenných po sedmipísmenná"],
        ["Slabikář", "číst – 30 lekcí, skládání slabik a čtení slov po slabikách s obloučky"],
        ["Počítám", "čísla 0–10, porovnávání, sčítání, odčítání a tvary"],
        ["Čtu si", "slova, první věty, krátké příběhy a 50 ilustrovaných pohádek"],
        ["Hraji si", "15 her včetně pexesa a procvičování slabik"],
        ["Pro rodiče", "děti a postup, nastavení, zálohy, tisk a připnutí obrazovky (chráněno příkladem)"]], [35, 135], c)
    f += [Paragraph("Písmena – psaní písmen", S['H2'])]
    f += steps(S, ["Vyber skupinu: <b>VELKÁ</b>, <b>malá</b>, <b>123</b> (číslice) nebo <b>Čáry a tvary</b> (uvolňovací cviky pro ruku).",
                   "Klepni na písmeno. Tiskánek ho přečte a ukáže, jak se píše.",
                   "Dítě písmeno <b>obtahuje prstem</b> nebo stylusem ve třech stupních: <b>se šipkami</b> → <b>bez šipek</b> → <b>samostatně na linky</b>.",
                   "Když tah nesedí, Tiskánek vyzve ke druhému pokusu."], c)
    f += box(S, 'note', "Pro menší děti", "V části Pro rodiče zapni <b>Tolerantnější obtahování</b> – aplikace odpustí větší nepřesnost.", c)
    f += [Paragraph("Slova – psaní celých slov", S['H2'])]
    f += [P("Začíná se krátkými slovy a postupně přibývají delší až po sedmipísmenná. Každé slovo se píše ve třech stupních:", S)]
    f += bullets(S, ["<b>po písmenech</b> – každé písmeno zvlášť se vzorem,", "<b>celé slovo se vzorem</b> – dítě píše celé slovo a vidí předlohu,", "<b>samo na linky</b> – bez předlohy."])
    f += [PageBreak()]
    return f


def t_s4(S, c):
    f = [Paragraph("Čtení a počítání", S['H1']), Paragraph("Slabikář – čtení", S['H2'])]
    f += bullets(S, ["30 lekcí v pořadí jako ve škole: nejdřív <b>M, A, Á</b>, samohlásky a <b>L</b>, pak postupně další písmena až po <b>Ch, F, G, Ď Ť Ň</b> a <b>Ě</b>.",
                     "Dítě v lekci <b>skládá slabiky</b> (M + A = MA) a <b>čte slova po slabikách</b> – slabiky jsou spojené obloučky jako ve školním slabikáři.",
                     "Ve slovech jsou jen písmena, která už dítě probralo.",
                     "Na písmeno, slabiku nebo slovo stačí klepnout a Tiskánek je přečte nahlas. Tlačítko <b>Napsat</b> u písmena otevře jeho psaní."])
    f += [Paragraph("Počítám", S['H2'])]
    f += [P("Cvičení: <b>číslice</b> (počítání klepáním a psaní číslic), <b>Kolik jich je?</b>, <b>Najdi číslo</b>, <b>Kde je jich víc?</b>, <b>Které číslo chybí?</b>, <b>sčítání</b>, <b>odčítání</b> a <b>tvary</b>. Začíná se do 5. Když dítě cvičení zvládá, přejde se do 10.", S)]
    f += [Paragraph("Čtu si", S['H2'])]
    f += bullets(S, ["<b>Slova</b> s odkrývacím obrázkem – dítě slovo přečte a pak se odkryje obrázek pro kontrolu.",
                     "<b>První věty</b> – přes 360 krátkých vět podle písmen celé abecedy, vždy jen z probraných písmen.",
                     "<b>Věty s výběrem obrázku</b> – přečíst větu a vybrat, co k ní patří.",
                     "<b>12 krátkých příběhů</b> složených jen z písmen, která dítě už probralo.",
                     "<b>50 ilustrovaných pohádek</b> s vlastní celostránkovou ilustrací.",
                     "<b>Slovníček</b>."])
    f += [Paragraph("Pohádky s hlasem Vlasty", S['H2'])]
    f += [P("Po výběru pohádky se automaticky spustí hlas Vlasty a čtené slovo se zvýrazňuje podle nahrávky.", S)]
    f += bullets(S, ["Klepnutím na slovo pokračuješ čtením od něj.", "Klepnutím na ilustraci zobrazíš celý obrázek, dalším klepnutím se vrátíš k textu.",
                     "K dispozici je <b>pauza</b>, <b>výběr tempa</b>, <b>přeskakování vět</b> a <b>otázky na porozumění</b>.",
                     "Tlačítkem <b>Čtu sám</b> přepneš do samostatného čtení bez hlasu."])
    f += box(S, 'tip', "Nejdřív samo, pak s hlasem", "Dítě má při procvičování čtení číst nejdřív samo. Hlas pomáhá teprve potom – aby se dítě opravdu učilo číst, ne jen poslouchat.", c)
    f += [Paragraph("Hraji si", S['H2'])]
    f += [P("V nabídce je <b>15 her</b>. Patří mezi ně například <b>Najdi písmeno</b>, <b>Co začíná na…</b>, <b>Slož slovo</b> a <b>Pexeso</b>, a také procvičování slabik. Tlačítko <b>Ještě jednou</b> spustí další kolo.", S)]
    return f


def t_s5(S, c):
    f = [Paragraph("Pro rodiče", S['H1'])]
    f += [P("Tlačítko <b>Pro rodiče</b> je chráněné <b>příkladem na násobení</b>, aby se tam dítě nedostalo samo.", S)]
    f += bullets(S, ["<b>Děti</b> – na jednom zařízení může cvičit více dětí, každé se svým postupem.",
                     "<b>Postup a statistiky</b> – kolik písmen a číslic dítě zvládlo samostatně a kde je ve slabikáři. Postup je uložený jen v tomto zařízení.",
                     "<b>Záloha pokroku</b> – uložení a načtení postupu. Načtení zálohy nahradí všechny profily i nastavení.",
                     "<b>Tisk</b>.",
                     "<b>Připnutí obrazovky</b> – dítě pak neodejde do jiných aplikací."])
    f += [Paragraph("Nastavení", S['H2'])]
    f += bullets(S, ["<b>Číst jen VELKÝMI písmeny</b> – pro úplné začátečníky.", "<b>Barevně odlišit slabiky ve slovech</b> – pomáhá při čtení po slabikách.",
                     "<b>Tolerantnější obtahování</b> – pro menší děti."])
    f += box(S, 'tip', "Odemknutí připnuté obrazovky", "Připnutou obrazovku odemkneš podržením tlačítek <b>Zpět</b> a <b>Přehled</b>. Při ovládání gesty potáhni prstem zdola nahoru a podrž.", c)
    f += [Paragraph("Časté otázky", S['H1'])]
    f += [Paragraph("Aplikace nemluví.", S['H2']), P("Zkontroluj hlasitost médií (tlačítky hlasitosti) a režim ticha.", S),
          Paragraph("Dítě ztratilo postup po přeinstalaci.", S['H2']), P("Postup je uložený jen v zařízení. Při odinstalaci se smaže, aktualizace na novou verzi ho zachová. Před odinstalací proto ulož zálohu pokroku v části Pro rodiče.", S),
          Paragraph("Nová verze se nechce nainstalovat přes starou.", S['H2']), P("Stáhni APK znovu z nejnovějšího vydání. Pokud Android hlásí konflikt podpisu, starou verzi nejdřív odinstaluj (po uložení zálohy).", S)]
    f += [Paragraph("Odinstalace", S['H2']), P("Podrž prst na ikoně Tiskánku a zvol <b>Odinstalovat</b>.", S)]
    f += [Paragraph("Licence použitých děl", S['H2']), P("Písmo Andika – SIL OFL 1.1. Obrázky Noto Emoji – Apache 2.0. Český hlas Vlasta (cs-CZ-VlastaNeural).", S)]
    f += [Paragraph("Další informace", S['H2']),
          P("Poslední verzi aplikace, novinky a návody najdeš na <b>github.com/krovak1/tiskanek</b> a na webu <b>krovak1.github.io</b>. Tam je také aktuální verze této příručky.", S)]
    return f


# ------------------------------------------------------------------ Matematikánek 4.0
def m1(S, c):
    f = [Paragraph("Co je Matematikánek", S['H1'])]
    f += [P("Matematikánek je <b>česká matematika pro telefony a tablety s Androidem 7.0 a novějším</b>. Dětem od 1. do 9. třídy nabízí <b>116 témat</b>, každé v pěti úrovních obtížnosti, s náhodně generovanými příklady. Funguje <b>offline, bez reklam a bez nákupů</b>.", S),
          P("Každé téma má krátký <b>výklad s ukázkou řešení</b>, <b>český dabing</b> a <b>nápovědu při chybě</b>. Děti za práci sbírají nálepky, medaile a diplomy.", S)]
    f += [Paragraph("Co je nového ve verzi 4.0", S['H2'])]
    f += bullets(S, ["Matematika pro <b>1. až 9. třídu</b> ve <b>116 tématech</b> s pěti úrovněmi.",
                     "<b>Nový medvídek</b>, <b>mapa s cestami mezi tématy</b>, medaile a diplomy.",
                     "Pro starší žáky <b>přehled témat</b> a <b>číselná klávesnice</b>.",
                     "<b>Dětské profily</b>, <b>rodičovský PIN</b>, výsledky po tématech a <b>trénink slabších míst</b>.",
                     "<b>Zálohování všech profilů</b> do souboru JSON.",
                     "Český dabing včetně nápovědy."])
    f += [PageBreak()]
    return f


def m2(S, c):
    f = [Paragraph("Instalace a aktualizace", S['H1']), Paragraph("Instalace v Androidu", S['H2'])]
    f += [P("Aplikace se neinstaluje z Obchodu Play, ale přímo ze souboru <b>APK</b>. Funguje na telefonu nebo tabletu s Androidem 7.0 či novějším.", S)]
    f += steps(S, ["Na telefonu nebo tabletu otevři stránku <b>github.com/krovak1/matematikanek/releases/latest</b> a stáhni soubor <b>APK</b>.",
                   "Prohlížeč se může zeptat, jestli soubor opravdu stáhnout. Potvrď <b>Stáhnout</b> nebo <b>Přesto stáhnout</b>.",
                   "Po stažení soubor otevři (v oznámení nebo v aplikaci <b>Soubory → Stažené</b>).",
                   "Pokud Android napíše, že instalace z tohoto zdroje není povolená, klepni na <b>Nastavení</b>, zapni <b>Povolit z tohoto zdroje</b> a vrať se zpět.",
                   "Klepni na <b>Instalovat</b>. Když se ozve Play Protect, zvol <b>Další podrobnosti → Přesto nainstalovat</b>.",
                   "Hotovo – ikona Matematikánku je mezi aplikacemi."], c)
    f += [Paragraph("Aktualizace", S['H2'])]
    f += [P("Při aktualizaci <b>ponech původní aplikaci nainstalovanou</b> a nainstaluj novou verzi přes ni. Zůstane tak zachovaný postup dětí.", S)]
    f += box(S, 'warn', "Záloha před odinstalací", "Pokud aplikaci odinstaluješ, smaže se postup uložený v zařízení. Předem ho ulož v nabídce <b>Rodiče → Zálohovat všechny profily</b>.", c)
    f += [PageBreak()]
    return f


def m3(S, c):
    f = [Paragraph("Jak se s aplikací pracuje", S['H1'])]
    f += [Paragraph("Ročníky a mapa", S['H2']),
          P("Učivo je rozdělené po ročnících. Každý ročník má svou krajinu a mapu s <b>cestami mezi tématy</b>. Starší žáci mají k dispozici i <b>přehled témat</b> a pohodlnou <b>číselnou klávesnici</b> pro zadávání výsledků.", S)]
    f += table(S, ["Ročník", "Krajina na mapě"], [["1. třída", "Louka čísel"], ["2. třída", "Sčítací les"], ["3. třída", "Hory násobilky"], ["4. třída", "Hrad velikánů"], ["5. třída", "Vesmír zlomků"]], [40, 130], c)
    f += [Paragraph("Téma, úrovně a příklady", S['H2'])]
    f += steps(S, ["Vyber ročník a téma na mapě.", "Přečti si <b>učebnici</b>: výklad, jak postupovat, a tip s ukázkou řešení. Aplikace mluví česky.",
                   "Řeš příklady. Každé téma má <b>pět úrovní</b> a příklady se generují náhodně, takže se nikdy nevyčerpají.",
                   "Když uděláš chybu, ozve se <b>nápověda</b> a můžeš to zkusit znovu.",
                   "Za splněná témata získáš <b>medaile</b> a <b>diplomy</b>."], c)
    f += [Paragraph("Denní výzva, mix a odměny", S['H2'])]
    f += bullets(S, ["<b>Denní výzva</b> – krátká výzva na každý den.", "<b>Mix</b> – směs různých příkladů.", "<b>Série dní</b> – odměna za pravidelné cvičení.",
                     "<b>Nálepky</b>, <b>medaile</b> a <b>diplomy</b> za postup."])
    f += box(S, 'tip', "Trénink slabších míst", "Aplikace si pamatuje výsledky po tématech a nabídne <b>trénink slabších míst</b>, kde dítě dělá nejvíc chyb.", c)
    f += [PageBreak()]
    return f


def m4(S, c):
    f = [Paragraph("Rodiče a profily", S['H1'])]
    f += bullets(S, ["<b>Dětské profily</b> – každé dítě má vlastní postup, výsledky a odměny.", "<b>Rodičovský PIN</b> chrání část pro rodiče.",
                     "<b>Výsledky po tématech</b> ukážou, co dítě umí a kde potřebuje pomoc.", "<b>Trénink slabších míst</b> zaměří procvičování na chyby."])
    f += [Paragraph("Zálohování postupu", S['H2'])]
    f += [P("V nabídce <b>Rodiče → Zálohovat všechny profily</b> uložíš postup do souboru <b>JSON</b>. Soubor můžeš použít k přenosu postupu na jiné zařízení.", S)]
    f += box(S, 'warn', "Co záloha obsahuje", "Záloha obsahuje <b>jména a výsledky dětí</b>. Ulož ji na soukromé místo. <b>PIN a rozpracované příklady se nepřenášejí.</b>", c)
    f += [Paragraph("Časté otázky", S['H2'])]
    f += [Paragraph("Dítě ztratilo postup po přeinstalaci.", S['H2']), P("Postup je uložený jen v zařízení. Při odinstalaci se smaže. Před odinstalací si proto ulož zálohu. Při běžné aktualizaci ponech původní aplikaci nainstalovanou.", S),
          Paragraph("Aplikace nemluví.", S['H2']), P("Zkontroluj hlasitost médií a režim ticha na zařízení.", S),
          Paragraph("Funguje bez internetu?", S['H2']), P("Ano. Aplikace funguje celá offline, bez reklam a bez nákupů.", S),
          Paragraph("Odinstalace", S['H2']), P("Podrž prst na ikoně Matematikánku a zvol <b>Odinstalovat</b>.", S)]
    f += [PageBreak()]
    return f


def m5(S, c):
    f = [Paragraph("Přehled učiva", S['H1'])]
    f += [P("Aplikace pokrývá počítání, čas, peníze, slovní úlohy, zlomky, procenta, geometrii, rovnice, funkce, pravděpodobnost a statistiku. U každého tématu je výklad a pět úrovní příkladů.", S)]
    data = {
    "1. třída – Louka čísel": ["Počítáme", "Do deseti", "Víc a míň", "Sčítání", "Odčítání", "Větší, menší", "Řady čísel", "Doplň do 10", "Tvary", "Do dvaceti", "Hodiny", "Příběhy", "Před a za", "Dvojnásobek", "Tři sčítance", "Chybí číslo", "Dny v týdnu", "Co sem patří"],
    "2. třída – Sčítací les": ["Čísla do 100", "Sčítání do 100", "Odčítání do 100", "Násobilka 2, 5, 10", "Násobilka 3 a 4", "Sudá a lichá", "Peníze", "Délka", "Půl a čtvrt", "Příběhy", "Dvojnásobek a polovina", "Číselná osa", "Zaokrouhlení na desítky", "Chybí číslo", "Měsíce", "Hodiny po pěti", "Tři sčítance do 100", "Vzory a logika"],
    "3. třída – Hory násobilky": ["Čísla do 1000", "Sčítání do 1000", "Odčítání do 1000", "Násobilka 6 až 10", "Dělení", "Dělení se zbytkem", "Zlomky", "Obvod", "Jednotky", "Římské číslice", "Příběhy", "Pořadí operací", "Neznámá", "Zaokrouhlování", "Zlomek z čísla", "Obsah čtverce", "Čas v minutách", "Osa do 1000", "Logické úlohy"],
    "4. třída – Hrad velikánů": ["Velká čísla", "Zaokrouhlování", "Písemné násobení", "Písemné dělení", "Zlomky", "Záporná čísla", "Obvod a obsah", "Převody jednotek", "Příběhy", "Písemné sčítání", "Dělitelnost", "Úhly", "Souřadnice", "Průměr", "Pořadí operací", "Neznámá a rovnice", "Číselná osa"]}
    for k, v in data.items():
        f += [Paragraph(k, S['H2']), P(" · ".join(v), S)]
    f += [Paragraph("5. třída – Vesmír zlomků a starší ročníky", S['H2']),
          P("Pátá třída pokračuje například desetinnými čísly, sčítáním desetin, převodem zlomků na desetinná čísla, procenty a násobky a prvočísly. Šestý až devátý ročník navazují dalšími tématy včetně rovnic, funkcí, pravděpodobnosti a statistiky.", S)]
    f += [Paragraph("Licence a zdroje", S['H2']),
          P("Poslední verzi, novinky a instalaci najdeš na <b>github.com/krovak1/matematikanek</b> a na webu <b>krovak1.github.io</b>. Tam je také aktuální verze této příručky.", S)]
    return f


if __name__ == '__main__':
    out = sys.argv[1] if len(sys.argv) > 1 else 'assets/docs'
    os.makedirs(out, exist_ok=True)
    build(os.path.join(out, 'tiskanek-prirucka.pdf'), "Tiskánek", "4.0", '#ec4899', False,
          "Aplikace pro děti na Android – psaní a čtení tiskacího písma, slabikář, počítání a hry. Bez reklam, plateb a internetu.",
          [t_s1, t_s2, t_s3, t_s4, t_s5])
    build(os.path.join(out, 'matematikanek-prirucka.pdf'), "Matematikánek", "4.0", '#eab308', True,
          "Česká matematika pro telefony a tablety s Androidem – 1. až 9. třída, 116 témat, pět úrovní, mapa, profily a trénink slabších míst. Offline, bez reklam a nákupů.",
          [m1, m2, m3, m4, m5])
