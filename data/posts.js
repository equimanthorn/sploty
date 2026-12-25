/**
 * Konfiguracja bloga Sploty oraz lista artykułów.
 *
 * Wątki tematyczne: Technologia, Muzyka, Filozofia, Język, Piastowie.
 * Aby dodać nowy wpis, dopisz kolejny obiekt na początku tablicy BLOG_POSTS.
 *
 * ZDJĘCIA I GALERIE W POSTACH:
 * 1) Pojedyncze zdjęcie w treści (content):
 *      ![Podpis pod zdjęciem](images/moj-plik.jpg)
 * 2) Galeria śródtekstowa — wpisz 2 lub więcej zdjęć jedno pod drugim bez pustej linii:
 *      ![Pierwsze zdjęcie](images/foto-1.jpg)
 *      ![Drugie zdjęcie](images/foto-2.jpg)
 *      ![Trzecie zdjęcie](images/foto-3.jpg)
 * 3) Dedykowana galeria pod artykułem — dodaj pole `gallery` (i opcjonalnie `galleryTitle`):
 *      galleryTitle: 'Galeria · Dokumentacja',
 *      gallery: [
 *        { src: 'images/foto-1.jpg', caption: 'Opis pierwszego kadru' },
 *        { src: 'images/foto-2.jpg', caption: 'Opis drugiego kadru' }
 *      ]
 */

window.SITE_CONFIG = {
  siteName: 'Sploty',
  tagline: 'Technologia · Muzyka · Filozofia · Język · Północ · Piastowie',
  author: 'ᛖᚲᚹᛁᛗᚨᚾᚦᛟᚱᚾ',
  authorLabel: 'Equimanthorn',
  email: 'kontakt@example.com',
  intro:
    'Zapiski ze styku <em>technologii</em>, ekstremalnego <em>metalu</em>, <em>filozofii</em>, <em>języka</em>, <em>mitów północy</em> oraz <em>państwa Piastów i wczesnego polskiego średniowiecza</em>. Surowy indeks myśli — pod patronatem Huginna i Muninna.',
  footerLinks: [
    { label: 'GitHub', url: 'https://github.com/' },
    { label: 'Kontakt', url: 'mailto:kontakt@example.com' }
  ],
  now: {
    updated: '2026-11-27',
    listening: {
      title: 'Bathory — Blood Fire Death / Hammerheart',
      note: 'Surowy epos Północy i wczesne zalążki viking metalu.'
    },
    reading: {
      title: 'Przemysław Urbańczyk — Mieszko Pierwszy Tajemniczy',
      note: 'Krytyczne spojrzenie na narodziny państwa Piastów i źródła z X wieku.'
    },
    researching: {
      title: 'Dendrochronologia grodów wielkopolskich i kontakty z Wolinem',
      note: 'Związki rzemiosła i uzbrojenia z Ostrowa Lednickiego ze światem skandynawskim.'
    }
  },
  miscellanea: {
    title: 'Miscellanea',
    lead: 'Rzeczy pomieszane, drobne znaleziska, odsłuchy, wypisy z kronik i lektur oraz glosy na marginesie.',
    etymologyLabel: 'Nota etymologiczna · łac.',
    etymologyText:
      'W języku łacińskim słowo <em>miscellanea</em> (rzeczy pomieszane, różności) jest urzeczownikowioną formą liczby mnogiej rodzaju nijakiego (<em>neutrum pluralis</em>) od przymiotnika <em>miscellaneus, -a, -um</em> (różnorodny, mieszany).'
  },
  about: {
    title: 'O Splotach',
    lead: 'Pozornie odległe dziedziny — od architektury kodu i dźwięku po grody pierwszych Piastów — które w praktyce zadają bardzo podobne pytania o formę, strukturę i trwałość.',
    avatar: 'images/equimanthorn.jpg',
    avatarCaption: 'ᛖᚲᚹᛁᛗᚨᚾᚦᛟᚱᚾ · Equimanthorn',
    content: `
**Sploty** to osobiste archiwum esejów i notatek wokół dziedzin, które najczęściej wracają w moich rozmowach, lekturach i odsłuchach.

## Główne wątki

- **Technologia (ᚲ Kenaz)** — narzędzia, prostota architektury, trwałość zwykłego tekstu i to, jak systemy cyfrowe kształtują naszą uwagę.
- **Muzyka (ᚦ Thurisaz)** — death metal i black metal czytane nie jako powierzchowna estetyka buntu, lecz jako laboratorium brzmienia, dysonansu, rytmu i przestrzeni.
- **Filozofia (ᛗ Mannaz)** — pytania o poznanie, granice racjonalności, tradycje symboliczne i sens pojęć, których używamy bez zastanowienia.
- **Język (ᚨ Ansuz)** — składnia, metafory, przekład i momenty, w których słowa zaczynają myśleć za nas.
- **Północ i Mity (ᛟ Othala)** — kultura nordycka, *Edda*, runy starszego futharku i motyw nici losu (*Urðr*), z którego wyrasta sama nazwa **Sploty**.
- **Piastowie i Wczesne Średniowiecze** — mechanizm budowy państwa Mieszka I i Bolesława Chrobrego, sieć wielkopolskich grodów (Gniezno, Poznań, Ostrów Lednicki, Giecz), konstrukcja dębowych wałów hakowych, najstarsze mennictwo, kroniki (Ibrahim ibn Jakub, Thietmar, *Dagome iudex*, Gall Anonim) oraz związki Piastów ze światem skandynawskim.

## Forma strony

Zrezygnowałem z wielkich zdjęć i wizualnego zgiełku. Strona działa w czystym **HTML, CSS i JavaScript** na **GitHub Pages** — jest zaprojektowana do spokojnego, wieczornego czytania.

Jeśli chcesz podyskutować o którymś z tekstów lub polecić płytę albo książkę, [napisz do mnie](mailto:kontakt@example.com).
`
  },
  privacy: {
    title: 'Polityka prywatności',
    updated: '2026-11-22',
    lead: 'Przejrzysta informacja o przetwarzaniu danych, plikach cookies i pamięci lokalnej przeglądarki na statycznej stronie Sploty.',
    content: `
Strona **Sploty** jest niekomercyjnym, statycznym dziennikiem osobistym udostępnianym za pośrednictwem usługi **GitHub Pages**. Szanuję prywatność czytelników — serwis **nie używa reklam, systemów śledzących, Google Analytics ani profilowania**.

## 1. Administrator danych i kontakt

Administratorem danych osobowych przekazywanych dobrowolnie w korespondencji jest autor strony (**Equimanthorn**). W sprawach związanych z prywatnością możesz skontaktować się mailowo: [kontakt@example.com](mailto:kontakt@example.com).

## 2. Pliki cookies i pamięć lokalna przeglądarki

Serwis nie instaluje marketingowych ani analitycznych plików cookies. Do zapamiętania wyłącznie Twoich technicznych preferencji wyglądu wykorzystuje pamięć lokalną przeglądarki (*localStorage* — technologię równoważną plikom cookies w rozumieniu przepisów ePrivacy / Prawa komunikacji elektronicznej):

- **sploty_theme** — zapamiętuje wybrany motyw kolorystyczny (*Inkaust* lub *Pergamin*),
- **sploty_font_scale** — zapamiętuje rozmiar pisma wybrany podczas lektury (*A− / A / A+*),
- **sploty_privacy_notice** — zapisuje informację o zamknięciu komunikatu o ciasteczkach, aby nie wyświetlał się przy każdej kolejnej wizycie.

Dane zapisane w pamięci lokalnej pozostają wyłącznie w Twojej przeglądarce i **nie są wysyłane na żaden serwer**. W komunikacie na dole strony możesz wybrać **tryb sesyjny** (bez trwałego zapisu w *localStorage*), a w dowolnym momencie wyczyścić zapisane ustawienia przyciskiem poniżej lub w ustawieniach przeglądarki.

## 3. Zewnętrzni dostawcy techniczni

Ze względów technicznych podczas ładowania strony przeglądarka nawiązuje połączenie z dwoma zewnętrznymi dostawcami:

1. **GitHub Pages** (GitHub, Inc. / GitHub B.V.) — hosting plików statycznych strony. Serwery GitHub mogą przetwarzać standardowe logi techniczne połączeń (w tym adres IP) w celu zapewnienia bezpieczeństwa i ciągłości działania usługi zgodnie z [Polityką prywatności GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).
2. **Google Fonts** (Google Ireland Ltd. / Google LLC) — ładowanie krojów pisma użytych w typografii strony (*IM Fell English SC*, *Cinzel*, *EB Garamond*, *IBM Plex Mono*, *Noto Sans Runic*), co wiąże się z technicznym przekazaniem adresu IP oraz nagłówków przeglądarki do serwerów czcionek Google.

## 4. Korespondencja e-mail

Strona nie posiada formularzy rejestracji, logowania ani komentarzy. Jeśli dobrowolnie napiszesz wiadomość e-mail na adres podany w serwisie, Twój adres e-mail i treść korespondencji będą przetwarzane wyłącznie w celu udzielenia odpowiedzi i prowadzenia rozmowy (podstawa prawna: art. 6 ust. 1 lit. f RODO — prawnie uzasadniony interes administratora) i nie będą udostępniane podmiotom trzecim.

## 5. Twoje prawa (RODO)

Na gruncie rozporządzenia RODO przysługuje Ci prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, wniesienia sprzeciwu oraz wniesienia skargi do organu nadzorczego (w Polsce: Prezes Urzędu Ochrony Danych Osobowych — [uodo.gov.pl](https://uodo.gov.pl/)).
`
  }
};

