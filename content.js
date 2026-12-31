// Alle Inhalte. Einträge sind mit Semikolon getrennt, einfach ergänzen.
// Bekannte Namen, Titel und Orte wurden mit Wikidata (CC0) und den Aufrufzahlen der deutschen Wikipedia ausgewählt.
const list = s => s.split(';').map(x => x.trim()).filter(Boolean);

// Kategorien im Menü
export const groups = {
  'Essen & Trinken': ['Klassiker vom Tisch', 'Gerichte', 'Obst & Gemüse', 'Süßes & Snacks', 'Getränke', 'Im Supermarkt', 'In der Küche'],
  'Zuhause & Alltag': ['Gegenstände', 'Wohnen & Möbel', 'Im Bad', 'Kleidung & Mode', 'Technik & Geräte', 'Internet & Handy', 'Werkzeug & Baumarkt', 'Auto & Verkehr', 'Schule & Büro', 'Marken'],
  'Tiere & Natur': ['Bekannte Tiere', 'Wilde Tiere', 'Hunde, Katzen & Pferde', 'Vögel', 'Unter Wasser', 'Insekten & Krabbler', 'Pflanzen', 'Wetter & Landschaft'],
  'Menschen': ['Berufe', 'Menschentypen', 'Gefühle & Zustände', 'Liebe & Dating', 'Peinlich & Alltag', 'Körper', 'Medizin & Krankheiten', 'Krimi & Verbrechen'],
  'Party & Spaß': ['Silvester & Party', 'Feste & Bräuche', 'Aktivitäten', 'Kindheit & Nostalgie', 'Geräusche & Laute', 'Redewendungen', 'Jugendwörter & Slang', 'Schimpfwörter (harmlos)'],
  'Orte & Reisen': ['Orte', 'Urlaub & Reisen', 'Länder', 'Weltstädte', 'Deutsche Städte & Regionen', 'Sehenswürdigkeiten'],
  'Fantasie & Weltall': ['Märchen & Fantasie', 'Aberglaube & Magie', 'Weltall & Zukunft', 'Mythen & Götter'],
  'Film, Musik & Spiele': ['Filme', 'Serien & Shows', 'Zeichentrick & Kinderfilme', 'Figuren & Helden', 'Hits', 'Bands', 'Instrumente & Musik', 'Videospiele', 'Spiele & Spielzeug', 'Bücher & Geschichten'],
  'Stars & Köpfe': ['Hollywood-Stars', 'Musikstars', 'Deutsche Musik', 'Deutsche Promis', 'Politik', 'Historische Personen'],
  'Sport': ['Sport', 'Fußballvereine', 'Fußballstars', 'Sportstars'],
  'Wissen': ['Geschichte', 'Wissen & Erfindungen'],
};
// Dafür braucht man Fanwissen: kommt bei Imposter nur, wenn man es auswählt.
export const fanCats = new Set(['Redewendungen', 'Jugendwörter & Slang', 'Schimpfwörter (harmlos)', 'Mythen & Götter', 'Filme', 'Serien & Shows', 'Zeichentrick & Kinderfilme', 'Figuren & Helden', 'Hits', 'Bands', 'Videospiele', 'Bücher & Geschichten', 'Hollywood-Stars', 'Musikstars', 'Deutsche Musik', 'Deutsche Promis', 'Politik', 'Historische Personen', 'Fußballvereine', 'Fußballstars', 'Sportstars', 'Geschichte', 'Wissen & Erfindungen']);

