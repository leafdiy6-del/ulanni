/* ULANNI – skupna skripta: jezik SL/EN, meni, hitro naročilo, obrazci */
(function(){
  /* stare povezave z enostranske različice (npr. ulanni.si/#cenik) vodijo na nove strani */
  var MOVED={'cenik':'cenik.html','o-ulanni':'zgodba.html','filozofija':'zgodba.html','vrednote':'zgodba.html#vrednote','sporocilo':'zgodba.html#sporocilo',
    'boutique':'storitve.html#boutique','atelje':'storitve.html#atelje','preobrazbe':'storitve.html#preobrazbe',
    'ustvarjalnica':'ustvarjalnica.html','ucilnica':'ustvarjalnica.html#ucilnica','ljubljana-dor':'ljubljana-dor.html','foto-koticek':'ljubljana-dor.html#foto-koticek'};
  var oldHash=location.hash.slice(1);
  if(document.body.getAttribute('data-page')==='index'&&MOVED[oldHash]){location.replace(MOVED[oldHash].replace('#',location.search+'#')+(MOVED[oldHash].indexOf('#')<0?location.search:''));return}
  var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};

  /* ---------- jezik: slovenščina je zapisana v strani, angleščina pride iz tega slovarja ---------- */
  var EN={
    'Jezik':'Language','Hitro naročilo':'Quick order','Meni':'Menu','Glavni meni':'Main menu',
    'Atelje':'Atelier','Preobrazbe':'Makeovers','Foto kotiček':'Photo corner','Ustvarjalnica':'Workshop','Spletna učilnica':'Online classroom','O ULANNI':'About ULANNI','Kontakt':'Contact',
    'Metulj, znak preobrazbe':'Butterfly, the sign of transformation',
    'Moda · Šiviljstvo · Preobrazbe':'Fashion · Tailoring · Makeovers',
    'Lepo ostane.':'Beauty stays.','Zgodba se nadaljuje.':'The story goes on.',
    'Več kot trgovina. Nov pogled na modo, lepoto in ponovno uporabo.':'More than a shop. A new way of seeing fashion, beauty and reuse.',
    'Odkrij svet ULANNI':'Discover the world of ULANNI',
    'Svetla trgovina z oblačili v nevtralnih tonih na obešalnikih':'A bright shop with clothes in neutral tones on hangers',
    'Hitro naročanje':'Quick ordering','Kaj potrebuješ danes?':'What do you need today?',
    'Izberi storitev, pusti ime in telefon – termin ti potrdimo s klicem.':'Choose a service, leave your name and phone – we will call to confirm your appointment.',
    'Krajšanje hlač / krila':'Shortening trousers / skirt','Naroči':'Order','Menjava zadrge':'Zip replacement',
    'Popravila in prešivanje':'Repairs and restitching','Pomerjanje kosa':'Trying on a piece','v trgovini':'in the shop',
    'Stilsko svetovanje':'Style advice','Začetni tečaj šivanja':'Beginner sewing course',
    'Raje pokličeš?':'Would you rather call?','Celoten obrazec za rezervacijo':'Full booking form',
    'od 3,00 €':'from 3,00 €','od 10,00 €':'from 10,00 €','od 12,00 €':'from 12,00 €','od 13,00 €':'from 13,00 €','od 15,00 €':'from 15,00 €','od 25,00 €':'from 25,00 €','od 180,00 €':'from 180,00 €',
    'Naša filozofija':'Our philosophy','Verjamemo, da lepota ne potrebuje vedno novega.':'We believe beauty does not always need something new.',
    'Včasih potrebuje le drugačen pogled, malo ustvarjalnosti in novo priložnost.':'Sometimes all it needs is a different view, a little creativity and a new chance.',
    'Oblačilom, predmetom in zgodbam dajemo novo življenje. Povezujemo modo, šiviljstvo, osebni slog, ustvarjalnost in trajnostno razmišljanje.':'We give clothes, objects and stories a new life. We bring together fashion, tailoring, personal style, creativity and sustainable thinking.',
    'Pri ULANNI verjamemo, da lahko z majhnimi spremembami ustvarjamo velike premike. Ne gre samo za to, kaj nosimo, temveč tudi za to, kako živimo, ustvarjamo in kakšen svet puščamo za seboj.':'At ULANNI we believe small changes can make big shifts. It is not only about what we wear, but also how we live, create, and what kind of world we leave behind.',
    'ULANNI — nit, ki povezuje lepoto, ljudi in odgovornost do planeta.':'ULANNI — the thread that connects beauty, people and care for the planet.',
    'Pet vrednot ULANNI':'Five ULANNI values','Kaj nas vodi':'What guides us',
    'Spoštovanje':'Respect','Do sebe, drugih ljudi, njihove zgodbe in dostojanstva.':'For ourselves, for other people, their stories and their dignity.',
    'Trajnost':'Sustainability','Manj zavrženega. Več premišljenega. Več novih priložnosti.':'Less thrown away. More thought through. More new chances.',
    'Ustvarjalnost':'Creativity','V vsakem kosu se skriva možnost za novo zgodbo.':'Every piece hides the chance of a new story.',
    'Povezovanje':'Connection','Ljudje, ideje, izmenjava, sodelovanje in skupnost.':'People, ideas, exchange, collaboration and community.',
    'Preobrazba':'Transformation','Nov pogled, osebni slog, samozavest in notranji sijaj.':'A new view, personal style, confidence and inner glow.',
    'Svet ULANNI':'The world of ULANNI','Več kot moda':'More than fashion','Prostor za lepoto, ustvarjalnost in nove začetke.':'A place for beauty, creativity and new beginnings.',
    'Čipkasta obleka na obešalniku':'A lace dress on a hanger','Oblačila z zgodbo.':'Clothes with a story.','Odkrij kolekcijo':'Discover the collection',
    'Šivilja šiva za šivalnim strojem':'A seamstress sewing at a sewing machine','Lepota v novih podrobnostih.':'Beauty in new details.','Šiviljske storitve':'Tailoring services',
    'Ženska v bež plašču ob zeleni steni':'A woman in a beige coat by a green wall','Odkrij svoj slog.':'Discover your style.','Bodi svoj metulj':'Be your own butterfly',
    'Barvne špulice sukanca na mizi':'Coloured spools of thread on a table','Ustvari nekaj svojega.':'Make something of your own.','Tečaji in delavnice':'Courses and workshops',
    'Pogled na Ljubljano z gradom nad mestom':'A view of Ljubljana with the castle above the city','Ljubljana v svoji najlepši zgodbi.':'Ljubljana in its most beautiful story.','Uredniška rubrika':'Editorial column',
    'Moda, ki ima svojo zgodbo':'Fashion with its own story',
    'Včasih je najlepši kos garderobe tisti, ki je že doživel svojo zgodbo. V ULANNI izbiramo oblačila in modne dodatke, ki si zaslužijo novo priložnost.':'Sometimes the most beautiful piece in a wardrobe is the one that already has a story. At ULANNI we choose clothes and accessories that deserve a new chance.',
    'Vintage in retro oblačila':'Vintage and retro clothes','Skrbno izbrana second-hand oblačila':'Carefully chosen second-hand clothes',
    'Plašči, jakne, hlače in obleke':'Coats, jackets, trousers and dresses','Torbice, čevlji in modni dodatki':'Handbags, shoes and accessories',
    'Posebni sezonski izbori':'Special seasonal selections','Kosi, predelani v ateljeju ULANNI':'Pieces reworked in the ULANNI atelier',
    'Filtriraj kolekcijo':'Filter the collection','Vse':'All','Obleke':'Dresses','Plašči':'Coats','Dodatki':'Accessories',
    'Cvetlična obleka brez rokavov na obešalniku':'A sleeveless floral dress on a hanger','Obleka s čipko':'Lace dress','Velikost M · dobro ohranjena':'Size M · well kept',
    'Želim pomeriti':'I want to try it on','Ženska v daljšem plašču':'A woman in a long coat','Olivni plašč':'Olive coat','Velikost L · volna':'Size L · wool',
    'Ženska v obleki s pikami':'A woman in a polka-dot dress','Obleka s pikami':'Polka-dot dress','Velikost S · predelana v ateljeju':'Size S · reworked in the atelier',
    'Klobuk s cvetjem in torbica na vintage razstavi':'A hat with flowers and a handbag at a vintage display','Posebni kos':'Special piece','Klobuk z vrtnico':'Hat with a rose','Ena velikost · vintage':'One size · vintage',
    'Prikazani kosi so vzorčni primeri postavitve, ne dejanska zaloga. Vsak kos bo imel svojo fotografijo, velikost, stanje, ceno in podatek o razpoložljivosti. Za začetek deluje kot katalog s povpraševanjem; spletni nakup lahko dodamo pozneje.':'The pieces shown are layout samples, not actual stock. Each piece will have its own photo, size, condition, price and availability. At first it works as a catalogue with enquiries; online purchase can be added later.',
    'Merilni trak in krojaške škarje na mizi':'A tape measure and tailoring scissors on a table',
    'Šiviljski atelje':'Tailoring atelier','Ker si zaslužiš, da ti oblačilo lepo pristaja':'Because you deserve clothes that fit you beautifully',
    'Vsako oblačilo lahko dobi novo življenje. V šiviljskem ateljeju ULANNI združujemo natančnost, spretnost in občutek za estetiko.':'Every garment can get a new life. In the ULANNI tailoring atelier we combine precision, skill and a feeling for aesthetics.',
    'Storitve':'Services','Krajšanje in podaljševanje oblačil':'Shortening and lengthening clothes','Ožanje in prilagajanje postavi':'Taking in and fitting to your figure',
    'Popravila zadrg in šivov':'Zip and seam repairs','Predelave in osvežitve oblačil':'Reworking and refreshing clothes','Ustvarjalno preoblikovanje starih kosov':'Creative reshaping of older pieces',
    'Izbrana šiviljska dela po dogovoru':'Selected tailoring work by arrangement','Naroči šiviljsko storitev':'Order a tailoring service',
    'Kako poteka':'How it works','Prinesi kos':'Bring the piece','Pokaži nam oblačilo in povej, kaj si želiš spremeniti.':'Show us the garment and tell us what you would like to change.',
    'Skupaj izberemo rešitev':'We choose a solution together','Pomerimo, označimo in se dogovorimo za ceno in rok.':'We try it on, mark it, and agree on the price and the date.',
    'Nosi ga znova':'Wear it again','Ob prevzemu pomeriš in tvoja zgodba se nadaljuje.':'You try it on at pick-up and your story goes on.',
    'Stil in preobrazbe':'Style and makeovers','Celostna preobrazba, ki te spomni, kdo si.':'A complete makeover that reminds you who you are.',
    'Pravi slog ni v tem, da sledimo vsem modnim pravilom. Pravi slog je, da odkrijemo, kaj poudari našo osebnost, lepoto in samozavest.':'True style is not about following every fashion rule. True style is discovering what brings out our personality, beauty and confidence.',
    'Nova podoba sama ni dovolj. Naučiti se je treba, kako ti pristajajo barva, kroj in model ter kakšen tip si. Šele takrat svojo podobo res nosiš kot svojo.':'A new look alone is not enough. You need to learn which colours, cuts and styles suit you and what type you are. Only then do you truly wear your look as your own.',
    'Ženska v bež plašču in klobuku ob zeleni steni':'A woman in a beige coat and hat by a green wall','Tvoje barve, tvoji kroji, tvoja podoba':'Your colours, your cuts, your look',
    'Analiza barvnega tipa':'Colour type analysis','Svetovanje glede krojev in postave':'Advice on cuts and figure','Oblikovanje osebnega sloga':'Shaping your personal style',
    'Urejanje garderobe in kapsulne kolekcije':'Wardrobe edit and capsule collections','Pomoč pri nakupovanju':'Shopping assistance',
    'Make-up, pričeska in celostna preobrazba':'Make-up, hairstyle and complete makeover','Fotografiranje končne podobe':'A photo shoot of your new look',
    'Svetovanje na daljavo, prek videoklica':'Remote advice by video call','Spoznaj svoj novi slog':'Meet your new style',
    'Stena, prekrita s cvetjem':'A wall covered in flowers','Cvetlična stena pred trgovino':'The flower wall in front of the shop',
    'Vsaka preobrazba si zasluži fotografijo. Pred trgovino in na steni ateljeja raste cvetlični kotiček — prostor, kjer se nova podoba fotografira in kjer se ULANNI pokaže mimoidočim.':'Every makeover deserves a photo. In front of the shop and on the atelier wall a flower corner is growing — a place to photograph a new look, and where ULANNI greets passers-by.',
    'Vhod v trgovino z lončnicami in plezajočimi vrtnicami':'A shop entrance with potted plants and climbing roses','Vhod, ki te povabi noter':'An entrance that invites you in',
    'Cvetovi v puder roza in kremnih odtenkih':'Flowers in powder pink and cream','Barve znamke, tudi v cvetju':'The brand colours, in flowers too',
    'Suho cvetje pred peščenim ozadjem':'Dried flowers against a sand background','Suho cvetje za zimski izbor':'Dried flowers for the winter selection',
    'Kotiček se menja s sezono. Spomladi vrtnice in potonike, poleti bela in puder roza, jeseni suho cvetje in trave.':'The corner changes with the seasons: roses and peonies in spring, white and powder pink in summer, dried flowers and grasses in autumn.',
    'Fotografiraj se pri nas':'Have your photo taken here',
    'Cvetlična stena je v pripravi. Fotografije prikazujejo želeno vzdušje, ne končnega kotička.':'The flower wall is in preparation. The photos show the intended mood, not the finished corner.',
    'Ustvari. Preoblikuj. Zaživi.':'Create. Reshape. Come alive.',
    'Znanje je najlepše darilo, ki ga lahko podarimo sami sebi. V ustvarjalnici ULANNI se učimo šivanja, predelovanja oblačil in ustvarjalne ponovne uporabe — v živo, v ateljeju.':'Knowledge is the most beautiful gift we can give ourselves. In the ULANNI workshop we learn sewing, reworking clothes and creative reuse — in person, in the atelier.',
    'Starinski šivalni stroj':'An antique sewing machine','Osnove dela s šivalnim strojem, prvi šivi in prvi izdelek, ki ga odneseš domov.':'Sewing machine basics, your first seams and a first piece to take home.',
    'Zložene tkanine s čipkastim robom':'Folded fabrics with a lace edge','Nadaljevalni tečaj':'Advanced course',
    'Kroji, prilagoditve po meri in zahtevnejši šivi za tiste, ki že znajo osnove.':'Patterns, made-to-measure fitting and more demanding seams for those who know the basics.',
    'Zloženi barvni kosi blaga na polici':'Folded coloured fabrics on a shelf','Predelava in prenova':'Reworking and renewal',
    'Ustvarjalne delavnice, kjer iz pozabljenega kosa nastane nekaj novega.':'Creative workshops where a forgotten piece becomes something new.',
    'Prijavi se na tečaj':'Sign up for a course',
    'Nauči se nositi svojo podobo':'Learn to wear your look',
    'Celostna preobrazba videza sama po sebi ni dovolj. Treba se je naučiti, kako ti pristaja barva, kakšen kroj in model te poudari in kakšen tip si.':'A complete makeover is not enough on its own. You need to learn which colours suit you, which cuts and styles flatter you, and what type you are.',
    'Zato ULANNI pripravlja spletno učilnico: šivanje, barve, kroji in slog — doma, v svojem ritmu, s koraki iz ateljeja.':'That is why ULANNI is preparing an online classroom: sewing, colours, cuts and style — at home, at your own pace, with steps from the atelier.',
    'Ženska šiva za mizo':'A woman sewing at a table','Tečaji šivanja':'Sewing courses',
    'Šivalni stroj in osnovni šivi, krajšanje, menjava zadrge, kroji in upcycling.':'The sewing machine and basic seams, shortening, zip replacement, patterns and upcycling.',
    'V pripravi':'Coming soon','Tri majice v različnih barvah, ena ob drugi':'Three tops in different colours side by side','Spoznaj svoj slog':'Get to know your style',
    'Barve, ki te poživijo, postava in linije, kroji in modeli, kakšen tip si.':'Colours that brighten you, figure and lines, cuts and styles, what type you are.',
    'Roki z bucikami ob kosu blaga':'Hands with pins on a piece of fabric','Izobraževanje za stilista':'Stylist training',
    'Barvna analiza in proporci, pogovor s stranko, garderoba in nakupovanje iz druge roke.':'Colour analysis and proportions, talking with a client, wardrobe and second-hand shopping.',
    'Svetovanje na daljavo':'Remote advice',
    'Osebni posvet prek videoklica: pregled garderobe, tvoje barve, načrt naslednjih korakov.':'A personal consultation by video call: wardrobe review, your colours, a plan for the next steps.',
    'Spletna učilnica se odpira v naslednji fazi. Cene in datumi še niso določeni; obiskovalci se bodo lahko prijavili na obvestilo.':'The online classroom opens in the next phase. Prices and dates are not set yet; visitors will be able to sign up for a notice.',
    'Kotiček ateljeja s starinsko mizo in krojaško lutko':'A corner of the atelier with an antique table and a dress form','Atelje ULANNI':'The ULANNI atelier',
    'Zgodba ULANNI se začne pri ustvarjanju':'The ULANNI story begins with making',
    'ULANNI je nastal iz ljubezni do mode, ustvarjanja in prepričanja, da ima lepota več kot eno življenje.':'ULANNI was born from a love of fashion and making, and the belief that beauty has more than one life.',
    'Za znamko stoji ustvarjalka, ki združuje znanje oblikovanja oblačil, šiviljske spretnosti, izkušnje z modo in občutek za osebno preobrazbo.':'Behind the brand is a maker who combines clothing design, tailoring skills, fashion experience and a feeling for personal transformation.',
    'ULANNI je prostor, kjer se srečujejo preteklost, sedanjost in prihodnost. Kjer oblačila dobijo novo priložnost in ljudje nov pogled nase.':'ULANNI is a place where past, present and future meet. Where clothes get a new chance and people a new view of themselves.',
    'Ne gre le za oblačila. Gre za odnos do sebe, do ustvarjanja in do sveta, v katerem živimo.':'It is not only about clothes. It is about how we treat ourselves, making, and the world we live in.',
    'ULANNI — lepo ostane. Zgodba se nadaljuje.':'ULANNI — beauty stays. The story goes on.',
    'Naše sporočilo':'Our message','Izberi zgodbo':'Choose a story',
    'Ne zavrzi.':'Don’t throw it away.','Odkrij novo možnost.':'Discover a new possibility.','Ne išči popolnosti.':'Don’t chase perfection.',
    'Ne kupuj samo stvari.':'Don’t just buy things.','Izberi zgodbo.':'Choose a story.','Ne spreminjaj samo videza.':'Don’t only change your look.','Začuti svojo vrednost.':'Feel your worth.',
    'Naše poslanstvo':'Our mission','Ustvarjati prostor, kjer se srečujejo krožna moda, šiviljstvo, osebna preobrazba in ljudje.':'To create a place where circular fashion, tailoring, personal transformation and people meet.',
    'Kjer stvari dobijo novo življenje, ljudje nov navdih in ideje priložnost, da postanejo resničnost.':'Where things get a new life, people new inspiration, and ideas the chance to become real.',
    'Skupaj za lepši, odgovornejši in bolj ustvarjalen svet.':'Together for a more beautiful, responsible and creative world.',
    'Vsaka nit šteje. Vsaka izbira pušča sled.':'Every thread counts. Every choice leaves a trace.',
    'Most čez Ljubljanico v starem mestnem jedru':'A bridge over the Ljubljanica in the old town',"Pečat Ljubljana D'OR":"Ljubljana D'OR seal",
    'Zlata nit lepote, mode in zgodb.':'A golden thread of beauty, fashion and stories.',
    'Tlakovana ulica med meščanskimi hišami':'A cobbled street between old town houses','Mesto':'City',
    'Ljubljanske zgodbe in posebni kotički':'Ljubljana stories and special corners','Kraji, mimo katerih hodimo vsak dan, in zgodbe, ki jih redko slišimo.':'Places we pass every day, and stories we rarely hear.',
    'Starinski predmeti in oblačila v trgovini':'Antique objects and clothes in a shop','Moda':'Fashion','Moda nekoč in danes':'Fashion then and now',
    'Kaj so nosile Ljubljančanke pred sto leti in kaj od tega še vedno deluje.':'What the women of Ljubljana wore a hundred years ago, and what of it still works.',
    'Police z zloženimi tkaninami v rokodelski delavnici':'Shelves of folded fabrics in a craft workshop','Ljudje':'People','Ustvarjalci in rokodelci':'Makers and craftspeople',
    'Obrti, ki ostajajo, in ženske z navdihujočimi zgodbami.':'Crafts that remain, and women with inspiring stories.',
    'V rubriki bodo tudi vintage kultura in estetika, dogodki, fotografije in ustvarjalni projekti ULANNI. Ljubljana D’OR je podpis znamke — ljubljanska identiteta, ki ULANNI doda zgodbo.':'The column will also cover vintage culture and aesthetics, events, photography and ULANNI creative projects. Ljubljana D’OR is the brand’s signature — a Ljubljana identity that gives ULANNI its story.',
    'Cenik':'Prices','Jasne cene':'Clear prices',
    'Krajšanje hlač ali krila':'Shortening trousers or a skirt','Krajšanje z originalnim robom':'Shortening with the original hem','Elegantne hlače ali krilo':'Tailored trousers or skirt',
    'Popravila in prilagoditve':'Repairs and adjustments','Prešivanje':'Restitching','Stilsko svetovanje (1 h)':'Style advice (1 h)','Stilska preobrazba':'Style makeover',
    'Celostna preobrazba':'Complete makeover','frizura, stil, fotografije':'hair, style, photos','Boutique in tečaji':'Boutique and courses',
    'Oblačila z zgodbo':'Clothes with a story','Posebni kosi':'Special pieces','Upcycling, nova podoba':'Upcycling, a new look','Kreativne delavnice':'Creative workshops',
    'Cene so prenesene iz obstoječega predloga in jih je treba pred objavo potrditi. Cene spletne učilnice še niso določene.':'Prices are taken from the existing draft and must be confirmed before launch. Online classroom prices are not set yet.',
    'Obišči nas. Spoznaj svet ULANNI.':'Visit us. Get to know the world of ULANNI.',
    'Izložba male trgovine na tlakovani ulici':'The window of a small shop on a cobbled street',
    'Naslov':'Address','Odpri zemljevid':'Open map','Telefon':'Phone','E-pošta':'Email','Dodamo v končni različici.':'Added in the final version.',
    'Odpiralni čas':'Opening hours','Objavimo pred odprtjem.':'Published before opening.','Instagram in Facebook':'Instagram and Facebook','Povezavi dodamo, ko profila potrdiva.':'Links added once both profiles are confirmed.',
    'E-poštni naslov in odpiralni čas dodamo v kratkem.':'Email address and opening hours coming soon.',
    'Rezerviraj termin':'Book an appointment','Izberi storitev in želeni dan. Termin ti potrdimo po telefonu ali e-pošti.':'Choose a service and a preferred day. We will confirm by phone or email.',
    'Ime':'Name','Storitev':'Service',
    'Šiviljski atelje – popravilo ali prilagoditev':'Tailoring atelier – repair or adjustment','Boutique – pomerjanje kosa':'Boutique – trying on a piece',
    'Ustvarjalnica – tečaj v živo':'Workshop – in-person course','Fotografiranje v cvetličnem kotičku':'Photo shoot in the flower corner','Spletna učilnica – obvesti me':'Online classroom – notify me','Drugo':'Other',
    'Želeni dan':'Preferred day','Del dneva':'Time of day','Dopoldne':'Morning','Popoldne':'Afternoon','Vseeno':'Any time',
    'Sporočilo (neobvezno)':'Message (optional)','Npr. dvoje hlač za krajšanje':'E.g. two pairs of trousers to shorten','Pošlji rezervacijo':'Send booking',
    'Hvala. V tem oblikovnem prototipu se rezervacija še ne pošilja — obrazec povežemo z e-pošto ULANNI pred objavo.':'Thank you. In this design prototype the booking is not sent yet — the form will be connected to ULANNI email before launch.',
    'Lepo ostane. Zgodba se nadaljuje.':'Beauty stays. The story goes on.',
    'Oblikovni prototip spletne strani. Del fotografij je še začasnih (Unsplash, prosta licenca) in jih postopno nadomeščamo s fotografijami ULANNI. Kontaktni podatki se pred objavo potrdijo.':'Website design prototype. Some photos are still temporary (Unsplash, free licence) and are being replaced with ULANNI photos. Contact details are confirmed before launch.',
    'Zapri':'Close','Izberi storitev in pusti telefon. Poklicali te bomo in potrdili termin.':'Choose a service and leave your phone number. We will call you to confirm the appointment.',
    'Pošlji naročilo':'Send order','Pošlji SMS':'Send SMS',
    'Predogled: naročilo je izpolnjeno pravilno, vendar se podatki še nikamor ne pošljejo.':'Preview: the order is filled in correctly, but the details are not sent anywhere yet.',
    'Novo zaživi.':'Something new comes alive.','ULANNI — lepo ostane. Novo zaživi.':'ULANNI — beauty stays. Something new comes alive.','Lepo ostane. Novo zaživi.':'Beauty stays. Something new comes alive.',
    'od 8 €':'from 8 €','od 11 €':'from 11 €','od 25 €':'from 25 €','po ceniku':'see price list',
    'Velikost M · svečana':'Size M · evening wear','Modni dodatek':'Accessory','Roza pletena torbica':'Pink knitted handbag','Biserni ročaj · ročno delo':'Pearl handle · handmade',
    'Ženska v kremnem kostimu in črni svileni bluzi s pentljo, s kremno torbico, v svetlem prostoru z belimi hortenzijami':'A woman in a cream suit and black silk pussy-bow blouse with a cream handbag, in a bright room with white hydrangeas',
    'Ženska v temnem plašču in čipkasti obleki v zasneženem gozdu':'A woman in a dark coat and lace dress in a snowy forest',
    'Čipkasta obleka v jesenskih barvah':'A lace dress in autumn colours',
    'Ženska v olivnem plašču in olivnih hlačah z bordo torbico':'A woman in an olive coat and olive trousers with a burgundy handbag',
    'Ženska v temni obleki s pikami in svetlem plašču':'A woman in a dark polka-dot dress and a light coat',
    'Ženska v kremnem kostimu z roza pleteno torbico z bisernim ročajem':'A woman in a cream suit with a pink knitted handbag with a pearl handle',
    'Ženska v čipkasti obleki s šopkom v jesenskem gozdu':'A woman in a lace dress with a bouquet in an autumn forest',
    'Kolaž stajlingov ULANNI v olivni, bordo in kremni barvi':'A collage of ULANNI outfits in olive, burgundy and cream',
    'Skica jesenske čipkaste obleke s pogledom spredaj in zadaj ter krojnimi deli':'A sketch of an autumn lace dress with front and back views and pattern pieces',
    'Od skice do kroja: jesenska čipkasta obleka':'From sketch to pattern: an autumn lace dress',
    'Ženska v kremnem kostimu z roza torbico ob Ljubljanici':'A woman in a cream suit with a pink handbag by the Ljubljanica',
    'Ženska v kariranem kostimu na Tromostovju, zadaj Ljubljanski grad':'A woman in a tartan suit on the Triple Bridge, Ljubljana Castle behind',
    'Ljubljana, Tromostovje':'Ljubljana, Triple Bridge',
    'Kakovostna oblačila, šiviljska popravila in stilsko svetovanje na enem mestu.':'Quality clothes, tailoring repairs and style advice in one place.',
    'Oblačila in dodatki':'Clothes and accessories','Rokavice':'Gloves','Šal / marama':'Scarf / headscarf','Majica':'T-shirt / top','Pajkice':'Leggings',
    'Srajca / bluza':'Shirt / blouse','Pulover / jopica':'Jumper / cardigan','Hlače / krilo':'Trousers / skirt','Torba':'Bag',
    'Obleke (dnevne in svečane)':'Dresses (day and evening)','Jakna':'Jacket','Bunda':'Winter jacket','Plašč':'Coat',
    'Ekstra / firmato izdelki':'Extra / designer pieces',
    'Izbrani kosi priznanih blagovnih znamk so 50–100 % dražji od osnovnih cen. Točna cena je vedno jasno navedena na posameznem artiklu.':'Selected pieces from renowned brands are 50–100 % above the base prices. The exact price is always clearly shown on each item.',
    'Šiviljska popravila in predelave':'Tailoring repairs and alterations','Krajšanje':'Shortening',
    'Hlače (strojno robljenje)':'Trousers (machine hem)','Hlače jeans (ohranitev originalnega roba)':'Jeans (keeping the original hem)',
    'Hlače (ročno robljenje ali s trakom)':'Trousers (hand hem or with tape)','Krilo ali obleka (glede na širino in podlogo)':'Skirt or dress (depending on width and lining)',
    'Rokavi (srajca, majica, pulover)':'Sleeves (shirt, top, jumper)','Rokavi (jakna, suknjič, plašč)':'Sleeves (jacket, blazer, coat)','Plašč ali suknjič (z razporkom)':'Coat or blazer (with vent)',
    'Ožanje in širjenje':'Taking in and letting out','Hlače ali krilo (v stranskih ali zadnjem šivu)':'Trousers or skirt (side or back seam)',
    'Obleka ali srajca':'Dress or shirt','Jakna ali suknjič':'Jacket or blazer',
    'Menjava zadrg (brez cene zadrge)':'Zip replacement (zip not included)','Hlače ali krilo':'Trousers or skirt','Jakna ali vetrovka':'Jacket or windbreaker',
    'Bunda ali plašč':'Winter jacket or coat','Puhovka':'Down jacket',
    'Ostala popravila in predelave':'Other repairs and alterations','Šivanje gumba ali spenca':'Sewing on a button or a dart','2 € / kos':'2 € / piece',
    'Menjava žepov (hlače, plašč)':'Replacing pockets (trousers, coat)','Menjava podloge (krilo, suknjič, plašč)':'Replacing lining (skirt, blazer, coat)',
    'Zahtevnejše predelave, osvežitev kroja in šivanje':'More complex alterations, refreshing the cut and sewing','25 € / uro':'25 € / hour',
    'Cene veljajo za delo brez materiala (zadrge, blago in sukanci se obračunajo posebej).':'Prices are for labour only (zips, fabric and thread are charged separately).',
    'Pri zahtevnejših materialih (usnje, svila, večplastne podloge) se cena poviša za 20–30 %.':'For demanding materials (leather, silk, multi-layer linings) the price rises by 20–30 %.',
    'Za nujna popravila (izdelava v 24 urah) se zaračuna 30–50 % dodatek.':'Urgent repairs (done within 24 hours) carry a 30–50 % surcharge.',
    'Tečaji in delavnice':'Courses and workshops',
    'Stilsko svetovanje in preobrazbe':'Style advice and makeovers','Kratka in spletna stilska svetovanja':'Short and online style advice',
    'Kratko spletno stilsko svetovanje (30 min)':'Short online style consultation (30 min)',
    'Video posvet na daljavo: hitri nasveti za kombiniranje oblačil, izbiro krojev glede na postavo ali pomoč pri stajlingu za poseben dogodek.':'A remote video consultation: quick tips on combining clothes, choosing cuts for your figure, or styling for a special occasion.',
    'Spletna analiza garderobe in barv (60 min)':'Online wardrobe and colour analysis (60 min)',
    'Pregled tvojih kosov na daljavo, predlogi novih kombinacij iz obstoječih oblačil in seznam manjkajočih ključnih kosov.':'A remote review of your pieces, new combinations from clothes you already own, and a list of missing key pieces.',
    'Osebno stilsko svetovanje v trgovini Ulanni (45 min)':'Personal style advice in the Ulanni shop (45 min)',
    'Svetovanje ob pomerjanju izbranih kosov v trgovini, določanje barvnega tipa in krojev. Ob nakupu oblačil nad 50 € je svetovanje brezplačno.':'Advice while trying on selected pieces in the shop, finding your colour type and cuts. Free with a clothing purchase over 50 €.',
    'Stilske preobrazbe':'Style makeovers','Delna stilska preobrazba (do 2,5 ure)':'Partial style makeover (up to 2.5 hours)',
    'Osebni stilski posvet, analiza postave in barv, sestava 2–3 celovitih kombinacij iz ponudbe Ulanni ter svetovanje pri prilagoditvi krojev po meri.':'A personal style consultation, figure and colour analysis, 2–3 complete outfits from the Ulanni range, and advice on made-to-measure fitting.',
    'VIP paket':'VIP package','Celostna stilska preobrazba':'Complete style makeover',
    'Popolna osvežitev videza in samozavesti v enem dnevu. Paket vključuje:':'A complete refresh of your look and confidence in one day. The package includes:',
    'Poglobljen stilski posvet: analiza postave, barvna paleta in osebni slog':'An in-depth style consultation: figure analysis, colour palette and personal style',
    'Sestava 3–4 celovitih stajlingov iz ponudbe Ulanni z modnimi dodatki':'3–4 complete outfits from the Ulanni range, with accessories',
    'Urejanje pričeske (frizer) in poudarek naravne lepote':'Hairstyling (hairdresser) and enhancing your natural beauty',
    'Profesionalno fotografiranje v novih kombinacijah':'A professional photo shoot in your new outfits',
    '15 % popusta na izbrana oblačila in brezplačna osnovna šiviljska prilagoditev kupljenih kosov':'15 % off selected clothes and free basic fitting of the pieces you buy',
    'Izbrana oblačila niso vključena v ceno, razen če se dogovorimo drugače.':'Selected clothes are not included in the price unless agreed otherwise.',
    'Vse storitve lahko podariš tudi z darilnim bonom Ulanni. Termini potekajo po predhodnem dogovoru.':'Every service can also be given as an Ulanni gift voucher. Appointments by arrangement.',
    'ULANNI se vrača':'ULANNI is back','V novi različici, z novim pogledom na svet':'In a new form, with a new view of the world',
    'ULANNI se ponovno vrača – tokrat v novi različici, z novim pogledom na svet in na vrednote, ki nas vodijo.':'ULANNI is returning – this time in a new form, with a new view of the world and of the values that guide us.',
    'Zavedamo se, da je za planet treba skrbeti: z lepimi mislimi, s premišljenim delom in s skrbjo za vse, kar že imamo. Zato oblačilom vračamo življenje, ljudem nov pogled nase, našemu prostoru pa toplino, v kateri lepo ostane in novo zaživi.':'We know the planet needs care: beautiful thoughts, thoughtful work and care for everything we already have. So we give clothes their life back, people a new view of themselves, and our space a warmth in which beauty stays and something new comes alive.',
    'Dobrodošli nazaj v svetu ULANNI.':'Welcome back to the world of ULANNI.',
    'Hiša modnih zgodb':'House of fashion stories',
    'Plakat ULANNI – Hiša modnih zgodb: ustvarjalka v kariranem kostimu ob šivalnem stroju, s storitvami trgovine':'ULANNI poster – House of fashion stories: the maker in a tartan suit by a sewing machine, with the shop’s services',
    'Trgovina z oblačili z druge roke':'A shop for second-hand clothes','Šiviljstvo in popravila oblačil':'Tailoring and clothing repairs',
    'Upcikliranje in preobrazbe':'Upcycling and makeovers','Stilska svetovanja':'Style advice','Tečaji šivanja in stila':'Sewing and style courses',
    'Vse skupaj – ljudje, stvari in planet.':'All together – people, things and the planet.',
    'Instagram: ulanniboutique':'Instagram: ulanniboutique',
    /* Moja zgodba */
    'Ženska, ki nikoli ni nehala verjeti v novo pomlad.':'A woman who never stopped believing in a new spring.',
    'Sem mama. Sem babi. Sem ženska, ki kljub vsemu nikoli ni nehala sanjati.':'I am a mother. I am a grandmother. I am a woman who, despite everything, never stopped dreaming.',
    'Ženska, ki je skozi življenje spoznala, da lahko v svojih rokah drži platno in škarje – ne samo zato, da ustvarja oblačila, temveč tudi zato, da oblikuje svojo pot.':'A woman who learned through life that she can hold fabric and scissors in her hands – not only to make clothes, but also to shape her own path.',
    'Moje življenje ni bilo vedno lahko. Bili so trenutki, ko sem iskala odgovore, ko sem se borila za pravice zase in za svoje otroke, ko sem kot mama samohranilka v najemnem stanovanju iskala načine, kako ustvariti varnejše, lepše in dostojnejše življenje. Bili so dnevi obupa, solze, kriki nemoči, padci in razočaranja. Tudi okolje ni vedno verjelo vame in ni vedno ponujalo priložnosti, ki sem jih potrebovala.':'My life has not always been easy. There were moments when I was searching for answers, when I fought for my rights and for my children, when as a single mother in a rented flat I looked for ways to build a safer, more beautiful and more dignified life. There were days of despair, tears, cries of helplessness, falls and disappointments. The people around me did not always believe in me either, and did not always offer the chances I needed.',
    'Toda jaz nisem nehala iskati.':'But I did not stop searching.',
    'Iskala sem rešitve, nove poti, majhne odprtine tam, kjer so se zdela vsa vrata zaprta. Včasih sem se morala ustaviti, zbrati moč in začeti znova. Takrat še nisem razumela, da me vse to oblikuje. Danes vem, da je bila prav tista notranja želja po boljšem življenju moja največja moč.':'I looked for solutions, new paths, small openings where every door seemed closed. Sometimes I had to stop, gather my strength and begin again. Back then I did not yet understand that all of this was shaping me. Today I know that this inner longing for a better life was my greatest strength.',
    'Nekoč sem mislila, da me življenje preizkuša. Danes vem, da me je tudi oblikovalo.':'I once thought life was testing me. Today I know it was also shaping me.',
    'Verjamem, da nihče ne more namesto nas narediti koraka, ki nas vodi naprej. Lahko dobimo pomoč, podporo in spodbudo, toda odločitev, da znova vstaneš, mora priti iz tebe.':'I believe no one can take the step that leads us forward for us. We can receive help, support and encouragement, but the decision to rise again has to come from within you.',
    'Vsak od nas nosi v sebi svojega metulja. Včasih moramo skozi dolga obdobja tišine, dvomov in sprememb, preden razpnemo krila. In prav tako kot metulj tudi človek potrebuje čas, da postane to, kar v resnici lahko je.':'Each of us carries a butterfly within. Sometimes we must pass through long seasons of silence, doubt and change before we spread our wings. And just like a butterfly, a person needs time to become who they truly can be.',
    'Zato danes drugače gledam na življenje. Na ljudi, na stvari, na naravo in na vse, kar nas obdaja. Verjamem, da svet ni nekaj, kar nam je dano samo v uporabo. Je nekaj, za kar smo odgovorni. Z mislimi, odločitvami in dejanji lahko prispevamo k lepšemu svetu – zase, za svoje otroke, vnuke in generacije, ki prihajajo za nami.':'That is why I see life differently today. People, things, nature and everything around us. I believe the world is not something given to us only to use. It is something we are responsible for. With our thoughts, choices and actions we can help make a more beautiful world – for ourselves, for our children, our grandchildren and the generations that come after us.',
    'In tako se ponovno rojeva ULANNI.':'And so ULANNI is born again.',
    'Po letih iskanja, ustvarjanja, preizkušenj in tudi obdobij, ko sem morala odložiti svoje sanje, se vračam. Ne kot PegySue, ki je nekoč ustvarjala v Izoli. Ne kot stara ULANNI.':'After years of searching, creating, trials, and times when I had to set my dreams aside, I am coming back. Not as PegySue, who once created in Izola. Not as the old ULANNI.',
    'Vračam se kot nova, zrelejša in močnejša različica sebe. Z izkušnjami, ki jih nekoč nisem razumela, danes pa jih sprejemam kot del svoje zgodbe.':'I am returning as a new, more mature and stronger version of myself. With experiences I once did not understand, and which today I accept as part of my story.',
    'ULANNI zame ni zgolj trgovina z oblačili. Je prostor, kjer stvari dobijo novo priložnost, ljudje nov pogled nase in ustvarjalnost novo življenje.':'For me, ULANNI is not just a clothes shop. It is a place where things get a new chance, people a new view of themselves, and creativity a new life.',
    'Tukaj se srečujejo moda, šiviljstvo, popravila, upcikliranje, stilsko svetovanje in oblačila z drugo zgodbo. Tukaj ne iščemo popolnosti, temveč lepoto v drugačnosti, vrednost v ohranjenem in možnosti v tistem, kar bi drugi morda že odpisali.':'Here fashion, tailoring, repairs, upcycling, style advice and clothes with another story come together. Here we do not look for perfection, but for beauty in difference, value in what has been kept, and possibility in what others might have written off.',
    'Ker verjamem, da ni treba vedno kupiti novega, da bi se počutili novi. Včasih je dovolj drugačen pogled, drobna sprememba, nekaj ustvarjalnosti in pogum, da si dovolimo zasijati.':'Because I believe we do not always need to buy something new to feel new. Sometimes a different view is enough, a small change, a little creativity and the courage to let ourselves shine.',
    'Želim si, da bi ULANNI postal prostor srčnosti, dostojanstva, lepote in novih priložnosti. Prostor, kjer bomo z majhnimi dejanji prispevali k velikim spremembam.':'I wish for ULANNI to become a place of warmth, dignity, beauty and new opportunities. A place where small acts add up to big changes.',
    'In če me življenje česa naučilo, me je naučilo predvsem tega:':'And if life has taught me anything, it has taught me this above all:',
    'Nikoli ni prepozno, da začneš znova. Nikoli nisi prestar, preveč ranjen ali preveč oddaljen od svojih sanj, da ne bi mogel znova razpreti kril.':'It is never too late to begin again. You are never too old, too hurt or too far from your dreams to spread your wings once more.',
    'Jaz sem jih.':'I have spread mine.',
    'In danes vas vabim, da skupaj ustvarjamo lepši svet.':'And today I invite you to create a more beautiful world together.',
    'ULANNI – Lepo ostane. Novo zaživi.':'ULANNI – Beauty stays. Something new comes alive.',
    'Moja zgodba':'My story',
    'Ženska v kariranem suknjiču in rjavih hlačah v ateljeju ULANNI, ob tabli z napisom Moda z dušo, za lepši jutri':'A woman in a tartan jacket and brown trousers in the ULANNI atelier, by a chalkboard reading “Fashion with soul, for a better tomorrow”',
    'Moda z dušo, za lepši jutri':'Fashion with soul, for a better tomorrow',
    /* stil in preobrazbe: portreti */
    'Ženska z očali v kremnem suknjiču z zlatimi gumbi, ob belih hortenzijah':'A woman with glasses in a cream jacket with gold buttons, by white hydrangeas',
    'Kremni toni in zlati detajli':'Cream tones and gold details',
    'Ženska v črni svileni bluzi in kremnem suknjiču z bisernim brošem':'A woman in a black silk blouse and a cream jacket with a pearl brooch',
    'Kontrast črne in kremne':'Black and cream in contrast',
    'Ženska v črnem suknjiču in beli srajci, z verižico':'A woman in a black blazer and white shirt, with a necklace',
    'Klasični poslovni slog':'Classic business style',
    /* cenik tečajev (Ulanni_4) */
    'Dnevne ustvarjalne delavnice (3–4 šolske ure)':'One-day creative workshops (3–4 lessons)',
    'Osnove popravil in krajšanja':'Repair and shortening basics',
    'Praktična delavnica, kjer se naučite pravilno skrajšati hlače, zašiti gumb, popraviti razparan šiv in prilagoditi oblačilo svoji postavi.':'A hands-on workshop where you learn to shorten trousers properly, sew on a button, mend a split seam and fit a garment to your figure.',
    'Predelava oblačil (upcycling)':'Garment reworking (upcycling)',
    'Prinesite star kos iz omare in ga pod strokovnim vodstvom spremenite v modno krilo, torbo ali edinstven top.':'Bring an old piece from your wardrobe and, with expert guidance, turn it into a stylish skirt, a bag or a one-of-a-kind top.',
    'Tematska delavnica (šivanje torbe, krila ali dodatkov)':'Themed workshop (sewing a bag, skirt or accessories)',
    'Enodnevno ustvarjanje v majhni skupini – od krojenja do končnega izdelka, ki ga odnesete domov.':'A day of making in a small group – from cutting to a finished piece you take home.',
    'Večtedenski tečaji šivanja':'Multi-week sewing courses',
    'Začetni tečaj šivanja (12 šolskih ur / 4 srečanja)':'Beginner sewing course (12 lessons / 4 sessions)',
    'Spoznavanje šivalnega stroja, osnovni šivi, branje enostavnih krojev ter izdelava prvih samostojnih izdelkov (blazina, torba, enostavno krilo).':'Getting to know the sewing machine, basic seams, reading simple patterns and making your first pieces on your own (a cushion, a bag, a simple skirt).',
    'Nadaljevalni tečaj šivanja (16 šolskih ur / 4–5 srečanj)':'Advanced sewing course (16 lessons / 4–5 sessions)',
    'Prilagajanje krojev po meri, vstavljanje zadrg in žepov, šivanje zahtevnejših materialov ter izdelava obleke, srajce ali hlač.':'Adapting patterns to measure, inserting zips and pockets, sewing more demanding fabrics, and making a dress, shirt or trousers.',
    'Individualna ura šivanja ali svetovanja (60 min)':'Private sewing or advice lesson (60 min)',
    'Delo ena na ena, prilagojeno vašemu konkretnemu projektu ali odpravljanju šiviljskih zagat.':'One-to-one work tailored to your own project or to solving sewing problems.',
    'Delo poteka v majhnih skupinah (največ 4–5 tečajnikov) za osebni pristop.':'We work in small groups (at most 4–5 participants) for a personal approach.',
    'Šivalni stroji in osnovni pripomočki (škarje, bucike, sukanci) so na voljo v studiu; blago prinesete sami ali ga izberete pri nas.':'Sewing machines and basic tools (scissors, pins, thread) are provided in the studio; bring your own fabric or choose it here.',
    'Šivalni stroj, osnovni šivi, branje enostavnih krojev in prvi samostojni izdelki – blazina, torba, enostavno krilo.':'The sewing machine, basic seams, reading simple patterns and your first pieces – a cushion, a bag, a simple skirt.',
    '12 šolskih ur · 135 €':'12 lessons · 135 €',
    'Prilagajanje krojev po meri, zadrge in žepi, zahtevnejši materiali ter izdelava obleke, srajce ali hlač.':'Adapting patterns to measure, zips and pockets, more demanding fabrics, and making a dress, shirt or trousers.',
    '16 šolskih ur · 175 €':'16 lessons · 175 €',
    'Dnevne delavnice':'One-day workshops',
    'Osnove popravil, predelava starega kosa (upcycling) ali šivanje torbe, krila in dodatkov – v enem dnevu.':'Repair basics, reworking an old piece (upcycling), or sewing a bag, skirt and accessories – in a single day.',
    '3–4 šolske ure · 45–55 €':'3–4 lessons · 45–55 €',
    'Delo poteka v majhnih skupinah, največ 4–5 tečajnikov. Šivalni stroji in osnovni pripomočki so na voljo v studiu; blago prinesete sami ali ga izberete pri nas. Na voljo je tudi individualna ura šivanja ali svetovanja (60 min, 30 €).':'We work in small groups of at most 4–5 participants. Sewing machines and basic tools are provided in the studio; bring your own fabric or choose it here. A private one-hour sewing or advice lesson is also available (60 min, 30 €).',
    'Vse cene tečajev':'All course prices',
    /* o meni in arhiv */
    'Suzana Clarity Kolarič v zeleni svileni bluzi in z očali':'Suzana Clarity Kolarič in a green silk blouse and glasses',
    'Suzana v koralni bluzi in belih hlačah s širokimi hlačnicami':'Suzana in a coral blouse and wide white trousers',
    'O meni':'About me','Modna oblikovalka in stilistka':'Fashion designer and stylist',
    'Moda zame ni zgolj estetski izraz – je pripoved zgodbe, ki presega oblačila. Sem modna oblikovalka, ki združuje trajnost, kreativnost in osebni pristop.':'For me, fashion is not just an aesthetic expression – it tells a story that goes beyond clothes. I am a fashion designer who brings together sustainability, creativity and a personal approach.',
    'Moje delo temelji na trajnostnem oblikovanju, brezčasnih krojih in inovativnih tehnikah oblikovanja, s katerimi ustvarjam trajnostno in elegantno modo. Verjamem, da obleka ni le tkanina, temveč način izražanja osebnosti, samozavesti in vrednot.':'My work is built on sustainable design, timeless cuts and innovative design techniques, with which I create sustainable and elegant fashion. I believe a garment is not just fabric, but a way of expressing personality, confidence and values.',
    'Vsak človek ima edinstven stil, le odkriti ga je treba.':'Everyone has a unique style – it just needs to be discovered.',
    'Vizija':'Vision',
    'Moda je umetnost, skozi katero posameznik izraža svojo identiteto. Moje oblikovanje temelji na trajnostnih principih, upcikliranju in brezčasnem dizajnu, kjer vsako oblačilo nosi svojo zgodbo. Verjamem, da moda ne sme biti podrejena hitri potrošnji, temveč mora izražati vrednote in biti ustvarjena za dolgotrajno nošenje.':'Fashion is an art through which a person expresses their identity. My design is based on sustainable principles, upcycling and timeless design, where every garment carries its own story. I believe fashion must not be subordinate to fast consumption, but should express values and be made to be worn for a long time.',
    'S svojim delom želim':'With my work I want to',
    'Spodbuditi trajnostni pristop k modi.':'Encourage a sustainable approach to fashion.',
    'Poudariti unikatnost vsakega kosa.':'Highlight the uniqueness of every piece.',
    'Oblikovati oblačila, ki niso le estetska, ampak izražajo tudi miselnost, osebnost in eleganco.':'Design clothes that are not only beautiful, but also express a way of thinking, personality and elegance.',
    'Iz mojega ustvarjanja':'From my work','Kolekcije, ki sem jih oblikovala in sešila':'Collections I designed and sewed',
    'Vsak kroj, material in detajl pripoveduje svojo zgodbo, ki presega običajne modne smernice.':'Every cut, material and detail tells its own story, one that goes beyond the usual fashion trends.',
    'Modna revija, Izola':'Fashion show, Izola',
    'Predstavitev lastne kolekcije na modni pisti, s poudarkom na trajnostnih materialih in inovativnih krojih.':'My own collection on the runway, with a focus on sustainable materials and innovative cuts.',
    'Poročna pravljica – poročne obleke po meri':'A wedding fairy tale – made-to-measure wedding wear',
    'Vse obleke sem sama oblikovala, krojila in sešila, pri čemer sem združila eleganco in individualnost. Individualno oblikovana kolekcija za ženina in nevesto.':'I designed, cut and sewed every dress myself, bringing together elegance and individuality. An individually designed collection for the groom and the bride.',
    'Fotografije so iz osebnega arhiva.':'Photos from my personal archive.',
    'Manekenka v obleki z barvnim abstraktnim vzorcem':'A model in a dress with a colourful abstract print',
    'Manekenka s kodrastimi lasmi v črnem kompletu':'A model with curly hair in a black outfit',
    'Manekenka v vzorčasti tuniki s kozarcem v roki':'A model in a patterned tunic holding a glass',
    'Manekenka z ruto na glavi in koktajlom, v toplih rdečih tonih':'A model in a headscarf with a cocktail, in warm red tones',
    'Svečana obleka z rdečim korzetom in dolgim krilom na modni pisti':'An evening gown with a red corset and long skirt on the runway',
    'Bela poročna obleka z dolgim krilom na modni pisti':'A white wedding dress with a long skirt on the runway',
    'Nevesta in ženin ob morju ob sončnem zahodu':'A bride and groom by the sea at sunset',
    'Nevesta v belem kostimu s klobukom in ženin v svetlem suknjiču ob prstanih':'A bride in a white suit and hat and a groom in a light jacket with the rings',
    /* objava */
    'ULANNI – Hiša modnih zgodb | Ljubljana':'ULANNI – House of fashion stories | Ljubljana',
    'Izberi storitev in nam pošlji SMS – termin ti potrdimo s klicem ali sporočilom.':'Choose a service and send us a text – we will confirm your appointment by call or message.',
    'Izberi storitev in dan. Pripravimo ti SMS z vsemi podatki – samo še pošlješ ga in termin ti potrdimo.':'Choose a service and a day. We prepare a text message with all the details – you just send it and we confirm the appointment.',
    'Fotografijo oblačila lahko pripneš k SMS-u.':'You can attach a photo of the garment to the text message.',
    'Pokliči':'Call',
    'Odpira se aplikacija za sporočila z že pripravljenim besedilom – samo še pošlji. Če se ne odpre, nas pokliči na 069 304 944.':'Your messages app is opening with the text ready – just send it. If it does not open, call us on 069 304 944.',
    '069 304 944 · Bežigrad 6, Ljubljana':'069 304 944 · Bežigrad 6, Ljubljana',
    'Izberi storitev in želeni dan. Ob pošiljanju se pripravi SMS z vsemi podatki, termin pa ti potrdimo po telefonu.':'Choose a service and a preferred day. Sending prepares a text message with all the details, and we confirm the appointment by phone.',
    'Pošlji rezervacijo s SMS-om':'Send booking by text message',
    'Kmalu.':'Coming soon.',
    'Objavimo kmalu. Do takrat se za obisk dogovorimo po telefonu.':'Coming soon. Until then, please arrange a visit by phone.',
    'Prikazani kosi so primeri iz ponudbe; izbor v trgovini se sproti spreminja. Za pomerjanje ali rezervacijo kosa nam pošlji SMS ali pokliči.':'The pieces shown are examples from our range; the selection in the shop changes all the time. To try on or reserve a piece, send us a text or call.',
    'Nekatere fotografije so simbolične (Unsplash, prosta licenca) in jih postopno nadomeščamo s fotografijami ULANNI.':'Some photos are illustrative (Unsplash, free licence) and are gradually being replaced with ULANNI photos.',
    'od 25 €':'from 25 €',
    'Svetovanje na daljavo je že na voljo. Spletni tečaji se odpirajo v naslednji fazi; cene in datumi še niso določeni.':'Remote advice is already available. Online courses open in the next phase; prices and dates are not set yet.',
    'Pozdravljeni, Ulanni! Želim rezervirati termin:':'Hello Ulanni! I would like to book:',
    /* podstrani */
    'Moda, šiviljstvo in preobrazbe':'Fashion, tailoring and makeovers',
    'Oblačila z zgodbo, šiviljski atelje in stilske preobrazbe – vse na enem mestu, na Bežigradu.':'Clothes with a story, a tailoring atelier and style makeovers – all in one place, in Bežigrad.',
    'Tečaji in učenje':'Courses and learning',
    'Šivanje, predelave in slog – v živo v ateljeju ali doma, v svojem ritmu.':'Sewing, reworking and style – in person in the atelier or at home, at your own pace.',
    'Preberi mojo zgodbo':'Read my story',
    /* Moja nova jaz */
    'Moja nova jaz':'My New Self',
    'Ekskluzivni program ULANNI':'An exclusive ULANNI programme',
    'Celostni program osebnega sloga in trajne stilske preobrazbe':'A complete programme of personal style and lasting transformation',
    'Ne preobrazimo te za en dan. Naučimo te živeti v svojem novem slogu.':'We don’t transform you for one day. We teach you to live in your new style.',
    'Ne gre za to, da postaneš nekdo drug. Gre za to, da odkriješ in pokažeš najboljšo različico sebe.':'It is not about becoming someone else. It is about discovering and showing the best version of yourself.',
    'tednov individualnega procesa':'weeks of one-to-one process',
    'faz, korak za korakom':'phases, step by step',
    'Splet + ULANNI':'Online + ULANNI',
    'delno na daljavo, delno v živo':'partly remote, partly in person',
    'Želim osebni pogovor':'I’d like a personal talk',
    'Paketi in cene':'Packages and prices',
    'Ali se prepoznaš?':'Does this sound like you?',
    'Polna omara, pa vseeno »nimam kaj obleči«?':'A full wardrobe, and still “nothing to wear”?',
    'Morda si se skozi leta spremenila, tvoj slog pa je ostal nekje v preteklosti. Morda ne veš več, katere barve ti pristajajo, kako poudariti svojo postavo ali kako oblačila kombinirati tako, da se boš v njih počutila samozavestno in lepo.':'Perhaps you have changed over the years, but your style stayed somewhere in the past. Perhaps you no longer know which colours suit you, how to flatter your figure, or how to combine clothes so you feel confident and beautiful in them.',
    'V ULANNI verjamemo, da prava stilska preobrazba ni samo nova pričeska, nekaj novih oblačil in lepša fotografija.':'At ULANNI we believe a real style transformation is more than a new haircut, a few new clothes and a nicer photo.',
    'Prava preobrazba se začne takrat, ko spoznaš sebe.':'Real transformation begins when you get to know yourself.',
    'Kaj je program MOJA NOVA JAZ?':'What is the MY NEW SELF programme?',
    'Je osebno voden večtedenski proces, v katerem skupaj odkrijemo tvoj osebni slog, uredimo tvojo garderobo, ustvarimo nove kombinacije in te naučimo, kako svojo novo podobo ohranjati in razvijati tudi samostojno.':'It is a personally guided, multi-week process in which we discover your personal style together, organise your wardrobe, create new combinations and teach you how to keep and develop your new look on your own.',
    'Program poteka kombinirano – delno preko spleta, delno osebno v prostorih ULANNI.':'The programme is blended – partly online, partly in person at ULANNI.',
    'Potek programa':'How it works',
    'Osem korakov do tvoje nove podobe':'Eight steps to your new look',
    'Od prvega pogovora do dne, ko svojo novo podobo nosiš sama – vsak korak gradi na prejšnjem.':'From the first conversation to the day you wear your new look on your own – each step builds on the last.',
    'Odkrij sebe':'Discover yourself',
    'Barvna analiza, postava, osebnost, stil':'Colour analysis, figure, personality, style',
    'Uvodni pogovor, analiza življenjskega sloga, oblike postave in obraza. Določimo tvoj barvni tip, osebno barvno paleto in smer novega sloga.':'An introductory talk and an analysis of your lifestyle, body shape and face. We define your colour type, your personal palette and the direction of your new style.',
    'Nova garderoba':'A new wardrobe',
    'Pregled omare, izbor, kombiniranje':'Wardrobe review, selection, combining',
    'Vodeno spletno urejanje garderobe: kaj obdržimo, kaj podarimo in česa ne potrebujemo več. Sestavimo kapsulno garderobo in se naučimo, kako iz manj kosov ustvariti več videzov.':'Guided online wardrobe edit: what we keep, what we give away and what we no longer need. We build a capsule wardrobe and learn how to create more looks from fewer pieces.',
    'Nova vrednost':'New value',
    'Popravila, predelave, dopolnitev garderobe':'Repairs, alterations, completing the wardrobe',
    'Izbrane kose prinesemo v ULANNI. Popravimo, prilagodimo ali predelamo oblačila, dodamo manjkajoče elemente in poiščemo unikatne kose, ki dopolnijo novo podobo.':'Selected pieces come to ULANNI. We repair, adjust or rework them, add what is missing and find unique pieces that complete your new look.',
    'Nova podoba':'A new look',
    'Osebna stilska preobrazba':'Personal style transformation',
    'Zaključni dan v ULANNI: osebno stilsko svetovanje, pomerjanje in ustvarjanje končnih videzov.':'The final day at ULANNI: personal style advice, fittings and creating your finished looks.',
    'Nova pričeska':'A new hairstyle',
    'Individualno izbrana in izvedena frizura':'A hairstyle chosen and done just for you',
    'Pričeska, ki dopolnjuje tvoj slog, pri partnerskem frizerju.':'A hairstyle that completes your style, at a partner hairdresser.',
    'Lepotni zaključek':'The beauty finish',
    'Ličenje in urejanje za fotografiranje':'Make-up and styling for the photo shoot',
    'Profesionalno ličenje, ki poudari tvojo naravno lepoto.':'Professional make-up that brings out your natural beauty.',
    'Spomin za vedno':'A memory for ever',
    'Profesionalno fotografiranje nove podobe':'A professional photo shoot of your new look',
    'Predstavitev nove podobe ter izbor in obdelava fotografij.':'Presenting your new look, with selected and edited photos.',
    'Novo znanje':'New knowledge',
    'Osebni stilski priročnik in spletno mentorstvo':'A personal style guide and online mentoring',
    'Navodila za samostojno ustvarjanje videzov, spletna podpora po zaključku in nadaljnji razvoj na čajankah, delavnicah in srečanjih ULANNI.':'Guidance for creating looks on your own, online support afterwards, and further growth at ULANNI tea parties, workshops and gatherings.',
    'Kaj odneseš s seboj?':'What do you take home?',
    'Ne samo novega videza':'Not just a new look',
    'Znanje o svojem barvnem tipu in osebnem slogu':'Knowledge of your colour type and personal style',
    'Pregledno in usklajeno garderobo':'A clear, coordinated wardrobe',
    'Nove kombinacije iz oblačil, ki jih že imaš':'New combinations from clothes you already own',
    'Konkretne ideje za smiselne nakupe':'Concrete ideas for sensible shopping',
    'Samozavest pri izbiri oblačil':'Confidence when choosing clothes',
    'Znanje, s katerim boš svojo podobo razvijala tudi v prihodnje':'Knowledge to keep developing your look in the future',
    'To ni preobrazba za en dan. To je darilo sebi, katerega vrednost lahko nosiš vse življenje.':'This is not a one-day makeover. It is a gift to yourself whose value you can wear for a lifetime.',
    'Ženska z očali v črni svileni bluzi in kremnem suknjiču z bisernim brošem':'A woman with glasses in a black silk blouse and a cream jacket with a pearl brooch',
    'Tvoj osebni modni priročnik':'Your personal fashion guide',
    'ULANNI BOOK – Moja nova jaz':'ULANNI BOOK – My New Self',
    'fotografija pred preobrazbo (če si jo želiš)':'a before photo (if you wish)',
    'tvoja barvna paleta in stilska identiteta':'your colour palette and style identity',
    'fotografije novih videzov':'photos of your new looks',
    'primeri kombinacij iz tvoje garderobe':'example outfits from your own wardrobe',
    'nasveti za prihodnje nakupe':'tips for future shopping',
    'fotografija tvoje nove podobe na naslovnici':'your new look on the cover',
    'Izberi svojo pot':'Choose your path',
    'Vsi paketi so individualni in se začnejo z osebnim pogovorom.':'Every package is one-to-one and begins with a personal conversation.',
    'Spletni in stilski proces':'Online and style process',
    'Celostna osebna stilska analiza':'A complete personal style analysis',
    'Spletno mentorstvo in pregled garderobe':'Online mentoring and wardrobe review',
    'Osebni načrt nove garderobe':'A personal plan for your new wardrobe',
    'Stilsko kombiniranje in učenje':'Styling, combining and learning',
    'Izbor oblačil za predelavo':'Selecting clothes to rework',
    'Osebni stilski priročnik':'Personal style guide',
    'Priporočamo':'Recommended',
    'ali 3 × 396,67 €':'or 3 × 396,67 €',
    'Vse iz spletnega in stilskega procesa':'Everything in the online and style process',
    'Zaključni dan v ULANNI':'Final day at ULANNI',
    'Nova pričeska pri partnerskem frizerju':'A new hairstyle at a partner hairdresser',
    'Profesionalno ličenje':'Professional make-up',
    'Profesionalno fotografiranje':'Professional photo shoot',
    'Izbor in obdelava fotografij':'Photo selection and editing',
    'ULANNI BOOK – osebni stilski priročnik':'ULANNI BOOK – personal style guide',
    '60 dni nadaljnje spletne podpore':'60 days of online follow-up support',
    'Vse iz celostne preobrazbe':'Everything in the complete transformation',
    'Osebni nakupovalni dan':'A personal shopping day',
    'Več različnih fotografskih videzov':'Several different looks photographed',
    'Dodatno individualno srečanje':'An extra one-to-one session',
    'Razširjeno mentorstvo':'Extended mentoring',
    'Program traja približno 6–8 tednov.':'The programme takes about 6–8 weeks.',
    'Pričesko, ličenje in fotografiranje izvedejo partnerski strokovnjaki ULANNI.':'Hair, make-up and photography are done by ULANNI partner professionals.',
    'Nova oblačila, material in večja šiviljska dela niso vključeni v ceno, razen če se dogovorimo drugače.':'New clothes, materials and larger tailoring work are not included in the price unless agreed otherwise.',
    'Program lahko podariš tudi z darilnim bonom ULANNI.':'You can also give the programme as an ULANNI gift voucher.',
    'Zakaj ULANNI?':'Why ULANNI?',
    'Ker lepota ne potrebuje vedno novih stvari. Včasih potrebuje samo nov pogled.':'Because beauty does not always need new things. Sometimes it only needs a new way of seeing.',
    'Zato v našem programu ne zavržemo vsega starega in ne začnemo znova. Ohranimo tisto, kar ima vrednost, popravimo, kar potrebuje novo življenje, in ustvarimo nekaj, kar je zares tvoje.':'That is why we don’t throw everything old away and start again. We keep what has value, mend what needs a new life, and create something that is truly yours.',
    'Tvoja nova podoba. Tvoje novo znanje. Tvoja nova samozavest.':'Your new look. Your new knowledge. Your new confidence.',
    'Odkrij se':'Discover',
    'Spoznavanje barv, postave in sloga.':'Getting to know your colours, figure and style.',
    'Ustvari se':'Create',
    'Garderoba, kombiniranje, predelava in nova podoba.':'Wardrobe, combining, reworking and a new look.',
    'Živi svoj slog':'Live your style',
    'Samostojnost, samozavest in nadaljnji razvoj.':'Independence, confidence and further growth.',
    'Ne želimo, da si le lepa, ko odideš iz ULANNI. Želimo, da vsak dan veš, kako ustvariti podobo, v kateri se počutiš lepo, samozavestno in predvsem – svoja.':'We don’t want you to be beautiful only when you leave ULANNI. We want you to know, every day, how to create a look in which you feel beautiful, confident and, above all – yourself.',
    'Prvi korak se začne z osebnim pogovorom':'The first step is a personal conversation',
    'Pošlji nam SMS z besedami MOJA NOVA JAZ ali pokliči – dogovorimo se za individualno predstavitev programa.':'Send us a text with the words MOJA NOVA JAZ, or call – we will arrange a personal presentation of the programme.',
    'Novo v ULANNI':'New at ULANNI',
    'Večtedenski osebno voden proces: barve, postava in slog, tvoja garderoba, predelave v ateljeju, nova pričeska, ličenje in profesionalno fotografiranje – ter znanje, da svojo podobo naprej ustvarjaš sama.':'A personally guided, multi-week process: colours, figure and style, your wardrobe, alterations in the atelier, a new hairstyle, make-up and a professional photo shoot – plus the knowledge to keep creating your look yourself.',
    'Spoznaj program':'Discover the programme',
    'Ekskluzivni program':'Exclusive programme',
    'Program MOJA NOVA JAZ – večtedenska celostna preobrazba':'MY NEW SELF programme – a multi-week complete transformation',
    'Celostna preobrazba (s pričesko, ličenjem in fotografiranjem)':'Complete transformation (with hair, make-up and photo shoot)',
    'Vse o programu':'All about the programme',
    /* darilni bon */
    'Darilni bon':'Gift voucher',
    'Podarite osebni sijaj':'Give the gift of a personal glow',
    'Ta darilni bon prinaša doživetje osebne barvne diagnostike (12 podtipov) in stilskega svetovanja, ki razkrije odtenke, v katerih vaš obraz naravno zažari.':'This gift voucher brings the experience of a personal colour analysis (12 sub-types) and style advice that reveals the shades in which your face naturally glows.',
    'Sprednja stran':'Front',
    'Zadnja stran':'Back',
    'Darilni bon ULANNI, sprednja stran: Darilni bon – osebno barvno in stilsko svetovanje, »Eleganca je edina lepota, ki nikoli ne zbledi.«, metulj in napis Lepo ostane. Novo zaživi.':'ULANNI gift voucher, front: Gift voucher – personal colour and style advice, “Elegance is the only beauty that never fades.”, a butterfly and the words Beauty stays. The new comes alive.',
    'Darilni bon ULANNI, zadnja stran: Podarite osebni sijaj, s polji za ime, darovalca, storitev ali znesek, številko bona, veljavnost ter datum in podpis':'ULANNI gift voucher, back: Give the gift of a personal glow, with fields for name, giver, service or amount, voucher number, validity, date and signature',
    'Bon lahko podariš za katerokoli storitev ULANNI ali za poljuben znesek. Rezervacija termina po predhodnem dogovoru.':'You can give a voucher for any ULANNI service or for any amount. Appointments by prior arrangement.',
    'Naroči darilni bon':'Order a gift voucher',
    'Poglej darilni bon':'See the gift voucher',
    /* varstvo osebnih podatkov */
    'Zasebnost':'Privacy',
    'Varstvo osebnih podatkov':'Privacy policy',
    'Kako ravnamo s podatki, ko obiščeš spletno stran ulanni.si ali nam pošlješ sporočilo.':'How we handle your data when you visit ulanni.si or send us a message.',
    'Velja od 6. 12. 2026.':'Valid from 6 December 2026.',
    'Velja od 8. 12. 2026.':'Valid from 8 December 2026.',
    'Na kratko':'In short',
    'Spletna stran ne uporablja piškotkov in ne meri obiskanosti.':'This website uses no cookies and no visitor tracking.',
    'Obrazci na strani ne pošiljajo podatkov na noben strežnik. Na tvoji napravi pripravijo le besedilo SMS-a – podatke prejmemo šele, ko SMS pošlješ.':'The forms on this site send no data to any server. They only prepare the text of a message on your device – we receive your details only when you send that message.',
    'Tvojih podatkov ne prodajamo in jih ne uporabljamo za oglaševanje.':'We do not sell your data or use it for advertising.',
    '1. Upravljavec':'1. Data controller',
    'ULANNI – Hiša modnih zgodb, Bežigrad 6, 1000 Ljubljana.':'ULANNI – House of fashion stories, Bežigrad 6, 1000 Ljubljana, Slovenia.',
    'Za vsa vprašanja o osebnih podatkih nas pokliči ali nam pošlji SMS na 069 304 944.':'For any question about personal data, call us or send a text message to +386 69 304 944.',
    '2. Katere podatke obdelujemo in zakaj':'2. What data we process and why',
    'Rezervacije, naročila, darilni boni in prijave':'Bookings, orders, gift vouchers and sign-ups',
    'Ko nam pošlješ SMS ali nas pokličeš, prejmemo podatke, ki nam jih sporočiš: ime, telefonsko številko, po potrebi e-poštni naslov, izbrano storitev, želeni termin in vsebino sporočila. Pri darilnem bonu tudi ime obdarovanke ali obdarovanca in darovalca.':'When you text or call us, we receive the details you give us: your name, phone number, an email address if needed, the chosen service, the preferred time and the content of your message. For a gift voucher, also the names of the recipient and the giver.',
    'Podatke uporabimo za dogovor o terminu, izvedbo storitve ali izdajo darilnega bona. Pravna podlaga je izvajanje pogodbe oziroma ukrepov pred njeno sklenitvijo, na tvojo zahtevo (člen 6(1)(b) Splošne uredbe o varstvu podatkov).':'We use them to arrange an appointment, provide the service or issue a gift voucher. The legal basis is the performance of a contract or steps taken at your request before entering into one (Article 6(1)(b) of the General Data Protection Regulation).',
    'Obisk spletne strani':'Visiting the website',
    'Gostitelj spletne strani ob vsakem obisku samodejno zabeleži tehnične podatke: IP naslov, čas obiska, zahtevano stran in vrsto brskalnika. To je potrebno za varno in zanesljivo delovanje strani. Pravna podlaga je zakoniti interes (člen 6(1)(f) Splošne uredbe o varstvu podatkov).':'With every visit, the website host automatically logs technical data: IP address, time of visit, the page requested and the browser type. This is needed for the site to run securely and reliably. The legal basis is legitimate interest (Article 6(1)(f) of the General Data Protection Regulation).',
    'Izbira jezika':'Language choice',
    'Ko izbereš slovenščino ali angleščino, se izbira shrani v tvojem brskalniku (lokalna shramba, ključ »ulanni-lang«), da ob naslednjem obisku ostane enaka. To ni piškotek in se ne pošilja nikamor. Izbrišeš jo lahko z brisanjem podatkov spletnega mesta v nastavitvah brskalnika.':'When you choose Slovenian or English, your choice is saved in your browser (local storage, key “ulanni-lang”) so it stays the same on your next visit. It is not a cookie and is not sent anywhere. You can delete it by clearing this site’s data in your browser settings.',
    '3. Zunanji ponudniki':'3. Third-party providers',
    'GitHub Pages (GitHub, Inc., ZDA)':'GitHub Pages (GitHub, Inc., USA)',
    'Gostovanje spletne strani. GitHub obdeluje strežniške dnevnike z IP naslovi obiskovalcev.':'Website hosting. GitHub processes server logs containing visitors’ IP addresses.',
    'Pisava Lato se naloži z Googlovih strežnikov, zato Google ob obisku prejme tvoj IP naslov.':'The Lato font is loaded from Google’s servers, so Google receives your IP address when you visit.',
    'Instagram, Facebook in OpenStreetMap':'Instagram, Facebook and OpenStreetMap',
    'Na strani so le navadne povezave na te storitve. Ko povezavo odpreš, veljajo pravila zasebnosti posamezne storitve.':'The site only contains plain links to these services. Once you open a link, that service’s privacy rules apply.',
    'Pri prenosu podatkov v ZDA se ponudnika sklicujeta na okvir EU-ZDA za zasebnost podatkov oziroma na standardne pogodbene klavzule Evropske komisije.':'For transfers of data to the USA, these providers rely on the EU-U.S. Data Privacy Framework or on the European Commission’s standard contractual clauses.',
    '4. Koliko časa hranimo podatke':'4. How long we keep data',
    'Sporočila in podatke o rezervacijah hranimo, dokler so potrebni za izvedbo storitve, najpozneje pa 12 mesecev po zadnjem stiku.':'We keep messages and booking details as long as they are needed to provide the service, and no longer than 12 months after our last contact.',
    'Podatke o darilnem bonu hranimo do njegove unovčitve oziroma do poteka veljavnosti.':'We keep gift voucher details until the voucher is redeemed or expires.',
    'Račune hranimo toliko časa, kot zahteva zakonodaja.':'We keep invoices for as long as the law requires.',
    'Strežniške dnevnike hrani gostitelj v skladu s svojimi pravili.':'The host keeps server logs according to its own rules.',
    '5. Tvoje pravice':'5. Your rights',
    'Imaš pravico do dostopa do svojih podatkov, do popravka, izbrisa in omejitve obdelave, do ugovora obdelavi ter do prenosljivosti podatkov. Pravice uveljaviš s klicem ali SMS-om na 069 304 944. Odgovorimo najpozneje v enem mesecu.':'You have the right to access your data, to have it corrected or erased, to restrict or object to its processing, and to data portability. To exercise these rights, call or text +386 69 304 944. We reply within one month at the latest.',
    'Če meniš, da z osebnimi podatki ne ravnamo pravilno, lahko vložiš pritožbo pri Informacijskem pooblaščencu Republike Slovenije, Dunajska cesta 22, 1000 Ljubljana.':'If you believe we are not handling personal data correctly, you can lodge a complaint with the Information Commissioner of the Republic of Slovenia, Dunajska cesta 22, 1000 Ljubljana.',
    '6. Spremembe':'6. Changes',
    'Če spletna stran dobi nove funkcije, na primer obrazec, ki pošilja e-pošto, ali e-novice, to besedilo ustrezno posodobimo. Datum veljavnosti je naveden na vrhu.':'If the website gets new features, such as a form that sends email or a newsletter, we will update this text. The date it applies from is shown at the top.',
    'Obrazec ne pošilja podatkov na strežnik – pripravi le SMS na tvoji napravi.':'This form sends no data to a server – it only prepares a text message on your device.',
    /* rezervacija po e-pošti */
    'Obrazec za rezervacijo pošlje vpisane podatke po e-pošti neposredno ULANNI. Hitro naročilo in gumbi za SMS na tvoji napravi pripravijo le besedilo SMS-a – te podatke prejmemo šele, ko SMS pošlješ.':'The booking form sends the details you enter by email directly to ULANNI. Quick order and the SMS buttons only prepare a text message on your device – we receive those details only when you send it.',
    'Ko izpolniš obrazec za rezervacijo, nam pošlješ SMS ali nas pokličeš, prejmemo podatke, ki nam jih sporočiš: ime, telefonsko številko, po potrebi e-poštni naslov, izbrano storitev, želeni termin in vsebino sporočila. Pri darilnem bonu tudi ime obdarovanke ali obdarovanca in darovalca.':'When you fill in the booking form, text or call us, we receive the details you give us: your name, phone number, an email address if needed, the chosen service, the preferred time and the content of your message. For a gift voucher, also the names of the recipient and the giver.',
    'Web3Forms':'Web3Forms',
    'Storitev, ki podatke iz obrazca za rezervacijo posreduje na naš e-poštni naslov. Kopijo rezervacije hrani največ 3 mesece, nato se samodejno izbriše.':'A service that forwards the booking form details to our email address. It keeps a copy of each booking for at most 3 months, after which it is deleted automatically.',
    'Kopije rezervacij pri storitvi Web3Forms se samodejno izbrišejo po 3 mesecih.':'Copies of bookings at Web3Forms are deleted automatically after 3 months.',
    'Gmail (Google)':'Gmail (Google)',
    /* zasebnost: darilce in e-novice (MailerLite) */
    'Če se prijaviš za darilce, tvoj e-poštni naslov shranimo pri storitvi MailerLite, da ti pošljemo darilce in občasno e-novice ULANNI. Odjaviš se z enim klikom v vsakem e-sporočilu.':'If you sign up for the gift, we store your email address with MailerLite to send you the gift and the occasional ULANNI newsletter. You can unsubscribe with one click in every email.',
    'Darilce in e-novice':'Gift and newsletter',
    'Ko se na spletni strani prijaviš za darilce »Moj mali stilski navdih«, prejmemo tvoj e-poštni naslov. MailerLite ob prijavi zabeleži tudi čas prijave in IP naslov, pri poslanih e-sporočilih pa, ali je bilo sporočilo odprto in ali je bila kliknjena povezava.':'When you sign up on the website for the gift “Moj mali stilski navdih” (My little style inspiration), we receive your email address. MailerLite also records the time of sign-up and your IP address, and, for emails sent, whether the message was opened and whether a link was clicked.',
    'E-poštni naslov uporabimo, da ti pošljemo darilce in občasno e-novice ULANNI. Pravna podlaga je tvoja privolitev (člen 6(1)(a) Splošne uredbe o varstvu podatkov), ki jo lahko kadar koli prekličeš s klikom na povezavo za odjavo v vsakem e-sporočilu ali s SMS-om na 069 304 944.':'We use your email address to send you the gift and the occasional ULANNI newsletter. The legal basis is your consent (Article 6(1)(a) of the General Data Protection Regulation), which you can withdraw at any time via the unsubscribe link in every email or by SMS to 069 304 944.',
    'MailerLite (MailerLite Limited, Irska)':'MailerLite (MailerLite Limited, Ireland)',
    'Storitev za pošiljanje darilca in e-novic. Pri njej hranimo e-poštne naslove prijavljenih in podatke o pošiljanju.':'The service that sends the gift and the newsletter. It stores the email addresses of subscribers and sending data.',
    'Odgovore na e-novice prejemamo v e-poštni predal pri Googlu.':'We receive replies to the newsletter in an email inbox at Google.',
    'Rezervacije iz obrazca in odgovore na e-novice prejemamo v e-poštni predal pri Googlu.':'We receive bookings from the form and replies to the newsletter in an email inbox at Google.',
    'E-poštni naslov za darilce in e-novice hranimo, dokler se ne odjaviš. Po odjavi ostane označen kot odjavljen, da ti ne pošiljamo več sporočil.':'We keep your email address for the gift and newsletter until you unsubscribe. After that it stays marked as unsubscribed so that we send you no more messages.',
    'Če spletna stran dobi nove funkcije, to besedilo ustrezno posodobimo. Datum veljavnosti je naveden na vrhu.':'If the website gets new features, we will update this text. The date it applies from is shown at the top.',
    'Rezervacije iz obrazca prejemamo v e-poštni predal pri Googlu.':'We receive bookings from the form in an email inbox at Google.',
    'Pri prenosu podatkov v ZDA se GitHub in Google sklicujeta na okvir EU-ZDA za zasebnost podatkov oziroma na standardne pogodbene klavzule Evropske komisije.':'For transfers of data to the USA, GitHub and Google rely on the EU-U.S. Data Privacy Framework or on the European Commission’s standard contractual clauses.',
    'Sporočila, e-pošto in podatke o rezervacijah hranimo, dokler so potrebni za izvedbo storitve, najpozneje pa 12 mesecev po zadnjem stiku.':'We keep messages, emails and booking details as long as they are needed to provide the service, and no longer than 12 months after our last contact.',
    'Če spletna stran dobi nove funkcije, na primer e-novice, to besedilo ustrezno posodobimo. Datum veljavnosti je naveden na vrhu.':'If the website gets new features, such as a newsletter, we will update this text. The date it applies from is shown at the top.',
    'Izberi storitev in želeni dan ter pusti telefon ali e-pošto. Rezervacija pride neposredno k nam, termin pa ti potrdimo po telefonu ali e-pošti.':'Choose a service and a preferred day, and leave a phone number or email. Your booking comes straight to us, and we confirm the appointment by phone or email.',
    'Pošiljanje ni uspelo. Pošlji nam SMS ali pokliči 069 304 944.':'Sending failed. Please send us a text or call 069 304 944.',
    'Hvala! Rezervacijo smo prejeli. Termin ti potrdimo po telefonu ali e-pošti.':'Thank you! We have received your booking. We will confirm the appointment by phone or email.',
    'Raje SMS ali klic?':'Prefer a text or a call?',
    'Rezervacija se pošlje po e-pošti prek storitve Web3Forms.':'Your booking is sent by email via the Web3Forms service.',
    /* darilce: Moj mali stilski navdih */
    'Moj mali':'My little','Stilski navdih':'Style inspiration','5 strani · 10 minut':'5 pages · 10 minutes',
    'Brezplačno darilce zate':'A free gift for you','Moj mali stilski navdih':'My little style inspiration',
    '5 strani, ki ti bodo v 10 minutah pokazale, kako iz svoje omare izvleči najboljšo verzijo sebe.':'5 pages that show you, in 10 minutes, how to pull the best version of yourself out of your own wardrobe (in Slovenian).',
    'Vpiši Gmail in darilce ti pošljem takoj.':'Enter your Gmail and I will send you the gift right away.','ime@gmail.com':'name@gmail.com','Pošlji mi darilce':'Send me the gift',
    'Ob prijavi boš občasno prejela tudi e-novice ULANNI; odjaviš se z enim klikom. Več v':'By signing up you will also occasionally receive the ULANNI newsletter; you can unsubscribe with one click. More in the',
    'varstvu osebnih podatkov':'privacy policy',
    'Hvala! Preveri svoj Gmail – darilce je že na poti k tebi. Če ga ne vidiš, poglej tudi v mapo Promocije / Spam.':'Thank you! Check your Gmail – your gift is on its way. If you cannot see it, look in the Promotions / Spam folder too.',
    'Vpiši veljaven e-poštni naslov.':'Please enter a valid email address.',
    'Prijava ni uspela. Poskusi znova čez nekaj minut ali nam pošlji SMS na 069 304 944.':'Sign-up failed. Please try again in a few minutes or send us an SMS at 069 304 944.',
    /* besedila, ki jih nastavi skripta */
    'Čim prej':'As soon as possible','Dodaj fotografijo oblačila (neobvezno)':'Add a photo of the garment (optional)','Dodane fotografije':'Photos added',
    'Pozdravljeni, Ulanni! Želim:':'Hello Ulanni! I would like:','Dan':'Day',
    'Vpiši svoje ime.':'Please enter your name.','Vpiši telefon.':'Please enter your phone number.',
    'Vpiši telefon ali e-pošto, da ti lahko potrdimo termin.':'Enter a phone number or email so we can confirm your appointment.',
    'Preveri e-poštni naslov.':'Please check the email address.','Izberi želeni dan.':'Please choose a preferred day.'
  };
  var EN_TITLE=document.body.getAttribute('data-title-en')||document.title;
  var EN_DESC=document.body.getAttribute('data-desc-en')||'';
  var lang='sl', onLang=[];
  function T(s){return lang==='en'&&EN[s]||s}
  function norm(s){return s.replace(/\s+/g,' ').trim()}
  var store=[];
  (function collect(){
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
      if(n.parentNode.closest('script,style,[data-dyn]'))return NodeFilter.FILTER_REJECT;
      return EN[norm(n.nodeValue)]?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}});
    var n;while((n=w.nextNode()))store.push({n:n,sl:n.nodeValue});
    $$('[alt],[placeholder],[aria-label]').forEach(function(el){
      if(el.closest('[data-dyn]'))return;
      ['alt','placeholder','aria-label'].forEach(function(a){var v=el.getAttribute(a);if(v&&EN[norm(v)])store.push({n:el,attr:a,sl:v})});
    });
  })();
  var meta=$('meta[name=description]'),slTitle=document.title,slDesc=meta?meta.content:'';
  function setLang(l,save){
    lang=l==='en'?'en':'sl';
    document.documentElement.lang=lang;
    store.forEach(function(s){
      var v=s.sl;
      if(lang==='en'){var m=s.sl.match(/^(\s*)[\s\S]*?(\s*)$/);v=EN[norm(s.sl)];if(!s.attr)v=m[1]+v+m[2]}
      if(s.attr)s.n.setAttribute(s.attr,v);else s.n.nodeValue=v;
    });
    document.title=lang==='en'?EN_TITLE:slTitle;
    if(meta)meta.content=lang==='en'?EN_DESC:slDesc;
    $$('.lang button').forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.lang===lang))});
    if(save){try{localStorage.setItem('ulanni-lang',lang)}catch(e){}}
    onLang.forEach(function(f){f()});
  }
  $$('.lang button').forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.lang,true)})});

  /* ---------- meni ---------- */
  var btn=document.getElementById('menuBtn'),nav=document.getElementById('mainnav');
  function closeNav(){nav.setAttribute('data-open','false');btn.setAttribute('aria-expanded','false')}
  btn.addEventListener('click',function(){
    var open=nav.getAttribute('data-open')==='true';
    nav.setAttribute('data-open',String(!open));
    btn.setAttribute('aria-expanded',String(!open));
  });
  nav.addEventListener('click',function(e){
    if(e.target.tagName==='A'&&window.matchMedia('(max-width:760px)').matches)closeNav();
  });

  /* ---------- boutique filter ---------- */
  var chips=document.querySelectorAll('.chip');
  var items=document.querySelectorAll('#katalog .item');
  chips.forEach(function(c){
    c.addEventListener('click',function(){
      chips.forEach(function(o){o.setAttribute('aria-pressed',String(o===c))});
      var f=c.dataset.filter;
      items.forEach(function(it){it.hidden=!(f==='vse'||it.dataset.cat===f)});
    });
  });

  function smsHref(b){return 'sms:+38669304944?&body='+encodeURIComponent(b)}

  /* ---------- darilce: prijava v MailerLite ----------
     ML_FORM = 'ID_računa/ID_obrazca' iz MailerLite (Forms → Embedded form → HTML koda, naslov .../jsonp/XXXX/forms/YYYY/subscribe).
     Brez nastavitve je blok na objavljeni strani skrit; na lokalnem predogledu deluje kot prikaz brez pošiljanja. */
  var ML_FORM='2850495/206328120954848847';
  (function(){
    var box=document.getElementById('darilce'),gf=document.getElementById('giftForm');
    if(!box||!gf)return;
    var local=/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
    if(!ML_FORM&&!local)return;
    box.hidden=false;
    var gm=document.getElementById('g-mail'),ge=document.getElementById('giftErr'),gok=document.getElementById('giftOk');
    var gb=gf.querySelector('button');
    function done(){gf.hidden=true;gok.setAttribute('data-shown','true');gok.focus&&gok.setAttribute('tabindex','-1');gok.focus()}
    gf.addEventListener('submit',function(e){
      e.preventDefault();ge.textContent='';
      var v=(gm.value||'').trim();
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){ge.textContent=T('Vpiši veljaven e-poštni naslov.');gm.focus();return}
      var hp=gf.querySelector('.hp');if(hp&&hp.value){done();return}
      if(!ML_FORM){done();return}
      gb.setAttribute('aria-busy','true');gb.disabled=true;
      var p=ML_FORM.split('/');
      fetch('https://assets.mailerlite.com/jsonp/'+p[0]+'/forms/'+p[1]+'/subscribe',{
        method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},
        body:'fields%5Bemail%5D='+encodeURIComponent(v)+'&ml-submit=1&anticsrf=true'
      }).then(function(r){return r.json()}).then(function(j){
        if(j&&j.success)done();else throw 0;
      }).catch(function(){
        ge.textContent=T('Prijava ni uspela. Poskusi znova čez nekaj minut ali nam pošlji SMS na 069 304 944.');
      }).then(function(){gb.removeAttribute('aria-busy');gb.disabled=false});
    });
  })();

  /* ---------- obrazec za rezervacijo ----------
     Z ključem Web3Forms se rezervacija pošlje po e-pošti (prejemnik je nastavljen pri Web3Forms, ne na strani).
     Brez ključa obrazec pripravi SMS kot doslej. */
  var W3F_KEY=''; /* Web3Forms: '91b34620-280a-46e9-8d7e-2832ff58d4d0' – vklopi, ko Suzana potrdi e-naslov pri Web3Forms (in uporabi src/zasebnost-web3forms-email-mode.patch) */
  var form=document.getElementById('inquiry'),ok=document.getElementById('formOk');
  var err=document.getElementById('formErr'),sent=document.getElementById('formSent'),fail=document.getElementById('formFail');
  var MAIL=!!W3F_KEY&&typeof fetch==='function';
  if(form)form.setAttribute('data-mode',MAIL?'email':'sms');
  if(form)form.addEventListener('submit',function(e){
    e.preventDefault();
    ok.setAttribute('data-shown','false');sent.setAttribute('data-shown','false');fail.hidden=true;
    var name=form.ime, tel=form.telefon, mail=form.epost, day=form.dan, msg='', bad=null;
    if(!name.value.trim()){msg='Vpiši svoje ime.';bad=name}
    else if(MAIL&&!tel.value.trim()&&!mail.value.trim()){msg='Vpiši telefon ali e-pošto, da ti lahko potrdimo termin.';bad=tel}
    else if(mail.value.trim()&&!mail.checkValidity()){msg='Preveri e-poštni naslov.';bad=mail}
    else if(!day.value){msg='Izberi želeni dan.';bad=day}
    err.textContent=msg?T(msg):'';
    if(bad){bad.focus();return}
    var svc=form.storitev,part=form.del_dneva,dtxt=day.value,dsl=day.value;
    var fmt=function(l){try{return new Intl.DateTimeFormat(l,{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date(day.value+'T12:00'))}catch(x){return day.value}};
    dtxt=fmt(lang==='en'?'en-GB':'sl-SI');dsl=fmt('sl-SI');
    var svcT=svc.options[svc.selectedIndex].textContent.trim(),partT=part.options[part.selectedIndex].textContent.trim();
    var note=form.sporocilo.value.trim();
    var b=T('Pozdravljeni, Ulanni! Želim rezervirati termin:')+' '+svcT+'. '+T('Dan')+': '+dtxt+', '+partT+'.';
    if(note)b+=' '+note;
    b+=' – '+name.value.trim()+(tel.value.trim()?', '+tel.value.trim():'')+(mail.value.trim()?', '+mail.value.trim():'');
    if(!MAIL){ok.setAttribute('data-shown','true');location.href=smsHref(b);return}
    if(form.botcheck&&form.botcheck.checked){form.reset();sent.setAttribute('data-shown','true');return}
    var data={access_key:W3F_KEY,subject:'Nova rezervacija – '+svcT+' – '+name.value.trim(),from_name:'Spletna stran ULANNI',
      'Ime':name.value.trim(),'Telefon':tel.value.trim()||'–','E-pošta':mail.value.trim()||'–','Storitev':svcT,
      'Želeni dan':dsl,'Del dneva':partT,'Sporočilo':note||'–','Jezik strani':lang==='en'?'angleščina':'slovenščina'};
    if(mail.value.trim())data.replyto=mail.value.trim();
    var btn=form.querySelector('button[type=submit]');btn.disabled=true;btn.setAttribute('aria-busy','true');
    var done=function(good){
      btn.disabled=false;btn.removeAttribute('aria-busy');
      if(good){form.reset();sent.setAttribute('data-shown','true');sent.scrollIntoView({block:'nearest'})}
      else{form.querySelector('.js-sms-fallback').href=smsHref(b);fail.hidden=false}
    };
    fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)})
      .then(function(r){return r.json().then(function(j){done(r.ok&&j&&j.success!==false)},function(){done(r.ok)})})
      .catch(function(){done(false)});
  });

  /* ---------- hitro naročilo: okno ---------- */
  var qo=$('#qo'),qoForm=$('form',qo),qoErr=$('.form-err',qo),qoOk=$('.form-ok',qo);
  function openQO(svc){
    if(!qo||typeof qo.showModal!=='function')return false;
    if(svc)$$('input[name=svc]',qo).forEach(function(r){r.checked=r.value===svc});
    qoOk.setAttribute('data-shown','false');qoErr.textContent='';
    smsBody();
    qo.showModal();
    $('input[name=name]',qo).focus();
    return true;
  }
  document.addEventListener('click',function(e){
    var t=e.target.closest('[data-qo]');
    if(t&&openQO(t.dataset.qo)){e.preventDefault();closeNav()}
  });
  qo.addEventListener('click',function(e){if(e.target===qo||e.target.closest('[data-close]'))qo.close()});

  /* želeni dan: naslednji trije tedni brez nedelj, v jeziku strani */
  var daySel=$('select[name=day]',qo);
  function fillDays(){
    var keep=daySel.value,fmt;
    try{fmt=new Intl.DateTimeFormat(lang==='en'?'en-GB':'sl-SI',{weekday:'long',day:'numeric',month:'long'})}catch(e){fmt={format:function(d){return d.toLocaleDateString()}}}
    daySel.innerHTML='';
    daySel.add(new Option(T('Čim prej'),'asap'));
    var d=new Date();d.setHours(12,0,0,0);
    for(var i=1;i<=21;i++){
      d.setDate(d.getDate()+1);
      if(d.getDay()===0)continue;
      var iso=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
      daySel.add(new Option(fmt.format(d),iso));
    }
    if(keep)daySel.value=keep;
    if(daySel.selectedIndex<0)daySel.selectedIndex=0;
  }
  fillDays();onLang.push(fillDays);

  /* hitro naročilo: pripravi SMS z izpolnjenimi podatki */
  function qoText(){
    var sv=$('input[name=svc]:checked',qo),p=$('select[name=part]',qo),nm=$('input[name=name]',qo).value.trim();
    var opt=function(sel){var o=sel&&sel.options[sel.selectedIndex];return o?o.textContent.trim():''};
    return T('Pozdravljeni, Ulanni! Želim:')+' '+(sv?T(sv.value):'')+'. '+T('Dan')+': '+opt(daySel)+', '+opt(p)+'.'+(nm?' – '+nm:'');
  }
  function smsBody(){}
  qoForm.addEventListener('submit',function(e){
    e.preventDefault();
    qoOk.setAttribute('data-shown','false');
    var nm=$('input[name=name]',qo),msg='',bad=null;
    if(!nm.value.trim()){msg='Vpiši svoje ime.';bad=nm}
    qoErr.textContent=msg?T(msg):'';
    if(bad){bad.focus();return}
    qoOk.setAttribute('data-shown','true');
    location.href=smsHref(qoText());
  });

  /* plavajoči gumb: pokaže se po naslovnem delu, skrije pri obrazcu */
  var fab=$('#fab'),hero=$('.hero-shot'),book=$('#inquiry');
  function fabUp(){
    var past=hero?hero.getBoundingClientRect().bottom<0:scrollY>500,r=book&&book.getBoundingClientRect();
    fab.classList.toggle('show',past&&!(r&&r.top<innerHeight&&r.bottom>0));
  }
  window.addEventListener('scroll',fabUp,{passive:true});window.addEventListener('resize',fabUp);fabUp();

  /* začetni jezik: ?lang=en v povezavi, sicer zadnja izbira obiskovalca, sicer slovenščina */
  var start='sl';
  try{start=localStorage.getItem('ulanni-lang')||start}catch(e){}
  var qp=/[?&]lang=(en|sl)\b/.exec(location.search);if(qp)start=qp[1];
  if(start==='en')setLang('en');
})();