window.BLOG_POSTS = [
  {
    slug: 'bagno-bog-i-ofiary-w-torfie-etymologia-i-archeologia',
    title: 'Bagno, Bóg i torfowisko — gdzie kończy się etymologia, a zaczyna ołtarz Północy',
    date: '2026-12-25',
    category: 'Język',
    aiGenerated: true,
    aiNote:
      'Esej etymologiczno-archeologiczny przygotowany z udziałem sztucznej inteligencji (AI) na podstawie pytania autora.',
    excerpt:
      'Polskie bagno, Bóg i angielskie bog brzmią niemal identycznie — i wszystkie trzy sięgają praindoeuropejszczyzny, ale z trzech różnych rdzeni. Tam jednak, gdzie językoznawstwo stawia granicę, łączy je archeologia ofiar bagiennych.',
    soundtrack: {
      artist: 'Wardruna',
      title: 'Runaljod — Gap var Ginnunga (2009)'
    },
    content: `
W języku polskim mało jest par wyrazów tak kuszących dla wyobraźni jak **bagno** i **Bóg** — zwłaszcza gdy dopiszemy do nich jeszcze angielskie *bog* („torfowisko, bagno”). Aż chciałoby się wyprowadzić z tego prosty, poetycki wniosek: że w mowie naszych przodków bagno było po prostu „miejscem Boga”.

Kiedy jednak przyjrzymy się temu zagadnieniu z dyscypliną językoznawstwa porównawczego i archeologii, historia okazuje się jeszcze ciekawsza — bo rozgrywa się na dwóch zupełnie różnych piętrach: **w gramatyce** i **w religii**.

## Praindoeuropejskie korzenie słowa „bagno”

Polskie *bagno* (czeskie *bahno*, ukraińskie i rosyjskie *bagno*, litewskie dialektalne *bognà*) wywodzi się z prasłowiańskiego \`*bagno\`. Współcześni etymolodzy wskazują dwie główne drogi wiodące w głąb praindoeuropejszczyzny i najstarszej warstwy języków Europy:

- **Motywacja barwą torfowiska (Wiesław Boryś, Aleksander Brückner, Franciszek Sławski)** — wiąże \`*bagno\` z prasłowiańskim \`*bagrъ\` („czerwień, purpura, barwa rdzawa”; por. ukraińskie *bahryna* — „rdzawe trzęsawisko”). Oba wyrazy odnosi się do praindoeuropejskiego rdzenia \`*bʰeh₃g-\` („palić, prażyć, piec”, obecnego też w niemieckim *backen* i angielskim *bake*). Nazwa mokradła brałaby się zatem z **brunatno-rdzawej, „przypalonej” barwy wód torfowych i żelazistego szlamu**.
- **Północnoeuropejska warstwa błotna (Rick Derksen)** — zestawia słowiańskie \`*bagno\` (z hipotetycznej podstawy \`*bʰōgʰ-\` / \`*bʰogʰ-\`) z germańskimi określeniami mułu i szlamu, jak niderlandzkie i dolnoniemieckie *bagger* (skąd wzięła się polska *bagrownica*), dopuszczając udział bardzo starego, przedindoeuropejskiego substratu nizinnej Europy.

Współczesna nauka odrzuca natomiast dawniejsze próby łączenia *bagna* z praindoeuropejskim rdzeniem \`*bʰeg-\` (który dał niemieckie *Bach* — „strumień”), ponieważ bagno z definicji oznacza wodę stojącą i grząską, nie płynący ciek.

## Trzy słowa, trzy różne prardzenie

Największe zaskoczenie pojawia się wtedy, gdy zestawimy obok siebie polskie **bagno**, polskie **Bóg** i angielskie **bog**. Wszystkie trzy mają głębokie, praindoeuropejskie korzenie — ale są **fałszywymi przyjaciółmi**, wyrosłymi z trzech osobnych pni:

1. **Polskie „Bóg” (\`*bogъ\`)** pochodzi od praindoeuropejskiego rdzenia \`*bʰag-\` — „przydzielać, dzielić udział, darzyć losem”. Ten sam rdzeń przetrwał w sanskryckim *bhága* („dawca, pomyślność, pan”), staroperskim *baga* („bóg”) oraz w naszych słowach **bogaty** („ten, kto otrzymał udział”), **ubogi** („pozbawiony udziału”) i **zboże** (pierwotnie wszelki dobytek i szczęście).
2. **Angielskie „bog” („bagno, torfowisko”)** wywodzi się z praindoeuropejskiego \`*bʰewgʰ-\` („zginać, uginać się”, stąd angielskie *bow*) → praceltyckiego \`*buggos\` („miękki, uginający się pod stopą”) → irlandzkiego *bogach* („grząskie trzęsawisko”).
3. **Polskie „bagno” (\`*bagno\`)** wyrasta z odrębnego pnia barwy torfowej lub błotnego substratu (\`*bʰeh₃g-\` / \`*bʰogʰ-\`).

> Na poziomie samej etymologii „bagno” nie pochodzi od „Boga”. Ich uderzające podobieństwo brzmieniowe jest zbiegiem okoliczności — ale właśnie w tym miejscu kończy się gramatyka, a zaczyna archeologia.

## Tam, gdzie bagno naprawdę było ołtarzem: ofiary w torfie

To, czego nie spaja fonetyka, **nierozerwalnie łączy historia wierzeń dawnych Indoeuropejczyków**. Dla ludów Europy Północnej i Środkowej — Germanów, Celtów, Bałtów i Słowian — torfowisko nie było „brudnym nieużytkiem”, lecz **strefą liminalną (*sacrum*)**: przestrzenią, która nie jest ani stałym lądem, ani otwartym morzem, a więc działa jak naturalna brama między światem żywych a zaświatami.

- **„Ludzie z bagien” (bog bodies) i ofiary wotywne** — od epoki brązu po epokę żelaza (m.in. **Człowiek z Tollund**, Człowiek z Grauballe, kocioł z Gundestrup czy ogromne depozyty broni z duńskiego **Illerup Ådal**) składano w bagnach broń, kosztowności, zwierzęta i ludzi. Złożenie daru w torfie miało nieodwracalny sens: przedmiot pochłonięty przez bagno nie mógł już wrócić do rąk ludzkich — przechodził na wyłączną własność bóstw (*Bogów-Dawców* losu i urodzaju).
- **Wczesnosłowiański i piastowski ślad** — podobne depozyty wodno-bagienne znamy również z ziem polskich: od darów składanych na mokradłach po imponujące zbiory wczesnopiastowskiej broni wydobyte z mułów i dna jeziora przy mostach Ostrowa Lednickiego.
- **Późniejsza degradacja** — dopiero po chrystianizacji dawne, święte moczary i ich duchy opiekuńcze zostały zepchnięte do roli miejsc nieczystych: siedlisk biesów, czartów, błotników i utopców, co na stulecia nadało słowu *bagno* jego dzisiejszy, pejoratywny wydźwięk.

---

Czasem warto oprzeć się pokusie łatwej etymologii ludowej, bo prawda historyczna bywa głębsza niż gra słów. *Bagno* i *Bóg* nie są krewnymi w słowniku — ale przez tysiąclecia spotykały się twarzą w twarz na skraju północnych torfowisk.
`
  },
  {
    slug: 'nocturnus-death-metal-ktory-otworzyl-mnie-na-ambient',
    title: 'Nocturnus — death metal, który otworzył mnie na ambient',
    date: '2026-12-18',
    category: 'Muzyka',
    aiGenerated: true,
    galleryAiGenerated: true,
    aiNote:
      'Esej oraz towarzysząca mu galeria czterech grafik zostały przygotowane z udziałem sztucznej inteligencji (AI) na podstawie tematu wskazanego przez autora.',
    excerpt:
      'Zanim sięgnąłem po czysty ambient, pierwsze drzwi do zimnej, kosmicznej przestrzeni uchylił mi w 1990 roku florydzki Nocturnus — zespół, który w samym sercu brutalnego death metalu postawił pełnoetatowy syntezator.',
    soundtrack: {
      artist: 'Nocturnus',
      title: 'The Key (1990) / Thresholds (1992)'
    },
    content: `
Kiedy cofam się pamięcią do momentu, w którym świat brutalnego death metalu po raz pierwszy uchylił mi drzwi ku muzyce **ambient**, nie trafiam wcale na klasykę elektroniki lat siedemdziesiątych. Trafiam na październik 1990 roku, okładkę **Dana Seagrave’a** i debiutancki album florydzkiego **Nocturnus** — ***The Key***.

W tamtym czasie death metal z Tampy kojarzył się przede wszystkim z przyziemnym, mięsistym ciężarem. A jednak **Nocturnus** zrobił rzecz, która na zawsze zmieniła sposób, w jaki słyszę przestrzeń w ciężkiej muzyce: wpuścił między połamane, techniczne riffy zimny, kosmiczny oddech syntezatora.

## Klawisze w samym sercu Morrisound

Założony przez **Mike’a Browninga** (perkusistę, wokalistę i współzałożyciela wczesnego Morbid Angel) zespół nagrał *The Key* w legendarnym **Morrisound Studio** dla oficyny Earache Records. W tamtych realiach decyzja o uczynieniu z klawiszowca **Louisa Panzera** pełnoprawnego, stałego członka deathmetalowego składu była niemal herezją.

Klawisze na *The Key* — a dwa lata później również na *Thresholds* (1992) — nie pełniły roli grzecznego intra przed pierwszym uderzeniem perkusji:

- **Budowały trzeci wymiar aranżacji** — unosiły się nad technicznymi solówkami i połamaną rytmiką jak zimna mgła nad ruiną.
- **Zmieniały temperaturę gatunku** — zamiast klaustrofobicznej, dusznej piwnicy otwierały przed słuchaczem bezkresną, metaliczną pustkę kosmosu i obcych ruin.
- **Zatrzymywały czas** — w przejściach i interludiach (*Lake of Fire*, *Visions from Beyond the Grave*, *Andromeda Strain*, *Empire of the Sands*) rytm na chwilę cichł, a zostawały same niepokojące, długie plamy syntezatorowe, brzmiące jak fragmenty zapomnianego filmu science fiction.

> Zanim poznałem słowo „ambient”, słyszałem już jego obietnicę w chwilach, gdy gitary Nocturnus milkły, a w słuchawkach zostawał sam chłodny pogłos syntezatora Louisa Panzera.

## Kosmos, okultyzm i most ku ciszy

Sama koncepcja *The Key* — skrzyżowanie mrocznego science fiction z okultyzmem, opowieść o cyborgu cofającym się w czasie do roku zerowego — była na tle ówczesnej sceny czymś zupełnie osobnym. Ale jeszcze ważniejszy od fabuły okazał się **język dźwiękowy**, jaki ta wizja wymusiła.

Dla ucha wychowanego na przesterowanych gitarach Nocturnus działało jak idealny **most percepcyjny**. Oswajało słuchacza z długim wybrzmiewaniem pojedynczego akordu, z napięciem budowanym nie prędkością, lecz barwą i pogłosem, z chłodnym poczuciem ogromnej, nieludzkiej skali. Nic dziwnego, że po latach ten sam trop podjęły zespoły pokroju Blood Incantation (dochodząc na *Timewave Zero* aż do czystego, bezgitarowego kosmicznego ambientu) czy całe skrzydło atmosferycznego death i black metalu.

## Od „The Key” do „The Sound of Snow” i „Equimanthorn”

Patrząc z dzisiejszej perspektywy, moja droga do ambientu wydaje się zupełnie naturalna. Zaczęła się właśnie tam — w chwili, gdy w środku brutalnej płyty z 1990 roku odkryłem, że **największe wrażenie robią na mnie sekundy czystej, chłodnej przestrzeni**.

Z tego samego źródła biorą się późniejsze powroty zarówno do lodowatej ciszy *Motionfield*, jak i do dusznego, rytualnego mroku *Equimanthorn*. Nocturnus pokazało mi pierwszy raz, że prawdziwy ciężar w muzyce nie zależy wyłącznie od przesteru — czasem mieści się w jednym, powoli gasnącym dźwięku zawieszonym w ciemności.

---

Poniżej cztery surowe, kinowe kadry sci-fi wygenerowane przez sztuczną inteligencję — utrzymane w oszczędnej estetyce paleoastronautyki i starożytnych pozaziemskich megastruktur (bliżej *Prometeusza* i *Nowego początku* niż kiczowatego fantasy), domknięte ujęciem analogowego syntezatora z 1990 roku.
`,
    galleryTitle: 'Galeria · Starożytni kosmici i echo „The Key”',
    gallery: [
      {
        src: 'images/nocturnus-klucz-otchlani.jpg',
        caption: 'Półksiężycowy monolit — przedludzka, zwietrzała struktura obcego pochodzenia wrośnięta w bazaltowe klify w mroźnej mgle („Neolithic” / „The Key”)',
        aiGenerated: true
      },
      {
        src: 'images/nocturnus-jezioro-ognia.jpg',
        caption: 'Kaldera megastruktury — potężne, pozaziemskie łuki ze stopu i kamienia wyłaniające się nad geotermalną szczeliną („Lake of Fire”)',
        aiGenerated: true
      },
      {
        src: 'images/nocturnus-imperium-piaskow.jpg',
        caption: 'Wykopalisko w piasku — odsłonięte przez wiatr żebra pradawnego obcego statku wtopione w warstwy pustynnych skał („Empire of the Sands”)',
        aiGenerated: true
      },
      {
        src: 'images/nocturnus-echo-andromedy.jpg',
        caption: 'Analogowy pogłos — czarny, porysowany panel syntezatora i nikły ślad fali na oscyloskopie w ciemnym studiu (most od death metalu ku ambientowi)',
        aiGenerated: true
      }
    ]
  },
  {
    slug: 'darkthrone-od-soulside-journey-do-a-blaze-in-the-northern-sky',
    title: 'Porzucić doskonałość — dlaczego Darkthrone po „Soulside Journey” wybrało black metal',
    date: '2026-12-18',
    category: 'Muzyka',
    aiGenerated: true,
    aiNote: 'Esej przygotowany z udziałem sztucznej inteligencji (AI) na podstawie pytania i tematu wskazanego przez autora.',
    excerpt:
      'Mieli w rękach jeden z najlepszych technicznych albumów death metalowych początku lat 90. i otwartą drogę do sukcesu. Zamiast iść dalej, zamknęli gotowego następcę w szufladzie i rzucili się w lodowaty prymitywizm.',
    soundtrack: {
      artist: 'Darkthrone',
      title: 'Soulside Journey (1991) / A Blaze in the Northern Sky (1992)'
    },
    content: `
W historii muzyki ekstremalnej mało jest decyzji równie radykalnych jak zwrot norweskiego **Darkthrone** na przełomie 1991 i 1992 roku. Kiedy ukazało się ***Soulside Journey*** (1991), nagrane jesienią poprzedniego roku w sztokholmskim **Sunlight Studio** pod okiem Tomasa Skogsberga, zespół miał wszystko: techniczny kunszt, mroczną kosmiczną atmosferę, uznanie sceny i wsparcie brytyjskiej wytwórni Peaceville Records.

A jednak w ciągu kilkunastu miesięcy **Fenriz** i **Nocturno Culto** świadomie spalili ten most, odrzucili warsztatową sprawność i wydali ***A Blaze in the Northern Sky*** (1992) — album, który stał się kamieniem węgielnym norweskiej drugiej fali black metalu. Dlaczego porzucili gatunek, w którym byli wybitni?

## Przesyt gładkim death metalem

Rok 1991 był momentem, w którym death metal przestał być małym, groźnym podziemiem. Scena florydzka i szwedzka gwałtownie urosły, brzmienie stawało się coraz bardziej selektywne i sterylne, a kompozycje coraz częściej przypominały wyścig na precyzję oraz szybkość.

Dla Fenriza i Nocturno Culto ta profesjonalizacja okazała się zabójcza dla klimatu. W wywiadach wspominali później, że w „czystym”, coraz bardziej sportowym death metalu przestało im wystarczać prawdziwej ciemności — zniknęła dzikość, niepokój i poczucie obcowania z czymś niebezpiecznym.

## Zaginione ogniwo: „Goatlord” schowany w szufladzie

Przemiana nie wydarzyła się z dnia na dzień. Zanim w ogóle pojawił się pomysł na *A Blaze in the Northern Sky*, Darkthrone napisało i zarejestrowało na próbach instrumentalny materiał na drugi album — ***Goatlord***. Była to fascynująca, połamana hybryda technicznego death/doomu z narastającym chłodem i mrokiem.

W trakcie pracy muzycy doszli jednak do bezkompromisowego wniosku: to wciąż brzmi zbyt „deathmetalowo” i zbyt skomplikowanie. Zamiast poprawiać stare struktury, **odłożyli całą płytę na półkę** (ukazała się dopiero w 1996 roku z dogranymi później wokalami) i postanowili zacząć od zera.

## Euronymous, powrót do korzeni i bunt przeciw formie

W latach 1990–1991 potężnym katalizatorem stał się **Øystein „Euronymous” Aarseth** z Mayhem — założyciel wytwórni **Deathlike Silence Productions** i sklepu Helvete w Oslo. Rodzące się norweskie podziemie definiowało się wprost w opozycji do modnego death metalu: zamiast studyjnej perfekcji stawiało na surowy prymitywizm, chłód, szum taśmy i powrót do ducha pierwszej fali lat osiemdziesiątych.

- **Bathory, Celtic Frost, Hellhammer i Venom** — to na tych zespołach Fenriz i jego koledzy wychowali się, zanim jeszcze zainteresowali się szwedzkim death metalem.
- Przejście na black metal nie było więc modną przebieranką, lecz **powrotem do źródła** — zredukowaniem muzyki do hipnotycznego riffu, surowej przestrzeni i atmosfery północnej nocy.

> Czasem jedynym sposobem, żeby odzyskać prawdę w sztuce, jest świadome odrzucenie biegłości, którą dopiero co się zdobyło.

## Ultimatum dla Peaceville i narodziny hybrydy

Zwrot był tak gwałtowny, że basista **Dag Nilsen** nie zamierzał brać w nim udziału i rozstał się z grupą (nagrywając partie basu na nową płytę już tylko jako muzyk sesyjny). Kiedy zaś zespół wysłał taśmę matkę *A Blaze in the Northern Sky* do Peaceville Records, wytwórnia przeżyła szok — oczekiwała drugiego, przebojowego *Soulside Journey*. Darkthrone postawiło sprawę na ostrzu noża: albo album ukaże się bez żadnych poprawek, albo przejdą do Deathlike Silence Productions. Wytwórnia ustąpiła.

Co szczególnie ciekawe, sam Fenriz przyznawał po latach, że ze względu na napięty termin sesji w Creative Studios (sierpień 1991) płyta pozostała jeszcze **genialną formą przejściową**: tylko trzy kompozycje (*Kathaarian Life Code*, *In the Shadow of the Horns* i *Where Cold Winds Blow*) napisali już od początku jako czysty, prymitywny black metal, podczas gdy reszta wciąż nosiła pod lodowatą powierzchnią ślady dawnych struktur deathmetalowych. Pełna asceza miała nadejść dopiero na *Under a Funeral Moon* (1993) i *Transilvanian Hunger* (1994).

---

Właśnie dlatego historia przejścia od *Soulside Journey* do *A Blaze in the Northern Sky* tak mocno rezonuje ze **Splotami**: pokazuje moment, w którym twórcy porzucają efektowną złożoność nie z braku umiejętności, lecz z potrzeby **surowej, nagiej formy**, w której nic nie odwraca uwagi od atmosfery.
`
  },
  {
    slug: 'equimanthorn-czysty-strach-i-rytualny-dark-ambient',
    title: 'Equimanthorn — kiedy ambient budzi strach większy niż hordy black metalu',
    date: '2026-12-05',
    category: 'Muzyka',
    aiGenerated: true,
    aiNote: 'Esej przygotowany z udziałem sztucznej inteligencji (AI) na podstawie spostrzeżeń autora.',
    excerpt:
      'Bez gitarowej ściany, bez blast beatów i bez bezpiecznego dystansu sceny. Dlaczego rytualny dark ambient projektu Equimanthorn potrafi wywołać czysty, pierwotny lęk, którego nie osiąga nawet najbardziej ekstremalny black metal.',
    soundtrack: {
      artist: 'Equimanthorn',
      title: 'Nindinugga Nimshimshargal Enlillara (1994)'
    },
    content: `
Jeśli *The Sound of Snow* Motionfield pokazuje kontemplacyjną, lodowatą twarz ambientu, to na najciemniejszym, najbardziej niepokojącym krańcu tego samego spektrum stoi **Equimanthorn** — muzyka, której nie da się słuchać obojętnie. Nie ma w niej melancholijnego ukojenia ani zimowej zadumy. Zostaje **czysty, fizjologiczny strach** — cięższy i bardziej bezlitosny niż ten, który potrafią wywołać całe legiony black metalowych zespołów.

## Dlaczego lęk bez gitar uderza mocniej?

Na pierwszy rzut ucha wydaje się to nieintuicyjne: jak coś pozbawionego przesterowanych gitar, wściekłego skrzeku i karabinowej perkusji może być mroczniejsze od ekstremalnego metalu? Odpowiedź leży w psychologii odbioru:

- **Black metal daje słuchaczowi tarczę formy.** Nawet najbardziej ekstremalny riff ma puls, strukturę, energię buntu i rozpoznawalny kod gatunkowy. Ciało łapie rytm, a umysł natychmiast wie: *to jest muzyka, to jest zespół, to jest spektakl*.
- **Equimanthorn tę tarczę rozbija.** Gdy znikają gitary i znane metrum, znika też bezpieczna granica między słuchaczem a dźwiękiem. Zostaje duszna, klaustrofobiczna komora echa, niskie drony pełzające pod powierzchnią słyszalności, surowe uderzenia bębnów obrzędowych i głosy brzmiące nie jak wokal, lecz jak **podsłuchany w ciemności rytuał**.

> Słuchając black metalu, stoimy naprzeciw sceny. Słuchając Equimanthorn w ciemnym pokoju, mamy niepokojące wrażenie, że przypadkiem uchyliliśmy drzwi do miejsca, w którym nie powinniśmy się znaleźć.

## Z kręgu Bathory i Absu ku sumeryjskiemu podziemiu

Sam rodowód projektu tłumaczy, dlaczego ta ciemność jest tak gęsta i pozbawiona udawania. **Equimanthorn** narodził się na początku lat dziewięćdziesiątych w Teksasie jako pozametalowe, rytualne laboratorium kluczowych muzyków legendarnego **Absu** — **Proscriptora** i **Equitanta** (z udziałem współpracowników z podziemia okultystycznego). Nazwa została zaczerpnięta wprost z utworu **Bathory** z albumu *Under the Sign of the Black Mark* (1987) — jakby twórcy postanowili wyjąć samą grozę tamtej okładki i rozciągnąć ją w czasie bez jednej gitarowej nuty.

Najbardziej wstrząsającym świadectwem tej estetyki pozostaje debiutancki album ***Nindinugga Nimshimshargal Enlillara*** (1994, wydany przez greckie Unisound Records). Już same tytuły kompozycji wyznaczają mapę tej podróży:

- ***Reflections of the First Rays of the Moon (Possess Me)*** — powolne wejście w nocny trans, gdzie cisza waży tyle samo co dźwięk.
- ***The Cold Mystic Winds of Nanakanisurra (Dwelling South in the Crimson Desert: Roba El Khaliyeh)*** — dźwiękowa wizja pustynnego bezkresu **Rub’ al-Chali** („Pustej Ćwiartki”), w którym wiatr, pogłos i obrzędowe recytacje zamieniają przestrzeń w bezczasowy labirynt.
- ***Thy Queen Ereshkigal (Truth of the Sword Shall Be Known to All)*** — odwołanie do **Ereszkigal**, mezopotamskiej królowej świata podziemnego, obecnej tu nie jako literacka ciekawostka, lecz jako zimna, nieubłagana obecność.

## Dwa bieguny jednej nocy

Zestawienie dwóch skrajnych doświadczeń ambientowych — lodowatej, otwartej bieli *Motionfield* oraz dusznego, rytualnego mroku *Equimanthorn* — pokazuje, jak blisko ten pozornie „cichy” gatunek stoi najgłębszych warstw metalu ekstremalnego.

W black i death metalu groza często wybucha na zewnątrz — jak burza, ogień i wojna. W **Equimanthorn** ciemność nie atakuje hałasem. Ona po prostu **wchodzi do pomieszczenia i zamyka za sobą drzwi**.
`
  },
  {
    slug: 'ambient-i-ekstremalny-metal-motionfield-the-sound-of-snow',
    title: 'Dźwięk śniegu i ściana przesteru — dlaczego ambient jest bliźniakiem black i death metalu',
    date: '2026-12-05',
    category: 'Muzyka',
    aiGenerated: true,
    aiNote: 'Esej przygotowany z udziałem sztucznej inteligencji (AI) na podstawie tematu wskazanego przez autora.',
    excerpt:
      'Na pozór nic nie dzieli ich bardziej niż głośność. A jednak słuchając zimnego, godzinnego monolitu „The Sound of Snow” szwedzkiego Motionfield, słychać wyraźnie, że ambient oraz black i death metal wyrastają z tej samej potrzeby: zniknięcia w dźwięku.',
    soundtrack: {
      artist: 'Motionfield',
      title: 'The Sound of Snow (2010)'
    },
    content: `
Dla słuchacza z zewnątrz równoczesna fascynacja ekstremalnym **death i black metalem** oraz niemal bezgłośnym **ambientem** brzmi jak estetyczny paradoks. Z jednej strony — przesterowane gitary, blast beaty, ryk i fizyczne ciśnienie dźwięku. Z drugiej — powolne fale syntezatorów, szum wiatru, cisza i brak jakiegokolwiek rytmu.

A jednak im dłużej słucham obu tych światów, tym wyraźniej widzę, że to nie przeciwieństwa, lecz **dwa bieguny tej samej wrażliwości**. Najlepiej słychać to wtedy, gdy w chłodny wieczór puszczam ***The Sound of Snow*** (2010) szwedzkiego projektu **Motionfield**.

## Motionfield — „The Sound of Snow” jako anatomia zimy

Za nazwą Motionfield stoi szwedzki muzyk i twórca dźwięku **Petter Friberg**. Jego wydany w 2010 roku (pierwotnie w katalogu oficyny Passage) album *The Sound of Snow* to ponad godzina muzyki podzielonej na dziesięć bezimiennych części (*Part 1* – *Part 10*), które płynnie przechodzą jedna w drugą niczym kolejne kilometry tej samej zimowej drogi.

To nie jest „ciepły” ambient stworzony jako miłe tło do pracy. Friberg buduje dźwiękowy ekwiwalent skandynawskiej zimy i izolacji:

- **Długie, chłodne drony** i głębokie plamy syntezatorowe, które nie prowadzą ku żadnej łatwej kulminacji, lecz trwają z niemal geologicznym spokojem.
- **Mroźna, ziarnista faktura** — subtelne szumy, dalekie echa i przytłumione pogłosy przypominające wiatr niosący suchy śnieg przez pusty las o bladym świcie.
- **Powściągliwa melancholia** — momenty takie jak *Part 2* brzmią jak spowolnione, żałobne adagio na zamrożone smyczki, a lekkie przesunięcia barwy w kolejnych częściach utrzymują chłodne napięcie zamiast przynosić ulgę.

> *The Sound of Snow* nie próbuje słuchacza pocieszyć ani rozgrzać. Zamiast tego otwiera pustą, mroźną przestrzeń i pozwala w niej przez godzinę pobyć sam na sam z ciszą.

## Paradoks akustyczny: szum śniegu i tremolo gitarowe

Co łączy ten lodowaty minimalizm z brutalnością black i death metalu? Przede wszystkim **sposób, w jaki dźwięk przestaje być piosenką, a staje się środowiskiem**.

W klasycznym, surowym black metalu (od zimowych monolitów Paysage d’Hiver po hipnotyczne ściany gitar Mgły czy Darkspace) zachodzi osobliwe zjawisko: gdy **Tremolo** gitarowe, szum talerzy i gęsty pogłos utrzymują się wystarczająco długo, ucho przestaje odbierać je jako serię szybkich uderzeń. Zlewają się one w **jednorodną, statyczną chmurę częstotliwości** — akustycznie zaskakująco bliską temu, co Motionfield osiąga samymi syntezatorami i szumem.

Podobne pokrewieństwo słychać w mrocznym, dysonansowym **death metalu**. Zespoły takie jak Ulcerate, Portal czy Blood Incantation (które na albumie *Timewave Zero* przeszło wprost w czysty, kosmiczny ambient) budują ciężar nie tylko samą szybkością, lecz **gęstością atmosfery, zawieszeniem czasu i klaustrofobicznym pogłosem**. Zarówno w ekstremalnym metalu, jak i w zimowym ambiencie znikają zwrotki i refreny — liczy się immersja i skala.

## Wspólny rodowód: Północ, samotność i ciemny pogłos

Ta więź nie jest tylko moim prywatnym skojarzeniem; ma głęboki, historyczny korzeń w samej kulturze muzycznej Północy lat dziewięćdziesiątych:

1. **Szwedzka szkoła ciemnego ambientu** — kultowa wytwórnia **Cold Meat Industry** (Raison d’Être, Deutsch Nepal, wczesne kręgi *dark ambientu* i industrialu) funkcjonowała równolegle do skandynawskiej sceny metalowej, dzieląc z nią fascynację mrokiem, rytuałem i surowością brzmienia.
2. **Przepływ między gatunkami** — wielu twórców wywodzących się z black metalu naturalnie sięgało po syntezatorowe pejzaże, długie ambientowe interludia i całe instrumentalne płyty, bo przester i syntezator potrafiły opowiedzieć o tym samym zimowym odosobnieniu różnymi środkami.
3. **Odrzucenie ludzkiej miary** — oba nurty uciekają od codziennego zgiełku w stronę zjawisk większych od jednostki: mrozu, nocy, kamienia, bezkresu i milczenia.

---

Dlatego na jednej półce stoją u mnie *Hammerheart*, *De Profundis* i *The Sound of Snow*. Kiedy potrzebuję ognia, rytmu i fizycznego oporu, sięgam po gitary. Kiedy chcę usłyszeć sam szkielet tej samej północy — odarty z agresji, zredukowany do mrozu, powietrza i powolnego pogłosu — włączam **Motionfield**. W gruncie rzeczy za każdym razem słucham tej samej przestrzeni.
`
  },
  {
    slug: 'bathory-hammerheart-narodziny-eposu-polnocy',
    title: 'Hammerheart — jak Quorthon zamienił black metal w północny epos',
    date: '2026-12-04',
    category: 'Muzyka',
    aiGenerated: true,
    aiNote: 'Esej oraz towarzysząca mu galeria wariacji okładkowych zostały przygotowane z udziałem sztucznej inteligencji (AI).',
    galleryAiGenerated: true,
    excerpt:
      'W kwietniu 1990 roku Bathory porzuciło zawrotne tempo pierwszych płyt na rzecz surowego, monumentalnego eposu o odchodzącym świecie Północy. O muzyce, szorstkiej szczerości nagrań i malarskiej sile „The Funeral of a Viking”.',
    soundtrack: {
      artist: 'Bathory',
      title: 'Hammerheart (1990)'
    },
    content: `
Kiedy w kwietniu 1990 roku ukazał się piąty album **Bathory**, scena ekstremalnego metalu nie miała jeszcze nawet nazwy na to, co właśnie usłyszała. Zaledwie trzy lata po diabolicznej, dusznej nawałnicy *Under the Sign of the Black Mark* i dwa lata po przełomowym *Blood Fire Death* **Quorthon** wykonał gest o rzadkiej odwadze artystycznej: spowolnił tempa, rozciągnął kompozycje do dziesięciu minut, zastąpił jadowity skrzek chropowatym, czystym śpiewem i postawił podwaliny pod zjawisko nazwane później **viking metalem**.

***Hammerheart*** nie jest jednak pompatyczną operą kostiumową. Jego siła nie wynika ze sterylnej wirtuozerii, lecz z surowej, niemal samotniczej powagi, która brzmi jak wiatr bijący o drewniany kadłub.

## Architektura przestrzeni i niedoskonałości

Album zarejestrowano w skromnych warunkach sztokholmskiego Heavenshore Studio, gdzie Quorthon (wspierany przez Kothaara na basie i Vvorntha na perkusji) sam spajał w jedną całość przesterowane, masywne riffy, wielośladowe chóry, gitary akustyczne oraz szum fal i trzask ognia.

Właśnie ta szorstkość produkcji okazała się jego największym atutem:

- **Chropowaty wokal** — Quorthon nie miał klasycznie wyszkolonego głosu; jego niepewność, lekkie załamania i chrapliwy patos sprawiają, że śpiew brzmi nie jak popis aktora, lecz jak prawdziwa pieśń żałobna nad brzegiem fiordu.
- **Rozmach formy** — powtarzalne, marszowe riffy działają niemal hipnotycznie; budują poczucie ciężaru kamienia i bezkresu otwartego morza.
- **Kontrast ciszy i ściany gitar** — akustyczne pasaże i odgłosy natury pozwalają muzyce oddychać, dzięki czemu powrót ciężkich akordów ma skalę przypływu.

> Wiele późniejszych zespołów próbowało powtórzyć *Hammerheart* z udziałem pełnych orkiestr i perfekcyjnego brzmienia — i właśnie ta perfekcja odbierała im duszę. U Bathory czuje się mróz, dym i chropowate drewno.

## Siedem pieśni odchodzącego świata

Podstawowy program płyty tworzy siedem rozbudowanych utworów domkniętych krótkim, wietrznym *Outro* — i układa się w spójną opowieść o pamięci, wierności przodkom i nieuchronnym zmierzchu starego porządku:

1. ***Shores in Flames*** (11:07) — monumentalne otwarcie przy szumie fal; wypłynięcie drakkarów w nieznane i pożegnanie brzegu.
2. ***Valhalla*** (9:33) i ***Baptised in Fire and Ice*** (7:57) — serce płyty: ciężki, rytualny marsz o wojowniku na progu śmierci i chłodnej kosmologii Północy.
3. ***Father to Son*** (6:28) — jedna z najbardziej poruszających kompozycji w katalogu Bathory: międzypokoleniowy testament przekazywany w chwilach przełomu.
4. ***Song to Hall Up High*** (2:30) i ***Home of Once Brave*** (6:43) — akustyczna inwokacja przechodząca w gorzką elegię o ziemi, której dawna duma odchodzi w cień.
5. ***One Rode to Asa Bay*** (9:09) — finałowa kronika (dedykowana pisarzowi C. Deanowi Anderssonowi), opowiadająca o przybyciu nowej wiary na północne wybrzeże i bolesnym zderzeniu dwóch epok.

Warto przy okazji przypomnieć częste nieporozumienie: sam utwór tytułowy *Hammerheart* (oparty na temacie *Jowisza* z suity *Planety* Gustava Holsta), choć powstał w tym samym kręgu inspiracji, trafił dopiero na kolejny album — *Twilight of the Gods* z 1991 roku.

## Malarski klucz: „The Funeral of a Viking”

Wizualnym bliźniakiem płyty stał się wiktoriański obraz olejny sir **Franka Dicksee’a** ***The Funeral of a Viking*** z 1893 roku (ze zbiorów Manchester Art Gallery). Płonący drakkar odpychany w ciemną falę o zmierzchu, wojownicy brodzący w zimnej pianie i zderzenie gorącego, złoto-pomarańczowego ognia z głębokim pruskim błękitem nieba idealnie streszczają emocjonalną temperaturę muzyki Quorthona: **ogień pamięci płonący na tle zimnego zmierzchu epoki**.

---

Poniżej galeria **ośmiu malarskich wariacji** przygotowanych przez sztuczną inteligencję w XIX-wiecznej, olejnej estetyce oryginału Dicksee’a — ukazujących różne oblicza tego samego morskiego pogrzebu: od otwartego morza, śnieżnego szkwału i burzy z piorunami, po północną zorzę, wysoki klif nad fiordem i popiół o świcie.
`,
    galleryTitle: 'Galeria · Wariacje na temat okładki „Hammerheart”',
    gallery: [
      {
        src: 'images/hammerheart-01-z-otwartego-morza.jpg',
        caption: 'Z otwartego morza — płonący drakkar na wzburzonej fali i szpaler pochodni na zamglonym brzegu fiordu',
        aiGenerated: true
      },
      {
        src: 'images/hammerheart-02-zimowe-pozegnanie.jpg',
        caption: 'Zimowe pożegnanie — wojownicy i kobiety na zaśnieżonym wybrzeżu w świetle płonącego stosu',
        aiGenerated: true
      },
      {
        src: 'images/hammerheart-03-szkwal-i-snieg.jpg',
        caption: 'Szkwał i lód — nocny pogrzeb wśród kry i górskiej zamieci (klimat „Baptised in Fire and Ice”)',
        aiGenerated: true
      },
      {
        src: 'images/hammerheart-04-burza-thora.jpg',
        caption: 'Pod burzowym niebem — błyskawica rozcinająca chmury nad drakkarem walczącym z ulewą i falą',
        aiGenerated: true
      },
      {
        src: 'images/hammerheart-05-noc-pod-zorza.jpg',
        caption: 'Noc pod zorzą polarną — spokojna, lustrzana tafla fiordu rozświetlona ogniem i szmaragdową poświatą nieba',
        aiGenerated: true
      },
      {
        src: 'images/hammerheart-06-popiol-o-swicie.jpg',
        caption: 'Popiół o świcie — dopalający się szkielet łodzi, porzucona tarcza i mgła nad zatoką (echo „One Rode to Asa Bay”)',
        aiGenerated: true
      },
      {
        src: 'images/hammerheart-07-klif-o-zmierzchu.jpg',
        caption: 'Z wysokiego klifu — dwaj strażnicy na skalnej krawędzi patrzący w głąb mrocznego fiordu o zmierzchu',
        aiGenerated: true
      },
      {
        src: 'images/bathory-stos-nad-fiordem.jpg',
        caption: 'Stos nad zatoką — klasyczny kadr zmierzchu na styku malarstwa Franka Dicksee’a i północnego romantyzmu',
        aiGenerated: true
      }
    ]
  },
  {
    slug: 'de-profundis-vader-trzy-glosy-z-glebokosci',
    title: 'Trzy głosy z głębokości — analiza tekstów „De Profundis” zespołu Vader pod kątem autorów',
    date: '2026-11-29',
    category: 'Muzyka',
    aiGenerated: true,
    aiNote: 'Esej analityczny przygotowany z udziałem sztucznej inteligencji (AI).',
    excerpt:
      'Dlaczego drugi album studyjny Vader z 1995 roku nie brzmi jak jednorodny manifest death metalowy, lecz jak polifonia trzech autorów: ezoteryka Pawła Wasilewskiego, buntownika Piotra Wiwczarka i postmodernisty Pawła Frelika.',
    soundtrack: {
      artist: 'Vader',
      title: 'De Profundis (1995)'
    },
    content: `
Warstwa tekstowa ***De Profundis*** (1995) — drugiego albumu studyjnego olsztyńskiego **Vader** — pozostaje jednym z najciekawszych zjawisk w polskim death metalu lat dziewięćdziesiątych właśnie dlatego, że **nie wyszła spod jednego pióra**. Dziewięć kompozycji z podstawowego wydania płyty dzieli się między **trzech autorów**, z których każdy wnosi własny słownik, odmienną tradycję intelektualną i inny rodzaj ciemności.

- **Paweł Wasilewski (5 utworów):** *An Act of Darkness*, *Incarnation*, *Sothis*, *Of Moon, Blood, Dream and Me*, *Vision and the Voice*.
- **Piotr „Peter” Wiwczarek (3 utwory):** *Blood of Kingu*, *Revolt*, *Reborn in Flames*.
- **Paweł Frelik (1 utwór):** *Silent Empire*.

Rozdzielenie tekstów według autorstwa odsłania zaskakująco precyzyjną konstrukcję — pod powierzchnią jednolitej, brutalnej ściany gitar kryją się trzy odrębne światy, które na osi albumu układają się w spójne zejście „z głębokości”.

## 1. Paweł Wasilewski — mistyka otchłani, magia enochiańska i rozpad „ja”

Paweł Wasilewski (bliski współpracownik zespołu z okresu *The Ultimate Incantation* i minialbumu *Sothis*) tworzy **ezoteryczno-gnostycki rdzeń płyty**. Jego teksty nie operują schematycznym horrorem ani powierzchownym bluźnierstwem; przypominają raczej hermetyczne zapisy wizji, zakorzenione w **magii enochiańskiej** (John Dee i Edward Kelley), **Kabale** oraz **thelemie Aleistera Crowleya**.

- ***An Act of Darkness*** — utwór osadzony wokół 10. Eteru (*ZAX*), w tradycji enochiańskiej i crowleyowskiej utożsamianego z Otchłanią i demonem rozproszenia (Choronzonem). Obraz zaćmienia i „pustego Boga” (*black hole empty God*) czyni z aktu ciemności nie zwykłe zło, lecz zniesienie fałszywego światła i konfrontację z absolutną pustką.
- ***Vision and the Voice*** — tytuł nawiązuje bezpośrednio do słynnego traktatu Crowleya *The Vision and the Voice* (*Liber CDXVIII* / 418), zapisującego jego wizje trzydziestu Eterów z 1909 roku na algierskiej pustyni. Centralnym punktem tekstu jest kabalistyczna **Daath** (*„My throat is DAATH”*) — ukryta sefira Otchłani na Drzewie Życia, symbolizująca wiedzę graniczną, za którą płaci się ogołoceniem i rozpadem ego.
- ***Sothis*** — starogrecka nazwa **Syriusza**, kluczowej gwiazdy kosmologii egipskiej i okultystycznej. Wasilewski łączy tu zimną, nieludzką architekturę gwiazd z lovecraftiańską grozą poznawczą: powracające pytanie *„Who am I?”* jest zapisem rozpuszczania się ludzkiej tożsamości wobec starszego od niej kosmosu.
- ***Incarnation*** — odwrócenie wektora z *Sothis*: zamiast spojrzenia w gwiazdy mamy zejście w materię. Ciało nie jawi się tu jako świątynia, lecz jako krucha, skażona powłoka, w którą wstępuje przedwieczna świadomość.
- ***Of Moon, Blood, Dream and Me*** — najbardziej oniryczny i transgresyjny utwór albumu, splatający cielesną fizjologię (krew, sen, nasienie) z językiem astralnym (czakry, „dzieci księżyca”). Podmiot działa jak nocny byt przenikający podświadomość śpiącego.

> Rys autorski Wasilewskiego to pisanie z samego wnętrza doświadczenia granicznego: jego groza jest introwertyczna, rytualna i klaustrofobiczna — nawet gdy sięga gwiazd, polem bitwy pozostaje ludzka świadomość na progu Otchłani.

## 2. Piotr „Peter” Wiwczarek — krew buntu, mit mezopotamski i ogień zagłady

Tam, gdzie Wasilewski pogrąża się w hermetycznej symbolice, lider Vader otwiera przestrzeń **surowego buntu, mitologii starożytnej i totalnej katastrofy**. W jego trzech tekstach słychać wyraźnie rękę kompozytora i wokalisty: fraza jest krótsza, bardziej uderzeniowa, podporządkowana akcentom rytmicznym i fizycznej ekspresji głosu.

- ***Blood of Kingu*** — najbardziej mitotwórczy tekst Wiwczarka na albumie. Sięga do babilońskiego eposu stworzenia **Enûma Eliš** (przefiltrowanego przez popularny w metalu lat 90. krąg *Simon Necronomicon* i *The Magan Text*): po klęsce Tiamat ludzkość została ulepiona z krwi jej wodza **Kingu**. Wiwczarek wyciąga z tego mitu wniosek niemal prometejski — skoro w człowieku płynie krew pokonanego bóstwa chaosu, ziarno buntu przeciw Starszym Bogom jest wpisane w samą naszą naturę.
- ***Revolt*** — bezpośrednie rozwinięcie tej intuicji, już bez mitologicznego kostiumu. Zwarty, gwałtowny manifest odrzucenia dogmatu, narzuconej świętości i duchowego zniewolenia.
- ***Reborn in Flames*** — finał albumu przesuwa perspektywę z dawnych tablic glinianych w stronę **postapokaliptycznej zagłady**. Zamiast rytuału mamy konkretne obrazy opadu nuklearnego, skażenia i odwróconej eschatologii: oczekiwany zbawiciel nie przychodzi, a ze spalonej ziemi podnosi się niszczycielski „Exterminator”.

Rys autorski Wiwczarka to **pozycja woli, siły i konfrontacji**. Jeśli Wasilewski jest mistykiem rozpadającym się w Otchłani, to Wiwczarek pozostaje wojownikiem i kronikarzem upadku imperiów — najbliższym klasycznej tradycji Slayera i Morbid Angel.

## 3. Paweł Frelik — postmodernistyczny spisek i podziemie wydziedziczonych

Choć Paweł Frelik (dziś uznany literaturoznawca i badacz fantastyki oraz kultury amerykańskiej, współpracujący z Vaderem także później przy *Litany*) jest autorem zaledwie jednego tekstu na płycie, to właśnie jego ***Silent Empire*** **otwiera cały album** — i stanowi najbardziej nieoczywisty literacko moment *De Profundis*.

Tekst czerpie bezpośrednio z postmodernistycznej powieści **Thomasa Pynchona *49 idzie pod młotek*** (*The Crying of Lot 49*, 1966) oraz motywu **Trystero** — ukrytego, podziemnego systemu pocztowego działającego równolegle pod powierzchnią oficjalnego świata.

- Frelik kreśli obraz „bezprzestrzennego królestwa” i „ponadczasowej domeny wydziedziczonych” (*disinherited ones*), którzy zamiast jawnego szturmu wybierają **ciszę, ukrycie i cichą subwersję** (*„All that is hidden and hushed serves our quest”*).
- Powstaje tu uderzający paradoks otwarcia płyty death metalowej: na tle jednego z najbardziej agresywnych riffów w dyskografii Vader słyszymy chłodną, paranoiczną pochwałę milczenia i równoległego porządku.

## Synteza: architektura trzech głębi

Łacińskie ***De profundis*** („Z głębokości”) działa na płycie z 1995 roku jak **trzystopniowe zejście**, w którym różnice między autorami nie rozbijają całości, lecz budują jej dramaturgię:

1. **Próg zewnętrzny (Paweł Frelik — *Silent Empire*):** wycofanie z powierzchownego zgiełku świata do cichego podziemia wydziedziczonych.
2. **Zejście wewnętrzne (Paweł Wasilewski — 5 utworów):** przekroczenie granic snu, ciała, gwiazd i kabalistycznej Otchłani (*Daath* / *ZAX*).
3. **Erupcja i finał (Piotr Wiwczarek — 3 utwory):** przebudzenie pierwotnego buntu zapisanego we krwi Kingu i spalenie starego porządku w ogniu zagłady.

---

Właśnie ten nieoczekiwany splot — **postmodernistycznej prozy**, **hermetycznej magii XX wieku** oraz **surowego mitu buntu** — sprawił, że teksty *De Profundis* zachowały swoją siłę i gęstość znacznie dłużej niż większość schematycznych manifestów death metalowych z połowy lat dziewięćdziesiątych.
`
  },
  {
    slug: 'dziki-czlowiek-zimy-wilder-mann-bathory',
    title: 'Dziki człowiek zimy — od masek rytualnych Europy po „Under the Sign of the Black Mark”',
    date: '2026-11-29',
    category: 'Północ',
    aiGenerated: true,
    galleryAiGenerated: true,
    excerpt:
      'Co łączy archaiczne zimowe maszkary Europy — Turonia, Krampusa, Kukeri, tańce jelenia, Tschäggättä i Mamuthones z cyklu Wilder Mann — z teatralną grozą okładki Bathory z 1987 roku.',
    soundtrack: {
      artist: 'Bathory',
      title: 'Under the Sign of the Black Mark (1987)'
    },
    content: `
Kiedy francuski fotograf **Charles Fréger** przemierzał Europę, dokumentując przedchrześcijańskie obrzędy zimowe w cyklu *Wilder Mann*, odkrył uderzającą ciągłość formy: od polskich pól po Alpy, Bałkany, Karpaty i Sardynię człowiek od tysiącleci nakładał na siebie futro, róg, kość i dzwonki, by na chwilę przestać być jednostką, a stać się **żywym ucieleśnieniem zimy**.

Te same archetypy — bez ludowego uśmiechu, wyjęte z tłumu i postawione samotnie wobec mgły — uderzają tą samą pierwotną powagą, którą w 1987 roku uchwycił Gunnar Silins na scenie Królewskiej Opery w Sztokholmie, fotografując Leifa Ehrnborga na okładkę ***Under the Sign of the Black Mark*** zespołu **Bathory**.

## Maska jako zniesienie tożsamości

Współczesna kultura traktuje maskę jako przebranie. W tradycji archaicznej maska z drewna, skóry i czaszki działa odwrotnie: nie zakrywa człowieka, lecz **odsłania siłę starszą od niego**.

- **Turoń** — słowiańska i polska maszkara rogatego byka w kożuchu, symbolizująca żywotność, mrok przesilenia i powrót cyklu przyrody.
- **Krampus i Perchten** — alpejskie figury w koźlich futrach i rzeźbionych maskach z rogami koziorożca, niosące ciężar spiżowych dzwonów.
- **Kukeri** — monumentalne, futrzane sylwetki z Bałkanów, wypędzające zimowe duchy rytmicznym brzękiem miedzi i brązu.
- **Duch Jelenia (*Cerbul*)** — postać na granicy lasu, kości i poroża, najbliższa szamańskiej figurze *Equimanthorn*.
- **Tschäggättä** — dzikie zimowe postaci ze szwajcarskiej doliny Lötschental w surowych maskach z modrzewiowego drewna, niegarbowanych futrach i z ciężkim krowim dzwonem (*Treichel*).
- **Mamuthones** — milczące, posągowe figury z sardyńskiej Mamoiady w sczernionych drewnianych maskach (*visera*), czarnych kożuchach *mastruca* i uprzężach z brązowych dzwonów (*sa carriga*).

> Groza okładki *Under the Sign of the Black Mark* nie bierze się z taniego horroru — bierze się z ciszy, ciężaru kości i teatralnego światła, które zamienia ludzkie ciało w posąg z innego porządku czasu.

---

Poniżej sześć studyjnych portretów zrealizowanych przez sztuczną inteligencję w surowej, etnograficznej estetyce zimowego pleneru — na styku cyklu *Wilder Mann* i północnej wyobraźni Bathory.
`,
    galleryTitle: 'Galeria · Wilder Mann — Maszkary Zimy',
    gallery: [
      {
        src: 'images/wilder-turon.jpg',
        caption: 'Turoń — słowiańska maszkara zimowa w kożuchu, rzeźbionej masce byka i żelaznych dzwonkach na zamglonym polu',
        aiGenerated: true
      },
      {
        src: 'images/wilder-krampus.jpg',
        caption: 'Krampus / Perchten — alpejska figura w koźlich skórach, drewnianej masce z rogami koziorożca i pasie dzwonów',
        aiGenerated: true
      },
      {
        src: 'images/wilder-kukeri.jpg',
        caption: 'Kukeri — monumentalna bałkańska sylwetka w długim czarno-siwym futrze i stożkowej masce z rogami',
        aiGenerated: true
      },
      {
        src: 'images/wilder-jelen.jpg',
        caption: 'Duch Jelenia (Cerbul) — szamańska figura z czaszką, porożem, słomą i surową wełną na północnym wrzosowisku',
        aiGenerated: true
      },
      {
        src: 'images/wilder-tschaggatta.jpg',
        caption: 'Tschäggättä — szwajcarska figura z doliny Lötschental w masce z modrzewia, owczych skórach i żelaznym dzwonie Treichel',
        aspect: 'portrait',
        aiGenerated: true
      },
      {
        src: 'images/wilder-mamuthones.jpg',
        caption: 'Mamuthones — sardyńska postać z Mamoiady w sczernionej drewnianej masce visera, futrze mastruca i pasach z dzwonów',
        aspect: 'portrait',
        aiGenerated: true
      }
    ]
  },
  {
    slug: 'architektura-wladzy-grody-waly-panstwo-piastow',
    title: 'Architektura władzy — grody, dębowe wały i narodziny państwa Piastów',
    date: '2026-11-22',
    category: 'Piastowie',
    aiGenerated: true,
    galleryAiGenerated: true,
    excerpt:
      'Jak w ciągu dwóch pokoleń na nizinie wielkopolskiej wyrosła sprawna machina państwowa: dendrochronologia, wały hakowe, drużyna książęca i północne sploty.',
    soundtrack: {
      artist: 'Bathory',
      title: 'Hammerheart (1990)'
    },
    content: `
Kiedy patrzymy na mapę Europy połowy X wieku, tempo, w jakim uformowało się władztwo pierwszych Piastów, wciąż budzi zdumienie historyków i archeologów. W ciągu zaledwie kilkudziesięciu lat dawne, rozproszone osadnictwo plemienne w Wielkopolsce zostało zastąpione spójną siecią potężnych ośrodków centralnych: **Gniezna, Poznania, Ostrowa Lednickiego, Giecza i Grzybowa**.

Co najważniejsze, wiemy o tym dziś nie tylko z późniejszych kronik, lecz z samych słojów drzewa. Badania dendrochronologiczne ściętych dębów pokazują bezprecedensową skalę logistycznej mobilizacji — na budowę jednego dużego grodu potrzeba było dziesiątek tysięcy metrów sześciennych drewna, wycinanego i transportowanego w precyzyjnym, narzuconym odgórnie rytmie.

## Wał hakowy jako inżynieria systemu

Symbolem wczesnopiastowskiej myśli technicznej stała się **konstrukcja hakowa** wałów obronnych. Pnie dębowe z pozostawionymi naturalnymi hakami gałęzi spinały kolejne warstwy skrzyń i rusztów wypełnionych ziemią oraz kamieniami, uniemożliwiając rozsuwanie się nasypu pod własnym ciężarem.

- Wały osiągały u podstawy kilkanaście, a miejscami nawet ponad dwadzieścia metrów szerokości.
- Chroniły nie tylko rezydencje książęce (*palatia*) i najstarsze kamienne kaplice, lecz także skarbce ze srebrem siekanym, zbrojownie i zapasy zboża.
- Sieć grodów tworzyła w praktyce pierwszą infrastrukturę administracyjną i fiskalną kraju — fizyczny szkielet państwa, zanim jeszcze pojawiła się rozbudowana kancelaria.

> Zanim państwo Piastów zostało opisane atramentem na pergaminie w regestach *Dagome iudex* i kronikach Thietmara, zostało zapisane w dębinie, kamieniu i srebrze.

## Drużyna, srebro i północny horyzont

Relacja kupca z Tortosy, **Ibrahima ibn Jakuba** (ok. 965/966), ukazuje państwo Mieszka I jako organizm zaskakująco uporządkowany: książę pobiera podatki w odważnikach handlowych, utrzymuje stałą, liczną drużynę zbrojnych i zaopatruje ją w konie, broń oraz odzież.

Jednocześnie wczesne polskie średniowiecze nie powstawało w izolacji. Na Ostrowie Lednickim, w Gieczu czy nad dolną Odrą w okolicach Wolina krzyżowały się wpływy cesarstwa ottońskiego, Czech i **świata skandynawskiego** — widoczne w typach uzbrojenia, srebrnych skarbach z dirhamami i dynastycznych sojuszach, z małżeństwem **Świętosławy** (córki Mieszka I) na czele.

---

Zjazd Gnieźnieński w roku 1000, wręczenie Bolesławowi Chrobremu kopii **Włóczni św. Maurycego** i wybicie denarów z napisem *Princes Polonie* nie były nagłym cudem politycznym, lecz zwieńczeniem żmudnej, niezwykle konsekwentnej budowy struktur władzy.
`,
    galleryTitle: 'Galeria · Ostrów Lednicki',
    gallery: [
      {
        src: 'images/lednica-palatium.jpg',
        caption: 'Relikty palatium i kaplicy z X wieku na Ostrowie Lednickim'
      },
      {
        src: 'images/lednica-waly.jpg',
        caption: 'Zarys wczesnopiastowskich wałów o konstrukcji hakowej'
      },
      {
        src: 'images/lednica-jezioro.jpg',
        caption: 'Widok na jezioro Lednica i relikty wczesnośredniowiecznego mostu'
      }
    ]
  },
  {
    slug: 'cisza-pod-sciana-dzwieku-black-metal',
    title: 'Cisza pod ścianą dźwięku — o przestrzeni w black metalu',
    date: '2026-11-21',
    category: 'Muzyka',
    aiGenerated: true,
    galleryAiGenerated: true,
    excerpt:
      'Dlaczego najbardziej surowe, przesterowane nagrania black metalowe potrafią działać na słuchacza jak medytacja, a nie jak hałas.',
    soundtrack: {
      artist: 'Mgła',
      title: 'Exercises in Futility (2015)',
      url: 'https://no-solace.bandcamp.com/album/exercises-in-futility-lp-2015'
    },
    content: `
Na pierwszy rzut ucha klasyczny black metal wydaje się całkowitym zaprzeczeniem ciszy. Tremolo gitarowe, jednostajny szum talerzy i surowa produkcja tworzą gęstą, nieprzepuszczalną ścianę dźwięku.

A jednak po kilku minutach słuchania zachodzi ciekawy paradoks percepcyjny: gdy wszystkie częstotliwości zlewają się w jednorodną fakturę, umysł przestaje śledzić pojedyncze uderzenia i zaczyna słyszeć **przestrzeń** — dokładnie tak samo, jak w jednostajnym szumie deszczu lub wiatru.

## Surowość jako świadomy minimalizm

W przeciwieństwie do sterylnej, przeprodukowanej muzyki mainstreamowej, surowy zapis nie ukrywa niedoskonałości. Zostawia ślad pomieszczenia, szum taśmy i fizyczny wysiłek muzyków.

> Ekstremalny metal jest bliski ascezie: odrzuca komfortową gładkość, żeby odsłonić sam szkielet napięcia i atmosfery.

## Dwie strony ekstremum: black i death

Jeśli black metal operuje często przestrzenią, chłodem i hipnotyczną powtarzalnością, to **death metal** skupia się na architekturze ciężaru — precyzyjnej rytmice, dysonansowej polifonii i fizycznej gęstości riffu. Oba gatunki spotykają się tam, gdzie forma przestaje być dekoracją, a staje się czystą strukturą.

---

Dobry album z obu tych światów wymaga tego samego, czego wymaga trudny esej filozoficzny: uwagi i gotowości na początkowy opór.
`,
    galleryTitle: 'Galeria · Teatr cienia i Północy (w duchu Bathory)',
    gallery: [
      {
        src: 'images/bathory-straznik-opery.jpg',
        caption: 'Strażnik Czarnego Znaku — scena w świetle reflektorów i mgły operowej (inspiracja: Under the Sign of the Black Mark)'
      },
      {
        src: 'images/bathory-volva-rytual.jpg',
        caption: 'Völva w cieniu kolumn — rytualny portret z porożem i kadzielnicą (duch Equimanthorn i Woman of Dark Desires)'
      },
      {
        src: 'images/bathory-dziki-gon.jpg',
        caption: 'Dziki Gon nad czarnym lasem — nordycki romantyzm burzy (inspiracja: Blood Fire Death / Peter Nicolai Arbo)'
      },
      {
        src: 'images/bathory-stos-nad-fiordem.jpg',
        caption: 'Stos pogrzebowy nad fiordem — zmierzch epoki (inspiracja: Hammerheart / Frank Dicksee i Kristian Wåhlin)'
      }
    ]
  },
  {
    slug: 'granice-opisu-i-urok-niejasnosci',
    title: 'Granice opisu — czego język formalny nie potrafi domknąć',
    date: '2026-11-16',
    category: 'Filozofia',
    aiGenerated: true,
    excerpt:
      'Między precyzją traktatu a wieloznacznością potocznego zdania kryje się przestrzeń, z której biorą się najciekawsze pytania.',
    soundtrack: {
      artist: 'Deathspell Omega',
      title: 'Paracletus (2010)',
      url: 'https://deathspellomega.bandcamp.com/album/paracletus'
    },
    content: `
Od czasów wczesnego Wittgensteina kusi nas wizja języka doskonale przezroczystego — takiego, w którym każde zdanie odpowiada jasno określonemu stanowi rzeczy, a nieporozumienia znikają wraz z definicją pojęć.

Im częściej jednak próbujemy opisać doświadczenie estetyczne, zmianę kulturową albo intuicję moralną, tym szybciej okazuje się, że zbytnia precyzja potrafi **zgubić sam przedmiot opisu**.

## Jasność to nie to samo co prostota

Złożone myśli nie muszą być mętne, ale rzadko dają się zamknąć w jednym haśle. Rola filozofii polega często nie na dostarczaniu gotowych odpowiedzi, lecz na pokazywaniu, w którym miejscu nasze dotychczasowe pojęcia zaczynają pękać.

- Definicja porządkuje rozmowę, ale bywa też wygodną zasłoną.
- Dobre pytanie rozbija automatyzm myślenia.
- Niejasność bywa nie błędem tekstu, lecz śladem realnej złożoności świata.

> O czym nie można mówić wprost, o tym wciąż próbujemy mówić przez rytm, metaforę i dysonans.
`
  },
  {
    slug: 'slowa-ktore-mysla-za-nas',
    title: 'Słowa, które myślą za nas — metafory w języku technologii',
    date: '2026-11-10',
    category: 'Język',
    aiGenerated: true,
    excerpt:
      '„Chmura”, „strumień”, „pamięć”, „halucynacja” — niewinne zapożyczenia, które po cichu narzucają sposób rozumienia maszyn.',
    content: `
Język technologii udaje chłodny i obiektywny, ale w rzeczywistości jest pełen martwych i żywych metafor. Kiedy mówimy o *chmurze*, zapominamy o tysiącach ton stali, kabli podmorskich i zużytej energii w centrach danych.

Kiedy mówimy, że model językowy *myśli* albo *halucynuje*, nieświadomie przenosimy na statystyczny mechanizm słownik ludzkiej psychologii.

## Dlaczego dobór słów ma znaczenie?

Metafora nie jest tylko ozdobą stylu — wyznacza granice tego, jakie pytania przychodzą nam do głowy.

1. Inaczej projektujemy narzędzie, gdy nazywamy je *asystentem*, a inaczej, gdy nazywamy je *kompilatorem*.
2. Inaczej oceniamy ryzyko, gdy mówimy o *wycieku*, a inaczej, gdy mówimy o *skopiowaniu cudzej prywatności*.
3. Uważna higiena językowa jest dziś jedną z najbardziej praktycznych umiejętności technicznych.

---

Zanim zaczniemy spierać się o rozwiązanie, warto przyjrzeć się słowom, w których postawiliśmy problem.
`
  },
  {
    slug: 'architektura-prostoty-i-trwalosc-tekstu',
    title: 'Architektura prostoty — dlaczego zwykły tekst przetrwa kolejne dekady',
    date: '2026-11-04',
    category: 'Technologia',
    aiGenerated: true,
    excerpt:
      'Formaty zamknięte i rozbudowane platformy znikają co kilka lat. Czysty tekst, HTML i prosty system plików okazują się zadziwiająco odporne na czas.',
    content: `
Większość oprogramowania, którego używaliśmy piętnaście lat temu, dziś już nie istnieje albo nie da się go uruchomić bez emulatora. Tymczasem plik tekstowy zapisany w UTF-8 w 1998 roku otworzy się dzisiaj bez najmniejszego zgrzytu.

Ta asymetria powinna dawać do myślenia każdemu, kto buduje coś z myślą o dłuższym horyzoncie niż jeden kwartał.

## Entropia nowoczesnych narzędzi

Każda dodatkowa warstwa abstrakcji ma swoją cenę: zależności, aktualizacje, awarie łańcucha budowania. Minimalistyczna strona statyczna na **GitHub Pages** to świadomy krok w przeciwną stronę.

\`\`\`html
<!-- Forma, która nie wymaga serwera ani bazy danych -->
<article>
  <h1>Zwykły tekst przetrwa frameworki</h1>
</article>
\`\`\`

Prostota w technologii nie oznacza prymitywizmu — oznacza brak zbędnych punktów awarii.
`
  }
];