// Begriffe für Imposter und Stirnraten
export const words = {
  'Klassiker vom Tisch': list(`
  Pizza; Sekt; Kaffee; Burger; Schnitzel; Bier; Bratwurst; Leberkäse; Maultaschen; Rouladen; Sauerkraut; Kartoffelpüree; Rührei; Bauernfrühstück;
  Käsekuchen; Schwarzwälder Kirschtorte; Apfelstrudel; Lebkuchen; Marzipan; Schokolade; Honig; Marmelade; Croissant; Toast; Knäckebrot; Butterbrot;
  Salami; Mozzarella; Tomate; Gurke; Karotte; Brokkoli; Spinat; Zwiebel; Paprika; Kürbis; Pilze; Banane; Erdbeere; Zitrone; Kiwi; Kokosnuss; Mango;
  Eis am Stiel; Waffel; Donut; Chips; Salzstangen; Erdnussbutter; Ketchup; Mayonnaise; Senf; Chili; Tee; Kakao; Apfelschorle; Energydrink; Wein;
  Cocktail; Wodka; Burrito; Taco; Falafel; Ramen; Pudding`),
  'Gerichte': list(`
  Schweinebraten; Sauerbraten; Gulasch; Königsberger Klopse; Kohlroulade; Frikadelle; Wiener Schnitzel; Jägerschnitzel; Cordon bleu; Currywurst;
  Weißwurst; Nürnberger Rostbratwurst; Mettbrötchen; Käsespätzle; Schupfnudeln; Reibekuchen; Bratkartoffeln; Pellkartoffeln; Kartoffelsalat;
  Kartoffelsuppe; Erbsensuppe; Linsensuppe; Hühnersuppe; Tomatensuppe; Kürbissuppe; Gulaschsuppe; Zwiebelkuchen; Flammkuchen; Quiche; Spiegelei;
  Omelett; Strammer Max; Hawaiitoast; Grünkohl mit Pinkel; Labskaus; Fischbrötchen; Backfisch; Matjes; Garnelen; Muscheln; Kaviar; Austern;
  Weinbergschnecken; Steak; Spareribs; Grillhähnchen; Chicken Wings; Chicken Nuggets; Hamburger; Cheeseburger; Hotdog; Pommes; Kroketten; Döner; Dürüm;
  Lahmacun; Köfte; Gyros; Souflaki; Zaziki; Moussaka; Hummus; Couscous; Schakschuka; Spaghetti Bolognese; Spaghetti Carbonara; Lasagne; Ravioli;
  Gnocchi; Risotto; Pizza Margherita; Pizza Hawaii; Calzone; Antipasti; Bruschetta; Caprese; Paella; Tapas; Gazpacho; Tortilla; Coq au Vin;
  Zwiebelsuppe; Froschschenkel; Sushi; Pho; Pad Thai; Frühlingsrollen; Dim Sum; Peking-Ente; Bratnudeln; Curry; Butter Chicken; Naan; Kimchi; Bibimbap;
  Miso-Suppe; Tempura; Chili con Carne; Enchiladas; Quesadilla; Guacamole; Fajitas; Burrito Bowl; Ceviche; Caesar Salad; Griechischer Salat;
  Nudelsalat; Coleslaw; Mac and Cheese; Fish and Chips; Haggis; Pierogi; Borschtsch; Käsefondue; Raclette; Rösti; Sandwich; Club Sandwich; Wrap; Bowl;
  Pfannkuchen; Armer Ritter; Porridge; Bento`),
  'Obst & Gemüse': list(`
  Apfel; Birne; Pflaume; Kirsche; Pfirsich; Nektarine; Aprikose; Himbeere; Brombeere; Blaubeere; Johannisbeere; Stachelbeere; Cranberry; Weintraube;
  Orange; Mandarine; Grapefruit; Limette; Melone; Wassermelone; Honigmelone; Ananas; Papaya; Maracuja; Granatapfel; Feige; Dattel; Litschi;
  Drachenfrucht; Kaki; Sternfrucht; Quitte; Rhabarber; Avocado; Kartoffel; Süßkartoffel; Kohlrabi; Blumenkohl; Rosenkohl; Rotkohl; Weißkohl; Grünkohl;
  Wirsing; Chinakohl; Eisbergsalat; Rucola; Feldsalat; Radieschen; Rettich; Rote Bete; Sellerie; Lauch; Knoblauch; Ingwer; Spargel; Artischocke;
  Aubergine; Zucchini; Erbsen; Bohnen; Mais; Champignon; Pfifferling; Steinpilz; Trüffel; Peperoni; Schnittlauch; Petersilie; Basilikum; Minze;
  Rosmarin; Kresse; Haselnuss; Walnuss; Erdnuss; Mandel; Cashewkern; Pistazie; Esskastanie`),
  'Süßes & Snacks': list(`
  Gummibärchen; Lakritz; Lutscher; Kaugummi; Bonbon; Karamell; Zuckerwatte; Gebrannte Mandeln; Popcorn; Schokokuss; Schokoriegel; Schokoladentafel;
  Praline; Trüffelpraline; Nougat; Marshmallow; Brausestäbchen; Saure Schlangen; Traubenzucker; Hustenbonbon; Pfefferminzbonbon; Nachos; Flips;
  Cracker; Brezel; Laugenstange; Beef Jerky; Reiswaffel; Müsliriegel; Butterkeks; Cookie; Spekulatius; Zimtstern; Vanillekipferl; Christstollen;
  Dominostein; Printen; Makrone; Macaron; Muffin; Cupcake; Brownie; Eclair; Windbeutel; Amerikaner; Berliner; Schweineohr; Franzbrötchen; Zimtschnecke;
  Bienenstich; Frankfurter Kranz; Donauwelle; Zupfkuchen; Marmorkuchen; Zitronenkuchen; Apfelkuchen; Streuselkuchen; Sachertorte; Tiramisu;
  Panna Cotta; Crème brûlée; Mousse au Chocolat; Götterspeise; Grießbrei; Milchreis; Rote Grütze; Kaiserschmarrn; Crêpe; Spaghettieis; Bananensplit;
  Wassereis; Eiswaffel; Softeis; Frozen Yogurt; Kalter Hund; Schokobrunnen; Sahnehäubchen; Streusel; Fondant; Hochzeitstorte`),
  'Getränke': list(`
  Mineralwasser; Leitungswasser; Orangensaft; Tomatensaft; Multivitaminsaft; Limonade; Eistee; Cola; Spezi; Ginger Ale; Tonic Water; Bitter Lemon;
  Malzbier; Milchshake; Smoothie; Bubble Tea; Matcha Latte; Espresso; Cappuccino; Latte macchiato; Eiskaffee; Filterkaffee; Pfefferminztee;
  Kamillentee; Früchtetee; Pils; Weizenbier; Kölsch; Altbier; Radler; Craft Beer; Rotwein; Weißwein; Rosé; Weinschorle; Glühwein; Eierpunsch; Sangria;
  Prosecco; Champagner; Sekt Orange; Gin Tonic; Mojito; Caipirinha; Cuba Libre; Piña Colada; Tequila Sunrise; Sex on the Beach; Long Island Iced Tea;
  Cosmopolitan; Margarita; Martini; Moscow Mule; Espresso Martini; Hugo; Whisky; Rum; Tequila; Korn; Ouzo; Sambuca; Limoncello; Baileys; Eierlikör;
  Kräuterlikör; Absinth; Klarer Schnaps; Wodka Energy; Goldkrone; Apfelwein; Met; Kinderpunsch; Proteinshake; Hustensaft; Regenwasser; Muttermilch`),
  'Im Supermarkt': list(`
  Einkaufskorb; Kassenband; Selbstbedienungskasse; Payback-Karte; Sonderangebot; Kühlregal; Käsetheke; Fleischtheke; Tiefkühltruhe; Obstwaage;
  Probierstand; Leergut; Mehl; Zucker; Backpulver; Hefe; Vanillezucker; Puddingpulver; Haferflocken; Müsli; Cornflakes; Reis; Spaghetti; Linsen;
  Kichererbsen; Dosenmais; Dosenravioli; Tütensuppe; Brühwürfel; Olivenöl; Essig; Sojasoße; Tabasco; Pesto; Tomatenmark; Mayo aus der Tube; Remoulade;
  Meerrettich; Frischkäse; Quark; Buttermilch; Sahne; Hafermilch; Joghurt; Eierkarton; Aufschnitt; Leberwurst; Fischstäbchen; Tiefkühlpizza;
  Tiefkühlspinat; Gewürzgurken; Oliven; Kapern; Rosinen; Studentenfutter; Reiswaffeln; Zwieback; Pumpernickel; Toastbrot; Babybrei; Katzenfutter;
  Katzenstreu; Taschentücher; Küchenrolle; Batterien; Grillanzünder; Streichhölzer; Kondome; Zigaretten; Rubbellose an der Kasse; Quengelware`),
  'In der Küche': list(`
  Kochtopf; Schnellkochtopf; Wok; Backblech; Nudelholz; Reibe; Sparschäler; Dosenöffner; Korkenzieher; Knoblauchpresse; Salatschleuder; Nudelsieb;
  Schneidebrett; Brotkasten; Toaster; Wasserkocher; Kaffeemaschine; Mixer; Pürierstab; Waffeleisen; Eierkocher; Eieruhr; Messbecher; Küchenwaage;
  Kochlöffel; Schöpfkelle; Pfannenwender; Grillzange; Topflappen; Kochschürze; Geschirrtuch; Spülschwamm; Spülmittel; Müllbeutel; Frischhaltefolie;
  Alufolie; Backpapier; Brotdose; Thermoskanne; Teekanne; Eierbecher; Salzstreuer; Pfeffermühle; Zuckerdose; Serviette; Essstäbchen; Fonduegabel;
  Raclettepfännchen; Dunstabzugshaube; Herdplatte; Gewürzregal; Obstschale; Kühlschranktür; Gefrierfach; Eiswürfel; Muffinform; Plätzchenausstecher;
  Kuchengabel; Tortenheber; Sektkühler; Trichter; Mörser; Zitronenpresse; Käsereibe; Pizzaschneider; Sieb; Schürze; Kochbuch; Einkaufsliste; Biomüll`),
  'Gegenstände': list(`
  Regenschirm; Kühlschrank; Staubsauger; Koffer; Luftballon; Wecker; Kerze; Schlüssel; Feuerlöscher; Handy; Laptop; Fernseher; Kopfhörer;
  Taschenrechner; Kugelschreiber; Radiergummi; Tacker; Klebeband; Hammer; Bohrmaschine; Nagel; Säge; Schraubenzieher; Besen; Eimer; Wäscheklammer;
  Waschmaschine; Spülmaschine; Mikrowelle; Bratpfanne; Messer; Gabel; Schneebesen; Flaschenöffner; Tasse; Weinglas; Kissen; Bettdecke; Matratze;
  Teppich; Vorhang; Lampe; Kamin; Schaukelstuhl; Sofa; Badewanne; Zahnpasta; Seife; Rasierer; Kamm; Lippenstift; Parfüm; Pflaster; Fieberthermometer;
  Geldbeutel; Kreditkarte; Reisepass; Landkarte; Fernglas; Fahrrad; Skateboard; Einkaufswagen; Kinderwagen; Briefkasten; Ampel; Parkuhr; Anker;
  Mausefalle; Gartenzwerg; Schneekugel; Wärmflasche; Lichterkette`),
  'Wohnen & Möbel': list(`
  Kleiderschrank; Bücherregal; Kommode; Nachttisch; Schreibtisch; Esstisch; Couchtisch; Hochbett; Doppelbett; Klappbett; Luftbett; Wiege; Hängematte;
  Sitzsack; Ohrensessel; Barhocker; Klappstuhl; Gartenstuhl; Sonnenliege; Garderobe; Schuhschrank; Schirmständer; Fußmatte; Türspion; Türklingel;
  Briefschlitz; Treppengeländer; Wendeltreppe; Rolltreppe; Aufzug; Heizung; Fußbodenheizung; Ventilator; Klimaanlage; Kronleuchter; Stehlampe;
  Lavalampe; Nachtlicht; Kerzenständer; Blumenvase; Bilderrahmen; Wandkalender; Kuckucksuhr; Standuhr; Jalousie; Gardinenstange; Sofakissen;
  Kuscheldecke; Bettlaken; Spannbettlaken; Kopfkissen; Tischdecke; Aschenbecher; Papierkorb; Mülleimer; Bügelbrett; Bügeleisen; Wäscheständer;
  Kleiderbügel; Nähmaschine; Wischmopp; Staubwedel; Kehrblech; Saugroboter; Hausnummer; Schlüsselbrett; Safe; Schaukelpferd; Zimmerpflanze; Dekoteller;
  Duftkerze; Räucherstäbchen; Poster; Diskokugel; Terrasse; Wintergarten; Treppenhaus; Vorratskammer; Waschküche; Partykeller; Gästezimmer`),
  'Im Bad': list(`
  Zahnbürste; Zahnseide; Mundspülung; Duschkopf; Duschvorhang; Duschgel; Badeente; Badesalz; Badematte; Handtuch; Waschlappen; Waschbecken; Wasserhahn;
  Spiegelschrank; Klobürste; Klopapier; Pümpel; Föhn; Lockenstab; Glätteisen; Haargummi; Haarspange; Haarspray; Haarfärbung; Rasierschaum;
  Rasierklinge; Aftershave; Deo; Wattestäbchen; Wattepad; Nagelschere; Nagelfeile; Nagellack; Pinzette; Wimperntusche; Lidschatten; Make-up;
  Gesichtsmaske; Handcreme; Kontaktlinsen; Personenwaage; Wäschekorb; Waschpulver; Weichspüler; Bidet; Sauna; Whirlpool; Schaumbad; Kalkfleck;
  Seifenspender; Haare im Abfluss; Bürste; Trockenshampoo; Parfümprobe`),
  'Kleidung & Mode': list(`
  T-Shirt; Hemd; Bluse; Pullover; Strickjacke; Mantel; Trenchcoat; Daunenjacke; Weste; Sakko; Smoking; Frack; Abendkleid; Minirock; Faltenrock;
  Latzhose; Leggings; Strumpfhose; Kniestrümpfe; Boxershorts; Tanga; BH; Unterhemd; Nachthemd; Morgenmantel; Onesie; Jogginganzug; Taucheranzug;
  Skianzug; Neoprenanzug; Kimono; Kilt; Poncho; Sari; Sombrero; Cowboyhut; Zylinder; Baskenmütze; Baseballkappe; Strohhut; Bikerhelm; Stirnband;
  Sonnenbrille; Brille; Ohrenschützer; Sneaker; Turnschuhe; Sandalen; Stiefel; Cowboystiefel; Plateauschuhe; Ballerinas; Badelatschen; Wanderschuhe;
  Fußballschuhe; Crocs; Pantoffeln; Holzschuhe; Halskette; Armband; Brosche; Siegelring; Manschettenknopf; Bauchtasche; Rucksack; Turnbeutel;
  Einkaufstasche; Aktentasche; Federboa; Seidenschal; Schleife; Knopf; Schulterpolster; Schottenmuster; Leopardenmuster; Batikshirt; Bauchfreies Top;
  Freundschaftsband; Kochmütze; Uniform; Karnevalskostüm; Ganzkörperanzug; Krone; Augenklappe; Jeans; Jogginghose; Unterhose; Socken; Einzelne Socke;
  Gummistiefel; High Heels; Flip-Flops; Hausschuhe; Schnürsenkel; Krawatte; Anzug; Brautkleid; Bikini; Badehose; Bademantel; Schlafanzug; Lederhose;
  Dirndl; Regenjacke; Lederjacke; Schal; Mütze; Handschuhe; Gürtel; Hosenträger; Reißverschluss; Hosentasche; Kapuzenpulli; Weihnachtspullover;
  Ohrringe; Ehering; Armbanduhr; Perücke; Handtasche`),
  'Technik & Geräte': list(`
  Fernbedienung; Ladekabel; USB-Stick; Festplatte; Tastatur; Computermaus; Mauspad; Bildschirm; Webcam; Mikrofon; Lautsprecher; Plattenspieler;
  Kassettenrekorder; Radiowecker; Walkman; Discman; CD; DVD; Blu-ray; Videorekorder; Beamer; Leinwand; Digitalkamera; Polaroidkamera; Stativ;
  Blitzlicht; Selfiestick; Smartwatch; Tablet; E-Book-Reader; Spielkonsole; Joystick; Router; Antenne; Satellitenschüssel; Walkie-Talkie; Babyfon;
  Scanner; 3D-Drucker; Laserpointer; Metalldetektor; Überwachungskamera; Alarmanlage; Taschenlampe; Stirnlampe; Solarzelle; Windrad; Atomkraftwerk;
  Satellit; Mikroskop; Teleskop; Roboterarm; Staubsaugerroboter; Heizdecke; Luftbefeuchter; Popcornmaschine; Zuckerwattemaschine; Schreibmaschine;
  Megafon; Hörgerät; Herzschrittmacher; Röntgengerät; Elektrozaun; Thermometer; Stoppuhr; Kompass; Tachometer; Geigerzähler; Lügendetektor`),
  'Internet & Handy': list(`
  Selfie; Emoji; Hashtag; Meme; Influencer; Sprachnachricht; Gruppenchat; Blaue Haken; Story; Livestream; Podcast; Passwort; WLAN; Akku leer;
  Flugmodus; Screenshot; Autokorrektur; Spam-Mail; Cookies; Captcha; Update; App; Navi; QR-Code; Videoanruf; Online-Banking; Paketverfolgung;
  Rezension; Dating-App; Match; Ghosting; Shitstorm; Follower; Filter; Clickbait; Algorithmus; Künstliche Intelligenz; Chatbot; Siri; Smart Home;
  Drohne; VR-Brille; Bitcoin; Cloud; Dark Web; Hacker; Fake News; Unboxing; Challenge; Powerbank; Handyhülle; Kaputtes Display; Funkloch;
  Falsche Nummer; Nachtmodus; Störungsmeldung; Spotify`),
  'Werkzeug & Baumarkt': list(`
  Zange; Akkuschrauber; Dübel; Schraube; Mutter; Unterlegscheibe; Wasserwaage; Zollstock; Maßband; Schleifpapier; Hobel; Meißel; Feile; Kreissäge;
  Stichsäge; Kettensäge; Axt; Spaten; Schaufel; Harke; Schubkarre; Rasenmäher; Heckenschere; Gartenschlauch; Gießkanne; Laubbläser; Hochdruckreiniger;
  Leiter; Farbeimer; Farbrolle; Pinsel; Tapete; Kleister; Fliesen; Fugenmasse; Silikon; Bauschaum; Zement; Ziegelstein; Betonmischer; Presslufthammer;
  Bagger; Kran; Schutzhelm; Arbeitshandschuhe; Schutzbrille; Sekundenkleber; Kabelbinder; Verlängerungskabel; Steckdose; Glühbirne; Lichtschalter;
  Sicherungskasten; Rohrzange; Inbusschlüssel; Schraubzwinge; Lötkolben; Vorhängeschloss; Türklinke; Scharnier; Rauhfaser; Laminat; Parkett;
  Dachziegel; Regenrinne; Blumenerde; Grillkohle; Vogelhaus; Brecheisen; Werkbank`),
  'Auto & Verkehr': list(`
  Lenkrad; Gaspedal; Bremse; Kupplung; Handbremse; Rückspiegel; Blinker; Hupe; Scheibenwischer; Sicherheitsgurt; Airbag; Kofferraum; Ersatzrad;
  Winterreifen; Schneeketten; Eiskratzer; Wunderbaum; Navigationsgerät; Tacho; Tankdeckel; Zapfsäule; Benzin; E-Auto; Ladesäule; Cabrio; Kombi;
  Limousine; Geländewagen; Oldtimer; Wohnwagen; Traktor; Feuerwehrauto; Krankenwagen; Polizeiauto; Müllwagen; Abschleppwagen; Gabelstapler; Bulldozer;
  Dampfwalze; Panzer; Reisebus; Doppeldeckerbus; Straßenbahn; Schwebebahn; ICE; Dampflok; Güterzug; Seilbahn; Moped; Quad; Tretroller; Lastenrad;
  Tandem; Einrad; Dreirad; Kutsche; Schlitten; Heißluftballon; Segelflugzeug; Hubschrauber; Privatjet; Raumschiff; Zeppelin; Fallschirm; Tretboot;
  Kanu; Schlauchboot; Segelboot; Jetski; Floß; U-Boot; Containerschiff; Zebrastreifen; Stoppschild; Einbahnstraße; Tunnel; Schranke; Blitzer;
  Leitplanke; Verkehrskegel; Umleitung; Geisterfahrer; Führerschein; Fahrschule; TÜV; Pannenhilfe; Rettungsgasse; Rushhour; Fahrgemeinschaft;
  Fahrkartenautomat; Schwarzfahren; Zugabteil; Tempolimit; Waschanlage; Tiefgarage; Kindersitz; Dachbox; Anhängerkupplung`),
  'Schule & Büro': list(`
  Mathearbeit; Hausaufgaben; Spickzettel; Zeugnis; Sitzenbleiben; Nachsitzen; Pausenhof; Elternabend; Sportunterricht; Referat; Vertretungsstunde;
  Tafel; Kreide; Overheadprojektor; Füller; Lineal; Zirkel; Federmäppchen; Abiball; Mensa; Hörsaal; Bachelorarbeit; Prokrastination; Praktikant; Chef;
  Kollege; Meeting; Kaffeeküche; Drucker; Papierstau; Excel-Tabelle; PowerPoint; Homeoffice; Videokonferenz; Du bist auf stumm; Feierabend;
  Überstunden; Urlaubsantrag; Krankmeldung; Gehaltserhöhung; Kündigung; Vorstellungsgespräch; Lebenslauf; Steuererklärung; Betriebsfeier; Stempeluhr;
  Bürostuhl; Mittagstief; Montagmorgen; Rente; Locher; Klassensprecher; Lieblingslehrer; Schulbus`),
  'Marken': list(`
  Coca-Cola; Pepsi; Fanta; Sprite; Red Bull; Monster Energy; Capri-Sun; Punica; Bionade; Fritz-Kola; Almdudler; Club-Mate; Volvic; Hohes C;
  Jägermeister; Berentzen; Jack Daniel's; Captain Morgan; Bacardi; Absolut Vodka; Aperol; Campari; Guinness; Heineken; Beck's; Krombacher; Veltins;
  Warsteiner; Augustiner; Paulaner; Rotkäppchen-Sekt; McDonald's; Burger King; KFC; Subway; Pizza Hut; Domino's; Nordsee-Filiale; Starbucks;
  Dunkin' Donuts; Vapiano; Block House; Haribo; Katjes; Milka; Ritter Sport; Lindt; Merci; Toffifee; Ferrero Rocher; Raffaello; Mon Chéri; Nutella;
  Duplo; Hanuta; Knoppers; Kinder Riegel; Kinder Bueno; Snickers; Mars-Riegel; Twix; Bounty; KitKat; M&M's; Smarties; Skittles; Tic Tac; Mentos;
  Fisherman's Friend; Oreo; Prinzenrolle; Leibniz; Pringles; Chio Chips; Funny-frisch; Toblerone; After Eight; Yogurette; Magnum-Eis; Ben & Jerry's;
  Langnese; Ed von Schleck; Maggi; Knorr; Dr. Oetker; Iglo; Kellogg's; Bärenmarke; Müllermilch; Fruchtzwerge; Actimel; Babybel; Heinz Ketchup; Thomy;
  Barilla; Mirácoli; Hengstenberg; Tabasco-Flasche; Nespresso; Tchibo; Teekanne-Tee; Aldi; Lidl; Rewe; Edeka; Kaufland; Netto; Penny; Real; dm;
  Rossmann; Müller-Drogerie; Schlecker; Media Markt; Saturn-Markt; Karstadt; Woolworth; TEDi; Action; KiK; Primark; C&A; H&M; Zara; Uniqlo; Bershka;
  Deichmann; Snipes; Zalando; Shein; Temu; OBI; Hornbach; Bauhaus; Toom; IKEA; XXXLutz; Poco; Roller-Möbel; Dänisches Bettenlager; Decathlon;
  Fressnapf; Adidas; Nike; Puma; Reebok; Converse; Vans; New Balance; Birkenstock; Crocs-Schuhe; Dr. Martens; UGG; Timberland; Levi's; Calvin Klein;
  Tommy Hilfiger; Lacoste; Hugo Boss; Jack Wolfskin; The North Face; Gucci; Prada; Chanel; Louis Vuitton; Versace; Dior; Hermès; Balenciaga;
  Michael Kors; Victoria's Secret; Rolex; Swatch; Swarovski; Pandora; Ray-Ban; Fielmann; Apollo-Optik; Nivea; Labello; Penaten; Axe; Old Spice;
  Gillette; Head & Shoulders; Colgate; Odol; Always; o.b.; Durex; Pampers; Tempo; Zewa; Persil; Ariel; Vanish; Pril; Frosch; Cillit Bang;
  Meister-Proper-Flasche; Vileda; Tupperware; Thermomix; Kärcher; Bosch; Siemens; Miele; Dyson; Philips; Braun; WMF; Zwilling; Black & Decker; Tesa;
  Uhu; Pritt; Edding; Stabilo; Faber-Castell; Pelikan; Lamy; Geha; Eastpak; Scout-Ranzen; Samsonite; Playmobil-Figur; Ravensburger; Steiff; Schleich;
  Hot Wheels; Mattel; Apple; Samsung; Huawei; Xiaomi; Nokia; BlackBerry; Sony; Panasonic; LG; Canon; GoPro; Polaroid; Microsoft; Google; Amazon;
  Facebook; PayPal; Visa; Mastercard; American Express; Sparkasse; Volksbank; Deutsche Bank; ING; Commerzbank; Schufa; Allianz; HUK-Coburg; AOK;
  Telekom; Vodafone; O2; Aldi Talk; Deutsche Post; DHL; Hermes-Bote; UPS; DPD; Deutsche Bahn; FlixBus; Lufthansa; Ryanair; Eurowings; TUI; Airbnb;
  Booking.com; Trivago; Check24; Lieferando; Uber; Gorillas-Lieferdienst; HelloFresh; Parship; ElitePartner; Tinder; Bumble; GEZ; Rügenwalder; Tesla;
  Volkswagen; BMW; Mercedes; Audi; Porsche; Opel; Ford; Fiat; Ferrari; Lamborghini; Bugatti; Rolls-Royce; Bentley; Aston Martin; Maserati; Jaguar;
  Mini Cooper; Smart; Skoda; Seat; Dacia; Renault; Peugeot; Citroën; Volvo; Saab; Toyota; Honda; Mazda; Nissan; Mitsubishi; Hyundai; Kia; Suzuki; Jeep;
  Land Rover; Hummer; Chevrolet; Cadillac; Trabant; Wartburg-Auto; Lada; VW Käfer; VW-Bulli; VW Golf; Opel Corsa; Opel Manta; Fiat Multipla;
  Fiat Panda; Renault Twingo; Ford Mustang; Porsche 911; DeLorean; Batmobil; Cybertruck; Papamobil; Harley-Davidson; Vespa; Simson; Ducati; John Deere;
  Fendt; Jungheinrich; Aral; Shell; Esso; Michelin; Castrol; WD-40; Kinder Überraschung; Netflix; YouTube; TikTok; Instagram; WhatsApp; ADAC; Nintendo`),
  'Bekannte Tiere': list(`
  Hund; Katze; Pferd; Kuh; Schwein; Huhn; Ente; Schaf; Esel; Löwe; Tiger; Bär; Eisbär; Panda; Affe; Nashorn; Nilpferd; Fuchs; Reh; Hirsch; Wildschwein;
  Dachs; Hase; Maus; Ratte; Meerschweinchen; Schlange; Eidechse; Marienkäfer; Schnecke; Wal; Goldfisch; Seepferdchen; Krebs; Möwe; Adler; Eule; Specht;
  Taube; Storch; Truthahn; Strauß; Erdmännchen; Stinktier; Alpaka; Tintenfisch`),
  'Wilde Tiere': list(`
  Leopard; Gepard; Luchs; Schneeleopard; Schwarzer Panther; Hyäne; Schakal; Kojote; Wolf; Polarfuchs; Grizzlybär; Braunbär; Koala; Känguru; Wombat;
  Beutelteufel; Schnabeltier; Quokka; Dingo; Faultier; Ameisenbär; Gürteltier; Schuppentier; Tapir; Capybara; Nutria; Biber; Fischotter; Iltis; Marder;
  Wiesel; Hermelin; Vielfraß; Honigdachs; Waschbär; Eichhörnchen; Siebenschläfer; Murmeltier; Hamster; Lemming; Chinchilla; Frettchen; Nacktmull;
  Maulwurf; Igel; Fledermaus; Flughund; Elch; Rentier; Gämse; Steinbock; Mufflon; Antilope; Gnu; Büffel; Bison; Yak; Zebra; Giraffe; Elefant; Okapi;
  Kamel; Dromedar; Lama; Gorilla; Schimpanse; Orang-Utan; Pavian; Lemur; Kapuzineräffchen; Erdferkel; Warzenschwein; Krokodil; Alligator; Leguan;
  Chamäleon; Gecko; Komodowaran; Schildkröte; Kobra; Klapperschlange; Python; Anakonda; Kreuzotter; Ringelnatter; Blindschleiche; Salamander; Axolotl;
  Kröte; Laubfrosch; Pfeilgiftfrosch; Mammut; Säbelzahntiger; Tyrannosaurus Rex; Triceratops; Stegosaurus; Velociraptor; Flugsaurier; Brachiosaurus;
  Neandertaler; Urvogel; Bulle; Ochse; Kalb; Ferkel; Ziegenbock; Lamm; Maultier; Stier; Eber`),
  'Hunde, Katzen & Pferde': list(`
  Labrador; Golden Retriever; Deutscher Schäferhund; Dackel; Chihuahua; Rottweiler; Dobermann; Pudel; Beagle; Border Collie; Australian Shepherd;
  Berner Sennenhund; Deutsche Dogge; Husky; Bulldogge; Französische Bulldogge; Dalmatiner; Bernhardiner; Jack Russell Terrier; Yorkshire Terrier;
  Malteser; Boxer-Hund; Mops; Neufundländer; Corgi; Windhund; Cockerspaniel; Collie; Schnauzer; Shiba Inu; Zwergspitz; Labradoodle; Straßenhund; Welpe;
  Blindenhund; Wachhund; Schlittenhund; Lassie; Hachikō; Laika; Hundehütte; Hundeleine; Maulkorb; Hundekotbeutel; Hundeschule; Stöckchen holen;
  Pfötchen geben; Fressnapf-Schüssel; Kauknochen; Quietschespielzeug; Hundefrisör; Leinenpflicht; Perserkatze; Siamkatze; Maine Coon; Nacktkatze;
  Britisch Kurzhaar; Hauskatze; Straßenkater; Kätzchen; Kratzbaum; Katzenklo; Katzenklappe; Wollknäuel; Grumpy Cat; Neun Leben; Pony; Shetlandpony;
  Haflinger; Lipizzaner; Friese; Araber-Pferd; Mustang; Schimmel als Pferd; Rappe; Fohlen; Hengst; Kaltblut; Sattel; Steigbügel; Reithelm; Pferdeäpfel;
  Pferdeflüsterer; Hobby Horsing; Voltigieren; Galopp; Trab; Wendy; Ostwind; Black Beauty; Kleiner Onkel`),
  'Vögel': list(`
  Amsel; Rotkehlchen; Spatz; Kohlmeise; Blaumeise; Nachtigall; Eichelhäher; Elster; Krähe; Rabe; Kuckuck; Schwalbe; Zaunkönig; Buchfink; Star; Lerche;
  Dohle; Buntspecht; Schleiereule; Falke; Bussard; Habicht; Weißkopfseeadler; Geier; Kondor; Fasan; Rebhuhn; Wachtel; Wellensittich; Kanarienvogel;
  Kakadu; Papagei; Ara; Kolibri; Tukan; Flamingo; Kranich; Graureiher; Schwan; Gans; Nilgans; Stockente; Kormoran; Albatros; Pinguin; Kaiserpinguin;
  Kiwi-Vogel; Emu; Pfau; Hahn; Küken; Dodo; Eisvogel; Wiedehopf; Beo; Brieftaube; Lachmöwe; Aasgeier; Zugvogel; Singvogel; Paradiesvogel; Vogelschwarm;
  Vogelkäfig; Meisenknödel; Straußenei; Gefieder`),
  'Unter Wasser': list(`
  Delfin; Hai; Weißer Hai; Hammerhai; Walhai; Blauwal; Orca; Pottwal; Buckelwal; Narwal; Beluga; Seekuh; Seehund; Robbe; Seelöwe; Walross; Oktopus;
  Riesenkalmar; Qualle; Seestern; Seeigel; Seegurke; Seeanemone; Koralle; Muschel; Auster; Perlmuschel; Languste; Krabbe; Garnele; Einsiedlerkrebs;
  Clownfisch; Kugelfisch; Schwertfisch; Mondfisch; Rochen; Manta; Muräne; Zitteraal; Aal; Anglerfisch; Piranha; Fliegender Fisch; Hecht; Karpfen;
  Forelle; Lachs; Zander; Wels; Barsch; Hering; Makrele; Sardine; Thunfisch; Kabeljau; Scholle; Stör; Guppy; Koi; Neonfisch; Wasserschildkröte;
  Kaulquappe; Wasserschlange; Plankton; Seetang; Algen; Meeresgrund; Schiffswrack; Taucherglocke; Taucherbrille; Schnorchel; Sauerstoffflasche; Angel;
  Köder; Fischernetz; Boje; Korallenriff; Marianengraben; Flaschenpost; Unterwasserkamera; Aquariumpumpe; Seeungeheuer; Seemannsgarn; Ankerkette;
  Bikini Bottom`),
  'Insekten & Krabbler': list(`
  Biene; Wespe; Hornisse; Hummel; Fliege; Stubenfliege; Fruchtfliege; Mücke; Schnake; Libelle; Schmetterling; Zitronenfalter; Motte; Raupe; Kokon;
  Ameise; Ameisenkönigin; Termite; Kakerlake; Grille; Heuschrecke; Gottesanbeterin; Maikäfer; Hirschkäfer; Mistkäfer; Kartoffelkäfer; Glühwürmchen;
  Floh; Laus; Bettwanze; Zecke; Milbe; Blattlaus; Silberfischchen; Assel; Tausendfüßler; Hundertfüßer; Spinne; Vogelspinne; Kreuzspinne;
  Schwarze Witwe; Tarantel; Weberknecht; Skorpion; Regenwurm; Bandwurm; Blutegel; Nacktschnecke; Weinbergschnecke; Made; Mehlwurm; Seidenraupe;
  Eintagsfliege; Wandelndes Blatt; Lebkuchenmotte; Wespennest; Bienenkönigin; Honigwabe; Fliegenklatsche; Insektenhotel; Insektenspray; Moskitonetz`),
  'Pflanzen': list(`
  Rose; Tulpe; Sonnenblume; Narzisse; Krokus; Schneeglöckchen; Maiglöckchen; Veilchen; Vergissmeinnicht; Stiefmütterchen; Nelke; Lilie; Orchidee;
  Lavendel; Mohnblume; Kornblume; Margerite; Pusteblume; Klatschmohn; Seerose; Lotusblüte; Hortensie; Geranie; Petunie; Dahlie; Weihnachtsstern;
  Alpenveilchen; Edelweiß; Enzian; Hibiskus; Flieder; Jasmin; Efeu; Farn; Schilf; Distel; Brennnessel; Klee; Unkraut; Gras; Rollrasen; Moos; Kaktus;
  Monstera; Yucca-Palme; Gummibaum; Bonsai; Aloe Vera; Venusfliegenfalle; Bambus; Eiche; Buche; Birke; Linde; Ahorn; Kastanienbaum; Trauerweide;
  Fichte; Kiefer; Tanne; Nordmanntanne; Lärche; Zypresse; Mammutbaum; Affenbrotbaum; Olivenbaum; Kirschbaum; Apfelbaum; Kokospalme; Mangrove;
  Buchsbaum; Thujahecke; Weinrebe; Hopfen; Weizen; Gerste; Raps; Maisfeld; Baumwolle; Tabakpflanze; Hanf; Mohn; Fliegenpilz; Eichel; Tannenzapfen;
  Bucheckern; Vogelbeere; Hagebutte; Holunder; Misteln; Dornenhecke; Jahresringe; Laub; Baumkrone; Baumstumpf; Wurzel; Blütenstaub; Samenkorn;
  Blumenstrauß; Trockenblumen; Kunstblume; Balkonkasten; Gewächshaus; Komposthaufen; Blumenladen; Gänseblümchen zupfen; Tomatenpflanze; Kürbisfeld;
  Erdbeerfeld`),
  'Wetter & Landschaft': list(`
  Sonne; Mond; Sterne; Regenbogen; Gewitter; Blitz; Donner; Hagel; Schneesturm; Nebel; Tornado; Erdbeben; Lawine; Überschwemmung; Ebbe und Flut;
  Gletscher; Eisberg; Eiszapfen; Sonnenfinsternis; Sternschnuppe; Polarlicht; Planet; Schwarzes Loch; Gänseblümchen; Tannenbaum; Palme; Kastanie;
  Laubhaufen; Pfütze; Schlamm; Sand; Kieselstein; Fluss; Bach; Klippe; Oase; Vogelnest; Spinnennetz; Bienenstock; Ameisenhaufen; Frühling; Sommer;
  Herbst; Winter; Hitzewelle; Glatteis`),
  'Berufe': list(`
  Schauspieler; Influencerin; Schriftstellerin; Arzt; Zahnarzt; Tierarzt; Frauenarzt; Chirurg; Hebamme; Sanitäter; Apotheker; Physiotherapeut;
  Psychologe; Optiker; Altenpflegerin; Bestatter; Rechtsanwalt; Richterin; Staatsanwältin; Notar; Gerichtsvollzieher; Polizistin; Kommissarin; Zöllner;
  Gefängniswärter; Detektivin; Lehrerin; Schulleiter; Hausmeister; Bibliothekarin; Professor; Forscherin; Mathematiker; Chemikerin; Astronom;
  Meteorologe; Nachrichtensprecherin; Regisseurin; Kameramann; Synchronsprecher; Souffleuse; Maskenbildnerin; Stuntfrau; Komponist; Dirigentin;
  Pianist; Zirkusdirektor; Clown; Akrobatin; Löwenbändiger; Feuerschlucker; Bauchrednerin; Koch; Kellnerin; Sommelier; Konditorin; Bäcker; Metzger;
  Müller; Käser; Winzer; Bierbrauer; Barista; Eisverkäufer; Marktschreier; Bauer; Gärtnerin; Floristin; Schäfer; Tierpfleger; Jäger; Holzfäller;
  Architektin; Bauarbeiter; Kranführer; Dachdecker; Zimmermann; Fliesenleger; Schweißer; Schlosser; Schmied; Glasbläser; Töpferin; Schneiderin;
  Schuster; Juwelier; Goldschmied; Friseurin; Kosmetikerin; Model; Modedesigner; Stylistin; Hochzeitsplanerin; Eventmanager; Briefträger; Paketbote;
  Taxifahrerin; Busfahrer; Lkw-Fahrer; Pilotin; Fluglotse; Stewardess; Schaffner; Matrose; Leuchtturmwärter; Taucher; Rettungsschwimmer; Skilehrer;
  Tennislehrerin; Fahrlehrer; Schiedsrichterin; Profifußballer; Rennfahrer; Boxer; Jockey; Programmierer; Webdesignerin; Datenanalyst;
  Unternehmensberater; Buchhalterin; Sekretärin; Bankangestellter; Börsenmakler; Versicherungsvertreter; Autoverkäufer; Staubsaugervertreter;
  Kassiererin; Regaleinräumer; Ladendetektiv; Fensterputzer; Kanalarbeiter; Kammerjäger; Totengräber; Bergmann; Fließbandarbeiter; Lagerist;
  Callcenter-Agent; Produkttester; Streamerin; Podcaster; Paparazzi; Gebrauchtwagenhändler; Antiquitätenhändler; Auktionator; Priester; Nonne; Mönch;
  Rabbi; Imam; Bischof; Bürgermeisterin; Minister; Diplomatin; Dolmetscher; Bundeswehrsoldat; General; Scharfrichter; Nachtwächter; Hofmaler;
  Zahntechniker; Akustikerin; Logopädin; Tanzlehrerin; Schlüsseldienst; Pizzabote; Türsteherin; Croupier; Zauberin; Straßenkehrer;
  Weihnachtsmann-Darsteller; Lottofee; Geisterjäger; Schatzsucher; Kopfgeldjäger; Chauffeur; Kindermädchen; Au-pair; Tagesmutter; Praktikantin; Azubi;
  Beamter; Vermieter; Wedding-DJ; Feuerwehrmann; Zahnärztin; Kellner; Taxifahrer; Schiedsrichter; Busfahrerin; Zauberer; Bademeister; Postbotin;
  Türsteher; Ärztin; Krankenpfleger; Anwältin; Politiker; Bundeskanzler; Schauspielerin; Sängerin; Maler; Fotografin; Journalist; Moderatorin;
  Schriftsteller; Elektriker; Klempner; Tischlerin; Maurer; Mechaniker; Schornsteinfeger; Müllmann; Landwirt; Förster; Fischer; Kapitän; Lokführer;
  Flugbegleiterin; Reiseleiter; Verkäuferin; Kassierer; Immobilienmakler; Steuerberaterin; Bankräuber; Geheimagent; Spion; Bodyguard; Soldat; Königin;
  Papst; Pfarrer; Wahrsagerin; Tätowierer; Personal Trainer; Yogalehrerin; Fußballtrainer; Ballerina; Archäologe; Erfinder; Physikerin; Therapeutin;
  Erzieher; Dolmetscherin; Barkeeper; Imker; Uhrmacher; Stuntman`),
  'Menschentypen': list(`
  Klugscheißer; Morgenmuffel; Partylöwe; Spielverderber; Angsthase; Schnäppchenjäger; Streber; Klassenclown; Dramaqueen; Besserwisser; Geizhals;
  Langschläfer; Frühaufsteher; Couch-Potato; Muttersöhnchen; Papakind; Schlawiner; Draufgänger; Faulpelz; Quasselstrippe; Tratschtante; Hypochonder;
  Pantoffelheld; Weltverbesserer; Spießer; Hippie; Punk; Hipster; Nerd; Gamer; Fitnessfreak; Veganerin; Grillmeister; Camper; Backpacker;
  Pauschaltourist; Falschparker; Drängler; Sonntagsfahrer; Stammgast; Schwarzfahrer; Zechpreller; Heiratsschwindler; Hochstapler; Taschendieb;
  Einbrecher; Ausbrecher; Zeuge; Geisel; Doppelgänger; Einzelkind; Nesthäkchen; Trauzeuge; Brautjungfer; Braut; Bräutigam; Junggeselle; Schwiegervater;
  Patentante; Großvater; Urgroßmutter; Stiefmutter; Cousin; Babysitter; Austauschschüler; Streithähne; Frauenheld; Groupie; Superfan; Hooligan;
  Stalker; Paparazzo; Schönling; Diva; Snob; Millionär; Lottogewinner; Erbe; Rentner; Teenager; Säugling; Hundertjähriger; Nachbar mit Bohrmaschine;
  Typ mit Gitarre am Lagerfeuer; Onkel mit schlechten Witzen; Blockwart; Rampensau; Mauerblümchen; Glückspilz; Pechvogel; Chaot; Ordnungsfanatiker;
  Optimist; Pessimist; Tagträumer; Schlafwandler; Bücherwurm; Leseratte; Naschkatze; Schluckspecht; Fremdgeher; Wendehals; Schleimer; Lästermaul;
  Petze; Nudist; Wackelkandidat`),
  'Gefühle & Zustände': list(`
  Liebe; Eifersucht; Neid; Wut; Trauer; Freude; Angst; Panik; Ekel; Scham; Stolz; Langeweile; Fernweh; Sehnsucht; Vorfreude; Schadenfreude;
  Fremdschämen; Lampenfieber; Liebeskummer; Nervosität; Müdigkeit; Hunger; Durst; Appetit; Völlegefühl; Betrunken sein; Übermut; Mut; Mitleid; Reue;
  Schuldgefühl; Dankbarkeit; Hoffnung; Verzweiflung; Überraschung; Neugier; Verwirrung; Enttäuschung; Erleichterung; Einsamkeit; Geborgenheit;
  Vertrauen; Misstrauen; Hass; Zorn; Trotz; Sturheit; Ungeduld; Gelassenheit; Stress; Burnout; Entspannung; Euphorie; Nostalgie; Déjà-vu;
  Gewissensbisse; Bauchgefühl; Gehirnfrost; Muskelkrampf; Kitzeln; Juckreiz; Schwindel; Höhenangst; Platzangst; Flugangst; Spinnenangst; Prüfungsangst;
  Torschlusspanik; Midlife-Crisis; Pubertät; Schwangerschaft; Trance; Hypnose; Albtraum; Tagtraum; Tiefschlaf; Rausch; Koma; Ohnmacht; Schock;
  Glückssträhne; Pechsträhne; Selbstbewusstsein; Schüchternheit; Größenwahn; Verliebtheit; Kribbeln im Bauch; Winterdepression; Frühjahrsmüdigkeit;
  Ferienstimmung; Weltschmerz`),
  'Liebe & Dating': list(`
  Blind Date; Erster Kuss; Zungenkuss; Wangenkuss; Handkuss; Knutschfleck; Händchenhalten; Kuscheln; Löffelchenstellung; Candle-Light-Dinner;
  Liebesbrief; Rosenstrauß; Valentinstag; Pralinenschachtel; Verlobungsring; Polterabend; Junggesellenabschied; Standesamt; Trauung;
  Brautstrauß werfen; Hochzeitstanz; Flitterwochen; Hochzeitstag; Silberhochzeit; Ehevertrag; Scheidung; Seitensprung; Affäre; One-Night-Stand;
  Walk of Shame; Freundschaft Plus; Offene Beziehung; Fernbeziehung; Beziehungspause; Eheberatung; Paartherapie; Trennung; Ex-Freundin;
  Rückfall mit dem Ex; Friendzone; Anmachspruch; Augenzwinkern; Komplimente; Kosename; Schatz; Schnucki; Mausebär; Sandkastenliebe; Urlaubsflirt;
  Sommerliebe; Liebe auf den ersten Blick; Traumprinz; Heimlicher Verehrer; Nebenbuhler; Eifersuchtsszene; Pärchenabend; Partnerlook; Pärchenfoto;
  Gemeinsames Konto; Zusammenziehen; Antrag auf Knien; Schwiegereltern kennenlernen; Dessous; Kondom; Reizwäsche; Strip-Poker; Speeddating;
  Liebesschloss an der Brücke; Horoskop-Partnercheck; Bettgeflüster; Schnarchen; Decke klauen; Frühstück im Bett; Sturmfrei; Kuschelrock;
  Herzchen-Emoji; Superlike; Profilbild mit Fisch`),
  'Peinlich & Alltag': list(`
  Falscher Name; Offener Hosenstall; Spinat zwischen den Zähnen; Klopapier am Schuh; Mundgeruch; Rülpser; Pupsen im Aufzug; Bauchplatscher; Stolpern;
  Gegen eine Glastür laufen; Beim Lügen ertappt; Falsche Person umarmt; Handy klingelt im Kino; Namen vergessen; Schwiegermutter; Erstes Date;
  Ex-Freund; Korb bekommen; Klobrille; Verstopftes Klo; Nachbarn; Kassenbon; Mülltrennung; Parkplatzsuche; Strafzettel; Warteschlange; Wartezimmer;
  Zahnarztbohrer; Spritze; Brille verlegt; Schlüssel vergessen; Rauchmelder; Umzugskarton; Staub unter dem Bett; Schimmel im Brot; Leerer Kühlschrank;
  Angebranntes Essen; Wecker um sechs; Schlummertaste; Mittagsschlaf; Schlechter Haarschnitt; Kaffeefleck; Regen ohne Schirm; Kaugummi unter dem Tisch;
  Smalltalk; Familienfoto; Diät; Fitnessstudio-Vertrag; Pfandautomat; Einkaufswagenchip; Kreisverkehr; Baustellenlärm; Bluetooth-Box; Rechts vor links`),
  'Körper': list(`
  Schulter; Rücken; Wirbelsäule; Hüfte; Po; Oberschenkel; Wade; Schienbein; Ferse; Fußsohle; Großer Zeh; Achselhöhle; Handfläche; Handgelenk;
  Zeigefinger; Mittelfinger; Ringfinger; Kinn; Doppelkinn; Wange; Grübchen; Stirn; Schläfe; Augenlid; Wimpern; Pupille; Ohrläppchen; Nasenloch;
  Nasenhaare; Lippe; Zahnfleisch; Gaumen; Mandeln; Kehlkopf; Adamsapfel; Speiseröhre; Magen; Leber; Milz; Niere; Darm; Blase; Lunge; Rippe;
  Schlüsselbein; Kniescheibe; Achillessehne; Bizeps; Sixpack; Bierbauch; Rettungsring am Bauch; Speckrolle; Falten; Cellulite; Haut; Poren; Hornhaut;
  Leberfleck; Augenringe; Tränensäcke; Bart; Vollbart; Dreitagebart; Koteletten; Haarausfall; Locken; Dauerwelle; Pferdeschwanz; Dutt; Vokuhila;
  Irokese; Dreadlocks; Bobfrisur; Strähnchen; Graue Haare; Brusthaare; Beinbehaarung; Schuppen; Ohrenschmalz; Schlafsand; Spucke; Rotz; Popel; Träne;
  Blut; Gallenstein; Blutgruppe; Puls; Reflex; Milchgebiss; Zahnlücke; Goldzahn; Hohlkreuz; X-Beine; O-Beine; Plattfüße; Musikantenknochen;
  Eingeschlafener Fuß; Nabelschnur; Bauch einer Schwangeren; Nase; Ohr; Bauchnabel; Ellbogen; Knie; Kleiner Zeh; Augenbraue; Zunge; Weisheitszahn;
  Schnurrbart; Glatze; Sommersprossen; Muttermal; Gänsehaut; Pickel; Schweiß; Fingernagel; Daumen; Gehirn; Herz; Muskel; Tattoo; Piercing`),
  'Medizin & Krankheiten': list(`
  Schnupfen; Grippe; Fieber; Heuschnupfen; Halsschmerzen; Kopfschmerzen; Migräne; Bauchschmerzen; Durchfall; Verstopfung; Erbrechen; Sodbrennen;
  Blähungen; Magen-Darm; Windpocken; Masern; Mumps; Scharlach; Lungenentzündung; Mandelentzündung; Blinddarm; Beinbruch; Gips; Krücken; Rollstuhl;
  Verband; Hexenschuss; Bandscheibenvorfall; Tennisarm; Gehirnerschütterung; Blauer Fleck; Schürfwunde; Platzwunde; Narbe; Hühnerauge; Fußpilz; Warze;
  Herpes; Sonnenstich; Reisekrankheit; Lebensmittelvergiftung; Allergie; Laktoseintoleranz; Asthma; Diabetes; Bluthochdruck; Herzinfarkt; Schlaganfall;
  Karies; Wurzelbehandlung; Zahnfüllung; Gebiss; Schlaflosigkeit; Demenz; Schwerhörigkeit; Farbenblindheit; Kurzsichtigkeit; Männergrippe; Erste Hilfe;
  Stabile Seitenlage; Mund-zu-Mund-Beatmung; Blutspende; Blutdruck messen; Blutabnahme; Impfung; Corona-Test; Quarantäne; Operation; Vollnarkose;
  Kaiserschnitt; Ultraschall; Röntgenbild; Stethoskop; Rezept; Aspirin; Antibiotikum; Vitamin C; Nasenspray; Zäpfchen; Einlauf; Akupunktur;
  Homöopathie; Massage; Physiotherapie; Schönheitsoperation; Botox; Haartransplantation; Hausarzt; Notaufnahme; Krankenkasse; Hausmittel; Zeckenbiss;
  Schlangenbiss; Kopfläuse; Sehtest; Viagra; Placebo`),
  'Krimi & Verbrechen': list(`
  Bankraub; Geldtransporter; Tresorknacker; Fluchtauto; Lösegeld; Entführung; Erpresserbrief; Mordwaffe; Fingerabdruck; DNA-Spur; Kreideumriss;
  Absperrband; Kommissar; Detektiv; Privatdetektiv; Verdächtiger; Alibi; Geständnis; Verhör; Polizeihund; Handschellen; Gefängnis; Gefängniszelle;
  Ausbruchstunnel; Elektronische Fußfessel; Phantombild; Steckbrief; Kopfgeld; Mafia; Drogendealer; Schmuggler; Geldwäsche; Falschgeld; Kunstraub;
  Juwelendieb; Ladendiebstahl; Handtaschenraub; Enkeltrick; Phishing; Steuerhinterziehung; Schwarzarbeit; Versicherungsbetrug; Bestechung; Meineid;
  Zeugenschutz; Kronzeuge; Staatsanwalt; Verteidiger; Schöffe; Urteil; Bewährung; Lebenslänglich; Freispruch; Serienmörder; Giftmord; Butler; Skimaske;
  Brechstange; Pistole; Schalldämpfer; Kugelsichere Weste; Pfefferspray; Blaulicht; Verfolgungsjagd; Razzia; Undercover; Wanze; Geheimversteck;
  Schatzkarte; Tatverdacht; Leichenhalle; Gerichtsmedizin; Obduktion; Testament; Whodunit; Überfall; Knast; Kaution; Schlafmittel; Voodoo-Puppe`),
  'Silvester & Party': list(`
  Feuerwerk; Bleigießen; Konfetti; Mitternachtskuss; Wunderkerze; Luftschlange; Gute Vorsätze; Kater; Discokugel; Glückskeks; Partyhut; Böller;
  Playlist; Taxi nach Hause; Hausparty; Kleeblatt; Marzipanschwein; Dresscode; Buffet; Bowle; Nachbar beschwert sich; Raclette-Abend; DJ-Pult;
  Tanzfläche; Shot; Cocktailschirmchen; Strohhalm; Eiswürfelform; Bierkasten; Dosenbier; Aperol Spritz; Alkoholfreies Bier; Pizza um drei Uhr; Kotzen;
  Filmriss; Kopfschmerztablette; Heimweg; Afterparty; Vorglühen; Mottoparty; Kostüm; Fotobox; Gästeliste; Gastgeber; Geschenk; Luftballons; Girlande;
  Polizei; Rauchen auf dem Balkon; Schlange vor dem Klo; Erster Januar; Neujahrsspaziergang; Rakete; Knallerbse; Tischfeuerwerk; Kalender; Uhr;
  Mitternacht; Umarmung; Karaoke; Handyfotos; Peinliche Rede; Verschüttetes Getränk; Kaputtes Glas; Schuhe im Flur; Jackenberg; Schlafen auf der Couch;
  Aufräumen; Pfandflaschen; Krapfen mit Senf; Fondue; Mett-Igel; Wachsgießen`),
  'Feste & Bräuche': list(`
  Geburtstag; Kindergeburtstag feiern; Weihnachten; Heiligabend; Nikolaus; Krampus; Bescherung; Wunschzettel; Christbaumkugel; Adventskranz; Krippe;
  Weihnachtsgans; Wichteln; Schrottwichteln; Weihnachtslied; Rudolph das Rentier; Weihnachtsstrumpf; Mistelzweig; Lametta; Ostern; Ostereier suchen;
  Ostereier bemalen; Osterfeuer; Karfreitag; Pfingsten; Karneval; Rosenmontag; Weiberfastnacht; Kamelle; Büttenrede; Funkenmariechen; Aschermittwoch;
  Fastenzeit; Vatertag; Bollerwagen; Muttertag; Erster Mai; Maibaum; Tanz in den Mai; Schützenfest; Kirmes; Riesenrad; Autoscooter; Achterbahn;
  Geisterbahn; Losbude; Lebkuchenherz; Maßkrug; Halloween; Süßes oder Saures; Halloweenkürbis; Sankt Martin; Laternenumzug; Erntedank; Thanksgiving;
  Black Friday; Tag der Deutschen Einheit; Fußball-WM; Public Viewing; Autokorso; Taufe; Kommunion; Konfirmation; Jugendweihe; Einschulung; Abitur;
  Abschlussfeier; Einweihungsparty; Baby-Party; Richtfest; Straßenfest; Beerdigung; Leichenschmaus; Jubiläum; Zuckerfest; Ramadan; Chanukka; Diwali;
  Chinesisches Neujahr; Tag der Toten; Aprilscherz; Freitag der 13.; Zuckertüte; Hochzeitsspiele; Hochzeit; Kranzniederlegung; Pyjamaparty;
  Gartenparty; Grillparty; Abiball-Kleid; Firmenweihnachtsfeier; Oktoberfest`),
  'Aktivitäten': list(`
  Zähne putzen; Haare waschen; Fingernägel lackieren; Schuhe zubinden; Krawatte binden; Knopf annähen; Bügeln; Fenster putzen; Boden wischen;
  Müll rausbringen; Geschirrspüler ausräumen; Kartoffeln schälen; Zwiebeln schneiden; Teig kneten; Kuchen backen; Pfannkuchen wenden; Grillen;
  Eier aufschlagen; Kaffee kochen; Bier zapfen; Sektflasche öffnen; Cocktail mixen; Spaghetti essen; Suppe schlürfen; Mit Stäbchen essen;
  Eis schlecken; Popcorn essen im Kino; Tee trinken; Aufstehen; Wecker ausschalten; Verschlafen; Frühstücken; Schlafwandeln; Träumen; Bus verpassen;
  Autofahren; Einparken; Tanken; Fahrrad flicken; Motorrad fahren; Trecker fahren; Reiten; Kutsche fahren; Rolltreppe falsch herum;
  Aufzug stecken bleiben; Fliegen; Fallschirm springen; Koffer tragen; Zelt aufbauen; Feuer machen; Holz hacken; Pilze sammeln; Angeln; Jagen;
  Kühe melken; Schafe scheren; Eier suchen; Rasen mähen; Laub harken; Unkraut jäten; Schnee schippen; Schneemann bauen; Schneeballschlacht;
  Snowboarden; Skifahren; Eishockey spielen; Fußball spielen; Elfmeter schießen; Basketball spielen; Volleyball spielen; Tischtennis spielen;
  Federball spielen; Bowling spielen; Minigolf spielen; Gewichte heben; Hula-Hoop; Handstand; Rad schlagen; Purzelbaum; Spagat; Yoga machen;
  Trampolin springen; Jonglieren; Diabolo spielen; Stelzen laufen; Einrad fahren; Skaten; Inlineskaten; Bungee-Sprung; Achterbahn fahren;
  Riesenrad fahren; Karussell fahren; Zuckerwatte essen; Auto waschen; Karaoke singen; Tango tanzen; Walzer tanzen; Breakdance tanzen; Ballett tanzen;
  Polonaise tanzen; Gitarre spielen; Geige spielen; Flöte spielen; Trompete spielen; Harfe spielen; Selfie machen; Telefonieren; Tippen;
  Nachrichten checken; Streamen; Nachrichten sprechen; Autogramme geben; Häkeln; Nähen; Basteln; Geschenke einpacken; Weihnachtsbaum schmücken;
  Ostereier färben; Kürbis schnitzen; Kerzen auspusten; Luftballon aufblasen; Seifenblasen pusten; Konfetti werfen; Anstoßen; Umarmen; Küssen;
  Händeschütteln; High Five; Winken; Verbeugen; Applaudieren; Salutieren; Beten; Heiraten; Brautstrauß fangen; Baby wiegen; Windeln wechseln;
  Baby füttern; Schaukeln; Rutschen; Sandburg bauen; Im Sand eingraben; Tauchen; Wasserski fahren; Bombe ins Wasser springen; Eincremen;
  Mücke erschlagen; Spinne fangen; Hund baden; Katze streicheln; Stöckchen werfen; Vogel füttern; Tätowieren; Haare schneiden; Bart rasieren;
  Zahn ziehen; Fieber messen; Spritze geben; Humpeln; Auf Zehenspitzen gehen; Schleichen; Kriechen; Balancieren; Einbrechen; Tresor knacken; Fliehen;
  Verhaften; Zielen und schießen; Streiten; Schmollen; Lügen; Lachen und Weinen zugleich; Erschrecken; Frieren; Schwitzen; Sich kratzen; Nase putzen;
  Popeln; Ohr reinigen; Rülpsen; Pupsen; Sich übergeben; Aufs Klo müssen; Schlange stehen; Geld zählen; Pfand wegbringen; Einkaufswagen schieben;
  Schuhe anprobieren; Umziehen; Möbel schleppen; Bild aufhängen; Wand streichen; Glühbirne wechseln; Bohren; Sägen; Hämmern; Schweißen; Beton mischen;
  Bagger fahren; Kellnern; Zaubertrick zeigen; Pantomime; Bauchreden; Witz erzählen; Rede halten; Wählen gehen; Demonstrieren; Unterschreiben;
  Vom Pferd fallen; Eine Bananenschale übersehen; Durch Schlamm waten; Regenschirm aufspannen; Gegen den Wind laufen; Mond betreten;
  Slow Motion laufen; Roboter nachmachen; Affe nachmachen; Huhn nachmachen; Elefant nachmachen; Zombie spielen; Zelten; Yoga; Tanzen; Fensterputzen;
  Bowling; Fallschirmspringen; Zähneputzen; Rasenmähen; Boxen; Babysitten; Melken; Joggen; Schwimmen; Wandern; Klettern; Radfahren;
  Schlittschuh laufen; Schlitten fahren; Surfen; Segeln; Paddeln; Tennis spielen; Golf spielen; Bogenschießen; Fechten; Liegestütze; Seiltanzen;
  Kochen; Backen; Abwaschen; Staubsaugen; Wäsche aufhängen; Reifen wechseln; Tapezieren; Bett beziehen; Blumen gießen; Gassi gehen; Kind wickeln;
  Haare föhnen; Schminken; Rasieren; Duschen; Gähnen; Niesen; Schluckauf haben; Heulen; Lachen; Flirten; Heiratsantrag machen; Schlussmachen; Zaubern;
  Meditieren; Lesen; Malen; Fotografieren; Klavier spielen; Schlagzeug spielen; Dirigieren; Luftgitarre spielen; Puzzeln; Schach spielen; Pokern;
  Schummeln; Sich verlaufen; Trampen; Fahrprüfung; Einkaufen; Online-Shopping; Selbst Möbel aufbauen; Sonnenbaden; Schnorcheln; Kissenschlacht;
  Verstecken spielen; Limbo tanzen`),
  'Kindheit & Nostalgie': list(`
  Tamagotchi; Pokémon-Karten; Diddl-Maus; Yo-Yo; Springseil; Sandkasten; Schaukel; Rutsche; Klettergerüst; Schultüte; Pausenbrot; Freundebuch;
  Poesiealbum; Panini-Album; Überraschungsei; Brausepulver; Capri-Sonne; Stopptanz; Fangen; Kasperletheater; Gute-Nacht-Geschichte;
  Die drei Fragezeichen; Löwenzahn; Klingelton; Nokia 3310; ICQ; SMS; MP3-Player; Videokassette; Diskette; Telefonzelle; Faxgerät; Arschgeweih;
  Schlaghose; Zahnspange; Zahnfee; Osterhase; Weihnachtsmann; Adventskalender; Kuscheltier; Bobbycar; Wachsmalstifte; Klassenfahrt; Kindergeburtstag`),
  'Geräusche & Laute': list(`
  Schmatzen; Schlürfen; Pfeifen; Summen; Klatschen; Fingerschnipsen; Zähneknirschen; Knöchelknacken; Husten; Räuspern; Seufzen; Kichern; Schreien;
  Flüstern; Lispeln; Jodeln; Stottern; Trommeln; Klopfen an der Tür; Klingeln; Hupen; Sirene; Martinshorn; Kirchenglocken; Tickende Uhr;
  Tropfender Wasserhahn; Klospülung; Quietschende Tür; Quietschende Kreide; Quietscheente; Feuerwehrsirene; Motorengeräusch; Babygeschrei; Hundebellen;
  Miauen; Schnurren; Wiehern; Muhen; Kikeriki; Grillenzirpen; Kuckucksruf; Löwengebrüll; Wolfsgeheul; Bienensummen; Mückensurren; Froschquaken;
  Meeresrauschen; Regen auf dem Dach; Donnergrollen; Windheulen; Knisterndes Feuer; Knirschender Schnee; Raschelndes Laub; Knallendes Popcorn;
  Sektkorken; Klirrende Gläser; Zischende Dose; Brutzelnde Pfanne; Türknallen; Applaus; Buhrufe; Torjubel; Schiedsrichterpfiff; Startschuss; Countdown;
  Trommelwirbel; Echo; Stille; Rückkopplung; Faxton; Besetztzeichen; Warteschleifenmusik; Windows-Startton; Tatort-Melodie; Eiswagen-Melodie`),
  'Redewendungen': list(`
  Den Löffel abgeben; Ins Gras beißen; Tomaten auf den Augen haben; Auf dem Schlauch stehen; Schmetterlinge im Bauch; Einen Kater haben;
  Einen Vogel haben; Die Katze im Sack kaufen; Den Teufel an die Wand malen; Jemandem auf den Keks gehen; Unter dem Pantoffel stehen;
  Um den heißen Brei reden; Jemanden auf die Palme bringen; Die Kirche im Dorf lassen; Ein Haar in der Suppe finden;
  Aus einer Mücke einen Elefanten machen; Zwei Fliegen mit einer Klappe; Perlen vor die Säue; Da liegt der Hund begraben;
  Den Nagel auf den Kopf treffen; Ein Brett vorm Kopf haben; Jemandem einen Bären aufbinden; Auf Wolke sieben schweben; Den Kopf in den Sand stecken;
  Die Flinte ins Korn werfen; Mit dem falschen Fuß aufstehen; Wie ein Elefant im Porzellanladen; Kalte Füße bekommen; Die Hosen anhaben;
  Schwein gehabt; Ins Fettnäpfchen treten; Grün hinter den Ohren; Blau machen; Rot sehen; Schwarz sehen; Das schwarze Schaf; Alles in Butter;
  Seinen Senf dazugeben; Das ist mir Wurst; Die beleidigte Leberwurst; Um die Wurst gehen; Alter Schwede; Bahnhof verstehen;
  Ich glaub, mein Schwein pfeift; Jemandem die Daumen drücken; Lange Finger machen; Zwei linke Hände haben; Auf großem Fuß leben; Hals über Kopf;
  Den Faden verlieren; Die Nase voll haben; Jemandem den Kopf verdrehen; Haare auf den Zähnen haben; Aus der Haut fahren;
  Sich ins eigene Fleisch schneiden; Ein Auge zudrücken; Die Ohren steif halten; Jemanden übers Ohr hauen; Den Gürtel enger schnallen;
  Unter vier Augen; Die Kuh vom Eis holen; Wissen, wie der Hase läuft; Den Bock zum Gärtner machen; Da lachen ja die Hühner; Mit den Wölfen heulen;
  Krokodilstränen weinen; Schlafende Hunde wecken; Die Sau rauslassen; Wie Hund und Katze; Einen Frosch im Hals haben; Das fünfte Rad am Wagen;
  Auf den Hund gekommen; Im siebten Himmel; Jemandem reinen Wein einschenken; Über den eigenen Schatten springen; Öl ins Feuer gießen;
  Jemandem das Wasser reichen; Ein Fass aufmachen; Die Suppe auslöffeln; Abwarten und Tee trinken; Nicht alle Tassen im Schrank haben;
  Einen Korb geben; Im Trüben fischen; Nägel mit Köpfen machen; Jemandem Honig um den Bart schmieren; Einen Zahn zulegen; Auf glühenden Kohlen sitzen;
  Luftschlösser bauen; Das Handtuch werfen; Am Ball bleiben; Etwas unter den Teppich kehren; Wie warme Semmeln; Mit Kanonen auf Spatzen schießen;
  Den Braten riechen; Jemandem einen Korb geben; Nur Bahnhof verstehen`),
  'Jugendwörter & Slang': list(`
  Cringe; Digga; Bro; Wild; Smash; Slay; Rizz; Sus; Sheesh; Bodenlos; Ehrenmann; Ehrenfrau; Läuft bei dir; I bims; Babo; Yolo; Swag; Smombie; Gönnung;
  Tinderjährig; Akkurat; Aura; Side Eye; Schere; Hell nah; Crush; Chillen; Abhängen; Abschädeln; Feiern gehen; Abdancen; Dissen; Flexen; Triggern;
  Spoilern; Zocken; Binge-Watching; Canceln; Fail; Epic; Boomer; Gen Z; Red Flag; Situationship; Main Character; No-Go; Must-have; FOMO; Win-win;
  Low Budget; Glow-up; Vibe; Mood; Flauschig; Knorke; Dufte; Affengeil; Fetzig; Schnieke; Krass; Alter!; Moin; Servus; Tschüssikowski; Hau rein;
  Kein Ding; Passt schon; Na logo; Aber hallo; Ach du grüne Neune; Potzblitz; Donnerwetter; Heiliger Bimbam; Papperlapapp; Schnickschnack; Kokolores;
  Firlefanz; Larifari; Techtelmechtel; Remmidemmi; Halligalli; Tohuwabohu; Kuddelmuddel; Ratzfatz; Holterdiepolter; Pillepalle; Etepetete; Plemplem;
  Balla balla; Ruckzuck; Wischiwaschi; Hokuspokus; Simsalabim; Abrakadabra`),
  'Schimpfwörter (harmlos)': list(`
  Blödmann; Dummkopf; Trottel; Depp; Vollpfosten; Knalltüte; Dödel; Pappnase; Flachzange; Hanswurst; Dumpfbacke; Schnarchnase; Trantüte; Heulsuse;
  Jammerlappen; Warmduscher; Weichei; Schattenparker; Beckenrandschwimmer; Sitzpinkler; Turnbeutelvergesser; Arschgeige; Kackbratze; Rotzlöffel;
  Lümmel; Frechdachs; Lausbub; Bengel; Schlingel; Halunke; Schurke; Gauner; Ganove; Schuft; Lump; Strolch; Taugenichts; Nichtsnutz; Quacksalber;
  Angeber; Aufschneider; Prahlhans; Großmaul; Labertasche; Plappermaul; Nervensäge; Quälgeist; Zicke; Kratzbürste; Giftzwerg; Gewitterziege;
  Schreckschraube; Dreckspatz; Schmutzfink; Schlafmütze; Tollpatsch; Schussel; Trampeltier; Bruchpilot; Banause; Kulturbanause; Hinterwäldler; Landei;
  Dorftrottel; Spinner; Knallkopf; Lappen; Lustmolch; Schmierfink; Pfeife; Null; Niete; Versager; Schnapsnase; Vogelscheuche; Zimtzicke; Möchtegern;
  Korinthenkacker; Erbsenzähler; Haarspalter; Paragrafenreiter; Prinzipienreiter; Oberlehrer`),
  'Orte': list(`
  Rathaus; Kirche; Kloster; Moschee; Synagoge; Tempel; Friedhof; Gerichtssaal; Bibliothek; Museum; Kunstgalerie; Konzerthalle; Technoclub; Irish Pub;
  Biergarten; Weinstube; Imbissbude; Dönerladen; Pizzeria; Sushi-Bar; Fast-Food-Restaurant; Kantine; Teeküche; Metzgerei; Drogerie; Buchladen;
  Blumengeschäft; Schuhgeschäft; Möbelhaus; Baumarkt; Elektromarkt; Tierhandlung; Second-Hand-Laden; Kiosk; Späti; Trödelladen; Juweliergeschäft;
  Reisebüro; Fitnessstudio; Schwimmbad; Freibad; Sauna-Landschaft; Eishalle; Skipiste; Tennisplatz; Fußballstadion; Rennbahn; Schießstand; Turnverein;
  Tanzschule; Musikschule; Jugendzentrum; Altenheim; Krankenhaus; Zahnarztpraxis; Kreißsaal; Apothekennotdienst; Tierheim; Bauernhof; Pferdestall;
  Hühnerstall; Scheune; Zoo; Streichelzoo; Botanischer Garten; Stadtpark; Spielplatz; Skatepark; Freizeitpark; Wasserpark; Kirmesplatz; Campingplatz;
  Berghütte; Strand; Steg; Hafen; Leuchtturm; Werft; Flughafen; Duty-free-Shop; Gate; Bahnhof; Bahnsteig; Schließfach; Tankstelle; Autobahnraststätte;
  Autohaus; Werkstatt; Schrottplatz; Mülldeponie; Recyclinghof; Fabrik; Lagerhalle; Bergwerk; Atomkraftwerk Tschernobyl; Staudamm; Brücke;
  Unterführung; Kanalisation; Marktplatz; Fußgängerzone; Einkaufszentrum; Hochhaus; Penthouse; Studentenwohnheim; WG; Reihenhaus; Villa;
  Schrebergartenlaube; Baumhaus; Iglu; Tipi; Hausboot; Burgruine; Geisterhaus; Labyrinth; Maislabyrinth; Aussichtsplattform; Filmstudio; Fernsehstudio;
  Tonstudio; Casino; Spielbank; Spielothek; Wettbüro; Waschsalon; Toilettenhäuschen; Dixi-Klo; Bushäuschen; Straßencafé; Dachterrasse; Rooftop-Bar;
  Hinterhof; Klassenzimmer; Lehrerzimmer; Aula; Schulhof; Direktorat; Großraumbüro; Konferenzraum; Coworking-Space; Kaserne; Botschaft;
  Bundeskanzleramt; Finanzamt; Arbeitsamt; Bürgeramt; Zulassungsstelle; Fundbüro; Kuhstall; Weinkeller; Kartoffelacker; Moor; Sumpf; Regenwald; Steppe;
  Gletscherspalte; Tropfsteinhöhle; Vulkankrater; Wattenmeer; Deich; Düne; FKK-Strand; Autokino; Freilichtbühne; Wachsfigurenkabinett;
  Achterbahn-Warteschlange; Fahrstuhl; Supermarkt; Stadion; Schule; Büro; Post; Bank; Apotheke; Bäckerei; Friseursalon; Restaurant; Kneipe;
  Weihnachtsmarkt; Flohmarkt; Zirkus; Oper; Theater; Burg; Schloss; Höhle; Wüste; Dschungel; Nordpol; Insel; Berggipfel; Wald; See; Autobahn;
  Raststätte; Parkhaus; Baustelle; Bushaltestelle; U-Bahn; Kreuzfahrtschiff; Hotel; Ferienwohnung; Umkleidekabine; Keller; Dachboden; Garage;
  Badezimmer; Küche; Garten; Balkon; Kindergarten; Universität; Gericht; Polizeiwache; Feuerwache; Eisdiele; Festival; Bowlingbahn; Aquarium; Weinberg;
  Schrebergarten; Golfplatz`),
  'Urlaub & Reisen': list(`
  Koffer packen; Handgepäck; Sicherheitskontrolle; Verspätung; Turbulenzen; Jetlag; Fensterplatz; Verlorenes Gepäck; All-inclusive-Buffet;
  Handtuch auf der Liege; Sonnenbrand; Sonnencreme; Strandkorb; Sandburg; Luftmatratze; Poolbar; Animateur; Reisegruppe; Souvenir; Kühlschrankmagnet;
  Postkarte; Reiseführer; Stadtrundfahrt; Wohnmobil; Zelt; Schlafsack; Isomatte; Lagerfeuer; Stockbrot; Mückenstich; Safari; Rucksacktour;
  Jugendherberge; Hostel; Zimmerservice; Minibar; Seekrank; Fähre; Kreuzfahrt; Mietwagen; Stau; Maut; Sprachkurs; Trinkgeld; Fremdwährung; Heimweh;
  Skihütte; Après-Ski; Lift; Wellness; Vulkan; Wasserfall; Dönerbude; Ballermann; Interrail; Roadtrip`),
  'Länder': list(`
  Deutschland; Österreich; Schweiz; Liechtenstein; Luxemburg; Belgien; Niederlande; Frankreich; Monaco; Italien; Vatikanstadt; San Marino; Malta;
  Spanien; Portugal; Andorra; England; Schottland; Wales; Irland; Island; Dänemark; Norwegen; Schweden; Finnland; Grönland; Estland; Lettland; Litauen;
  Polen; Tschechien; Slowakei; Ungarn; Slowenien; Kroatien; Bosnien und Herzegowina; Serbien; Montenegro; Kosovo; Albanien; Nordmazedonien;
  Griechenland; Bulgarien; Rumänien; Moldau; Ukraine; Belarus; Russland; Türkei; Zypern; Georgien; Armenien; Aserbaidschan; Kasachstan; Usbekistan;
  Mongolei; China; Taiwan; Japan; Nordkorea; Südkorea; Indien; Pakistan; Afghanistan; Nepal; Bhutan; Bangladesch; Sri Lanka; Malediven; Myanmar;
  Thailand; Laos; Kambodscha; Vietnam; Malaysia; Singapur; Indonesien; Philippinen; Iran; Irak; Syrien; Libanon; Israel; Jordanien; Saudi-Arabien;
  Katar; Oman; Jemen; Kuwait; Vereinigte Arabische Emirate; Ägypten; Libyen; Tunesien; Algerien; Marokko; Senegal; Ghana; Nigeria; Kamerun; Kongo;
  Äthiopien; Somalia; Kenia; Uganda; Ruanda; Tansania; Simbabwe; Namibia; Botswana; Südafrika; Madagaskar; Mauritius; Seychellen; Kap Verde; Kanada;
  USA; Mexiko; Guatemala; Costa Rica; Panama; Kuba; Jamaika; Haiti; Dominikanische Republik; Bahamas; Barbados; Kolumbien; Venezuela; Ecuador; Peru;
  Bolivien; Brasilien; Paraguay; Uruguay; Chile; Argentinien; Australien; Neuseeland; Fidschi; Samoa; Hawaii; Alaska; Texas; Kalifornien; Florida;
  Bayern; Sachsen; Schleswig-Holstein; Saarland; Hessen; Tirol; Südtirol; Toskana; Sizilien; Katalonien; Baskenland; Bretagne; Provence; Elsass;
  Lappland; Sibirien; Transsilvanien; Antarktis; DDR; Sowjetunion; Jugoslawien; Römisches Reich; Entenhausen; Schlumpfhausen; Mittelerde;
  Schlaraffenland; Absurdistan`),
  'Weltstädte': list(`
  New York; Los Angeles; San Francisco; Las Vegas; Chicago; Miami; Washington; Boston; Seattle; Hollywood; New Orleans; Toronto; Vancouver;
  Mexiko-Stadt; Havanna; Rio de Janeiro; São Paulo; Buenos Aires; Lima; London; Liverpool; Manchester; Edinburgh; Dublin; Paris; Nizza; Marseille;
  Straßburg; Cannes; Brüssel; Amsterdam; Rotterdam; Kopenhagen; Stockholm; Oslo; Bergen; Helsinki; Reykjavík; Madrid; Barcelona; Valencia; Sevilla;
  Lissabon; Porto; Rom; Mailand; Venedig; Florenz; Neapel; Pisa; Verona; Bologna; Wien; Salzburg; Graz; Innsbruck; Zürich; Genf; Basel; Bern; Prag;
  Budapest; Bratislava; Warschau; Krakau; Danzig; Belgrad; Zagreb; Dubrovnik; Sarajevo; Athen; Istanbul; Antalya; Ankara; Sofia; Bukarest; Kiew;
  Sankt Petersburg; Riga; Tallinn; Vilnius; Jerusalem; Tel Aviv; Kairo; Marrakesch; Kapstadt; Johannesburg; Nairobi; Dubai; Abu Dhabi; Doha; Mekka;
  Teheran; Bagdad; Kabul; Mumbai; Neu-Delhi; Kathmandu; Bangkok; Hanoi; Kuala Lumpur; Singapur-Stadt; Jakarta; Manila; Hongkong; Shanghai; Peking;
  Seoul; Pjöngjang; Tokio; Osaka; Kyoto; Hiroshima; Sydney; Melbourne; Brisbane; Auckland; Honolulu; Nashville; Detroit; Philadelphia; Atlanta;
  Houston; Denver; Phoenix; San Diego; Orlando; Atlantic City; Silicon Valley; Manhattan; Brooklyn; Beverly Hills; Pompeji; Tschernobyl; Timbuktu;
  Gotham City; Springfield`),
  'Deutsche Städte & Regionen': list(`
  Berlin; Hamburg; München; Köln; Frankfurt; Stuttgart; Düsseldorf; Leipzig; Dortmund; Essen; Bremen; Dresden; Hannover; Nürnberg; Duisburg; Wuppertal;
  Bielefeld; Bonn; Münster; Mannheim; Karlsruhe; Augsburg; Wiesbaden; Mönchengladbach; Gelsenkirchen; Aachen; Braunschweig; Chemnitz; Kiel; Halle;
  Magdeburg; Freiburg; Krefeld; Mainz; Lübeck; Erfurt; Oberhausen; Rostock; Kassel; Hagen; Potsdam; Saarbrücken; Hamm; Ludwigshafen; Oldenburg;
  Osnabrück; Leverkusen; Heidelberg; Solingen; Darmstadt; Herne; Regensburg; Paderborn; Ingolstadt; Offenbach; Würzburg; Fürth; Ulm; Heilbronn;
  Pforzheim; Wolfsburg; Göttingen; Bottrop; Reutlingen; Koblenz; Bremerhaven; Recklinghausen; Jena; Trier; Siegen; Hildesheim; Cottbus; Weimar;
  Schwerin; Bamberg; Bayreuth; Passau; Konstanz; Tübingen; Marburg; Gießen; Fulda; Eisenach; Wittenberg; Görlitz; Stralsund; Flensburg; Cuxhaven;
  Goslar; Rothenburg ob der Tauber; Garmisch-Partenkirchen; Baden-Baden; Buxtehude; Castrop-Rauxel; Wanne-Eickel; Wacken; Hameln; Ruhrgebiet;
  Schwarzwald; Allgäu; Harz; Eifel; Sauerland; Bayerischer Wald; Lüneburger Heide; Spreewald; Bodensee; Mosel; Ostfriesland; Franken; Schwaben; Pfalz;
  Uckermark; Mecklenburgische Seenplatte; Sächsische Schweiz; Nordsee; Ostsee; Sylt; Rügen; Usedom; Helgoland; Norderney; Borkum; Fehmarn; Chiemsee;
  Zugspitze; Loreley; Teutoburger Wald; Reeperbahn; Sankt Pauli; Kreuzberg; Prenzlauer Berg; Schwabing`),
  'Sehenswürdigkeiten': list(`
  Eiffelturm; Louvre; Triumphbogen; Notre-Dame; Moulin Rouge; Schloss Versailles; Mont-Saint-Michel; Disneyland; Freiheitsstatue;
  Empire State Building; Times Square; Central Park; Brooklyn Bridge; Golden Gate Bridge; Alcatraz; Hollywood-Schild; Walk of Fame; Mount Rushmore;
  Grand Canyon; Niagarafälle; Route 66; Yellowstone-Nationalpark; Big Ben; Tower Bridge; London Eye; Buckingham Palace; Westminster Abbey;
  Tower of London; Loch Ness; Kolosseum; Petersdom; Sixtinische Kapelle; Trevi-Brunnen; Spanische Treppe; Schiefer Turm von Pisa; Canal Grande;
  Gardasee; Vesuv; Sagrada Família; Alhambra; Ballermann 6; Akropolis; Burj Khalifa; Hagia Sophia; Blaue Moschee; Sphinx; Tal der Könige; Suezkanal;
  Tafelberg; Kilimandscharo; Serengeti; Victoriafälle; Taj Mahal; Chinesische Mauer; Verbotene Stadt; Terrakotta-Armee; Angkor Wat; Fuji;
  Mount Everest; Himalaya; Sydney Opera House; Great Barrier Reef; Ayers Rock; Machu Picchu; Christusstatue in Rio; Copacabana; Zuckerhut; Amazonas;
  Titicacasee; Galápagos-Inseln; Osterinsel; Panamakanal; Totes Meer; Klagemauer; Kaaba; Matterhorn; Mont Blanc; Stephansdom; Schloss Schönbrunn;
  Wiener Prater; Hofburg; Karlsbrücke; Prager Burg; Atomium; Manneken Pis; Kleine Meerjungfrau; Nordkap; Geirangerfjord; Legoland; Roter Platz;
  Basilius-Kathedrale; Schloss Neuschwanstein; Brandenburger Tor; Reichstagsgebäude; Berliner Fernsehturm; Checkpoint Charlie; Berliner Mauer;
  Alexanderplatz; Siegessäule; Gedächtniskirche; Kölner Dom; Hohenzollernbrücke; Hamburger Hafen; Elbphilharmonie; Speicherstadt; Miniatur Wunderland;
  Frauenkirche; Semperoper; Zwinger; Hofbräuhaus; Allianz Arena; Englischer Garten; Marienplatz; Oktoberfest-Zelt; Heidelberger Schloss; Wartburg;
  Völkerschlachtdenkmal; Ulmer Münster; Europa-Park; Phantasialand; Heide-Park; Schloss Sanssouci; Porta Nigra; Holstentor; Bremer Roland; Nürburgring;
  Wuppertaler Schwebebahn; Kreidefelsen; Königssee; Rheinfall; Eurotunnel; Plitvicer Seen; Meteora-Klöster; Santorin; Mykonos; Kreta; Rhodos; Korfu;
  Mallorca; Ibiza; Teneriffa; Fuerteventura; Gran Canaria; Lanzarote; Bali; Phuket; Sahara; Ätna; Donau; Rhein; Elbe; Nil; Mississippi; Bermuda;
  Tahiti; Bora Bora; Sankt Moritz; Ischgl; Jakobsweg; Gotthardtunnel; Brennerpass; Pyramiden`),
  'Märchen & Fantasie': list(`
  Rotkäppchen; Schneewittchen; Aschenputtel; Dornröschen; Rapunzel; Froschkönig; Hänsel und Gretel; Rumpelstilzchen; Der gestiefelte Kater; Frau Holle;
  Bremer Stadtmusikanten; Drache; Einhorn; Hexe; Vampir; Werwolf; Zombie; Mumie; Gespenst; Skelett; Meerjungfrau; Riese; Zwerg; Elfe;
  Troll unter der Brücke; Kobold; Fee; Flaschengeist; Teufel; Engel; Frankenstein; Dracula; Außerirdischer; Roboter; Zeitmaschine; Fliegender Teppich;
  Zauberstab; Kristallkugel; Schatztruhe; Ritter; Prinzessin; Pirat; Ninja; Ungeheuer von Loch Ness; Osterinsel-Figur`),
  'Aberglaube & Magie': list(`
  Schwarze Katze; Vierblättriges Kleeblatt; Hufeisen; Zerbrochener Spiegel; Unter der Leiter durchgehen; Auf Holz klopfen; Glückscent; Glücksbringer;
  Pechmarie; Hasenpfote; Salz über die Schulter; Dreimal spucken; Regenschirm im Haus öffnen; Wunsch beim Kerzenauspusten; Wunschbrunnen; Wünschelrute;
  Pendel; Tarotkarten; Handlesen; Kaffeesatzlesen; Glaskugel; Hellseherin; Traumdeutung; Gläserrücken; Ouija-Brett; Geisterstunde; Poltergeist;
  Spukschloss; Fluch; Zaubertrank; Hexenbesen; Hexenkessel; Zauberspruch; Zauberkugel; Zauberhut; Kaninchen aus dem Hut; Kartentrick;
  Zersägte Jungfrau; Entfesselungskünstler; Bauchredner; Illusion; Vampirzahn; Knoblauch gegen Vampire; Silberkugel; Weihwasser; Exorzismus; Amulett;
  Traumfänger; Heilstein; Schutzengel; Karma; Wiedergeburt; Schicksal; Zwölf; Dreizehn; Glückszahl; Sternzeichen Skorpion; Sternzeichen Löwe;
  Sternzeichen Fische; Bermudadreieck; Atlantis; Kornkreise; Bigfoot; Stonehenge; Verschwörungstheorie; Flache Erde; Chemtrails; Jungbrunnen;
  Stein der Weisen; Heiliger Gral; Einhornstaub; Siebenmeilenstiefel; Tarnkappe; Goldesel; Wunderlampe; Spieglein an der Wand`),
  'Weltall & Zukunft': list(`
  Erde; Mars; Venus; Merkur; Jupiter; Saturn; Uranus; Neptun; Pluto; Milchstraße; Komet; Asteroid; Meteorit; Supernova; Urknall; Lichtjahr;
  Schwerkraft; Schwerelosigkeit; Astronaut; Astronautin; Raumanzug; Mondlandung; Mondfinsternis; Mondbasis; Raumstation; Rakete ins All;
  Weltraumschrott; Weltraumtourist; NASA; SpaceX; UFO; Marsmännchen; Entführung durch Aliens; Area 51; Laserschwert; Beamen; Hologramm; Klon; Cyborg;
  Hoverboard; Fliegendes Auto; Unsichtbarkeitsumhang; Gedankenlesen; Teleportation; Paralleluniversum; Simulation; Weltuntergang; Apokalypse;
  Zombieapokalypse; Bunker; Roboterhund; Haushaltsroboter; Selbstfahrendes Auto; Künstliches Fleisch; Implantat; Unsterblichkeit; Eingefroren werden;
  Lichtgeschwindigkeit; Wurmloch; Sternbild; Großer Wagen; Horoskop; Sternzeichen; Planetarium; Sternwarte; Vollmond; Halbmond; Tag und Nacht;
  Schaltjahr; Zeitumstellung; Globus; Äquator; Südpol; Ozonloch; Klimawandel; Meteoritenschauer; Außerirdische Sprache`),
  'Mythen & Götter': list(`
  Zeus; Hera; Poseidon; Hades; Athene; Apollo; Artemis; Ares; Aphrodite; Hermes als Gott; Dionysos; Amor; Herkules; Achilles; Odysseus; Medusa;
  Minotaurus; Zyklop; Sirenen; Zerberus; Hydra; Pegasus; Zentaur; Ikarus; Atlas; Prometheus; Sisyphos; Narziss; Ödipus; Midas; Orakel von Delphi;
  Olymp; Odin; Freya; Walhalla; Walküre; Fenriswolf; Ragnarök; Yggdrasil; Thors Hammer; Siegfried der Drachentöter; Nibelungenschatz; Anubis; Ra;
  Isis und Osiris; Horus; Shiva; Ganesha; Phönix; Greif; Basilisk; Chimäre; Kraken; Leviathan; Golem; Troll; Yeti; Chupacabra; Wolpertinger; Banshee;
  Dschinn; Dämon; Luzifer; Erzengel Gabriel; Satan; Baba Jaga; König Artus; Merlin; Excalibur; Lancelot; Avalon; El Dorado; Rübezahl; Lorelei;
  Rattenfänger von Hameln; Fliegender Holländer; Arche Noah; Turm zu Babel; David und Goliath; Zehn Gebote; Garten Eden; Sintflut;
  Brennender Dornbusch; Letztes Abendmahl; Sieben Weltwunder; Koloss von Rhodos; Hängende Gärten; Fliegendes Spaghettimonster`),
  'Filme': list(`
  Harry Potter; Interstellar; Dune; Once Upon a Time in Hollywood; Der Pate; Titanic; Inglourious Basterds; Oppenheimer; Fast & Furious; X-Men;
  Suicide Squad; Spiel mir das Lied vom Tod; Matrix; James Bond; Fluch der Karibik; Star Wars; Forrest Gump; Avatar; Pulp Fiction; Top Gun; Gladiator;
  Der Herr der Ringe; Der Hobbit; Tenet; The Revenant; Die Verurteilten; Deadpool; Schindlers Liste; Mission: Impossible; Django Unchained;
  The Green Mile; Jurassic Park; Drei Haselnüsse für Aschenbrödel; Guardians of the Galaxy; John Wick; Alien; Predator; Dunkirk; Joker; Inception;
  Kingsman; Bohemian Rhapsody; Fack ju Göhte; Kevin – Allein zu Haus; Shutter Island; The Dark Knight; Knives Out; Dirty Dancing; Blade Runner;
  Parasite; Maze Runner; Es; Ein ganzes halbes Jahr; Fifty Shades of Grey; Der Soldat James Ryan; Halloween – Die Nacht des Grauens; Troja;
  Der Untergang; Cast Away; Barbie; The Wolf of Wall Street; Charlie und die Schokoladenfabrik; Mad Max; Die Tribute von Panem; Das perfekte Geheimnis;
  Sakrileg; Das Schweigen der Lämmer; Tatsächlich Liebe; Ghostbusters; Gone Girl; Die Welle; Schöne Bescherung; Stirb langsam; Im Westen nichts Neues;
  Ziemlich beste Freunde; La La Land; Indiana Jones; Jumanji; Pearl Harbor; Star Trek; Vom Winde verweht; Independence Day; Get Out; Wonder Woman;
  Terminator; Sissi; Toni Erdmann; Die Feuerzangenbowle; Der mit dem Wolf tanzt; Wicked; Der Name der Rose; Transformers; Das Leben des Brian;
  Die nackte Kanone; Ben Hur; Das Parfum; Der Schuh des Manitu; Das Kanu des Manitu; Systemsprenger; Liebe braucht keine Ferien; Er ist wieder da;
  Shining; Die unendliche Geschichte; Das Leben der Anderen; Blues Brothers; Lola rennt; The Sixth Sense; Der Club der toten Dichter; Der kleine Lord;
  Der Teufel trägt Prada; Zurück in die Zukunft; Pretty Woman; Greatest Showman; Wie ein einziger Tag; Life of Pi; 300; Planet der Affen; Venom;
  Prestige; Sieben; Braveheart; Mary Poppins; Scream; Der weiße Hai; Psycho; Fight Club; Das fünfte Element; The Purge; Resident Evil; Die Vögel;
  Frühstück bei Tiffany; Black Swan; Keinohrhasen; Kokowääh; Honig im Kopf; Good Bye, Lenin!; Das Boot; Die Päpstin; Der Baader Meinhof Komplex;
  Sonnenallee; Bang Boom Bang; Werner – Beinhart!; Manta, Manta; Türkisch für Anfänger; Hangover; Ted; Scary Movie; American Pie; Projekt X; Hot Shots;
  Austin Powers; Wayne's World; Dumm und Dümmer; Meine Braut, ihr Vater und ich; Kindsköpfe; Sister Act; Mrs. Doubtfire; Nachts im Museum; Die Maske;
  Bruce Allmächtig; Der Grinch; Der Polarexpress; Gremlins; Edward mit den Scherenhänden; Beetlejuice; E.T.; King Kong; Godzilla; Armageddon; Twister;
  The Day After Tomorrow; 2012; Der Exorzist; Saw; Paranormal Activity; Blair Witch Project; Chucky; Final Destination; A Quiet Place; M3GAN; Rocky;
  Rambo; Karate Kid; Footloose; Flashdance; Grease; Saturday Night Fever; Mamma Mia; High School Musical; Twilight; Notting Hill; Bridget Jones;
  10 Dinge, die ich an dir hasse; Natürlich blond; Girls Club; P.S. Ich liebe Dich; 50 erste Dates; Crazy, Stupid, Love; Casablanca; Citizen Kane;
  Der Clou; Vier Fäuste für ein Halleluja; Asterix und Obelix: Mission Kleopatra; Winnetou; Der große Diktator; Free Willy;
  Ein Schweinchen namens Babe; Beethoven – der Hund; Hachiko; Catch Me If You Can; Ocean's Eleven; Der Marsianer; Gravity; Apollo 13; The Truman Show;
  A Beautiful Mind; Kill Bill; Illuminati; Now You See Me; Wunder; Rain Man; Ich – Einfach unverbesserlich 4; Minecraft – Der Film;
  Super Mario Bros. Film; The Avengers`),
  'Serien & Shows': list(`
  Game of Thrones; Grey's Anatomy; Breaking Bad; Better Call Saul; The Big Bang Theory; Die Rosenheim-Cops; The Walking Dead; Stranger Things; Suits;
  Vikings; Navy CIS; Vampire Diaries; Prison Break; Downton Abbey; Peaky Blinders; American Horror Story; Modern Family; Two and a Half Men;
  Pretty Little Liars; Babylon Berlin; Tatort; Polizeiruf 110; Lucifer; Haus des Geldes; Dark; Supernatural; Dexter; Gute Zeiten, schlechte Zeiten;
  Unter uns; Alles was zählt; Gilmore Girls; Doctor Who; Sherlock; Gossip Girl; Riverdale; Criminal Minds; CSI: Miami; 4 Blocks; Friends; The Crown;
  Homeland; Bares für Rares; Orange Is the New Black; The Mandalorian; Black Mirror; Brooklyn Nine-Nine; Deutschland sucht den Superstar;
  Das Traumschiff; Der Bergdoktor; Berlin – Tag & Nacht; Köln 50667; Lost; Dr. House; How I Met Your Mother; Alarm für Cobra 11;
  Tote Mädchen lügen nicht; The Boys; Bridgerton; LOL: Last One Laughing; Sturm der Liebe; Rote Rosen; 2 Broke Girls; Desperate Housewives;
  The Witcher; The White Lotus; Eurovision Song Contest; Der Lehrer; The Voice of Germany; Alf; Chernobyl; Die Discounter; Inspector Barnaby;
  The Masked Singer; Sex Education; Squid Game; Wednesday; Scrubs; Die Schwarzwaldklinik; Ein Herz und eine Seele; Euphoria; Narcos; The Last of Us;
  The Office; Charité; Baywatch; Lupin; Das Damengambit; Akte X; Élite; How to Sell Drugs Online; Emily in Paris; Kitchen Impossible; Rick and Morty;
  Dallas; Der Denver-Clan; Raumschiff Enterprise; King of Queens; Magnum; Sesamstraße; Stromberg; Alle unter einem Dach; Club der roten Bänder;
  Maxton Hall; Cobra Kai; Malcolm mittendrin; Monk; Pastewka; Emergency Room; Glee; Kommissar Rex; Sex and the City; Beverly Hills, 90210;
  Die Sopranos; Eine schrecklich nette Familie; Columbo; Matlock; Mr. Bean; Peppa Wutz; Lindenstraße; Knight Rider; Das A-Team; Charmed; Buffy;
  MacGyver; House of Cards; Hannah Montana; iCarly; Drake & Josh; Zack & Cody; Die Zauberer vom Waverly Place; Mad Men; Derrick; Der Alte;
  Tatortreiniger; Notruf Hafenkante; Großstadtrevier; SOKO Leipzig; Richterin Barbara Salesch; Wer wird Millionär?; Let's Dance;
  Germany's Next Topmodel; Dschungelcamp; Der Bachelor; Die Bachelorette; Bachelor in Paradise; Love Island; Temptation Island; Are You the One?;
  Promi Big Brother; Kampf der Realitystars; Das Sommerhaus der Stars; Promis unter Palmen; Bauer sucht Frau; Schwiegertochter gesucht; Frauentausch;
  Die Geissens; Die Wollnys; Das perfekte Dinner; Shopping Queen; Zwischen Tüll und Tränen; Goodbye Deutschland; Mein Lokal, dein Lokal;
  Hartz aber herzlich; Die Höhle der Löwen; Schlag den Raab; Schlag den Star; Joko & Klaas gegen ProSieben; Wer stiehlt mir die Show?; 7 vs. Wild;
  Ninja Warrior; Takeshi's Castle; Das Supertalent; Popstars; TV total; Wetten, dass..?; Genial daneben; Verstehen Sie Spaß?; Upps! – Die Pannenshow;
  Wer weiß denn sowas?; Gefragt – Gejagt; Der Preis ist heiß; Ruck Zuck; Familien-Duell; Jeopardy!; 1, 2 oder 3; Dingsda; Zimmer frei!; Tagesschau;
  heute-show; ZDF Magazin Royale; Sportschau; Das aktuelle Sportstudio; Galileo; Aktenzeichen XY; Fernsehgarten; ZDF-Hitparade; Musikantenstadl;
  Tutti Frutti; Das Wort zum Sonntag; Dinner for One; Neujahrsansprache; Vierschanzentournee; Raus aus den Schulden; Die Super Nanny;
  Der Restauranttester; Teenager werden Mütter; X-Factor: Das Unfassbare; Circus HalliGalli; Switch reloaded; Ladykracher; Die Wochenshow;
  RTL Samstag Nacht; Kalkofes Mattscheibe; Sketch History; jerks.; Mord mit Aussicht; Hubert und Staller; Der letzte Bulle; Doctor's Diary;
  Danni Lowinski; Adam sucht Eva; Naked Attraction; First Dates; Take Me Out`),
  'Zeichentrick & Kinderfilme': list(`
  Die Simpsons; SpongeBob Schwammkopf; Die Eiskönigin; Der König der Löwen; Findet Nemo; Findet Dorie; Shrek; Zoomania; Vaiana; Encanto; WALL·E;
  Alles steht Kopf; Madagascar; Toy Story; Ice Age; Minions; Ich – Einfach unverbesserlich; Das Dschungelbuch; Bernard und Bianca; Cap und Capper;
  Aristocats; Susi und Strolch; 101 Dalmatiner; Bambi; Dumbo; Pinocchio; Aladdin; Arielle; Die Schöne und das Biest; Pocahontas – Der Film; Mulan;
  Hercules; Tarzan; Lilo & Stitch; Rapunzel – Neu verföhnt; Merida; Oben; Coco; Die Unglaublichen; Ratatouille; Cars; Die Monster AG;
  Das große Krabbeln; Drachenzähmen leicht gemacht; Kung Fu Panda; Pets; Sing; Rio; Hotel Transsilvanien; Die Croods; Der Lorax;
  Wolkig mit Aussicht auf Fleischbällchen; Lego Movie; Chicken Run; Wallace & Gromit; Shaun das Schaf; Die Schlümpfe; Tom und Jerry; Bugs Bunny;
  Tweety; Roadrunner; Micky Maus; Donald Duck; Goofy; Garfield; Snoopy; Die Familie Feuerstein; Die Jetsons; Scooby-Doo; Popeye; Der rosarote Panther;
  Asterix; Lucky Luke; Tim und Struppi; Heidi; Wickie; Biene Maja; Nils Holgersson; Captain Future; Pumuckl; Das Sandmännchen;
  Die Sendung mit der Maus; Der kleine Eisbär; Der kleine Maulwurf; Käpt'n Blaubär; Bernd das Brot; Benjamin Blümchen; Bibi Blocksberg; Bibi und Tina;
  Paw Patrol; Bluey; Peppa Pig; Feuerwehrmann Sam; Bob der Baumeister; Thomas, die kleine Lokomotive; Conni; Caillou; Dora; Teletubbies;
  Die Pinguine aus Madagascar; Phineas und Ferb; Kim Possible; Cosmo und Wanda; Hey Arnold!; Rugrats; Disneys Große Pause; Darkwing Duck; DuckTales;
  Chip und Chap; Gummibärenbande; Winnie Puuh; Family Guy; South Park; Futurama; American Dad; Pokémon; Yu-Gi-Oh!; Dragon Ball; One Piece; Naruto;
  Sailor Moon; Digimon; Detektiv Conan; Attack on Titan; Death Note; Demon Slayer; Chihiros Reise ins Zauberland; Mein Nachbar Totoro;
  KPop Demon Hunters; Miraculous; Winx Club; Barbapapa; Lars, der kleine Eisbär; Felix der Hase; Der kleine Prinz; Das kleine Gespenst;
  Räuber Hotzenplotz; Die Olchis; Die wilden Kerle; Die Wilden Hühner; Hanni und Nanni; Emil und die Detektive; Das fliegende Klassenzimmer;
  Fünf Freunde; TKKG; Ronja Räubertochter; Michel aus Lönneberga; Wir Kinder aus Bullerbü; Karlsson vom Dach; Urmel aus dem Eis; Jim Knopf; Lummerland;
  Augsburger Puppenkiste; Die Muppets; Kermit; Miss Piggy; Krümelmonster; Ernie und Bert`),
  'Figuren & Helden': list(`
  Batman; Robin; Superman; Spider-Man; Iron Man; Captain America; Thor; Hulk; Black Widow; Wolverine; Thanos; Loki; Groot; Rocket Raccoon; Ant-Man;
  Doctor Strange; Black Panther; Aquaman; The Flash; Green Lantern; Catwoman; Harley Quinn; Darth Vader; Luke Skywalker; Prinzessin Leia; Han Solo;
  Chewbacca; Yoda; Baby Yoda; R2-D2; C-3PO; Jabba the Hutt; Stormtrooper; Hermine Granger; Ron Weasley; Albus Dumbledore; Severus Snape; Hagrid;
  Lord Voldemort; Draco Malfoy; Dobby; Gandalf; Frodo; Gollum; Legolas; Sauron; Ork; Homer Simpson; Bart Simpson; Marge Simpson; Mr. Burns; Moe;
  Patrick Star; Thaddäus Tentakel; Mr. Krabs; Elsa; Olaf der Schneemann; Simba; Timon und Pumbaa; Balu; Mogli; Captain Hook; Tinkerbell; Peter Pan;
  Cruella de Vil; Maleficent; Buzz Lightyear; Woody; Lightning McQueen; Gestiefelter Kater aus Shrek; Captain Jack Sparrow; Lara Croft; Rocky Balboa;
  Robocop; Freddy Krueger; Jason Voorhees; Hannibal Lecter; Pennywise; Ghostface; Graf Dracula; Frankensteins Monster; Edward Cullen; Katniss Everdeen;
  Sherlock Holmes; Dr. Watson; Miss Marple; Hercule Poirot; Inspector Gadget; Zorro; Robin Hood; Dr. Jekyll und Mr. Hyde; Der Glöckner von Notre-Dame;
  Das Phantom der Oper; Walter White; Sheldon Cooper; Barney Stinson; Charlie Harper; Jon Schnee; Daenerys; Tyrion Lennister; Pikachu; Glurak;
  Super Mario; Luigi; Prinzessin Peach; Yoshi; Bowser; Donkey Kong; Toad; Link; Sonic; Pac-Man-Geist; Creeper; Steve aus Minecraft; Obelix; Idefix;
  Miraculix; Papa Schlumpf; Schlumpfine; Gargamel; Pippi Langstrumpf; Dagobert Duck; Daisy Duck; Tick, Trick und Track; Panzerknacker; Son-Goku;
  Pu der Bär; Paddington; Der Grüffelo; Die kleine Raupe Nimmersatt; Max und Moritz; Struwwelpeter; Biene Willi; Meister Eder; Bernd Stromberg; Ernie;
  Horst Schlämmer; Ronald McDonald; Meister Proper; Käpt'n Iglo; Der HB-Mann; Tigerente; Kinderriegel-Junge; Die Lila Kuh; Der Bärenmarke-Bär;
  Klementine; Slenderman; Momo; Die grauen Herren; Fuchur; Atréju`),
  'Hits': list(`
  Atemlos durch die Nacht; 99 Luftballons; Last Christmas; All I Want for Christmas Is You; Stille Nacht; O Tannenbaum; We Are the Champions;
  We Will Rock You; Macarena; Gangnam Style; Despacito; Thriller; Billie Jean; Beat It; Dancing Queen; Waterloo; Waka Waka; Wonderwall; Mr. Brightside;
  Schnappi; Cordula Grün; Griechischer Wein; Er gehört zu mir; Major Tom; An Tagen wie diesen; Verdammt, ich lieb dich; Hölle, Hölle, Hölle; Wahnsinn;
  Ein Bett im Kornfeld; Ich war noch niemals in New York; Aber bitte mit Sahne; Über den Wolken; Männer; Bochum; Mensch; Alles nur geklaut;
  Haus am See; Dickes B; Schwarz zu blau; Lieblingsmensch; Auf uns; 80 Millionen; Chöre; Roller; Wildberry Lillet; Layla; Der Zug hat keine Bremse;
  Bella Napoli; Johnny Däpp; Mama Laudaaa; Helikopter 117; Zehn nackte Friseusen; Schatzi, schenk mir ein Foto; Cowboy und Indianer; Viva Colonia;
  Hey Baby; Anton aus Tirol; Ein Stern, der deinen Namen trägt; Skandal im Sperrbezirk; Rock Me Amadeus; Fürstenfeld; Hulapalu; Barbie Girl;
  Blue (Da Ba Dee); Mambo No. 5; Livin' la Vida Loca; Coco Jamboo; What Is Love; Rhythm Is a Dancer; Cotton Eye Joe; Ice Ice Baby; Baby Got Back;
  Wannabe; Everybody; Baby One More Time; Toxic; Umbrella; Single Ladies; Bad Romance; Poker Face; Firework; Roar; Shake It Off; Blinding Lights;
  Shape of You; Perfect; Someone Like You; Rolling in the Deep; Hello; Uptown Funk; Happy; Get Lucky; Party Rock Anthem; Sexy and I Know It;
  Barbra Streisand; Mr. Saxobeat; Dragostea din tei; Pump It; I Gotta Feeling; Sandstorm; Seven Nation Army; Smells Like Teen Spirit;
  Nothing Else Matters; Highway to Hell; Thunderstruck; Sweet Child o' Mine; Stairway to Heaven; Hotel California; Africa; Take On Me; Sweet Dreams;
  Girls Just Want to Have Fun; Like a Virgin; Material Girl; Time After Time; Purple Rain; Careless Whisper; Wake Me Up Before You Go-Go;
  The Final Countdown; Eye of the Tiger; Livin' on a Prayer; Summer of 69; Born to Be Wild; Ring of Fire; Country Roads; Sweet Caroline; Hey Jude;
  Yellow Submarine; Let It Be; Yesterday; Imagine; Satisfaction; Time of My Life; I Will Survive; YMCA; Stayin' Alive; Daddy Cool; Moskau;
  Cheri Cheri Lady; You're My Heart, You're My Soul; Wind of Change; Lemon Tree; Bella ciao; Wellerman; Jerusalema; Old Town Road; Dance Monkey;
  Bad Guy; Flowers; Barbaras Rhabarberbar; Gata Only; APT.; Wackelkontakt; Pedro; L'amour toujours; Heal the World; Earth Song; My Heart Will Go On;
  I Will Always Love You; Let It Go; Hakuna Matata; Probier's mal mit Gemütlichkeit; Alle meine Entchen; Hänschen klein; Der Mond ist aufgegangen;
  Bruder Jakob; Backe, backe Kuchen; Die Affen rasen durch den Wald; Drei Chinesen mit dem Kontrabass; Das Fliegerlied; Ententanz; Aramsamsam;
  In der Weihnachtsbäckerei; O du fröhliche; Jingle Bells; Kling, Glöckchen; Feliz Navidad; Happy Birthday; Hoch soll er leben;
  Zum Geburtstag viel Glück; Ein Prosit der Gemütlichkeit; Deutsche Nationalhymne; Marmor, Stein und Eisen bricht; Rote Lippen soll man küssen; Ti Amo;
  1000 und 1 Nacht; Sternenhimmel; Da Da Da; Westerland; Schrei nach Liebe; Zu spät; Männer sind Schweine; Du hast; MfG; Die da!?; Jein;
  Nordisch by Nature; Supergeil; Remmidemmi (Yippie Yippie Yeah); Leider geil; Bungalow; Ohne mein Team; Kein Schwein ruft mich an`),
  'Bands': list(`
  The Beatles; AC/DC; Rammstein; Queen; ABBA; The Kelly Family; The Rolling Stones; Metallica; Pink Floyd; Linkin Park; Tokio Hotel; Die Ärzte;
  Die Toten Hosen; BTS; Böhse Onkelz; Iron Maiden; Depeche Mode; AnnenMayKantereit; Bee Gees; Led Zeppelin; Red Hot Chili Peppers; Coldplay;
  Backstreet Boys; Nirvana; The Doors; Die Fantastischen Vier; Scorpions; U2; Boney M.; Unheilig; No Angels; Guns N' Roses; Kiss; Black Sabbath;
  Slipknot; System of a Down; ZZ Top; Spice Girls; Sex Pistols; Oasis; Scooter; One Direction; Roxette; Blackpink; Foo Fighters; Take That; Måneskin;
  Bon Jovi; Green Day; The Prodigy; Kraftwerk; The Beach Boys; K.I.Z; Blink-182; Electric Callboy; Modern Talking; Limp Bizkit; Aerosmith;
  Pet Shop Boys; The Jackson Five; Daft Punk; Deichkind; Gorillaz; The Black Eyed Peas; Wir sind Helden; a-ha; The BossHoss; Imagine Dragons;
  Dschinghis Khan; The Pussycat Dolls; Wham!; Kraftklub; The Killers; Höhner; Nickelback; Bläck Fööss; Maroon 5; Destiny's Child; NSYNC; Bro'Sis;
  Monrose; Silbermond; Juli; Revolverheld; Söhne Mannheims; Seeed; Culcha Candela; Beatsteaks; Sportfreunde Stiller; Die Atzen; Santiano;
  Feine Sahne Fischfilet; Kasalla; Brings; Querbeat; Tocotronic; Fettes Brot; Absolute Beginner; Fury in the Slaughterhouse; BAP; Karat; Puhdys; Trio;
  Spider Murphy Gang; Erste Allgemeine Verunsicherung; Bilderbuch; Wanda; Seiler und Speer; Vengaboys; Aqua; Eiffel 65; Los del Río; Milli Vanilli;
  Dire Straits; The Police; Genesis; Toto; Europe; Status Quo; Evanescence; Avenged Sevenfold; OneRepublic; Rednex; Lordi; Swedish House Mafia;
  Major Lazer; Jonas Brothers; Blur; Provinz; 01099; Voxxclub; Wiener Sängerknaben; Die Zipfelbuben; Wise Guys; Gipsy Kings`),
  'Instrumente & Musik': list(`
  Gitarre; E-Gitarre; Bass; Klavier; Konzertflügel; Keyboard; Geige; Bratsche; Cello; Kontrabass; Harfe; Trompete; Posaune; Tuba; Waldhorn; Alphorn;
  Vuvuzela; Saxophon; Klarinette; Oboe; Querflöte; Blockflöte; Panflöte; Triangel; Schlagzeug; Trommel; Pauke; Bongos; Xylophon; Becken; Tamburin;
  Rasseln; Kastagnetten; Glockenspiel; Kuhglocke; Gong; Orgel; Akkordeon; Mundharmonika; Dudelsack; Ukulele; Banjo; Mandoline; Zither; Leierkasten;
  Didgeridoo; Theremin; Luftgitarre; Synthesizer; Mischpult; Autotune; Beatbox; Metronom; Notenschlüssel; Notenständer; Taktstock; Plektrum;
  Stimmgabel; Orchester; Chor; Blaskapelle; Solist; Opernsänger; Tenor; Boygroup; Rapper; DJ; Straßenmusiker; Playback; Zugabe; Moshpit; Crowdsurfing;
  Headbangen; Ohrwurm; Refrain; Remix; Schallplatte; Kassette; Mixtape; Jukebox; Verstärker; Plattenvertrag; Goldene Schallplatte; Tourbus; Backstage;
  Vorband; Festivalbändchen; Techno; Schlager; Heavy Metal; Punkrock; Hip-Hop; Jazz; Blues; Reggae; Klassik; Volksmusik; Country; Dubstep; Disco;
  K-Pop; Samba; Walzer; Tango; Salsa; Flamenco; Ballett; Breakdance; Stepptanz; Polonaise; Discofox; Line Dance; Limbo; Twerken; Pogo; Bauchtanz;
  Polka; Rock 'n' Roll; Cha-Cha-Cha; Schuhplattler; Cancan; Hula; Moonwalk; Floss Dance; Roboter-Tanz; Harlem Shake; Jumpstyle; Tanzkurs`),
  'Videospiele': list(`
  Minecraft; Fortnite; GTA; Tetris; Roblox; Pac-Man; League of Legends; World of Warcraft; Red Dead Redemption; Cyberpunk 2077; Among Us; Brawl Stars;
  Skyrim; Pokémon Go; Elden Ring; Half-Life; Hogwarts Legacy; PUBG; Super Mario Bros.; Mario Kart; Super Smash Bros.; Animal Crossing; Splatoon;
  Donkey Kong Country; Mario Party; Zelda; Assassin's Creed; Pong; God of War; Counter-Strike; Die Sims; Stardew Valley; Valorant; Doom; Portal;
  Euro Truck Simulator; Landwirtschafts-Simulator; Need for Speed; Call of Duty; Battlefield; Far Cry; Final Fantasy; Overwatch; Clash of Clans;
  Clash Royale; Candy Crush; Angry Birds; Flappy Bird; Subway Surfers; Fruit Ninja; Temple Run; Doodle Jump; Plants vs. Zombies; Cut the Rope; Snake;
  Moorhuhn; Solitär; Minesweeper; FIFA; NBA 2K; Rocket League; Fall Guys; Stumble Guys; Gran Turismo; Tekken; Street Fighter; Mortal Kombat;
  Tomb Raider; Crash Bandicoot; Spyro; Guitar Hero; SingStar; Just Dance; Wii Sports; Wii Fit; Ring Fit; Dr. Kawashimas Gehirnjogging; Nintendogs;
  Tamagotchi-Spiel; Anno 1800; Age of Empires; Civilization; SimCity; RollerCoaster Tycoon; Stronghold; Die Siedler; Gothic; Diablo; StarCraft; Dota;
  Hearthstone; Farmville; Habbo Hotel; Club Penguin; Wordle; Quizduell; GeoGuessr; Metin2; Unreal Tournament; Lemmings; Monkey Island; Space Invaders;
  Asteroids; Goat Simulator; Papers, Please; It Takes Two; Phasmophobia; Dead by Daylight; Rust; Ark; Terraria; Detroit: Become Human; Baldur's Gate;
  PlayStation; Xbox; Nintendo Switch; Game Boy; Nintendo DS; Gamecube; Nintendo 64; Commodore 64; Atari; Sega Mega Drive; Steam; Twitch-Stream;
  Controller; Gaming-Stuhl; LAN-Party; Endgegner; Extraleben; Cheatcode; Speedrun; Lag; Noob; Rage Quit; Savegame; Game Over; Ladebildschirm; Lootbox;
  Skin; Spielhalle; Flipperautomat; Greifautomat; Tanzmatte`),
  'Spiele & Spielzeug': list(`
  Monopoly; Mensch ärgere dich nicht; Uno; Skat; Doppelkopf; Schafkopf; Poker; Mau-Mau; Rommé; Canasta; Black Jack; Roulette; Bridge; Patience;
  Quartett; Schwarzer Peter; Elfer raus!; Phase 10; Skip-Bo; Wizard; Schach; Dame; Mühle; Backgammon; Halma; Go; Reversi; Memory; Jenga; Tabu;
  Activity; Risiko; Siedler von Catan; Carcassonne; Zug um Zug; Dominion; Kniffel; Qwixx; Scrabble; Rummikub; Cluedo; Scotland Yard; Trivial Pursuit;
  Codenames; Exploding Kittens; Cards Against Humanity; Kampf gegen das Spießertum; Halt mal kurz; Looping Louie; Kakerlakenpoker;
  Heckmeck am Bratwurmeck; Das verrückte Labyrinth; Spiel des Lebens; Therapy; Malefiz; Spitz pass auf!; Hugo das Schlossgespenst; Lotti Karotti;
  Doktor Bibber; Hippo Flipp; Vier gewinnt; Schiffe versenken; Tic-Tac-Toe; Galgenmännchen; Stadt, Land, Fluss; Käsekästchen; Montagsmaler; Werwölfe;
  Stille Post; Ich packe meinen Koffer; Ich sehe was, was du nicht siehst; Wahrheit oder Pflicht; Schere, Stein, Papier; Schnick Schnack Schnuck;
  Reise nach Jerusalem; Blinde Kuh; Räuber und Gendarm; Völkerball; Himmel und Hölle; Gummitwist; Seilspringen; Sackhüpfen; Tauziehen; Eierlaufen;
  Dosenwerfen; Topfschlagen; Schnitzeljagd; Mikado; Domino; Murmeln; Tischkicker; Billard; Dart; Boule; Kubb; Crossboccia; Federball; Frisbee;
  Drachen steigen lassen; Bumerang; Jo-Jo; Kreisel; Zauberwürfel; Puzzle; Sudoku; Kreuzworträtsel; Rubbellos; Lotto; Bingo; Tombola; Glücksrad;
  Einarmiger Bandit; Lego; Playmobil; Duplo-Steine; Holzeisenbahn; Modelleisenbahn; Carrera-Bahn; Matchbox-Auto; Ferngesteuertes Auto; Kaufladen;
  Puppenhaus; Barbie-Puppe; Teddybär; Matrjoschka; Marionette; Kasperle; Slime; Knete; Kinetischer Sand; Bügelperlen; Seifenblasen; Hüpfburg;
  Trampolin; Bällebad; Wasserpistole; Wasserbombe; Nerf Gun; Hula-Hoop-Reifen; Diabolo; Einhorn-Schwimmring; Fidget Spinner; Pop-It; Labubu; Furby;
  Beyblade; Pokémon-Karte; Diddl-Blatt; Panini-Bild; Bierpong; Flunkyball; Flaschendrehen; Trinkspiel; Kings Cup; Mäxchen; Escape Room; Krimidinner;
  Lasertag; Paintball; Geocaching; Minigolf; Lottoschein; Dungeons and Dragons`),
  'Bücher & Geschichten': list(`
  Romeo und Julia; Faust; Hamlet; Macbeth; Die Räuber; Die Leiden des jungen Werthers; Effi Briest; Die Verwandlung; Der Besuch der alten Dame;
  Die Physiker; Schachnovelle; Homo faber; Tschick; Krabat; Die drei Musketiere; Der Graf von Monte Christo; Moby Dick; Robinson Crusoe;
  Die Schatzinsel; Gullivers Reisen; Don Quijote; Oliver Twist; Tom Sawyer; Huckleberry Finn; Alice im Wunderland; Der Zauberer von Oz;
  Peter und der Wolf; Das Tagebuch der Anne Frank; Herr der Fliegen; 1984; Farm der Tiere; Der große Gatsby; Stolz und Vorurteil; Krieg und Frieden;
  Anna Karenina; Die Odyssee; Trojanisches Pferd; Das Schicksal ist ein mieser Verräter; Eragon; Tintenherz; Percy Jackson; Gregs Tagebuch;
  Die Chroniken von Narnia; Die Bibel; Der Koran; Der Duden; Das Telefonbuch; Das Guinnessbuch der Rekorde; Karl May; Der Schatz im Silbersee;
  Reise um die Erde in 80 Tagen; Oh, wie schön ist Panama; Das kleine Ich bin ich; Der Regenbogenfisch; Frederick; Wo die wilden Kerle wohnen;
  Das Sams; Die kleine Hexe; Der kleine Wassermann; Das doppelte Lottchen; Pünktchen und Anton; Die Brüder Löwenherz; Lotta aus der Krachmacherstraße;
  Groschenroman; Arztroman; Comicheft; Hörspielkassette; Lustiges Taschenbuch; Bravo; Micky-Maus-Heft; Bild-Zeitung; Der Spiegel; Playboy;
  Apotheken Umschau; Fernsehzeitung; Bestsellerliste; Buchmesse; Lesezeichen; Eselsohr; Bücherei-Ausweis; Mahngebühr; Autogrammstunde; Lesebrille;
  Gedicht; Limerick; Bauernregel; Witzebuch; Lexikon; Bedienungsanleitung`),
  'Hollywood-Stars': list(`
  Leonardo DiCaprio; Tom Cruise; Brad Pitt; Bruce Willis; Keanu Reeves; Quentin Tarantino; Sylvester Stallone; Arnold Schwarzenegger;
  Scarlett Johansson; Robin Williams; Clint Eastwood; Heath Ledger; Charlie Sheen; Tom Hanks; Bud Spencer; Terence Hill; Robert De Niro; Liam Neeson;
  Marilyn Monroe; Jennifer Lawrence; Ryan Reynolds; Emma Watson; Angelina Jolie; Nicolas Cage; Jennifer Aniston; Margot Robbie; Natalie Portman;
  Julia Roberts; Sandra Bullock; Ryan Gosling; Harrison Ford; Jason Momoa; Mila Kunis; Audrey Hepburn; Daniel Craig; Sean Connery; Bruce Lee;
  Pierce Brosnan; Roger Moore; Matt Damon; Chris Hemsworth; Ben Affleck; Denzel Washington; Will Smith; Johnny Depp; Mark Wahlberg; Zendaya;
  Jason Statham; Dwayne Johnson; Vin Diesel; Paul Walker; Keira Knightley; Tom Holland; Timothée Chalamet; Meryl Streep; Nicole Kidman; Anne Hathaway;
  Daniel Radcliffe; George Clooney; Millie Bobby Brown; Emma Stone; Kate Winslet; Al Pacino; Jackie Chan; Christian Bale; Cillian Murphy;
  Jack Nicholson; Louis de Funès; Zac Efron; Charlie Chaplin; Cameron Diaz; Matthew McConaughey; Anthony Hopkins; Sydney Sweeney; Rami Malek;
  John Travolta; Steven Spielberg; Rowan Atkinson; Megan Fox; Pedro Pascal; Adam Sandler; Chuck Norris; Kristen Stewart; Robert Pattinson;
  Macaulay Culkin; Morgan Freeman; Alfred Hitchcock; Hugh Jackman; Hugh Grant; Jim Carrey; David Hasselhoff; Samuel L. Jackson; Orlando Bloom;
  Jenna Ortega; Pamela Anderson; Uma Thurman; Bill Murray; Steve Carell; Eddie Murphy; Jack Black; Robert Downey Jr.; Christoph Waltz; Joaquin Phoenix;
  Matthew Perry; Danny DeVito; Ben Stiller; Owen Wilson; Seth Rogen; Kevin Hart; Leslie Nielsen; Sacha Baron Cohen; Christopher Nolan; James Cameron;
  Tim Burton; Steven Seagal; Jean-Claude Van Damme; James Dean; Grace Kelly; Marlene Dietrich; Romy Schneider; Patrick Swayze; Jamie Lee Curtis;
  Peter Dinklage; Emilia Clarke; Kit Harington; Gal Gadot; Halle Berry; Whoopi Goldberg; Sarah Jessica Parker; Drew Barrymore; Lindsay Lohan;
  Reese Witherspoon; Selena Gomez; Jennifer Lopez; Mr. T; Dolph Lundgren; Benedict Cumberbatch; Orson Welles; Bryan Cranston; Neil Patrick Harris;
  Ashton Kutcher; Jim Parsons; Florence Pugh; Anya Taylor-Joy; Kim Kardashian; Paris Hilton`),
  'Musikstars': list(`
  Michael Jackson; Elvis Presley; Freddie Mercury; Eminem; Lady Gaga; David Bowie; Tupac; Ariana Grande; Dua Lipa; Taylor Swift; Billie Eilish;
  Miley Cyrus; John Lennon; Paul McCartney; Ed Sheeran; Johnny Cash; Avicii; Madonna; Bob Dylan; Amy Winehouse; Bob Marley; Justin Bieber;
  Justin Timberlake; Shakira; Phil Collins; Harry Styles; Kurt Cobain; George Michael; Céline Dion; Prince; Rihanna; Britney Spears;
  Christina Aguilera; Adele; Robbie Williams; Beyoncé; Jay-Z; Mick Jagger; Bruce Springsteen; Avril Lavigne; Andrea Bocelli; Mariah Carey; Sia;
  Sabrina Carpenter; Olivia Rodrigo; Kanye West; Sting; Édith Piaf; Ozzy Osbourne; Katy Perry; Pink; Dolly Parton; Jimi Hendrix; Tina Turner;
  Whitney Houston; Cher; Elton John; Snoop Dogg; Dr. Dre; 50 Cent; Drake; Bruno Mars; Cardi B; Nicki Minaj; Lana Del Rey; The Weeknd; Post Malone;
  Travis Scott; Kendrick Lamar; Luciano Pavarotti; Frank Sinatra; Louis Armstrong; Stevie Wonder; Aretha Franklin; Janis Joplin; Lenny Kravitz; Usher;
  Pitbull; David Guetta; Calvin Harris; Skrillex; Marilyn Manson; Rod Stewart; Joe Cocker; Bryan Adams; James Blunt; Lewis Capaldi; Sam Smith;
  Shawn Mendes; Bad Bunny; Enrique Iglesias; Ricky Martin; Mozart; Beethoven; Johann Sebastian Bach; Hans Zimmer; Falco; DJ Ötzi; Conchita Wurst; Psy;
  Anastacia; Gianna Nannini; Eros Ramazzotti; Adriano Celentano; Charli XCX; Lizzo; Kylie Minogue`),
  'Deutsche Musik': list(`
  Helene Fischer; Lena Meyer-Landrut; Mark Forster; Sido; Bushido; Roland Kaiser; Dieter Bohlen; Ina Müller; Sarah Connor; Udo Lindenberg; Udo Jürgens;
  Till Lindemann; Shirin David; Vanessa Mai; Nina Chuba; Apache 207; Florian Silbereisen; Herbert Grönemeyer; Kerstin Ott; Nena; Wincent Weiss;
  Peter Maffay; Yvonne Catterfeld; Bill Kaulitz; Tom Kaulitz; Andreas Gabalier; Giovanni Zarrella; Matthias Reim; Andrea Berg; Kollegah; Nico Santos;
  Max Giesinger; Marianne Rosenberg; Katja Krasavice; Howard Carpendale; Jeanette Biedermann; Campino; Ski Aggu; Jürgen Drews; Peter Fox; Nina Hagen;
  Ben Zucker; Marius Müller-Westernhagen; Michael Wendler; Heino; DJ BoBo; Farin Urlaub; Clueso; Maite Kelly; Haftbefehl; H. P. Baxxter;
  Pietro Lombardi; Sarah Engels; Mickie Krause; Tim Toupet; Ikke Hüftgold; Mia Julia; Costa Cordalis; Rex Gildo; Rolf Zuckowski; Helge Schneider;
  Sasha; Adel Tawil; Joris; Philipp Poisel; Capital Bra; Bonez MC; Luciano; Loredana; Badmómzjay; Paula Hartmann; Alligatoah; Finch Asozial; SDP;
  Marteria; Cro; Casper; Smudo; Samy Deluxe; Jan Delay; Die Prinzen; Ayliva; Zartmann; Oimara; Robin Schulz; Felix Jaehn; Paul Kalkbrenner; Zoe Wees;
  Michelle; Beatrice Egli; Semino Rossi; Hansi Hinterseer; Die Flippers; Mireille Mathieu; Vicky Leandros; Roy Black; Drafi Deutscher; Wolfgang Petry;
  Klaus Lage; Purple Disco Machine; Milky Chance; Tream`),
  'Deutsche Promis': list(`
  Heidi Klum; Günther Jauch; Thomas Gottschalk; Stefan Raab; Jan Böhmermann; Joko Winterscheidt; Klaas Heufer-Umlauf; Barbara Schöneberger;
  Hape Kerkeling; Dieter Hallervorden; Otto Waalkes; Loriot; Markus Lanz; Oliver Pocher; Kurt Krömer; Lena Gercke; Tim Mälzer; Steffen Henssler;
  Horst Lichter; Alfons Schuhbeck; Johann Lafer; Christian Rach; Andrea Kiewel; Michelle Hunziker; Bastian Pastewka; Anke Engelke; Carolin Kebekus;
  Martina Hill; Michael Herbig; Sonja Zietlow; Daniel Hartwich; Jan Köppen; Olivia Jones; Chris Tall; Bernhard Hoëcker; Jörg Pilawa; Kai Pflaume;
  Johannes B. Kerner; Frank Elstner; Rudi Carrell; Hans-Joachim Kulenkampff; Harald Schmidt; Wigald Boning; Mario Barth; Bülent Ceylan; Atze Schröder;
  Cindy aus Marzahn; Paul Panzer; Michael Mittermeier; Felix Lobrecht; Torsten Sträter; Luke Mockridge; Ralf Schmitz; Annette Frier; Ingo Appelt;
  Dieter Nuhr; Kaya Yanar; Knossi; MontanaBlack; Gronkh; Rezo; LeFloid; Bibi; Julien Bam; Dagi Bee; Pamela Reif; Simon Desue; Trymacs; Papaplatte;
  Eligella; Daniela Katzenberger; Lucas Cordalis; Verona Pooth; Micaela Schäfer; Evelyn Burdecki; Désirée Nick; Bata Illic; Harald Glööckler;
  Bruce Darnell; Motsi Mabuse; Joachim Llambi; Jorge González; Detlef D! Soost; Sophia Thomalla; Robert Geiss; Carmen Geiss; Konny Reimann;
  Ralf Dümmel; Carsten Maschmeyer; Judith Williams; Frank Thelen; Wolfgang Grupp; Claudia Obert; Til Schweiger; Elyas M'Barek; Matthias Schweighöfer;
  Moritz Bleibtreu; Jan Josef Liefers; Axel Prahl; Christoph Maria Herbst; Karoline Herfurth; Florian David Fitz; Heinz Rühmann; Iris Berben;
  Veronica Ferres; Uschi Glas; Diane Kruger; Franka Potente; Karl Lagerfeld; Wolfgang Joop; Guido Maria Kretschmer; Peter Lustig; Peter Zwegat;
  Vera Int-Veen; Britt Hagedorn; Barbara Salesch; Alexander Hold; Judith Rakers; Jan Hofer; Ulrich Wickert; Dunja Hayali; Eckart von Hirschhausen;
  Harald Lesch; Ranga Yogeshwar; Mai Thi Nguyen-Kim; Richard David Precht; Mark Benecke; Martin Rütter; Sebastian Fitzek; Reiner Calmund;
  Hella von Sinnen; Hugo Egon Balder; Dirk Bach; Ross Antony; Riccardo Simonetti; Oliver Kalkofe; Olli Schulz; Joko und Klaas`),
  'Politik': list(`
  Angela Merkel; Donald Trump; Wladimir Putin; Ursula von der Leyen; John F. Kennedy; Sahra Wagenknecht; Annalena Baerbock; Helmut Schmidt;
  Willy Brandt; Barack Obama; Michelle Obama; Robert Habeck; Markus Söder; Martin Luther King; Olaf Scholz; Friedrich Merz; Christian Lindner;
  Joe Biden; Gerhard Schröder; Frank-Walter Steinmeier; Helmut Kohl; Konrad Adenauer; Emmanuel Macron; Jens Spahn; Wolodymyr Selenskyj;
  Karl Lauterbach; Philipp Amthor; Kim Jong-un; Boris Johnson; Nelson Mandela; Margaret Thatcher; Bill Clinton; Hillary Clinton; George W. Bush;
  Boris Pistorius; Gregor Gysi; Kamala Harris; Franz Josef Strauß; Joachim Gauck; Christian Wulff; Theodor Heuss; Hans-Dietrich Genscher;
  Guido Westerwelle; Peer Steinbrück; Michail Gorbatschow; Ronald Reagan; Fidel Castro; Che Guevara; Greta Thunberg; Luisa Neubauer; Elisabeth II.;
  König Charles; Prinz William; Prinzessin Kate; Prinz Harry; Herzogin Meghan; Lady Diana; Papst Franziskus; Papst Benedikt; Papst Johannes Paul II.;
  Papst Leo; Dalai Lama; Mutter Teresa; Bundestag; Bundesrat; Bundespräsident; Weißes Haus; Europäische Union; NATO; Vereinte Nationen; Kreml;
  Reichstag; Wahlkabine; Wahlplakat; Stimmzettel; Koalition; Opposition; Koalitionsvertrag; Misstrauensvotum; Untersuchungsausschuss; Volksentscheid;
  Demonstration; Streik; Gewerkschaft; Schuldenbremse; Mehrwertsteuer; Rundfunkbeitrag; Grundgesetz; Diplomat; Botschafter; Personenschützer;
  Staatsbesuch; Roter Teppich; Pressekonferenz; Talkshow; Lobbyist; Bürgermeister; Landrat; Brexit; Wahlkampf; Hinterbänkler; Merkel-Raute;
  Doppelwumms`),
  'Historische Personen': list(`
  Napoleon; Johann Wolfgang von Goethe; Friedrich Schiller; Albert Einstein; Otto von Bismarck; Ludwig XIV.; Julius Cäsar; Karl der Große;
  Martin Luther; Nikola Tesla; Queen Victoria; Christoph Kolumbus; Leonardo da Vinci; Winston Churchill; Maria Stuart; Sigmund Freud; Kleopatra;
  Heinrich VIII.; Alexander der Große; Karl Marx; Marie Curie; Vincent van Gogh; Ludwig II.; Marie-Antoinette; Maria Theresia; Sisi;
  Kaiser Franz Joseph; Katharina die Große; Abraham Lincoln; George Washington; Mahatma Gandhi; Friedrich Nietzsche; Immanuel Kant; Jeanne d'Arc;
  Friedrich der Große; Richard Wagner; Robert Koch; William Shakespeare; Rasputin; Rosa Luxemburg; Edgar Allan Poe; Jane Austen; Charles Dickens; Nero;
  Richard Löwenherz; Tutanchamun; Nofretete; Mata Hari; Ötzi; Marco Polo; Dschingis Khan; Attila; Störtebeker; Blackbeard; Al Capone; Jack the Ripper;
  Anne Frank; Sophie Scholl; Oskar Schindler; Neil Armstrong; Juri Gagarin; Coco Chanel; Pablo Picasso; Salvador Dalí; Frida Kahlo; Andy Warhol;
  Claude Monet; Michelangelo; Rembrandt; Albrecht Dürer; Caspar David Friedrich; Galileo Galilei; Isaac Newton; Charles Darwin; Archimedes; Pythagoras;
  Sokrates; Platon; Aristoteles; Johannes Gutenberg; Gebrüder Grimm; Hans Christian Andersen; Thomas Edison; Carl Benz; Rudolf Diesel; Gebrüder Wright;
  Graf Zeppelin; Alfred Nobel; Stephen Hawking; Robert Oppenheimer; Franz Kafka; Hermann Hesse; Thomas Mann; Erich Kästner; Astrid Lindgren;
  Michael Ende; Stephen King; J. K. Rowling; J. R. R. Tolkien; Ernest Hemingway; Agatha Christie; Banksy; Joseph Beuys; Houdini; Casanova; Don Juan;
  Baron Münchhausen; Till Eulenspiegel; Wilhelm Tell; Sitting Bull; Pocahontas; Buffalo Bill; Billy the Kid; Bonnie und Clyde; Jesse James; Spartakus;
  Hannibal; Moses; Noah; Adam und Eva; Jesus; Maria und Josef; Judas; Heilige Drei Könige; Buddha; Konfuzius; Steve Jobs; Bill Gates; Elon Musk;
  Mark Zuckerberg; Jeff Bezos; Walt Disney; Alan Turing; Kaiser Wilhelm; Alexander von Humboldt; Wilhelm Conrad Röntgen; Konrad Zuse; Ada Lovelace;
  Florence Nightingale; Amelia Earhart; Jacques Cousteau; Ludwig Erhard; Hildegard von Bingen`),
  'Sport': list(`
  Hockey; Lacrosse; Cricket; Polo; Squash; Padel; Pickleball; Snooker; Boccia; Curlingstein; Skeleton; Rodeln; Langlauf; Riesenslalom; Eisschnelllauf;
  Kitesurfen; Windsurfen; Wakeboard; Wasserski; Stand-up-Paddling; Wildwasser-Rafting; Kanufahren; Rudern; Freitauchen; Beachvolleyball; Wingsuit;
  Bungeejumping; Gleitschirmfliegen; Parkour; Bouldern; Freeclimbing; Trampolinspringen; Bodenturnen; Schwebebalken; Barren; Reck; Pauschenpferd;
  Ringe; Cheerleading; Rhythmische Sportgymnastik; Taekwondo; Kickboxen; Muay Thai; Kung-Fu; Ringen; Capoeira; MMA; Boxring; Boxhandschuhe;
  Schwarzer Gürtel; Zehnkampf; Diskuswurf; Hammerwurf; Staffellauf; 100-Meter-Lauf; Gehen als Sport; Ironman; Tour de France; Gelbes Trikot;
  Bahnradfahren; Mountainbiken; BMX; Motocross; Rallye; Boxenstopp; Seifenkistenrennen; Stierkampf; Rodeo; Hufeisenwerfen; Armdrücken; Fingerhakeln;
  Baumstammwerfen; Gummistiefelweitwurf; Wattwandern; Crossfit; Hantelbank; Kniebeugen; Burpees; Plank; Klimmzüge; Sit-ups; Pilates; Zumba; Aqua-Gym;
  Rückenschule; Nordic Walking; Pulsuhr; Proteinpulver; Personal Record; Olympisches Feuer; Olympische Ringe; Siegerehrung; Nationalhymne beim Sport;
  Doping; Startblock; Zielfoto; Auszeit; Halbzeit; Foul; Schwarzgelbe Karte; Kopfball; Fallrückzieher; Hattrick; Einwurf; Ecke; Mauer beim Freistoß;
  Torwarthandschuhe; Pfosten; Korbleger; Dunking; Dreier im Basketball; Aufschlag; Ass im Tennis; Tiebreak; Hole-in-one; Golfwagen; Caddie; Homerun;
  Touchdown; Quarterback; Super Bowl; Puck; Zamboni; Torlinie; Trikotnummer; Stadionwelle; Vereinsmeier; Turnhalle; Umkleide; Bankdrücken;
  Seitenstechen; Muskelfaserriss; Fußball; Handball; Basketball; Volleyball; Tennis; Tischtennis; Badminton; Eishockey; American Football; Baseball;
  Golf; Rugby; Wasserball; Turmspringen; Synchronschwimmen; Marathon; Hürdenlauf; Weitsprung; Hochsprung; Stabhochsprung; Kugelstoßen; Speerwurf;
  Triathlon; Formel 1; Radrennen; Biathlon; Skispringen; Snowboard; Eiskunstlauf; Curling; Bobfahren; Judo; Karate; Sumo; Wrestling; Turnen;
  Gewichtheben; Dressurreiten; Kegeln; Elfmeter; Rote Karte; Abseits; Eigentor; Verlängerung; Trikot; Pokal; Goldmedaille; Weltmeister; Muskelkater;
  Fanblock; La-Ola-Welle; Stadionwurst; Bundesjugendspiele; Seepferdchen-Abzeichen`),
  'Fußballvereine': list(`
  FC Bayern München; Borussia Dortmund; FC Schalke 04; RB Leipzig; Bayer Leverkusen; Eintracht Frankfurt; VfB Stuttgart; Werder Bremen; Hamburger SV;
  FC St. Pauli; Borussia Mönchengladbach; 1. FC Köln; Hertha BSC; Union Berlin; VfL Wolfsburg; TSG Hoffenheim; SC Freiburg; FC Augsburg; Mainz 05;
  VfL Bochum; 1. FC Heidenheim; Darmstadt 98; Arminia Bielefeld; Hannover 96; Fortuna Düsseldorf; 1. FC Nürnberg; 1. FC Kaiserslautern; Karlsruher SC;
  Holstein Kiel; Eintracht Braunschweig; Greuther Fürth; SC Paderborn; Hansa Rostock; Dynamo Dresden; 1. FC Magdeburg; Preußen Münster; 1860 München;
  MSV Duisburg; Rot-Weiss Essen; Alemannia Aachen; Energie Cottbus; Waldhof Mannheim; Carl Zeiss Jena; Lok Leipzig; SV Elversberg; Tasmania Berlin;
  Real Madrid; FC Barcelona; Atlético Madrid; FC Sevilla; Manchester City; Manchester United; FC Liverpool; FC Chelsea; FC Arsenal; Tottenham Hotspur;
  Newcastle United; Aston Villa; Leicester City; Wrexham; Celtic Glasgow; Juventus Turin; Inter Mailand; AC Mailand; SSC Neapel; AS Rom;
  Paris Saint-Germain; Olympique Marseille; Ajax Amsterdam; PSV Eindhoven; Benfica Lissabon; FC Porto; Red Bull Salzburg; Rapid Wien; FC Basel;
  Galatasaray; Fenerbahçe; Beşiktaş; Boca Juniors; Inter Miami; Deutsche Nationalmannschaft; Kreisliga C; Alte Herren; DFB; UEFA; Champions League;
  DFB-Pokal; Relegation; Abstieg; Meisterschale; Südtribüne; Vuvuzela-Konzert; Maskottchen; Hennes der Geißbock; Vereinsheim; Trikottausch;
  Elfmeterschießen; VAR; Fanschal; Stadionsprecher; Balljunge; Eckfahne; Flitzer; Bengalo; Spielerfrau; Ersatzbank; Transfermarkt; Wembley-Tor;
  Sommermärchen; Hand Gottes; 7:1 gegen Brasilien; Goleo; Kicktipp; Kreisligaschiri`),
  'Fußballstars': list(`
  Cristiano Ronaldo; Lionel Messi; Thomas Müller; Lothar Matthäus; Manuel Neuer; Zlatan Ibrahimović; Jürgen Klopp; Bastian Schweinsteiger;
  Joshua Kimmich; Robert Lewandowski; Franz Beckenbauer; Kylian Mbappé; Erling Haaland; Toni Kroos; Jamal Musiala; Florian Wirtz; Julian Nagelsmann;
  Hansi Flick; Neymar; Zinédine Zidane; Diego Maradona; Harry Kane; Michael Ballack; Antonio Rüdiger; Lukas Podolski; Mats Hummels; Miroslav Klose;
  Jérôme Boateng; Oliver Kahn; Gerd Müller; Leroy Sané; Joachim Löw; Mesut Özil; Ronaldinho; Serge Gnabry; Thomas Tuchel; David Beckham; Lamine Yamal;
  Pelé; Jürgen Klinsmann; Luka Modrić; Philipp Lahm; Mario Götze; Rudi Völler; José Mourinho; Niclas Füllkrug; Marc-André ter Stegen; Pep Guardiola;
  Mehmet Scholl; Per Mertesacker; Mario Basler; Kai Havertz; Mario Gómez; David Alaba; Arjen Robben; Franck Ribéry; Uli Hoeneß; Jude Bellingham;
  Marco Reus; Alexandra Popp; Birgit Prinz; Giulia Gwinn; Mohamed Salah; Wayne Rooney; Karim Benzema; Gianluigi Buffon; Kevin Großkreutz;
  Thorsten Legat; Giovanni Trapattoni; Otto Rehhagel; Christoph Daum; Felix Magath; Jens Lehmann; Uwe Seeler; Berti Vogts; Andreas Brehme;
  Pierluigi Collina; Mario Balotelli; Sergio Ramos; Johan Cruyff`),
  'Sportstars': list(`
  Boris Becker; Steffi Graf; Roger Federer; Rafael Nadal; Novak Djokovic; Alexander Zverev; Serena Williams; Muhammad Ali; Mike Tyson;
  Wladimir Klitschko; Vitali Klitschko; Henry Maske; Axel Schulz; Michael Schumacher; Mick Schumacher; Ralf Schumacher; Lewis Hamilton;
  Sebastian Vettel; Max Verstappen; Niki Lauda; Fernando Alonso; Nico Rosberg; Michael Jordan; LeBron James; Kobe Bryant; Dirk Nowitzki;
  Dennis Schröder; Shaquille O'Neal; Tiger Woods; Usain Bolt; Michael Phelps; Franziska van Almsick; Simone Biles; Fabian Hambüchen; Malaika Mihambo;
  Katarina Witt; Lance Armstrong; Jan Ullrich; Magdalena Neuner; Laura Dahlmeier; Felix Neureuther; Rosi Mittermaier; Lindsey Vonn; Sven Hannawald;
  Martin Schmitt; Eddie the Eagle; Shaun White; Tony Hawk; Tom Brady; Travis Kelce; Patrick Mahomes; Hulk Hogan; John Cena; The Undertaker;
  Conor McGregor; Reinhold Messner; Felix Baumgartner; Magnus Carlsen; Phil Taylor; Michael van Gerwen; Luke Littler; Robert Harting; Heike Drechsler;
  Georg Hackl; Isabell Werth; Timo Boll; Angelique Kerber; Stefan Kretzschmar; Andreas Wolff; Matthias Steiner; Regina Halmich; Jannik Sinner;
  Carlos Alcaraz; Garri Kasparow; Marcel Hirscher; Hermann Maier; Valentino Rossi; Evel Knievel`),
  'Geschichte': list(`
  Mittelalter; Steinzeit; Bronzezeit; Eiszeit; Antike; Renaissance; Barock; Goldene Zwanziger; Wirtschaftswunder; Wiedervereinigung; Mauerfall;
  Kalter Krieg; Mondlandung 1969; Französische Revolution; Guillotine; Sturm auf die Bastille; Dreißigjähriger Krieg; Kreuzzug; Hexenverbrennung; Pest;
  Pestarzt; Boston Tea Party; Amerikanischer Bürgerkrieg; Goldrausch; Wilder Westen; Industrielle Revolution; Dampfmaschine; Untergang der Titanic;
  Hindenburg-Unglück; Weltausstellung; Römischer Legionär; Gladiatorenkampf; Limes; Hermannsschlacht; Asterix' Gallien; Pharao; Hieroglyphen;
  Pyramidenbau; Seidenstraße; Wikingerschiff; Ritterturnier; Burgfräulein; Zugbrücke; Katapult; Kettenhemd; Folterkammer; Pranger; Keuschheitsgürtel;
  Hofnarr; Minnesänger; Burggraben; Leibeigener; Wappen; Hanse; Kogge; Buchdruck; Reformation; Thesen an der Kirchentür; Kaiserkrönung; Pickelhaube;
  Trümmerfrau; Rosinenbomber; Care-Paket; D-Mark; Trabi an der Grenze; Stasi; Bananen im Westen; Begrüßungsgeld; Euro-Einführung; Flower-Power;
  Woodstock; 68er; Schwarz-Weiß-Fernseher; Wählscheibentelefon; Ölkrise; Autofreier Sonntag; Wunder von Bern; Corona-Lockdown; Klopapier-Hamstern;
  Millennium-Bug; Jahr 2000; Maya-Kalender; Samurai; Geisha; Cowboy; Sheriff; Saloon; Postkutsche; Planwagen; Totempfahl; Kanonenkugel; Musketier;
  Piratenschiff; Galeere; Höhlenmalerei; Faustkeil; Urmensch; Keule`),
  'Wissen & Erfindungen': list(`
  Rad; Feuer; Schrift; Papier; Schießpulver; Telefon; Telegraf; Morsecode; Radio; Fernsehen; Kino; Computer; Internet; Penicillin; Röntgenstrahlen;
  Impfstoff; Atombombe; Dynamit; Uhrwerk; Sonnenuhr; Sanduhr; Fernrohr; Magnet; Elektrizität; Batterie; Blitzableiter; Fließband;
  Reißverschluss-Erfindung; Klettverschluss; Post-it; Büroklammer; Teebeutel; Currywurst-Erfindung; Zahnrad; Hebel; Flaschenzug; Pendeluhr;
  Schwarzes Brett; Periodensystem; Sauerstoff; Wasserstoff; Helium; Stickstoff; Kohlenstoff; Eisen; Kupfer; Silber; Gold; Platin; Quecksilber; Uran;
  Diamant; Rubin; Smaragd; Bernstein; Bergkristall; Salz; Säure; Reagenzglas; Bunsenbrenner; Laborkittel; Atom; Molekül; DNA; Zelle; Gen; Virus;
  Bakterie; Evolution; Fossil; Photosynthese; Relativitätstheorie; Satz des Pythagoras; Pi; Primzahl; Bruchrechnung; Prozentrechnung; Dreisatz;
  Unendlichkeit; Würfel; Pyramide; Kugel; Dreieck; Kreis; Parallele; Schwerpunkt; Reibung; Schallgeschwindigkeit; Magnetfeld; Kernspaltung;
  Solarenergie; Wasserkraft; Treibhauseffekt; Kontinentalplatte; Hochdruckgebiet; Milchzahn; Placebo-Effekt; Intelligenztest; Rorschachtest;
  Pawlowscher Hund; Schrödingers Katze; Murphys Gesetz; Sprichwort; Fremdwort; Zungenbrecher; Palindrom; Blindenschrift; Gebärdensprache; Latein;
  Esperanto; Klingonisch; Emoji-Sprache; Nobelpreis; Doktortitel; Mona Lisa; Der Schrei; Sternennacht; Die Seerosen von Monet;
  Das Mädchen mit dem Perlenohrgehänge; Graffiti; Selbstporträt; Stillleben; Aktzeichnen; Skulptur; Vernissage; Mosaik; Origami; Töpfern; Stricken`),
};

// Imposter-Variante: Die Gruppe bekommt das eine Wort, der Imposter das andere.
export const pairs = list(`
  Kaffee/Tee; Hund/Wolf; Pizza/Flammkuchen; Döner/Dürüm; Bier/Radler; Sekt/Champagner; Wein/Traubensaft; Cola/Fanta; Pommes/Kroketten; Burger/Sandwich;
  Pfannkuchen/Waffel; Erdbeere/Himbeere; Orange/Mandarine; Zitrone/Limette; Gurke/Zucchini; Schokolade/Nutella; Eis/Joghurt; Käsefondue/Raclette;
  Marmelade/Honig; Butter/Margarine; Ketchup/Tomatensoße; Suppe/Eintopf; Croissant/Brötchen; Popcorn/Chips; Donut/Berliner; Katze/Tiger; Pferd/Esel;
  Frosch/Kröte; Biene/Wespe; Krokodil/Alligator; Delfin/Hai; Hase/Meerschweinchen; Eule/Adler; Pinguin/Möwe; Kamel/Lama; Maus/Ratte;
  Schmetterling/Motte; Strand/Schwimmbad; Kino/Theater; Zug/Straßenbahn; Bus/Taxi; Flugzeug/Hubschrauber; Fahrrad/E-Scooter; Motorrad/Roller; Auto/Lkw;
  Schiff/U-Boot; Hotel/Jugendherberge; Zelt/Wohnmobil; Berg/Hügel; See/Meer; Fluss/Bach; Wald/Park; Schule/Universität; Krankenhaus/Arztpraxis;
  Supermarkt/Wochenmarkt; Kirche/Moschee; Burg/Schloss; Zoo/Zirkus; Museum/Galerie; Disco/Kneipe; Gitarre/Geige; Klavier/Keyboard; Trompete/Posaune;
  Fußball/Handball; Tennis/Badminton; Skifahren/Snowboarden; Joggen/Spazierengehen; Boxen/Ringen; Yoga/Pilates; Schwimmen/Tauchen; Schach/Dame;
  Poker/Skat; Dart/Bogenschießen; Bowling/Kegeln; Sofa/Sessel; Bett/Hängematte; Stuhl/Hocker; Kissen/Decke; Lampe/Kerze; Spiegel/Fenster;
  Dusche/Badewanne; Zahnbürste/Haarbürste; Shampoo/Duschgel; Handtuch/Bademantel; Messer/Schere; Gabel/Löffel; Teller/Schüssel; Glas/Tasse;
  Kühlschrank/Gefriertruhe; Backofen/Mikrowelle; Staubsauger/Besen; Hammer/Axt; Regenschirm/Regenjacke; Brille/Sonnenbrille; Mütze/Helm;
  Schal/Halskette; Handschuhe/Socken; Gürtel/Hosenträger; Turnschuhe/Hausschuhe; Jeans/Jogginghose; Rucksack/Koffer; Uhr/Wecker; Handy/Tablet;
  Fernseher/Beamer; Buch/Zeitung; Brief/Postkarte; Kugelschreiber/Bleistift; Instagram/TikTok; Netflix/YouTube; WhatsApp/SMS;
  Harry Potter/Herr der Ringe; Star Wars/Star Trek; Batman/Superman; Vampir/Zombie; Hexe/Zauberer; Pirat/Ritter; Weihnachten/Ostern;
  Silvester/Geburtstag; Hochzeit/Verlobung; Karneval/Halloween; Feuerwerk/Lagerfeuer; Konfetti/Luftschlange; Schnee/Hagel; Regen/Nebel; Sonne/Mond;
  Sommer/Frühling; Rose/Tulpe; Tannenbaum/Palme; Polizist/Detektiv; Arzt/Zahnarzt; Koch/Bäcker; Lehrer/Trainer; Pilot/Busfahrer; Sänger/Rapper;
  König/Kanzler; Oma/Tante; Baby/Kleinkind; Freund/Nachbar; Traum/Albtraum; Lachen/Grinsen; Kuss/Umarmung; Kater/Erkältung; Mittagsschlaf/Winterschlaf;
  Paris/Rom; Berlin/Hamburg; Spanien/Italien; Mallorca/Ibiza; IKEA/Baumarkt; McDonald's/Burger King; Butterbrot/Toastbrot; Brezel/Laugenstange;
  Lasagne/Auflauf; Spaghetti/Ravioli; Sushi/Frühlingsrolle; Bratwurst/Currywurst; Schnitzel/Frikadelle; Rührei/Spiegelei; Steak/Schweinebraten;
  Hähnchen/Pute; Lachs/Thunfisch; Garnele/Hummer; Reis/Couscous; Salzkartoffeln/Kartoffelpüree; Knödel/Klöße; Pesto/Kräuterbutter; Salami/Schinken;
  Leberwurst/Mettwurst; Mozzarella/Feta; Quark/Frischkäse; Milch/Hafermilch; Zucker/Süßstoff; Salz/Pfeffer; Chili/Pfeffer; Knoblauch/Zwiebel;
  Tomate/Paprika; Spinat/Grünkohl; Brokkoli/Blumenkohl; Karotte/Radieschen; Erbsen/Linsen; Apfel/Birne; Pfirsich/Aprikose; Melone/Kürbis;
  Banane/Ananas; Blaubeere/Brombeere; Kirsche/Weintraube; Rosine/Dattel; Walnuss/Haselnuss; Erdnuss/Mandel; Gummibärchen/Lakritz; Lutscher/Bonbon;
  Kaugummi/Pfefferminz; Praline/Schokoriegel; Keks/Zwieback; Lebkuchen/Spekulatius; Muffin/Cupcake; Käsekuchen/Sahnetorte; Tiramisu/Pudding;
  Zuckerwatte/Marshmallow; Softeis/Wassereis; Espresso/Cappuccino; Limo/Eistee; Mineralwasser/Leitungswasser; Saft/Smoothie; Rum/Whisky; Wodka/Gin;
  Tequila/Korn; Glühwein/Punsch; Mojito/Caipirinha; Weizenbier/Pils; Energydrink/Espresso; Löwe/Leopard; Bär/Panda; Affe/Gorilla; Elefant/Nashorn;
  Giraffe/Zebra; Känguru/Koala; Fuchs/Waschbär; Reh/Elch; Eichhörnchen/Hamster; Igel/Maulwurf; Huhn/Gans; Ente/Schwan; Taube/Krähe;
  Papagei/Kanarienvogel; Schlange/Regenwurm; Eidechse/Chamäleon; Schildkröte/Schnecke; Qualle/Tintenfisch; Seestern/Muschel; Goldfisch/Karpfen;
  Wal/Robbe; Ameise/Käfer; Mücke/Fliege; Spinne/Skorpion; Kuh/Stier; Schaf/Ziege; Dackel/Mops; Pudel/Schäferhund; Dinosaurier/Drache; Fledermaus/Eule;
  Bauernhof/Zoo; Kindergarten/Spielplatz; Bibliothek/Buchladen; Bäckerei/Konditorei; Metzgerei/Imbissbude; Apotheke/Drogerie; Post/Bank;
  Friseur/Kosmetikstudio; Fitnessstudio/Turnhalle; Sauna/Whirlpool; Campingplatz/Festival; Freizeitpark/Kirmes; Flughafen/Bahnhof;
  Tankstelle/Raststätte; Parkhaus/Garage; Keller/Dachboden; Balkon/Terrasse; Garten/Friedhof; Wüste/Strand; Dschungel/Wald; Insel/Halbinsel;
  Vulkan/Geysir; Höhle/Tunnel; Brücke/Tunnel; Leuchtturm/Windmühle; Gefängnis/Kloster; Rathaus/Gericht; Baustelle/Schrottplatz; Restaurant/Kantine;
  Café/Eisdiele; Aufzug/Rolltreppe; Hochhaus/Fernsehturm; Iglu/Zelt; Baumhaus/Gartenhaus; U-Bahn/S-Bahn; Traktor/Bagger; Krankenwagen/Feuerwehrauto;
  Kanu/Ruderboot; Yacht/Kreuzfahrtschiff; Rakete/Flugzeug; Heißluftballon/Zeppelin; Schlitten/Ski; Skateboard/Inliner; Kutsche/Rikscha;
  Ampel/Zebrastreifen; Führerschein/Personalausweis; Navi/Landkarte; Tisch/Schreibtisch; Regal/Schrank; Teppich/Fußmatte; Vorhang/Jalousie;
  Kaktus/Zimmerpflanze; Vase/Blumentopf; Kerze/Taschenlampe; Kamin/Heizung; Ventilator/Föhn; Klobürste/Zahnbürste; Klopapier/Küchenrolle;
  Taschentuch/Serviette; Seife/Shampoo; Parfüm/Deo; Lippenstift/Nagellack; Rasierer/Pinzette; Kamm/Haargummi; Wimperntusche/Eyeliner;
  Waschmaschine/Trockner; Bügeleisen/Lockenstab; Toaster/Waffeleisen; Wasserkocher/Kaffeemaschine; Mixer/Pürierstab; Pfanne/Wok; Kochtopf/Bratpfanne;
  Schneebesen/Kochlöffel; Korkenzieher/Flaschenöffner; Strohhalm/Trinkhalm aus Glas; Thermoskanne/Trinkflasche; Brotdose/Tupperdose;
  Müllsack/Einkaufstüte; Schraubenzieher/Bohrmaschine; Säge/Messer; Nagel/Schraube; Kleber/Klebeband; Tacker/Locher; Lineal/Zollstock;
  Füller/Kugelschreiber; Radiergummi/Tipp-Ex; Tafel/Whiteboard; Heft/Notizblock; Briefumschlag/Paket; Kalender/Tagebuch; Schlüssel/Türklinke;
  Schloss/Riegel; Portemonnaie/Handtasche; Kreditkarte/Bargeld; Münze/Knopf; Feuerzeug/Streichholz; Seil/Kette; Eimer/Gießkanne; Rasenmäher/Laubbläser;
  Schaufel/Harke; Leiter/Treppe; Kopfhörer/Lautsprecher; Laptop/Computer; Maus am PC/Tastatur; Kamera/Fernglas; Drohne/Modellflugzeug;
  Playstation/Nintendo; Fernbedienung/Handy; Ladekabel/Powerbank; Roboter/Cyborg; WLAN/Bluetooth; E-Mail/Fax; Selfie/Passfoto; Podcast/Hörbuch;
  Google/Wikipedia; Facebook/Instagram; Spotify/Radio; Zoom/FaceTime; Tinder/Bachelor; T-Shirt/Unterhemd; Pullover/Strickjacke; Mantel/Bademantel;
  Rock/Kleid; Bikini/Unterwäsche; Badehose/Boxershorts; Schlafanzug/Jogginganzug; Anzug/Smoking; Krawatte/Fliege; Sandalen/Flip-Flops;
  Stiefel/Gummistiefel; High Heels/Ballerinas; Cap/Cowboyhut; Ring/Armband; Ohrringe/Piercing; Tattoo/Henna; Perücke/Toupet; Bart/Schnurrbart;
  Locken/Dauerwelle; Glatze/Igelfrisur; Brautkleid/Ballkleid; Knie/Ellbogen; Hand/Fuß; Daumen/Zeh; Auge/Ohr; Nase/Mund; Bauch/Rücken; Zunge/Zahn;
  Herz/Lunge; Pickel/Mückenstich; Schnupfen/Heuschnupfen; Husten/Niesen; Pflaster/Verband; Spritze/Blutabnahme; Tablette/Hustensaft; Zahnspange/Gebiss;
  Krücken/Rollstuhl; Sonnenbrand/Rotwerden; Gähnen/Seufzen; Weinen/Schwitzen; Kopfschmerzen/Muskelkater; Handball/Wasserball; Volleyball/Basketball;
  Golf/Minigolf; Tischtennis/Tennis; Surfen/Windsurfen; Judo/Karate; Marathon/Triathlon; Reiten/Rodeo; Angeln/Jagen; Klettern/Bouldern;
  Bungeejumping/Fallschirmspringen; Trampolin/Hüpfburg; Liegestütze/Sit-ups; Ballett/Eiskunstlauf; Walzer/Tango; Elfmeter/Freistoß; Pokal/Medaille;
  Trainer/Schiedsrichter; FC Bayern/Borussia Dortmund; Messi/Ronaldo; Formel 1/Autoscooter; Bierpong/Flunkyball; Karaoke/Konzert; Uno/Mau-Mau;
  Monopoly/Mensch ärgere dich nicht; Memory/Puzzle; Lego/Playmobil; Schach/Mühle; Lotto/Rubbellos; Roulette/Poker; Verstecken/Fangen;
  Topfschlagen/Eierlaufen; Tetris/Pac-Man; Super Mario/Sonic; Minecraft/Fortnite; Pokémon/Digimon; Tamagotchi/Furby;
  Wahrheit oder Pflicht/Flaschendrehen; Schneemann/Schneeengel; Titanic/Avatar; James Bond/Mission Impossible; Shrek/Der Grinch; Findet Nemo/Arielle;
  König der Löwen/Dschungelbuch; Schneewittchen/Dornröschen; Rotkäppchen/Hänsel und Gretel; Rapunzel/Aschenputtel; Spider-Man/Iron Man; Joker/Clown;
  Dracula/Frankenstein; Die Simpsons/Family Guy; SpongeBob/Patrick; Tom und Jerry/Die Maus; Tatort/Alarm für Cobra 11; Dschungelcamp/Big Brother;
  DSDS/The Voice; Wer wird Millionär?/Schlag den Raab; Let's Dance/Germany's Next Topmodel; Friends/How I Met Your Mother; Game of Thrones/Vikings;
  Breaking Bad/Haus des Geldes; Einhorn/Pegasus; Elfe/Fee; Zwerg/Kobold; Engel/Teufel; Geist/Skelett; Werwolf/Vampir; Meerjungfrau/Nixe; Riese/Yeti;
  Ninja/Samurai; Wikinger/Pirat; Cowboy/Sheriff; Prinz/König; Clown/Pantomime; Weihnachtsmann/Nikolaus; Osterhase/Zahnfee;
  Adventskalender/Wunschzettel; Christbaumkugel/Lametta; Muttertag/Vatertag; Taufe/Einschulung; Valentinstag/Hochzeitstag;
  Polterabend/Junggesellenabschied; Countdown/Startschuss; Sekt/Wunderkerze; Wunderkerze/Kerze; Rakete/Böller; Raclette/Fondue; Luftballon/Seifenblase;
  Party/Hochzeit; Geschenk/Gutschein; Polonaise/Macarena; Gewitter/Sturm; Regenbogen/Sonnenuntergang; Stern/Planet; Tornado/Hurrikan;
  Eiszapfen/Eisberg; Pfütze/Teich; Welle/Wasserfall; Tau/Nebel; Löwenzahn/Gänseblümchen; Sonnenblume/Rose; Efeu/Moos; Pilz/Baumstumpf; Kastanie/Eichel;
  Heu/Stroh; Feuerwehrmann/Polizist; Kellner/Barkeeper; Friseur/Tätowierer; Maler/Bildhauer; Schauspieler/Model; Influencer/Moderator;
  Astronaut/Taucher; Bauer/Gärtner; Müllmann/Postbote; Pfarrer/Papst; Richter/Anwalt; Spion/Detektiv; Zauberer/Wahrsager; Einbrecher/Taschendieb;
  Chef/Kollege; Praktikant/Azubi; Klassenfahrt/Wandertag; Klassenarbeit/Fahrprüfung; Zeugnis/Urkunde; Hausaufgaben/Steuererklärung; Pause/Feierabend;
  Opa/Onkel; Bruder/Cousin; Ehefrau/Freundin; Schwiegermutter/Stiefmutter; Zwillinge/Doppelgänger; Teenager/Rentner; Ex/Schwarm; Liebe/Freundschaft;
  Eifersucht/Neid; Angst/Ekel; Langeweile/Müdigkeit; Lüge/Ausrede; Witz/Streich; Geheimnis/Überraschung; Gewitter/Feuerwerk; Schnarchen/Schlafwandeln;
  Dusche/Regen; Kissenschlacht/Schneeballschlacht; Stau/Warteschlange; Umzug/Frühjahrsputz; Kündigung/Trennung; Urlaub/Wochenende; Koffer/Handgepäck;
  Sonnencreme/After-Sun; Sandburg/Schneemann; Eiffelturm/Freiheitsstatue; London/Paris; New York/Los Angeles; Amsterdam/Kopenhagen; Köln/Düsseldorf;
  München/Wien; Türkei/Griechenland; Österreich/Schweiz; USA/Kanada; China/Japan; Australien/Neuseeland; Ägypten/Marokko; Nordpol/Südpol;
  Nordsee/Ostsee; Sylt/Rügen; Oktoberfest/Karneval; Aldi/Lidl; H&M/Zara; Adidas/Nike; BMW/Mercedes; Ferrari/Porsche; Apple/Samsung; Coca-Cola/Pepsi;
  Haribo/Katjes; Milka/Ritter Sport; Starbucks/Balzac Coffee; Amazon/eBay; Deutsche Bahn/FlixBus; Lufthansa/Ryanair; Taylor Swift/Helene Fischer;
  Michael Jackson/Prince; Elvis/Freddie Mercury; Angela Merkel/Olaf Scholz; Barack Obama/Joe Biden; Albert Einstein/Stephen Hawking;
  Heidi Klum/Barbara Schöneberger; Thomas Gottschalk/Günther Jauch; Stefan Raab/Jan Böhmermann; Dieter Bohlen/Bruce Darnell; Rammstein/Metallica;
  Beatles/Rolling Stones; Mozart/Beethoven; Gitarre/Ukulele; Schlagzeug/Trommel; Flöte/Trompete; Horoskop/Glückskeks; Kleeblatt/Hufeisen;
  Ouija-Brett/Glaskugel; Flohmarkt/Weihnachtsmarkt; Wunschbrunnen/Springbrunnen; Diamant/Perle; Gold/Silber; Krone/Diadem; Schatzkiste/Tresor;
  Schwert/Säbel; Pfeil und Bogen/Armbrust; Ritterrüstung/Taucheranzug; Marionette/Schaufensterpuppe; Vogelscheuche/Gartenzwerg; Teddybär/Puppe;
  Bobbycar/Dreirad; Schaukel/Rutsche; Sandkasten/Planschbecken; Schnuller/Nuckelflasche; Windel/Unterhose; Achterbahn/Riesenrad;
  Pantomime/Montagsmaler`).map(p => p.split('/'));