/**
 * Sekcja Miscellanea — krótkie notatki, cytaty, odsłuchy, etymologie i linki.
 * Aby dodać nowy wpis, dopisz kolejny obiekt na początku tablicy MISCELLANEA.
 */
window.MISCELLANEA = [
  {
    date: '2026-12-05',
    kind: 'Etymologia',
    aiGenerated: true,
    title: 'Śnieg, snjór, sniegas i sneha — jeden praindoeuropejski szum',
    text: 'Polski **śnieg**, litewski *sniegas*, rosyjski *снег*, niemiecki *Schnee*, angielski *snow*, staronordycki *snjór* / *snær* i irlandzkie *sneachta* wyrastają z jednego praindoeuropejskiego rdzenia `*snóygʷʰos`. Nawet romańskie *neve / nieve / neige* (od łac. *nix, nivis*) i greckie *nípha* to ten sam wyraz, który utracił początkowe *s-*. Najbardziej zaskakujące przesunięcie zaszło jednak w sanskrycie: pokrewne **sneha** przeszło od „wilgoci i lepkości” śniegu do oleju, a stamtąd do… **czułości i przywiązania**. Tymczasem tuż obok, w rodzinie ugrofińskiej, słychać już zupełnie inny świat: fińskie i estońskie *lumi* oraz węgierskie *hó*.',
    source: 'Etymologia indoeuropejska · na marginesie „The Sound of Snow”'
  },
  {
    date: '2026-11-22',
    kind: 'Historia',
    aiGenerated: true,
    title: 'Denar „Princes Polonie” i pierwsze imię kraju',
    text: 'Wybity na przełomie X i XI wieku srebrny denar Bolesława Chrobrego z legendą **PRINCES POLONIE** jest jednym z najstarszych materialnych świadectw nazwy naszego kraju — a jednocześnie manifestem suwerennej władzy wyrytym w metalu dla świata, który wciąż liczył wartość przede wszystkim na wadze srebra.',
    source: 'Numizmatyka wczesnopiastowska · ok. 1000 r.'
  },
  {
    date: '2026-11-21',
    kind: 'Historia',
    aiGenerated: true,
    title: 'Ibrahim ibn Jakub o kraju Mieszka (965/966)',
    text: 'Relacja sefardyjskiego podróżnika z Tortosy jest jak okno otwarte prosto w środek X wieku: opisuje kraj rozległy, bogaty w żywność, miód i pola orne, chroniony bagnami i grodami, z podatkami pobieranymi w odważnikach handlowych na utrzymanie książęcej drużyny.',
    source: 'Relacja Ibrahima ibn Jakuba z podróży do krajów słowiańskich'
  },
  {
    date: '2026-11-21',
    kind: 'Mitologia',
    aiGenerated: true,
    title: 'Huginn, Muninn i nici Urðr',
    text: 'Dwa kruki Odyna — **Huginn** (*Myśl*, runa ᚺ) i **Muninn** (*Pamięć*, runa ᛗ) — codziennie oblatują świat i wracają z wieściami. W *Grímnismál* Odyn wyznaje, że bardziej niż utraty Myśli obawia się, że nie wróci Pamięć. Każdy dziennik notatek jest próbą zatrzymania obu.',
    source: 'Edda poetycka · Grímnismál (zwrotka 20)'
  },
  {
    date: '2026-11-20',
    kind: 'Etymologia',
    aiGenerated: true,
    title: 'Silva rerum i miscellanea',
    text: 'Staropolskie *silva rerum* („las rzeczy”) było domową księgą, do której wpisywano wszystko naraz: cytaty, receptury, komentarze polityczne i rodzinne zapiski. Współczesny blog personalny jest jej bezpośrednim spadkobiercą.',
    source: 'Notatka na marginesie'
  },
  {
    date: '2026-11-18',
    kind: 'Odsłuch',
    aiGenerated: true,
    title: 'Dysonans jako architektura, nie efekt',
    text: 'Wracając do późnego death metalu i awangardowego black metalu, najlepiej słychać różnicę między dysonansem użytym dla samego szoku a dysonansem, który buduje napięcie harmoniczne na całej długości utworu.',
    source: 'Wieczorne odsłuchy'
  },
  {
    date: '2026-11-12',
    kind: 'Cytat',
    aiGenerated: true,
    title: 'Granice mojego języka',
    text: '„Granice mego języka oznaczają granice mego świata.” — zdanie powtarzane tak często, że łatwo zapomnieć, jak bardzo dotyczy dziś również języków programowania i interfejsów.',
    source: 'Ludwig Wittgenstein, Tractatus Logico-Philosophicus (5.6)'
  },
  {
    date: '2026-11-06',
    kind: 'Technologia',
    aiGenerated: true,
    title: 'Narzędzia, które nie krzyczą',
    text: 'Najlepsze narzędzia tekstowe znikają w chwili, gdy zaczynasz pisać. Im mniej przycisków walczy o wzrok na ekranie, tym dłużej utrzymuje się ciągłość myśli.',
    source: 'Zapiski warsztatowe'
  }
];

/**
 * Słownik glos (dymków z objaśnieniami) — automatycznie podświetla pierwsze
 * wystąpienie pojęcia w treści artykułów. W tekście Markdown można też użyć
 * ręcznego zapisu: {{pojęcie|własne objaśnienie}}.
 */
window.GLOSSARY = {
  'konstrukcja hakowa':
    'Wczesnopiastowska technika budowy wałów obronnych z pni dębowych o naturalnych hakach gałęzi, spinających kolejne warstwy skrzyń przed rozsunięciem.',
  'Dagome iudex':
    'Najstarszy zachowany dokument dotyczący państwa Piastów (ok. 991 r.) — regest aktu oddania „państwa gnieźnieńskiego” pod opiekę Stolicy Apostolskiej.',
  'Włóczni św. Maurycego':
    'Kopia cesarskiej włóczni wręczona Bolesławowi Chrobremu przez Ottona III na Zjeździe Gnieźnieńskim w 1000 r. — najstarsze polskie insygnium władzy.',
  'Princes Polonie':
    'Legenda z najstarszego srebrnego denara Bolesława Chrobrego (ok. 1000 r.) — jedno z pierwszych materialnych świadectw nazwy Polonia.',
  'palatia':
    'Wczesnośredniowieczne kamienne rezydencje książęce (m.in. na Ostrowie Lednickim, w Poznaniu i Gieczu), łączone zazwyczaj z kaplicą.',
  'Fimbulvetr':
    'W mitologii nordyckiej (Gylfaginning 51) „Wielka Zima” — trzy następujące po sobie zimy bez lata, zwiastujące nadejście Ragnarök.',
  'Urðr':
    'Jedna z trzech Norn w mitologii nordyckiej, uosabiająca to, co się już stało (przeznaczenie i splot losu u korzeni Yggdrasila).',
  'Tremolo':
    'Technika bardzo szybkiego kostkowania pojedynczych dźwięków lub interwałów na gitarze, tworząca w black metalu jednorodną, hipnotyczną ścianę brzmienia.',
  'silva rerum':
    'Staropolski „las rzeczy” — domowa księga szlachecka łącząca zapiski historyczne, cytaty, mowy i notatki codzienne.',
  'Enûma Eliš':
    'Babiloński epos kosmogoniczny („Gdy na wysokościach…”), opisujący walkę Marduka z Tiamat i stworzenie człowieka z krwi jej wodza Kingu.',
  'Daath':
    'W Kabale i thelemie ukryta „nie-sefira” Wiedzy zawieszona nad Otchłanią na Drzewie Życia — próg między światem rozumu a najwyższą triadą.',
  'Sothis':
    'Starogrecka nazwa Syriusza (egip. Sopdet), najjaśniejszej gwiazdy nieba, kluczowej dla egipskiego kalendarza wylewów Nilu i nowożytnej ezoteryki.',
  'Trystero':
    'Tajny, podziemny system pocztowy z powieści Thomasa Pynchona „49 idzie pod młotek” (1966), symbolizujący równoległą rzeczywistość wydziedziczonych.',
  'viking metalem':
    'Nurt metalu ekstremalnego zapoczątkowany przez Bathory („Blood Fire Death”, „Hammerheart”), łączący surowość black metalu z epickimi melodiami, chórami i tematyką nordycką.',
  'Franka Dicksee’a':
    'Sir Frank Dicksee (1853–1928) — angielski malarz wiktoriański i późniejszy prezes Royal Academy, autor słynnego płótna „The Funeral of a Viking” (1893).',
  'drony':
    'W muzyce ambient i eksperymentalnej długie, jednostajnie wybrzmiewające dźwięki lub klastery harmoniczne budujące efekt zatrzymania czasu i medytacyjnej gęstości.',
  'Cold Meat Industry':
    'Legendarna szwedzka wytwórnia założona przez Rogera Karmanika (1987), kluczowy ośrodek dark ambientu i muzyki industrialnej, silnie powiązany ze skandynawskim podziemiem lat 90.',
  'Ereszkigal':
    'W mitologii sumeryjskiej i babilońskiej władczyni świata podziemnego (Irkalli), siostra Inanny/Isztar — strażniczka nieodwracalnego porządku krainy zmarłych.',
  'Rub’ al-Chali':
    '„Pusta Ćwiartka” — jedna z największych pustyń piaszczystych świata na Półwyspie Arabskim; w literaturze grozy (m.in. u H.P. Lovecrafta) kojarzona z zaginionym Miastem Filarów i zakazaną wiedzą.',
  'Sunlight Studio':
    'Słynne sztokholmskie studio nagraniowe prowadzone przez Tomasa Skogsberga, w którym na początku lat 90. powstało charakterystyczne brzmienie szwedzkiego death metalu (Entombed, Dismember, debiut Darkthrone).',
  'Deathlike Silence Productions':
    'Niezależna norweska wytwórnia płytowa założona przez Euronymousa (Mayhem) w Oslo — kluczowa oficyna dla wczesnej fali norweskiego black metalu (m.in. Burzum, Merciless, Abruptum).',
  'Goatlord':
    'Instrumentalny materiał nagrany przez Darkthrone na przełomie 1990 i 1991 roku jako niedoszły następca „Soulside Journey”, odłożony na półkę w chwili zwrotu ku black metalowi i wydany dopiero w 1996 roku.',
  'Morrisound Studio':
    'Legendarne studio nagraniowe braci Toma i Jima Morrisów w Tampie na Florydzie — matecznik amerykańskiego death metalu przełomu lat 80. i 90. (Death, Morbid Angel, Obituary, Nocturnus).',
  'Dana Seagrave’a':
    'Dan Seagrave — brytyjski malarz i ilustrator, autor ikonicznych, drobiazgowych okładek klasycznego death metalu lat 90. (m.in. Nocturnus „The Key”, Entombed, Pestilence, Suffocation, Dismember).',
  'bog bodies':
    '„Ludzie z bagien” — ludzkie zwłoki zachowane przez tysiąclecia w kwaśnym, beztlenowym środowisku północnoeuropejskich torfowisk (m.in. Dania, Niemcy, Irlandia), często noszące ślady rytualnej ofiary.',
  'Człowiek z Tollund':
    'Najsłynniejsze ciało bagienne z epoki żelaza (IV w. p.n.e.), odkryte w 1950 r. w Jutlandii w Danii — zachowane w torfie z niezwykłą precyzją wraz ze skórzanym sznurem na szyi.',
  'Illerup Ådal':
    'Stanowisko archeologiczne w Jutlandii (Dania), gdzie w dawnym jeziorze i torfowisku złożono w III–V w. n.e. tysiące sztuk zdobytej broni i ekwipunku pokonanych najeźdźców jako ofiarę wotywną.'
};