export const bombCategories = list(`
  Automarken; Dinge im Kühlschrank; Hauptstädte; Biersorten und Biermarken; Tiere mit vier Beinen; Pizzabeläge; Ausreden fürs Zuspätkommen;
  Dinge im Badezimmer; Fußballvereine; Filme mit Fortsetzung; Dinge, die stinken; Länder in Europa; Cocktails; Berufe mit Uniform;
  Dinge, die man ausleiht und nie zurückgibt; Musikinstrumente; Süßigkeiten; Sportarten mit Ball; Superhelden; Dinge auf einer Party; Gemüsesorten;
  Jungennamen mit J; Mädchennamen mit L; Flüsse; Dinge, die rund sind; Apps auf dem Handy; Deutsche Städte; Käsesorten; Vogelarten; Serien;
  Gute Vorsätze; Kleidungsstücke; Dinge aus Holz; Wörter mit Y; Eissorten; Zeichentrickfiguren; Dinge, die teuer sind; Bands; Körperteile;
  Dinge am Strand; Schulfächer; Kosenamen; Dinge in der Handtasche; Fast-Food-Ketten; Dinge, die Lärm machen; Tanzstile; Gewürze; Brettspiele;
  Dinge, die man nie zugeben würde; Obstsorten; Dinge im Weltall; Videospiele; Partyhits; Dinge, die kleben; Baumarten; Märchenfiguren;
  Dinge, die gelb sind; Raclette-Zutaten; Dinge, die man im Auto findet; Dinge aus dem Baumarkt; Dinge im Kinderzimmer; Dinge in der Küche;
  Dinge auf dem Schreibtisch; Dinge im Rucksack; Dinge, die blau sind; Dinge, die rot sind; Dinge, die grün sind; Dinge, die man anzünden kann;
  Dinge, die man werfen kann; Dinge, die fliegen; Dinge, die schwimmen; Dinge, die man aufbläst; Dinge mit Rädern; Dinge mit Knöpfen; Dinge aus Glas;
  Dinge aus Papier; Dinge, die süß schmecken; Dinge, die sauer schmecken; Dinge, die heiß sind; Dinge, die kalt sind; Dinge, die weich sind;
  Dinge, die piksen; Dinge, die man sammelt; Dinge, die man verliert; Dinge, die man teilt; Dinge, die man im Bett macht;
  Dinge, die man vor dem Schlafen macht; Dinge, die morgens nerven; Dinge, die Kinder lieben; Dinge, die Omas sagen; Dinge, die Lehrer sagen;
  Dinge, die Eltern verbieten; Dinge, die man beim ersten Date nicht sagt; Dinge, die man im Flugzeug nicht sagt;
  Dinge, die man im Bewerbungsgespräch nicht sagt; Dinge, die man auf einer Hochzeit nicht macht; Gründe, zu spät zu kommen; Gründe, Schluss zu machen;
  Gründe, nicht ans Telefon zu gehen; Ausreden fürs Schwänzen; Ausreden für vergessene Hausaufgaben; Schlechte Geschenke; Gute Geschenke;
  Geschenke für Oma; Spitznamen für den Partner; Harmlose Beleidigungen; Komplimente; Anmachsprüche; Entschuldigungen; Dinge, die man nachts hört;
  Ängste; Schlechte Angewohnheiten; Dinge, die man googelt; Superkräfte; Bösewichte; Disneyfiguren; Figuren aus Harry Potter; Schauspieler;
  Sängerinnen; Sportler; Politiker; Moderatoren; Tatort-Städte; Horrorfilme; Weihnachtslieder; Weihnachtsfilme; Kinderlieder;
  Lieder mit einem Namen im Titel; Lieder über Liebe; Lieder von Abba; Deutsche Bands; Rapper; Schlagersänger; Kartenspiele; Handyspiele; Spielzeuge;
  Sportarten im Winter; Sportarten im Wasser; Sportarten ohne Ball; Olympische Disziplinen; Dinge im Fitnessstudio; Dinge im Schwimmbad;
  Dinge im Krankenhaus; Dinge in der Schule; Dinge im Supermarkt; Dinge auf dem Weihnachtsmarkt; Dinge auf einem Festival; Dinge auf einem Bauernhof;
  Dinge im Wald; Dinge im Garten; Dinge beim Camping; Dinge am Flughafen; Dinge in einem Hotelzimmer; Tiere im Zoo; Tiere im Meer;
  Tiere, die man nicht als Haustier hat; Haustiere; Insekten; Hunderassen; Dinosaurier; Bäume und Blumen; Nudelsorten; Brotsorten; Wurstsorten; Suppen;
  Soßen; Kuchen und Torten; Schokoriegel; Chipssorten; Kekse; Frühstück; Dinge auf einem Burger; Dinge vom Grill; Salatzutaten; Getränke ohne Alkohol;
  Getränke mit Alkohol; Dinge im Döner; Italienisches Essen; Asiatisches Essen; Typisch deutsche Gerichte; Länder in Asien; Länder in Afrika;
  Länder in Amerika; Inseln; Bundesländer; Urlaubsziele; Sehenswürdigkeiten; Städte in Italien; Städte in den USA; Sprachen; Währungen;
  Planeten und Himmelskörper; Berufe mit T; Berufe am Computer; Berufe, die niemand machen will; Tiere mit S; Städte mit H; Essen mit P; Länder mit A;
  Vornamen mit M; Vornamen, die altmodisch klingen; Nachnamen, die häufig sind; Wörter mit Doppel-T; Wörter mit Z am Anfang;
  Wörter, die auf -ung enden; Reimwörter auf Haus; Reimwörter auf Hose; Reimwörter auf Bein; Englische Wörter im Deutschen; Jugendwörter;
  Wörter auf Spanisch; Fahrzeuge; Werkzeuge; Möbel; Elektrogeräte; Kosmetik und Pflege; Schuhe; Schmuck; Dinge, die man im Winter trägt; Farben;
  Frisuren; Körperflüssigkeiten; Krankheiten; Organe; Modemarken; Automodelle; Supermärkte; Zeitschriften und Zeitungen; Fernsehsender; Webseiten;
  Quizshows; Realityshows; Dinge, die leuchten; Dinge, die in die Hosentasche passen; Dinge, die größer als ein Haus sind;
  Dinge, die man nur einmal benutzt; Dinge, die alt besser sind; Dinge, die man nicht kaufen kann; Dinge, für die man Batterien braucht;
  Dinge, die man nie findet, wenn man sie braucht; Dinge, die 1990 noch niemand kannte; Silvesterbräuche; Dinge, die um Mitternacht passieren;
  Dinge, die man an Neujahr bereut; Partyspiele; Dinge, die man auf der Party vergisst; Dinge auf dem Dachboden; Dinge im Keller;
  Dinge in Omas Wohnzimmer; Dinge in einer Handtasche; Dinge in einem Erste-Hilfe-Kasten; Dinge im Kühlschrank einer WG; Dinge in einem Büro;
  Dinge in einer Kirche; Dinge auf einem Friedhof; Dinge auf einem Spielplatz; Dinge auf der Autobahn; Dinge an einer Tankstelle; Dinge im Zirkus;
  Dinge auf einem Schiff; Dinge in den Bergen; Dinge am Himmel; Dinge unter der Erde; Dinge auf einer Baustelle; Dinge beim Friseur;
  Dinge beim Zahnarzt; Dinge in einer Apotheke; Dinge auf einer Hochzeit; Dinge auf einer Beerdigung; Dinge auf einem Kindergeburtstag;
  Dinge auf der Kirmes; Dinge an einem Weihnachtsbaum; Dinge im Osternest; Dinge an einem Fahrrad; Dinge an einem Haus; Dinge an einem Auto;
  Dinge am Computer; Dinge, die schwarz sind; Dinge, die weiß sind; Dinge, die lila oder pink sind; Dinge, die orange sind; Dinge, die golden sind;
  Dinge, die durchsichtig sind; Dinge, die eckig sind; Dinge mit Streifen; Dinge mit Löchern; Dinge mit Zähnen; Dinge mit einem Griff;
  Dinge mit einem Deckel; Dinge mit einem Schalter; Dinge mit Rädern, die kein Auto sind; Dinge aus Leder; Dinge aus Gummi; Dinge aus Stoff;
  Dinge aus Metall; Dinge aus Plastik; Dinge, die brennen; Dinge, die schmelzen; Dinge, die platzen; Dinge, die rollen; Dinge, die wachsen;
  Dinge, die tropfen; Dinge, die klingeln oder piepen; Dinge, die wackeln; Dinge, die gut riechen; Dinge, die knusprig sind;
  Dinge, die bitter schmecken; Dinge, die scharf sind; Dinge, die giftig sind; Dinge, die glitschig sind; Dinge, die laut sind; Dinge, die leise sind;
  Dinge, die schwer sind; Dinge, die leicht wie eine Feder sind; Dinge, die nichts kosten; Dinge, die man falten kann; Dinge, die man drehen kann;
  Dinge, die man aufmachen kann; Dinge, die man anziehen kann; Dinge, die man trinken kann, aber nicht sollte; Dinge, die man leiht und nie zurückgibt;
  Dinge, die man nur im Dunkeln macht; Dinge, die man allein macht; Dinge, die man nur zu zweit macht; Dinge, die man mit den Händen macht;
  Dinge, die man mit den Füßen macht; Dinge, die man mit dem Mund macht; Dinge, die man im Stehen macht; Dinge, die man auf dem Klo macht;
  Dinge, die man unter der Dusche macht; Dinge, die man im Stau macht; Dinge, die man im Wartezimmer macht; Dinge, die man bei Regen macht;
  Dinge, die man im Schnee macht; Dinge, die man am Sonntag macht; Dinge, die man vor einem Date macht; Dinge, die man heimlich macht;
  Dinge, die man ständig aufschiebt; Dinge, die man vor dem Urlaub erledigt; Dinge, die man in den Koffer packt; Dinge, die man im Urlaub vergisst;
  Dinge, die man auf eine einsame Insel mitnimmt; Dinge, die man bei einem Stromausfall braucht; Dinge, die man lernen muss; Dinge, die Babys machen;
  Dinge, die Hunde machen; Dinge, die Katzen kaputt machen; Dinge, die Teenager sagen; Dinge, die Betrunkene sagen; Dinge, die Chefs sagen;
  Dinge, die Ärzte sagen; Dinge, die Fußballtrainer sagen; Dinge, die Busfahrer nerven; Dinge, die Kellner nerven; Dinge, die Nachbarn nerven;
  Dinge, die im Kino nerven; Dinge, die in der Bahn nerven; Dinge, die in WhatsApp-Gruppen nerven; Dinge, die typisch deutsch sind;
  Dinge, die typisch italienisch sind; Dinge, die typisch amerikanisch sind; Dinge, die typisch bayerisch sind; Dinge, die typisch 90er sind;
  Dinge, die typisch 80er sind; Dinge, die Touristen machen; Dinge, die reiche Leute kaufen; Dinge, die Piraten haben; Dinge, die Hexen haben;
  Dinge, die Ritter haben; Dinge, die Cowboys haben; Dinge, die Polizisten haben; Dinge, die Ärzte haben; Dinge, die ein Koch braucht;
  Dinge, die ein Bauer braucht; Dinge, die ein Maler braucht; Dinge, die ein Einbrecher braucht; Dinge, die ein Baby braucht;
  Dinge, die es früher nicht gab; Dinge, die es bald nicht mehr gibt; Dinge, die es nur im Märchen gibt; Dinge, die Glück bringen;
  Dinge, die Pech bringen; Dinge, die ablaufen können; Dinge, die man umtauscht; Dinge, die man reparieren kann; Dinge, die man sticht oder schneidet;
  Dinge, die man mit Ketchup isst; Dinge, die man mit Käse überbackt; Dinge, die man frittiert; Dinge, die man aufs Brot schmiert;
  Dinge, die man auf Pizza legt; Dinge, die nicht auf Pizza gehören; Dinge, die man in Kaffee kippt; Dinge, die man in Müsli mischt;
  Dinge, die man ins Raclettepfännchen legt; Dinge, die man grillen kann, aber nicht sollte; Dinge, die man zum Kater isst; Kartoffelgerichte;
  Gerichte mit Ei; Gerichte mit Hackfleisch; Fischgerichte; Belag fürs Brötchen; Gewürze und Kräuter; Nüsse und Samen; Beeren; Exotische Früchte;
  Grünes Gemüse; Pilze und Kohlsorten; Teesorten; Kaffeegetränke; Schnapssorten; Biermarken; Limonaden; Süßigkeiten von früher; Weihnachtsgebäck;
  Sachen von McDonald's; Dinge aus dem Kiosk; Tiere mit Fell; Tiere mit Hörnern; Tiere mit Flügeln; Tiere, die Eier legen;
  Tiere, die nachts aktiv sind; Tiere, die gefährlich sind; Tiere, die langsam sind; Tiere, die schnell sind; Tiere, die man essen kann;
  Tiere, die klein sind; Tiere, die gestreift oder gefleckt sind; Tiere auf dem Bauernhof; Tiere in Australien; Tiere in Afrika;
  Tiere im deutschen Wald; Tiere mit E; Tiere mit K; Tiere mit P; Tiergeräusche; Fische; Vögel; Schlangen und Reptilien;
  Berühmte Tiere aus Film und Fernsehen; Namen für einen Hund; Namen für eine Katze; Namen für einen Goldfisch; Bäume; Blumen; Giftige Pflanzen;
  Städte in Spanien; Städte in Frankreich; Städte in Österreich und der Schweiz; Städte im Ruhrgebiet; Städte in Ostdeutschland; Städte in Bayern;
  Städte mit B; Städte mit M; Städte mit S; Berge und Gebirge; Meere und Seen; Deutsche Inseln; Autokennzeichen; Länder mit I; Länder mit S;
  Länder am Mittelmeer; Länder, in denen es heiß ist; Länder mit Rot in der Flagge; US-Bundesstaaten; Berühmte Gebäude; Berühmte Straßen und Plätze;
  Freizeitparks und Fahrgeschäfte; Fußballspieler; Fußballbegriffe; Trainer; Tennisspieler; Kampfsportarten; Extremsportarten; Yoga- und Turnübungen;
  Tänze; Sportgeräte; Dinge, die ein Schiri sagt; Konsolen; Spiele aus der Kindheit; Pokémon; Super-Mario-Figuren; Simpsons-Figuren; Star-Wars-Figuren;
  Märchengegenstände; Zauberer und Hexen; Berühmte Paare; Berühmte Autos; Berühmte Roboter; Animationsfilme; Actionfilme; Liebesfilme; Komödien;
  Filme mit Tieren; Filme mit Leonardo DiCaprio; Filme mit einer Zahl im Titel; Netflix-Serien; Deutsche Serien; Kinderserien; Krimiserien;
  Zeichentrickserien; Soaps; Musikrichtungen; Boybands und Girlbands; Popstars; DJs; Songs der 80er; Songs der 90er; Songs der 2000er;
  Songs von Helene Fischer; Songs von Michael Jackson; Lieder mit einer Farbe im Titel; Lieder mit einer Stadt im Titel; Lieder zum Mitgrölen;
  Partylieder; Ballermann-Hits; Eurovision-Teilnehmer; Rockbands; Berühmte Maler und Kunstwerke; Bücher; Autorinnen und Autoren; Comics; Zeitungen;
  YouTuber und Streamer; Influencer; Comedians; Schauspielerinnen; Deutsche Schauspieler; Reiche Menschen; Berühmte Tote; Berühmte Deutsche;
  Könige und Königinnen; Präsidenten; Bundeskanzler; Parteien; Erfinder; Berühmte Leute mit Bart; Berühmte Leute mit M; Berühmte Leute mit Glatze;
  Berufe im Krankenhaus; Berufe auf dem Bau; Berufe beim Film; Berufe an der frischen Luft; Berufe mit Essen; Berufe mit B; Berufe mit K;
  Berufe, die es früher gab; Berufe, die Kinder werden wollen; Dinge im Federmäppchen; Ausreden beim Chef; Gründe, krank zu feiern;
  Gründe, nicht zur Party zu kommen; Gründe, früher zu gehen; Gründe, jemanden zu blockieren; Gründe, zu weinen; Gründe, reich sein zu wollen;
  Ausreden, wenn man erwischt wird; Ausreden, warum man nicht tanzt; Ausreden beim Blitzer; Ausreden, nicht beim Umzug zu helfen;
  Dinge, die man nie zum Partner sagen sollte; Dinge, die man nie zur Polizei sagen sollte; Dinge, die man nie zum Friseur sagen sollte;
  Dinge, die man nie bei einer Beerdigung sagen sollte; Dinge, die man im Aufzug nicht macht; Dinge, die man in der Sauna nicht macht;
  Dinge, die man nicht googeln sollte; Dinge, die man im Vollrausch kauft; Dinge, die auf einer Party kaputtgehen; Dinge, die in jeder WG fehlen;
  Dinge, die man nach der Party findet; Partymottos; Verkleidungen; Trinkspiele; Trinksprüche; Dinge zum Anstoßen;
  Dinge, die man an Silvester anzündet; Neujahrsvorsätze; Glücksbringer; Dinge, die 2026 passiert sind; Wünsche fürs neue Jahr;
  Körperteile, die es doppelt gibt; Körperteile im Gesicht; Knochen und Muskeln; Dinge beim Schminken; Dinge an der Hand; Haarfarben und Frisuren;
  Kopfbedeckungen; Unterwäsche; Stoffe und Muster; Edelsteine und Metalle; Wetterarten; Naturkatastrophen; Dinge im Winter; Dinge im Sommer;
  Dinge im Herbst; Dinge im Frühling; Feiertage; Monate und Jahreszeiten; Sternzeichen; Formen; Einheiten; Zahlen, die etwas bedeuten;
  Chemische Elemente; Naturwissenschaftler; Religionen und Götter; Griechische Götter; Sprichwörter; Redewendungen mit Tieren;
  Redewendungen mit Körperteilen; Zungenbrecher und Reime; Begrüßungen; Verabschiedungen; „Ich liebe dich“ in anderen Sprachen;
  „Prost“ in anderen Sprachen; „Danke“ in anderen Sprachen; Englische Schimpfwörter, harmlos; Wörter auf Englisch mit A; Wörter auf Französisch;
  Wörter auf Italienisch; Dialektwörter; Lange Wörter; Wörter mit drei Buchstaben; Wörter mit Q; Wörter mit X; Wörter mit Ü; Wörter mit ß;
  Wörter mit -ball am Ende; Wörter mit -haus am Ende; Wörter mit -zeug am Ende; Wörter mit Hand- am Anfang; Wörter mit Wasser; Wörter mit Feuer;
  Wörter mit Liebe; Wörter mit Party; Wörter mit Tier darin; Reimwörter auf Tisch; Reimwörter auf Nase; Reimwörter auf Katze; Reimwörter auf Bier;
  Reimwörter auf Nacht; Reimwörter auf Kopf; Reimwörter auf Geld; Adjektive für den Gastgeber; Adjektive für schlechtes Essen;
  Komplimente für die Person links von dir; Verben der Bewegung; Verben für Reden; Wörter für betrunken; Wörter für Geld; Wörter für schön;
  Wörter für Klo; Mädchennamen; Jungennamen; Vornamen mit A; Vornamen mit L; Namen von Königen; Vornamen mit drei Buchstaben; Berühmte Vornamen;
  Handymarken; Klamottenmarken; Schokoladenmarken; Kosmetikmarken; Möbelhäuser; Drogerieartikel; Baumärkte und Läden; Emojis; Dinge im Internet;
  Passwörter, die jeder benutzt; Fernsehmoderatoren; Shows aus der Kindheit; Werbesprüche; Kinderbücher; Disney-Prinzessinnen;
  Schlümpfe und andere kleine Figuren; Monster und Fabelwesen; Horrorfiguren; James-Bond-Filme und -Darsteller; Harry-Potter-Zauber und -Orte;
  Herr-der-Ringe-Figuren; Marvel-Helden`);