/**
 * Biblioteka i Płytoteka (#/biblioteka) — polecane książki, płyty i źródła historyczne.
 */
window.LIBRARY_ITEMS = [
  {
    kind: 'Płyty',
    author: 'Nocturnus',
    title: 'The Key',
    year: '1990',
    note: 'Pionierski techniczny death metal z Florydy z pełnoetatowymi klawiszami Louisa Panzera — album, który otworzył brutalny metal na kosmiczną przestrzeń i ambient.'
  },
  {
    kind: 'Płyty',
    author: 'Darkthrone',
    title: 'Soulside Journey / A Blaze in the Northern Sky',
    year: '1991 / 1992',
    note: 'Dwie sąsiednie płyty dzielące zaledwie rok, a zarazem cały kosmos estetyczny: od kunsztownego death metalu ze Sunlight Studio po lodowaty manifest norweskiego black metalu.'
  },
  {
    kind: 'Płyty',
    author: 'Equimanthorn',
    title: 'Nindinugga Nimshimshargal Enlillara',
    year: '1994',
    note: 'Kultowy rytualny dark ambient z kręgu Absu (Proscriptor, Equitant) — sumeryjskie inwokacje, duszny pogłos i pierwotny lęk bez jednej gitarowej nuty.'
  },
  {
    kind: 'Płyty',
    author: 'Motionfield',
    title: 'The Sound of Snow',
    year: '2010',
    note: 'Dziesięcioczęściowy, lodowaty monolit szwedzkiego ambientu i drone’u (Petter Friberg) — czysta anatomia północnej zimy, samotności i przestrzeni.'
  },
  {
    kind: 'Płyty',
    author: 'Vader',
    title: 'De Profundis',
    year: '1995',
    note: 'Klasyk polskiego death metalu: bezkompromisowa precyzja riffu i rzadka na scenie polifonia tekstowa (Wasilewski, Wiwczarek, Frelik).'
  },
  {
    kind: 'Książki',
    author: 'Przemysław Urbańczyk',
    title: 'Mieszko Pierwszy Tajemniczy',
    year: '2012',
    note: 'Trzeźwa, oparta na archeologii i dendrochronologii rekonstrukcja początków władztwa Piastów bez szkolnych mitów.'
  },
  {
    kind: 'Źródła',
    author: 'Gall Anonim',
    title: 'Kronika polska (Cronicae et gesta ducum sive principum Polonorum)',
    year: 'ok. 1113',
    note: 'Fundamentalny tekst dla wyobraźni politycznej wczesnego polskiego średniowiecza — czytany jako literatura i manifest dworski.'
  },
  {
    kind: 'Źródła',
    author: 'Snorri Sturluson',
    title: 'Edda prozaiczna (Gylfaginning)',
    year: 'ok. 1220',
    note: 'Najpełniejszy wykład kosmologii nordyckiej — od stworzenia świata po Fimbulvetr, Gjallarhorn i Ragnarök.'
  },
  {
    kind: 'Książki',
    author: 'Ludwig Wittgenstein',
    title: 'Tractatus Logico-Philosophicus',
    year: '1921',
    note: 'Krótka, ascetyczna konstrukcja z numerowanych zdań o granicach języka, logiki i tego, co wymyka się opisowi.'
  },
  {
    kind: 'Płyty',
    author: 'Bathory',
    title: 'Hammerheart',
    year: '1990',
    note: 'Monumentalny zwrot Quorthona ku surowemu eposowi Północy — chropowata produkcja, chóry i ciężar kamienia.'
  },
  {
    kind: 'Płyty',
    author: 'Mgła',
    title: 'Exercises in Futility',
    year: '2015',
    note: 'Niezwykle zdyscyplinowany, chłodny black metal, w którym perkusja i powtarzalne riffy budują niemal filozoficzną przestrzeń.'
  },
  {
    kind: 'Płyty',
    author: 'Ulcerate',
    title: 'Stare Into Death and Be Still',
    year: '2020',
    note: 'Architektura dysonansowego death metalu — gęsta polifonia i napięcie zamiast pustej prędkości.'
  },
  {
    kind: 'Książki',
    author: 'Jerzy Strzelczyk',
    title: 'Bolesław Chrobry',
    year: '1999',
    note: 'Klasyczna, zdyscyplinowana biografia pierwszego króla — świetny kontekst dla Zjazdu Gnieźnieńskiego i dyplomacji roku 1000.'
  }
];