export const syllables = list(`
  SCH; EIN; UNG; ER; AUF; BAR; TER; ICH; AN; BE; GE; VER; KO; MA; LE; RA; STE; EL; IN; AUS; OR; TA; PA; HAU; BRO; KAR; LI; MO; NA; RO; SEN; TEN; WA;
  ZE; ACH; EI; FE; GRA; HER; KEN; LAND; MEL; PFE; SAL; SPI; STA; TRA; UN; ZU; AL; FER; GAR; HEI; KEL; LER; NIS; RUN; SCHA; SPR; STR; TIG; WEI; BLU;
  DRA; FLA; GEL; HOL; KRA; LAU; MAN; NEU; PLA; ROT; SCHL; TOR; ZWI; KEIT; BACH; ENT; REI; BER; BRI; CHEN; DEN; ERB; FEN; FIL; ISCH; KLA; KNO; LIN; MEI;
  MIT; NAG; ORT; QUA; RAN; REN; SCHM; SCHW; SEL; STU; TAN; TRI; VOR; WAL; WIN; ZAU; ZEI`);

export const likely = list(`
  beim eigenen Junggesellenabschied einschlafen; nach der Party noch aufräumen; bei einer Quizshow gewinnen;
  aus Versehen die falsche Person anschreiben; als Erstes einschlafen; einen Zombieangriff überleben; ohne Handy eine Woche durchhalten;
  im Urlaub den Pass verlieren; mit Fremden beste Freunde werden; bei einem traurigen Tierfilm weinen; heimlich berühmt werden;
  das ganze Geld in einem Casino verlieren; um Mitternacht noch Döner holen; die Nachbarn um Verzeihung bitten müssen;
  sich im eigenen Stadtteil verlaufen; auswandern und nie zurückkommen; spontan ein Tattoo stechen lassen; bei IKEA Streit anfangen;
  eine Rede halten und dabei weinen; das Raclette in Brand setzen; den eigenen Geburtstag vergessen; zehn Haustiere haben;
  bei einer Realityshow mitmachen; eine Sprachnachricht über fünf Minuten schicken; die ganze Nacht tanzen; am 2. Januar die Vorsätze brechen;
  Millionär werden; jemandem das Essen klauen; beim Lügen sofort auffliegen; einen Marathon laufen; zu spät zur eigenen Hochzeit kommen;
  ein Restaurant wegen einer Bewertung meiden; den Gruppenchat stummschalten; aus Versehen etwas Teures kaputt machen;
  im Lotto gewinnen und es niemandem sagen; in einem Horrorfilm als Erstes sterben; mit dem Navi streiten; eine Sekte gründen;
  beim Karaoke nicht mehr aufhören; sein Essen fotografieren, bis es kalt ist; Bundeskanzler werden; an Silvester schon um elf schlafen;
  die Rechnung für alle zahlen; bei Monopoly schummeln; einen Geist sehen und mit ihm reden; das Ladekabel von jemandem mitnehmen;
  auf eine Betrugsmail antworten; im Winter in den See springen; einen Kindergeburtstag eskalieren lassen; heimlich noch Kuscheltiere haben;
  ein Foto mit einem Star fälschen; beim Autofahren am lautesten mitsingen; nachts den Kühlschrank leer essen;
  einen Streit mit einem Automaten anfangen; auf einer Hochzeit den Brautstrauß umboxen; nach drei Tagen Fitnessstudio kündigen;
  heimlich Schlager hören; einen Unfall bauen, weil am Straßenrand ein Hund war; bei Wer wird Millionär an der 100-Euro-Frage scheitern;
  das WLAN-Passwort vergessen, das man selbst vergeben hat; eine Verschwörungstheorie glauben; mit den Pflanzen reden;
  beim Verstecken spielen vergessen werden; den Notruf wegen einer Spinne wählen; einen Song über den Ex schreiben;
  aus Versehen ein Meeting ohne Hose halten; die Welt umsegeln; im Supermarkt schon vor dem Bezahlen essen; sich beim Chef verplappern;
  eine Woche lang dieselbe Jogginghose tragen; den ersten Platz beim Karaoke holen; beim Flunkern rot werden; mit 80 noch feiern gehen;
  ein Buch über das eigene Leben schreiben; beim Umzug keinen Finger rühren; sich im Möbelhaus zum Schlafen hinlegen;
  sich zum Marathon anmelden und nie trainieren; eine Hauptrolle in einem Film bekommen; auf dem Mond Urlaub machen; aus Mitleid etwas kaufen;
  mit einem Tier im Bett schlafen; einer Taube einen Namen geben; wegen einer Wette den Kopf rasieren; am Buffet zuerst stehen;
  ein ganzes Raclettekäse-Paket allein essen; die beste Ausrede parat haben; den Flug verpassen; das falsche Gepäck mitnehmen;
  im Urlaub nur Schnitzel bestellen; die Bedienungsanleitung wegwerfen und dann scheitern; den Geburtstag der Oma vergessen;
  bei einer Prügelei vermitteln; aus Versehen bei der Arbeit einschlafen; in der Schule der Klassenclown gewesen sein; heimlich Tagebuch schreiben;
  einen Podcast starten, den niemand hört; eine peinliche Nachricht an die Familiengruppe schicken;
  ins falsche Auto einsteigen, weil es wie das Taxi aussah; bei einem Escape Room eingesperrt bleiben; an Karma glauben; im Kino laut kommentieren;
  jemandem das letzte Stück Pizza wegnehmen; mehr als zehn Kissen im Bett haben; mit Socken in Sandalen herumlaufen;
  aus Versehen etwas auf dem Flohmarkt verkaufen, das jemand anderem gehört; nach einem Glas Sekt tanzen; einen Heiratsantrag im Stadion machen;
  dreimal heiraten; nie heiraten; Bürgermeister werden; in einer Hütte im Wald leben; eine eigene Bar eröffnen; einen Weltrekord im Unsinn aufstellen;
  die Steuererklärung drei Jahre aufschieben; Fremde im Zug vollquatschen; bei Regen vergessen, das Fenster zu schließen;
  sein Handy ins Klo fallen lassen; das Auto auf dem Parkplatz nicht wiederfinden; sich vor dem eigenen Spiegelbild erschrecken;
  eine Allergie erfinden, um etwas nicht zu essen; die Pointe vor dem Witz verraten; einen Witz dreimal erklären; als Erstes graue Haare bekommen;
  heute Abend etwas verschütten; heute Abend als Letztes gehen; heute Abend noch singen; morgen den schlimmsten Kater haben; um Mitternacht weinen;
  beim Bleigießen eine Katastrophe vorhersagen; das Feuerwerk verpassen, weil er oder sie auf dem Klo ist; nächstes Jahr umziehen;
  nächstes Jahr den Job wechseln; nächstes Jahr Nachwuchs bekommen; nächstes Jahr berühmt werden; nächstes Jahr am meisten verreisen;
  einen Vorsatz schon morgen brechen; die beste Mutter oder der beste Vater werden; jedem Hund auf der Straße Hallo sagen;
  aus einem Baumarkt mit mehr als geplant herauskommen; im Restaurant das falsche Essen klaglos aufessen;
  sich beim Friseur nicht beschweren und dann weinen; den Schlüssel suchen, während er in der Hand ist; einen Einbrecher zum Kaffee einladen;
  vor Lachen das Getränk ausspucken; im Urlaub plötzlich mit Akzent reden; das Geheimnis dieser Runde verraten; auf einer Kuh reiten wollen;
  sich im eigenen Haus verlaufen; ein Haustier mit Menschennamen adoptieren; einen Kaktus vertrocknen lassen; mit Einhörnern auf der Torte 40 werden;
  einen Drohbrief an den Nachbarn schreiben; einen Laubbläser am Sonntag benutzen; das Navi anschreien;
  bei Rot stehen bleiben, obwohl nachts niemand kommt; eine Packung Kekse in fünf Minuten leeren; in der Sauna einschlafen;
  vom Fahrrad fallen, während er oder sie steht; eine Pfütze unterschätzen; beim Skifahren vom Lift fallen; auf dem Laufband stolpern;
  eine Glastür übersehen; mit offenem Hosenstall eine Rede halten; den eigenen Namen falsch schreiben; die falsche Beerdigung besuchen;
  dem falschen Baby zum Geburtstag gratulieren; einen Promi treffen und nicht erkennen; einen Promi treffen und in Ohnmacht fallen;
  einem Promi das Essen klauen; bei „Let's Dance“ in Runde eins rausfliegen; das Dschungelcamp gewinnen; beim Bachelor mitmachen;
  in einer Gerichtsshow auftreten; bei „Bares für Rares“ Müll verkaufen; eine Realityshow über das eigene Leben bekommen;
  als Synchronstimme für einen Esel arbeiten; ein Musical über die eigene Katze schreiben; einen Nummer-eins-Hit am Ballermann landen;
  auf Tour mit einer Coverband gehen; bei der Nationalhymne den Einsatz verpassen; ein Tattoo mit Rechtschreibfehler haben;
  sich den Namen des Partners tätowieren lassen; sich ein Tattoo von einem Kumpel stechen lassen; sich die Haare selbst schneiden und es bereuen;
  sich im Schrank verstecken; eine geheime Zweitwohnung haben; ein Doppelleben führen; als Agent sofort auffliegen;
  bei einem Verhör nach zwei Minuten alles gestehen; einen Bankraub planen und das Fluchtauto vergessen; im Gefängnis der Chef werden;
  aus Versehen etwas schmuggeln; eine Zombieapokalypse überleben; in der Zombieapokalypse als Erstes gebissen werden;
  auf einer einsamen Insel nach einem Tag verhungern; auf einer einsamen Insel ein Hotel eröffnen; im Horrorfilm in den Keller gehen;
  im Horrorfilm als Erstes sterben; am Ende der Mörder sein; mit einem Geist befreundet sein; einem Alien das Bier erklären; mit Aliens mitfliegen;
  in die Zukunft reisen und Lottozahlen vergessen; ins Mittelalter reisen und als Hexe gelten; König oder Königin werden und alles verbieten;
  einer Sekte aus Versehen beitreten; Bundeskanzler oder Bundeskanzlerin werden; auf einer Demo für mehr Mittagsschlaf laufen; eine Insel kaufen;
  im Lotto gewinnen und den Schein verlieren; in einem Monat alles Geld ausgeben; für zehn Euro etwas Ekliges essen; Kleingeld aus dem Brunnen fischen;
  im Restaurant auf den Cent genau teilen; das Portemonnaie „vergessen“; Pfandflaschen monatelang sammeln; mit Gutscheinen bezahlen;
  bei eBay Kleinanzeigen „Was ist letzte Preis“ schreiben; auf ein Abo hereinfallen; einem Prinzen aus Nigeria antworten;
  das Passwort „Passwort123“ benutzen; auf jeden Link klicken; 300 Tabs offen haben; 20.000 ungelesene Mails haben; nie auf Nachrichten antworten;
  sofort auf jede Nachricht antworten; fünf Minuten lange Sprachnachrichten schicken; mit Daumen hoch einen Streit auslösen;
  ein Selfie im falschen Moment machen; einen Screenshot an die falsche Person schicken; beim Lästern die Person im Chat erwischen;
  stundenlang Katzenvideos gucken; mit 5 % Akku aus dem Haus gehen; das Handy im Kühlschrank finden; mit dem Handy am Ohr das Handy suchen;
  ein Tamagotchi verhungern lassen; einen Streit über Ananas auf Pizza anfangen; Pizza mit Messer und Gabel essen; Nudeln durchbrechen;
  Ketchup auf alles machen; zum Frühstück kalte Pizza essen; Wasser anbrennen lassen; ein Drei-Gänge-Menü kochen und dann Pizza bestellen;
  das Geburtstagskind sein und trotzdem spülen; den letzten Schluck trinken und die Flasche zurückstellen; das leere Klopapier nicht wechseln;
  im Stehen einschlafen; bis 14 Uhr schlafen; um fünf Uhr joggen gehen; fünf Wecker stellen und alle ignorieren; im Schlaf reden;
  im Schlaf ein Geheimnis verraten; schlafwandelnd den Kühlschrank plündern; so schnarchen, dass die Nachbarn klopfen; im Zelt vor Angst wach bleiben;
  vor einem Schmetterling weglaufen; einen Hamster beerdigen und dabei weinen; bei einer Werbung weinen; bei einem Disneyfilm weinen;
  an der falschen Stelle lachen; auf einer Beerdigung einen Lachanfall bekommen; einen Witz erzählen und als Einziges lachen;
  Papawitze auf Vorrat haben; zu jeder Geschichte eine bessere haben; jede Geschichte dreimal erzählen; immer das letzte Wort haben;
  ein Geheimnis nach fünf Minuten weitererzählen; ein Geheimnis mit ins Grab nehmen; einen Streit gewinnen, obwohl er oder sie falschliegt;
  bei einer Diskussion heimlich googeln; „Ich hab's euch ja gesagt“ sagen; beim Monopoly die Bank betrügen; das Spielbrett umwerfen;
  die Regeln während des Spiels erfinden; bei Mario Kart ausrasten; ein Kind beim Memory nicht gewinnen lassen; beim Fußball den Gegner anfeuern;
  ein Eigentor schießen und jubeln; Schiri spielen; sich beim Aufwärmen verletzen; beim Yoga pupsen; beim Yoga einschlafen;
  einen Muskelkater vom Kegeln bekommen; mit 100 Jahren Fallschirm springen; einen Bungeesprung machen; vor dem Bungeesprung umdrehen;
  auf den Mount Everest steigen und die Jacke vergessen; mit Flip-Flops wandern gehen; auf einer Wanderung nur wegen der Hütte mitkommen;
  im Urlaub schon am ersten Tag Sonnenbrand haben; die Liege um sechs Uhr reservieren; im Ausland laut deutsch reden; beim Koffer draufsitzen müssen;
  für ein Wochenende drei Koffer packen; ohne Unterhosen in den Urlaub fahren; am falschen Flughafen stehen; am falschen Tag zur Party kommen;
  als Erstes auf der Party sein; zwei Stunden zu spät kommen und „bin gleich da“ schreiben; schreiben „bin unterwegs“ und noch unter der Dusche stehen;
  auf der Party nur mit dem Hund reden; auf der Party in der Küche stehen bleiben; ohne Tschüss von der Party verschwinden;
  sich eine Stunde lang verabschieden; mit einer fremden Jacke nach Hause gehen; nach der Party aufräumen helfen; beim Aufräumen „mal kurz weg“ sein;
  die Musik auf der Party an sich reißen; immer dasselbe Lied wünschen; bei „Atemlos“ alles geben; die Macarena noch auswendig können;
  auf dem Tisch tanzen; einen Tanz aus TikTok vorführen; den DJ nerven; mit dem Türsteher diskutieren; nicht in den Club kommen; aus dem Club fliegen;
  im Taxi einschlafen; am Dönerstand das Leben erklären; am nächsten Morgen „nie wieder Alkohol“ sagen; einen Kater mit Sport bekämpfen;
  am Neujahrstag um neun Uhr spazieren gehen; bis Mittwoch keinen Vorsatz mehr haben; heute Abend ein Glas umwerfen; heute Abend zuerst einschlafen;
  heute Abend etwas Peinliches posten; heute Abend jemandem eine Nachricht an den Ex schicken; heute Abend das Raclette zu voll laden;
  heute Abend heimlich beim Spiel schummeln; heute Abend zuerst nach Essen fragen; heute um Mitternacht als Erstes jemanden küssen;
  heute den Countdown verpassen; sich beim Böller anzünden die Haare versengen; nächstes Jahr heiraten; nächstes Jahr ein Haus kaufen;
  nächstes Jahr auswandern; nächstes Jahr ein Haustier haben; nächstes Jahr mit dem Sport anfangen und aufhören; nächstes Jahr ins Fernsehen kommen;
  nächstes Jahr im Lotto gewinnen; ein peinliches Hobby verheimlichen; Briefmarken sammeln; eine Modelleisenbahn im Keller haben;
  auf Mittelaltermärkte gehen; bei einem Hotdog-Wettessen gewinnen; einen Schönheitswettbewerb gewinnen; Weltmeister im Ausredenfinden werden;
  einen Nobelpreis gewinnen; eine App erfinden und reich werden; eine Million Follower haben; für Follower etwas Dummes tun;
  mit einem Papagei auf der Schulter herumlaufen; zehn Katzen haben; ein Lama kaufen; den Hund besser behandeln als den Partner;
  den Partner im Laden vergessen; den Jahrestag vergessen; beim ersten Date die Mutter mitbringen; beim ersten Date über den Ex reden;
  beim ersten Date heulen; per Emoji Schluss machen; auf der eigenen Hochzeit zu spät kommen; auf der eigenen Hochzeit weglaufen;
  in Las Vegas aus Versehen heiraten; einen Millionär heiraten; sich in den Therapeuten verlieben; an jeder Haltestelle neu verliebt sein;
  dem Schwarm vor die Füße fallen; die beste Schwiegermutter werden; das strengste Elternteil sein; die eigenen Kinder in der Schule blamieren;
  den Kindern die Süßigkeiten wegessen; mit den Kindern um die Fernbedienung streiten; seinem Kind einen verrückten Namen geben;
  im Altersheim eine Party organisieren; im Altersheim rausgeschmissen werden; im Rollator-Rennen gewinnen; den eigenen 100. Geburtstag feiern;
  ein Denkmal bekommen; auf dem Grabstein einen Witz haben`);

export const never = list(`
  in der Öffentlichkeit Selbstgespräche geführt; so getan, als würde ich telefonieren; jemanden aus Versehen Mama genannt;
  eine Nachricht an die Person geschickt, um die es ging; ein Geschenk weiterverschenkt; im Kino geschlafen; mich vor Besuch versteckt;
  einen Vorsatz länger als einen Monat gehalten; auf einem Konzert geweint; ein ganzes Glas Nutella allein gegessen; mich ausgesperrt;
  einen Film nur wegen eines Dates gesehen; schwarzgefahren; an der Supermarktkasse zu wenig Geld gehabt; ein Haustier heimlich gefüttert;
  den Namen von jemandem vergessen und nie nachgefragt; in ein Schwimmbecken gepinkelt; einen Wecker überhört und deshalb etwas Wichtiges verpasst;
  bei einem Spiel absichtlich verloren; jemanden im Internet ausgespäht; Essen vom Boden gegessen; vor dem Spiegel ein Konzert gegeben;
  so getan, als hätte ich ein Buch gelesen; ein Paket für die Nachbarn vergessen; über den eigenen Witz am lautesten gelacht;
  einen Strafzettel bekommen; zwei verschiedene Schuhe getragen; mich krankgemeldet, obwohl ich fit war; eine Glastür übersehen; Silvester verschlafen;
  mir selbst die Haare geschnitten und es bereut; eine Pflanze sterben lassen; einem Fremden zurückgewunken, der jemand anderen meinte;
  in einem Meeting oder Unterricht geschlafen; eine Diät am ersten Tag abgebrochen; vom Fahrrad gefallen; einen Ohrwurm von einem Kinderlied gehabt;
  eine Sprachnachricht von mir selbst angehört; jemanden geghostet; das WLAN-Passwort der Nachbarn gekannt; im falschen Zug gesessen;
  ein Kleidungsstück mit Etikett getragen und zurückgegeben; heimlich Süßigkeiten versteckt; bei einem Horrorfilm das Licht angelassen;
  geflunkert, um früher von einer Party zu gehen; die letzte Rolle Klopapier nicht ersetzt; mit einer Ex-Beziehung geschrieben und es bereut;
  einen Star getroffen; mir beim Kochen etwas angebrannt und Pizza bestellt; über mein Alter gelogen;
  einen Fremden mit jemandem verwechselt und umarmt; den Text bei der Nationalhymne nur mitgemurmelt; ein Selfie zwanzigmal wiederholt;
  mein eigenes Profil gegoogelt; einen Pullover mit Fleck einfach umgedreht; beim Spazieren mit einem Tier geredet;
  ein Buch nach drei Seiten für immer weggelegt; das Handy ins Wasser fallen lassen; auf eine Fake-Nachricht hereingefallen;
  eine gemeinsame Serie heimlich allein weitergeschaut; heimlich im Bad auf einer Party den Schrank geöffnet;
  mich auf einer Party vor jemandem versteckt; ein Getränk über jemanden geschüttet; auf einem Tisch getanzt; in der Bahn die Haltestelle verschlafen;
  einen Flug verpasst; im Urlaub nur im Hotel gegessen; mich im Ausland mit Händen und Füßen verständigt; etwas aus einem Hotel mitgenommen;
  einen Sonnenbrand mit Abdruck gehabt; nackt gebadet; im Regen getanzt; einen Schneemann allein gebaut; mich mit einem Kind um den Sieg gestritten;
  beim Brettspiel den Tisch verlassen; bei Mensch ärgere dich nicht geschummelt; bei Stadt, Land, Fluss ein Wort erfunden; bei einem Quiz gegoogelt;
  eine Prüfung ohne Lernen bestanden; einen Spickzettel benutzt; eine Unterschrift gefälscht; die Schule geschwänzt; einen Lehrer geduzt;
  den Chef nachgemacht und dabei erwischt worden; eine E-Mail an alle statt an eine Person geschickt; im Videoanruf vergessen, dass die Kamera an ist;
  während der Arbeit eine Serie geschaut; Büromaterial mit nach Hause genommen; ein Vorstellungsgespräch vergeigt; am ersten Tag verschlafen;
  mehr als 24 Stunden wach geblieben; mehr als 14 Stunden am Stück geschlafen; mit Kleidung im Bett geschlafen; im Auto geschlafen;
  auf einer Party eingeschlafen; am Neujahrstag Fast Food gefrühstückt; vor Mitternacht mit Sekt angestoßen, weil die Uhr falsch ging;
  mir an Silvester etwas verbrannt; einen Neujahrsvorsatz am selben Tag gebrochen; dem Bleigießen geglaubt; einem Horoskop geglaubt;
  mir die Karten legen lassen; einen Geist gesehen; Angst im eigenen Keller gehabt; vor einer Spinne weggelaufen;
  wegen eines Insektenstichs beim Arzt gewesen; mir einen Knochen gebrochen; in Ohnmacht gefallen;
  beim Zahnarzt gelogen, wie oft ich Zahnseide benutze; einem Arzt gesagt, ich trinke kaum; Cola light zum Riesenmenü bestellt;
  ein Restaurant ohne Trinkgeld verlassen; Essen zurückgehen lassen; so getan, als würde mir ein Essen schmecken; etwas Abgelaufenes gegessen;
  Tiefkühlpizza ohne Ofen gegessen; Nudeln anbrennen lassen; Salz und Zucker verwechselt; den Rauchmelder beim Kochen ausgelöst;
  jemandem heimlich das Essen weggegessen; ein Geschenk am selben Tag gekauft; ein Geschenk bekommen und direkt vergessen, von wem;
  so getan, als freue ich mich über ein Geschenk; bei einer Hochzeit geweint; auf einer Hochzeit das Essen besser gefunden als die Trauung;
  ein Date nach zehn Minuten beenden wollen; einen Korb bekommen; jemandem einen falschen Namen gesagt; eine falsche Nummer herausgegeben;
  per Nachricht Schluss gemacht; einem Schwarm ein altes Foto geliked; heimlich in jemanden aus diesem Raum verliebt gewesen;
  das Handy von jemandem gelesen; ein Geheimnis weitererzählt; über jemanden gelästert, der dann im Raum stand;
  jemanden aus Versehen angerufen und aufgelegt; ein Lied falsch mitgesungen, jahrelang; ein Autogramm geholt; bei einer Fernsehsendung mitgemacht;
  in der Zeitung gestanden; eine Petition unterschrieben, ohne sie zu lesen; die AGB gelesen; einen Strafzettel nicht bezahlt;
  mit dem Fahrrad einen Unfall gehabt; durch eine Fahrprüfung gefallen; beim Einparken ein anderes Auto berührt; falsch getankt; die Polizei gerufen;
  mit der Polizei gesprochen, weil die Party zu laut war; aus einem Laden geflogen; Geld auf der Straße gefunden und behalten;
  mehr als 50 Euro im Casino verloren; im Lotto etwas gewonnen; etwas online gekauft und nie benutzt; mich heute schon über jemanden hier geärgert;
  heute Abend schon etwas verschüttet; in einen Pool gepinkelt; unter der Dusche gesungen; unter der Dusche gepinkelt;
  ein Pflaster im Schwimmbad verloren; beim Sprung vom Dreier die Badehose verloren; mich nicht vom Fünfer getraut;
  mit Schwimmflügeln über zehn Jahre geschwommen; beim Skifahren jemanden umgefahren; auf einem Pferd gesessen und Angst gehabt;
  einen Hund lieber begrüßt als den Besitzer; einem Tier ein Kostüm angezogen; ein Tier überfahren; eine Mücke nachts eine Stunde lang gejagt;
  eine Spinne mit dem Staubsauger eingesaugt; aus Versehen ein Insekt gegessen; Hundefutter probiert; Zahnpasta gegessen; Kleber gegessen;
  Sand gegessen; etwas vom Boden gegessen; etwas aus dem Müll zurückgeholt; Milch direkt aus der Packung getrunken;
  Nutella direkt mit dem Löffel gegessen; eine ganze Pizza allein gegessen; zweimal am selben Tag Döner gegessen;
  bei McDonald's nur wegen der Toilette gewesen; das Spielzeug aus der Juniortüte behalten; an der Supermarktkasse etwas zurücklegen müssen;
  mit zu wenig Geld im Restaurant gesessen; die Zeche geprellt; einen Kaugummi unter einen Tisch geklebt; in einen Kaugummi gefasst;
  in Hundekacke getreten und es nicht gemerkt; mit Klopapier am Schuh herumgelaufen; kein Klopapier gehabt und improvisiert;
  ein Klo verstopft und bin gegangen; auf der falschen Toilette gewesen; hinter einen Baum gepinkelt; in eine Flasche gepinkelt;
  mir vor Lachen in die Hose gemacht; im Kino gepupst; einen Pups auf jemand anderen geschoben; im Aufzug gepupst; beim ersten Date gepupst;
  mich auf einer Party übergeben; mich in einem Taxi übergeben; einen Filmriss gehabt; am Morgen nicht gewusst, wo ich bin;
  am Morgen fremde Schuhe angehabt; auf dem Boden neben dem Bett geschlafen; in der Badewanne geschlafen; in einer Vorlesung geschnarcht;
  beim Friseur eingeschlafen; in der Kirche gelacht; bei einer Beerdigung gelacht; bei einem Kinderfilm geweint; auf der Arbeit geweint;
  auf dem Klo geweint; vor Wut etwas an die Wand geworfen; mein Handy vor Wut geworfen; eine Tür eingetreten;
  in ein Haus eingebrochen, weil ich keinen Schlüssel hatte; jemanden im Badezimmer eingesperrt; in einem Aufzug festgesteckt;
  auf einer Achterbahn geschrien wie ein Kind; auf einer Achterbahn die Augen zu gehabt; in der Geisterbahn jemanden geschlagen;
  einen Horrorfilm ausgemacht; nach einem Horrorfilm mit Licht geschlafen; unter das Bett geschaut;
  mit einem Kuscheltier geschlafen, obwohl ich erwachsen war; ein Kuscheltier mit in den Urlaub genommen; mit meinem Spiegelbild geredet;
  vor dem Spiegel ein Bewerbungsgespräch geübt; vor dem Spiegel getanzt; in die Haarbürste gesungen; Luftgitarre auf einer Party gespielt;
  einen TikTok-Tanz gelernt; bei Karaoke mitgemacht; bei Karaoke ausgebuht worden; ein Instrument angefangen und aufgegeben;
  ein Lied für jemanden geschrieben; ein Gedicht für jemanden geschrieben; einen Liebesbrief bekommen;
  einen Liebesbrief geschrieben und nicht abgeschickt; „Willst du mit mir gehen“ auf einen Zettel geschrieben; jemanden im Kindergarten geheiratet;
  mich in einen Lehrer oder eine Lehrerin verguckt; mich in eine Zeichentrickfigur verguckt; mich in den Partner eines Freundes verguckt;
  jemanden geküsst und den Namen nicht gewusst; an einem Abend zwei Leute geküsst; jemanden aus dieser Runde geküsst; beim Küssen gelacht;
  beim Küssen mit den Zähnen zusammengestoßen; einen Knutschfleck versteckt; aus einem Fenster geklettert; mich vor den Eltern von jemandem versteckt;
  vom Partner den Namen verwechselt; „Ich liebe dich“ aus Versehen gesagt; auf „Ich liebe dich“ mit „Danke“ geantwortet; einen Ex gestalkt;
  einem Ex betrunken geschrieben; mit einem Ex wieder zusammengekommen; geghostet worden; ein Dating-Profil geschönt; beim Alter gelogen;
  bei der Körpergröße gelogen; ein altes Foto als Profilbild benutzt; ein Blind Date gehabt; ein Date in Jogginghose gehabt;
  bei einem Date die Rechnung geteilt und es bereut; ein Date durch einen Fake-Anruf beendet; so getan, als hätte ich jemanden nicht gesehen;
  so getan, als wäre ich nicht zu Hause; mich vor dem Postboten versteckt; ein Paket für den Nachbarn behalten; heimlich das WLAN vom Nachbarn benutzt;
  die Nachbarn belauscht; durch die Wand gegen Lärm geklopft; eine Beschwerde wegen Lärm bekommen; Post von einer Behörde ungeöffnet liegen lassen;
  eine Mahnung bekommen; die Steuererklärung am letzten Tag gemacht; beim Schwarzfahren erwischt worden; geblitzt worden;
  im Halteverbot abgeschleppt worden; mein Auto auf einem Parkplatz gesucht; in ein fremdes Auto eingestiegen;
  am Steuer laut gesungen und wurde gesehen; mich beim Fahren völlig verfahren; ein Handy am Steuer benutzt; ohne Führerschein ein Auto bewegt;
  einen Unfall gebaut; per Anhalter gefahren; den Bus um Sekunden verpasst; dem Bus hinterhergewunken; in der falschen Stadt ausgestiegen;
  am Flughafen ausgerufen worden; bei der Sicherheitskontrolle rausgezogen worden; meinen Koffer verloren; im Flugzeug geklatscht;
  im Flugzeug Panik gehabt; im Urlaub krank geworden; im Urlaub bestohlen worden; im Urlaub eine fremde Sprache erfunden;
  im Ausland etwas bestellt und nicht gewusst, was es ist; ein Souvenir gekauft und nie wieder angeschaut; Sand im Koffer nach Hause gebracht;
  eine Muschel geklaut; einen Stein als Haustier gehabt; einen imaginären Freund gehabt; an den Osterhasen geglaubt, bis es peinlich war;
  die Geschenke vor Weihnachten gefunden; ein Geschenk heimlich ausgepackt und wieder eingepackt; ein selbst gebasteltes Geschenk gehasst;
  einen Geburtstag vergessen; meinen eigenen Geburtstag allein gefeiert; eine Überraschungsparty verraten; eine Überraschungsparty bekommen;
  auf eine Party ohne Einladung gegangen; auf der falschen Party gelandet; mich krankgemeldet und dann feiern gegangen; blaugemacht wegen Kater;
  betrunken im Internet bestellt; betrunken gekocht; betrunken eine Nachricht an den Chef geschrieben; betrunken ein Verkehrsschild mitgenommen;
  ein Glas aus einer Kneipe mitgenommen; einen Kugelschreiber geklaut; einen Aschenbecher geklaut; als Kind Süßigkeiten geklaut;
  Geld aus dem Portemonnaie der Eltern genommen; die Eltern beim Taschengeld ausgetrickst; ein Zeugnis versteckt; eine Klassenarbeit versteckt;
  beim Abschreiben erwischt worden; nachsitzen müssen; zum Direktor gemusst; einen Klassenbucheintrag bekommen; auf Klassenfahrt nachts abgehauen;
  auf Klassenfahrt Alkohol dabeigehabt; jemandem im Schlaf ins Gesicht gemalt; im Schlaf ins Gesicht gemalt bekommen;
  jemandem einen Streich gespielt, der schiefging; einen Klingelstreich gemacht; einen Telefonstreich gemacht; am 1. April reingefallen;
  einem Kind eine erfundene Geschichte als wahr erzählt; Kindern das letzte Eis weggegessen; ein Kind beim Spielen absichtlich besiegt;
  heimlich gegoogelt, was ein Wort bedeutet; gelacht, obwohl ich den Witz nicht verstanden habe; genickt, obwohl ich nichts verstanden habe;
  dreimal „Wie bitte?“ gefragt und dann einfach Ja gesagt; einen Namen vergessen und bis heute nicht gefragt;
  jemandem gewinkt, der jemand anderen meinte; „Gleichfalls“ gesagt, als der Kellner guten Appetit wünschte; „Mama“ zu einer Lehrerin gesagt;
  am Telefon „Tschüss, hab dich lieb“ zum Kollegen gesagt; ein Kompliment falsch verstanden;
  jemanden gefragt, ob sie schwanger ist, und sie war es nicht; ein peinliches Foto gelöscht, das andere noch haben;
  eine Story gepostet und sofort gelöscht; aus Versehen live gegangen; meine eigenen Bilder geliked; ein Profil nur zum Stalken angelegt;
  einen fiesen Kommentar geschrieben; einen Kettenbrief weitergeleitet; in einem Gruppenchat auf Archivieren gedrückt;
  eine Familiengruppe stumm geschaltet; eine Nachricht gelöscht und gehofft, dass sie keiner sah; mehr als zehn Stunden am Tag gezockt;
  Geld für ein Handyspiel ausgegeben; einen Controller geworfen; eine Serie an einem Tag durchgeschaut; das Ende eines Films verraten;
  so getan, als kenne ich einen Film; so getan, als kenne ich eine Band; ein Festival ohne Dusche überstanden; auf einem Dixi-Klo stecken geblieben;
  auf einem Konzert ohnmächtig geworden; beim Crowdsurfen runtergefallen; eine Wette verloren und etwas Peinliches tun müssen;
  mir selbst die Haare geschnitten; mir die Haare gefärbt und es bereut; mir die Augenbrauen verhunzt; mich beim Rasieren schlimm geschnitten;
  ein Piercing bereut; ein Tattoo bereut; zu enge Schuhe gekauft, weil sie schön waren; Kleidung getragen und wieder zurückgebracht;
  Socken zweimal hintereinander getragen; Unterwäsche umgedreht noch mal getragen; zwei verschiedene Schuhe angehabt;
  ein Kleidungsstück den ganzen Tag falsch herum getragen; mit dem Preisschild am Pullover herumgelaufen; beim Bücken die Hose zerrissen;
  eine Woche lang nicht geduscht; Deo statt Dusche genommen; heute schon gelogen; heute noch nichts Vernünftiges gegessen;
  heute Abend schon an mein Bett gedacht; heute Abend heimlich aufs Handy geschaut; bei diesem Spiel geschummelt;
  bei diesem Spiel geschwiegen, obwohl ich dran gewesen wäre`);