/**
 * Oś czasu: Wczesne Państwo Piastów i Świat Północy (#/kronika).
 */
window.CHRONICLE_EVENTS = [
  {
    year: '793',
    realm: 'Północ',
    title: 'Najazd na Lindisfarne',
    text: 'Symboliczny początek epoki wikingów — skandynawskie szlaki morskie i rzeczne zaczynają przekształcać Europę Północną i basen Bałtyku.'
  },
  {
    year: 'ok. 940',
    realm: 'Piastowie',
    title: 'Wielka rozbudowa grodów wielkopolskich',
    text: 'Dendrochronologia dębowych wałów w Gnieźnie, Poznaniu, Gieczu i na Ostrowie Lednickim pokazuje nagłą, skoordynowaną budowę sieci ośrodków władzy.',
    postSlug: 'architektura-wladzy-grody-waly-panstwo-piastow'
  },
  {
    year: '965/966',
    realm: 'Piastowie',
    title: 'Relacja Ibrahima ibn Jakuba o kraju Mieszka',
    text: 'Kupiec z Tortosy opisuje rozległe władztwo Mieszka I, podatki w odważnikach handlowych oraz liczną, utrzymywaną przez księcia drużynę zbrojnych.',
    postSlug: 'architektura-wladzy-grody-waly-panstwo-piastow'
  },
  {
    year: '966',
    realm: 'Piastowie',
    title: 'Chrzest Mieszka I',
    text: 'Wejście młodego władztwa w łaciński krąg cywilizacji europejskiej, dyplomacji, pisma i kamiennej architektury przedromańskiej.'
  },
  {
    year: 'ok. 980–990',
    realm: 'Sploty',
    title: 'Świętosława (Sygryda) i sojusze bałtyckie',
    text: 'Małżeństwo córki Mieszka I z Erykiem Zwycięskim, a później ze Swenem Widłobrodym splata losy Piastów z tronami Szwecji, Danii i Anglii.'
  },
  {
    year: 'ok. 991',
    realm: 'Piastowie',
    title: 'Regest „Dagome iudex”',
    text: 'Pierwszy opis granic państwa gnieźnieńskiego (Civitas Schinesghe) od Bałtyku po Kraków, Prusy i Odrę.'
  },
  {
    year: '1000',
    realm: 'Piastowie',
    title: 'Zjazd Gnieźnieński i Włócznia św. Maurycego',
    text: 'Pielgrzymka cesarza Ottona III do grobu św. Wojciecha, ustanowienie metropolii gnieźnieńskiej i wybicie denarów z napisem PRINCES POLONIE.',
    postSlug: 'architektura-wladzy-grody-waly-panstwo-piastow'
  },
  {
    year: '1000',
    realm: 'Północ',
    title: 'Bitwa pod Svold i chrystianizacja Islandii',
    text: 'W tym samym roku, gdy rozkwita Gniezno, na islandzkim Althingu zapada decyzja o przyjęciu chrześcijaństwa przy zachowaniu dawnej tradycji poetyckiej.'
  },
  {
    year: '1025',
    realm: 'Piastowie',
    title: 'Koronacja Bolesława Chrobrego',
    text: 'Zwieńczenie dwóch pokoleń budowy państwa — pierwsze polskie królestwo u progu epoki romańskiej.'
  }
];
