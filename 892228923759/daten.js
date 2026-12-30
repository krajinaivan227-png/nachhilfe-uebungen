window.HEFT = {
  vorname: "Michal",
  niveau: "B1",
  modus: "ruhig",
  hilfe: "en",
  stunden: [
    {
      id: "2026-09-09",
      titel: "Wortschatz: Alltag, Arbeit, Meinung",
      vokabeln: [
        { de: "verwenden", en: "to use", fr: "utiliser", beispiel: "Ich möchte Instagram weniger verwenden." },
        { de: "der Anzug", en: "the suit", fr: "le costume", beispiel: "Zur Hochzeit trägt er einen Anzug." },
        { de: "tragen", en: "to wear, to carry", fr: "porter", beispiel: "Ich trage gern ein Poloshirt." },
        { de: "die Auswahl", en: "the choice, the selection", fr: "le choix, la sélection", beispiel: "Im Geschäft gibt es eine große Auswahl." },
        { de: "kündigen", en: "to cancel, to hand in one's notice", fr: "résilier, démissionner", beispiel: "Er kündigt seinen Vertrag." },
        { de: "die Pension", en: "retirement, pension (Austrian German)", fr: "la retraite", beispiel: "Mein Onkel geht bald in Pension." },
        { de: "der Standpunkt", en: "the point of view", fr: "le point de vue", beispiel: "Meinem Standpunkt nach ist Bewegung wichtig." },
        { de: "unendlich", en: "infinite", fr: "infini", beispiel: "Das Universum ist vielleicht unendlich." },
        { de: "mindestens", en: "at least", fr: "au moins", beispiel: "Du solltest mindestens acht Stunden schlafen." },
        { de: "der Anlass", en: "the occasion, the reason", fr: "l'occasion, le motif", beispiel: "Zu diesem Anlass trägt man einen Anzug." }
      ],
      aufgaben: []
    },
    {
      id: "2026-09-16",
      titel: "Wortschatz: Gesellschaft, Wirtschaft, Medien",
      vokabeln: [
        { de: "der Bildschirm", en: "the screen", fr: "l'écran", beispiel: "Ich sitze den ganzen Tag vor dem Bildschirm." },
        { de: "die Entwicklung", en: "the development", fr: "le développement", beispiel: "Die Entwicklung der Technik geht schnell." },
        { de: "das Werkzeug", en: "the tool", fr: "l'outil", beispiel: "Ein Hammer ist ein Werkzeug." },
        { de: "die Wahl", en: "the election, the choice", fr: "l'élection, le choix", beispiel: "Die Wahl findet im Herbst statt." },
        { de: "das Privileg", en: "the privilege", fr: "le privilège", beispiel: "Bildung ist ein Privileg." },
        { de: "die Wirtschaft", en: "the economy", fr: "l'économie", beispiel: "Die Wirtschaft wächst." },
        { de: "verlängern", en: "to extend", fr: "prolonger", beispiel: "Ich verlängere meinen Vertrag um ein Jahr." },
        { de: "die Aufmerksamkeit", en: "the attention", fr: "l'attention", beispiel: "Danke für deine Aufmerksamkeit." },
        { de: "die Spende", en: "the donation", fr: "le don", beispiel: "Die Spende hilft Kindern in Not." },
        { de: "einseitig", en: "one-sided", fr: "unilatéral, partial", beispiel: "Der Bericht ist sehr einseitig." }
      ],
      aufgaben: []
    },
    {
      id: "2026-09-30",
      titel: "wenn, als, wie · Imperativ · Ordnungszahlen",
      vokabeln: [
        { de: "rostig", en: "rusty", fr: "rouillé", beispiel: "Das Fahrrad ist alt und rostig." },
        { de: "lachen", en: "to laugh", fr: "rire", beispiel: "Wir lachen über den Witz." },
        { de: "sich verbinden", en: "to connect (oneself)", fr: "se connecter", beispiel: "Das Handy verbindet sich mit dem WLAN." },
        { de: "zeigen", en: "to show", fr: "montrer", beispiel: "Der Künstler zeigt seine Bilder." },
        { de: "der Druck", en: "the pressure", fr: "la pression", beispiel: "Er hat viel Druck bei der Arbeit." },
        { de: "unfreundlich", en: "unfriendly", fr: "peu aimable", beispiel: "Der Verkäufer war unfreundlich." },
        { de: "die Wahrheit", en: "the truth", fr: "la vérité", beispiel: "Sag bitte die Wahrheit." },
        { de: "die Lüge", en: "the lie", fr: "le mensonge", beispiel: "Das ist eine Lüge." },
        { de: "wahrscheinlich", en: "probably", fr: "probablement", beispiel: "Morgen regnet es wahrscheinlich." },
        { de: "verzeihen", en: "to forgive", fr: "pardonner", beispiel: "Ich verzeihe dir den Fehler." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Wir treffen uns am ___ Juni.",
          optionen: ["dreißigsten", "dreißigten", "dreißigen"], richtig: 0,
          regel: "Ordnungszahlen: bis 19 mit -te (Ausnahmen: erste, dritte, siebte, achte), ab 20 mit -ste. Nach „am“ kommt -en: am dreißigsten Juni."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Das Eisen wird ___, wenn es regnet.",
          antworten: ["rostig"],
          regel: "der Rost → rostig. Aus Nomen werden Adjektive oft mit -ig."
        },
        {
          typ: "mc", stufe: 2,
          frage: "___ ich Kind war, habe ich oft gelacht.",
          optionen: ["Wenn", "Als", "Wie"], richtig: 1,
          regel: "als = ein Zeitpunkt oder eine Zeit in der Vergangenheit. wenn = Gegenwart, Zukunft oder wiederholt."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich fahre mit dem Rad, ___ es sonnig ist.",
          antworten: ["wenn"],
          regel: "wenn = immer, wenn das passiert (Gegenwart). Im Nebensatz steht das Verb am Ende."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Sie läuft schneller ___ ihr Bruder.",
          optionen: ["als", "wie"], richtig: 0,
          regel: "Komparativ (schneller) → als. Gleichheit (genauso schnell) → wie."
        },
        {
          typ: "zuordnen", stufe: 2,
          paare: [["Sei leise!", "Du (eine Person)"], ["Seid leise!", "Ihr (mehrere Personen)"], ["Seien Sie leise!", "Sie (höflich, formell)"]],
          regel: "Imperativ von sein: du → sei, ihr → seid, Sie → seien Sie."
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "verzeihe", "dir", "den", "Fehler"],
          loesung: "Ich verzeihe dir den Fehler",
          regel: "verzeihen: jemandem (Dativ) etwas (Akkusativ): dir den Fehler."
        },
        {
          typ: "zuordnen", stufe: 2,
          paare: [["freundlich", "die Freundlichkeit"], ["wahrscheinlich", "die Wahrscheinlichkeit"], ["schuldig", "die Schuld"], ["wahr", "die Wahrheit"]],
          regel: "Adjektiv → Nomen: oft -keit (nach -lich, -ig) oder -heit. Bei schuldig fällt -ig weg: die Schuld. Alle Nomen auf -keit und -heit sind feminin."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Welches Wort spricht man mit „ai“ (wie in „Eis“)?",
          optionen: ["bleiben", "Lied", "Wiese"], richtig: 0,
          regel: "ei = „ai“ (bleiben, verzeihen). ie = langes „i“ (Lied, Wiese)."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Mein Kollege hat seinen Job ___.",
          optionen: ["gekündigt", "verlängert", "verwendet"],
          richtig: 0,
          regel: "Wiederholung (09.09.): kündigen = to quit (a job)."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Er ___ im Büro immer einen Anzug. (tragen)",
          antworten: ["trägt"],
          regel: "Wiederholung (09.09.): tragen: ich trage, du trägst, er trägt."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich lerne ___ zwei Stunden pro Tag.",
          optionen: ["mindestens", "unendlich", "einseitig"],
          richtig: 0,
          regel: "Wiederholung (09.09.): mindestens = at least."
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["der Bildschirm", "Teil vom Computer, auf dem man das Bild sieht"], ["die Spende", "Geld, das man schenkt, um zu helfen"], ["das Werkzeug", "zum Beispiel ein Hammer"], ["einseitig", "zeigt nur eine Meinung"]],
          regel: "Wiederholung (16.09.): Wörter auf Deutsch erklären."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Kannst du den Vertrag um ein Jahr ___?",
          optionen: ["verlängern", "verwenden", "verlieren"],
          richtig: 0,
          regel: "Wiederholung (16.09.): verlängern = to extend (länger machen)."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Was machst du, wenn das Wetter schön ist? Was machst du, wenn du müde bist? Sprich 4 Sätze mit „wenn“. Nimm dich auf und höre dich an.",
          hinweis: "Zum Beispiel: Wenn ich müde bin, ... / Ich gehe spazieren, wenn ..."
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 5 Sätze über zwei Dinge, die du vergleichst (zum Beispiel zwei Städte, zwei Hobbys oder zwei Sportarten). Benutze „als“, „wie“ und „wenn“.",
          checkliste: [
            "Ich habe einen Komparativ mit „als“ benutzt (größer als ...).",
            "Ich habe „genauso ... wie“ oder „so ... wie“ benutzt.",
            "Ich habe mindestens einen wenn-Satz geschrieben, das Verb steht am Ende.",
            "Jeder Satz beginnt groß und endet mit einem Punkt."
          ],
          muster: "Fußball ist beliebter als Tennis. Tennis ist aber genauso schwer wie Fußball. Ich schaue gern Fußball, wenn das Wetter schlecht ist. Wenn ich Zeit habe, spiele ich auch selbst. Meine Freunde spielen besser als ich."
        }
      ]
    },
    {
      id: "2026-11-18",
      titel: "Zelten, Geräusche, Überraschungen · Wortfamilien",
      vokabeln: [
        { de: "das Geräusch", en: "the sound, the noise", fr: "le bruit", beispiel: "Wenn das Auto schnell fährt, gibt es viele Geräusche." },
        { de: "schummeln", en: "to cheat", fr: "tricher", beispiel: "Im Test darf man nicht schummeln." },
        { de: "zelten", en: "to camp (in a tent)", fr: "camper", beispiel: "Ich habe am Wochenende gezeltet." },
        { de: "der Schlafsack", en: "the sleeping bag", fr: "le sac de couchage", beispiel: "Im Zelt schlafe ich in einem warmen Schlafsack." },
        { de: "die Ausrüstung", en: "the equipment", fr: "l'équipement", beispiel: "Für das Zelten braucht man eine gute Ausrüstung." },
        { de: "vorbereitet sein", en: "to be prepared", fr: "être préparé", beispiel: "Ich war für das Wetter sehr gut vorbereitet." },
        { de: "die Überraschung", en: "the surprise", fr: "la surprise", beispiel: "Das Geschenk war eine schöne Überraschung." },
        { de: "besorgt", en: "worried, concerned", fr: "inquiet", beispiel: "Meine Mutter ist besorgt, weil ich krank bin." },
        { de: "grauenvoll", en: "awful, terrible", fr: "épouvantable", beispiel: "Die Internetverbindung ist heute grauenvoll." },
        { de: "anbieten", en: "to offer", fr: "offrir, proposer", beispiel: "Ich biete dir einen Kaffee an." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Am Wochenende habe ich mit Freunden ___.",
          optionen: ["gezeltet", "gezelten", "zeltet"], richtig: 0,
          regel: "zelten ist ein regelmäßiges Verb. Perfekt: haben + ge…t → ich habe gezeltet."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Die Internetverbindung ist ___. Ich höre dich kaum.",
          optionen: ["grauenvoll", "erfolgreich", "vorbereitet"], richtig: 0,
          regel: "grauenvoll = schrecklich = sehr schlimm."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Sprich bitte ___, das Baby schläft.",
          optionen: ["leise", "laut", "besorgt"], richtig: 0,
          regel: "leise = quiet, laut = loud. Das Gegenteil von leise ist laut."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wenn das Auto schnell fährt, ___ viele Geräusche.",
          optionen: ["gibt es", "es gibt"], richtig: 0,
          regel: "Der wenn-Satz steht auf Position 1. Danach kommt sofort das Verb: Wenn …, gibt es …"
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich war für das Wetter sehr gut ___. (vorbereiten)",
          antworten: ["vorbereitet"],
          regel: "vorbereiten → vorbereitet (ohne ge-, weil „bereiten“ schon die Vorsilbe be- hat)."
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "biete", "dir", "meine", "Hilfe", "an"],
          loesung: "Ich biete dir meine Hilfe an",
          regel: "anbieten ist trennbar: Das Verb steht auf Position 2, „an“ geht ans Ende."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Dieses ___ fahre ich mit dem Zug, nicht mit dem Auto.",
          antworten: ["Mal"],
          regel: "das Mal = the time (wie oft): dieses Mal, jedes Mal, das erste Mal."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Mein Bruder ___ manchmal beim Kartenspielen. (schummeln)",
          antworten: ["schummelt"],
          regel: "schummeln: ich schumm(e)le, du schummelst, er schummelt."
        },
        {
          typ: "zuordnen", stufe: 2,
          paare: [["erfolgreich", "der Erfolg"], ["streiten", "der Streit"], ["verbinden", "die Verbindung"], ["überraschend", "die Überraschung"]],
          regel: "Wortfamilien: Nomen auf -ung sind immer feminin (die Verbindung, die Überraschung)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Im Zelt schläft man meistens in einem ___.",
          optionen: ["Schlafsack", "Rucksack", "Schlafzimmer"], richtig: 0,
          regel: "schlafen + der Sack = der Schlafsack. Bei zusammengesetzten Nomen bestimmt das letzte Wort den Artikel."
        },
        {
          typ: "mc", stufe: 3,
          frage: "Meine Eltern sind ___, weil ich so spät nach Hause komme.",
          optionen: ["besorgt", "erfahren", "erfolgreich"], richtig: 0,
          regel: "besorgt sein = sich Sorgen machen (die Sorge)."
        },
        {
          typ: "mc", stufe: 3,
          frage: "Wir ___ sind nach der Wanderung total erschöpft.",
          optionen: ["beide", "beiden", "beides"], richtig: 0,
          regel: "wir beide / ihr beide, aber mit Artikel: die beiden. „beides“ steht für zwei Sachen (Ich nehme beides)."
        },
        {
          typ: "mc", stufe: 1,
          frage: "___ ich letzten Sommer gezeltet habe, war es in der Nacht sehr kalt.",
          optionen: ["Als", "Wenn", "Wie"], richtig: 0,
          regel: "Wiederholung (30.09.): als = ein Mal in der Vergangenheit, wenn = immer wieder oder Gegenwart/Zukunft."
        },
        {
          typ: "luecke", stufe: 1,
          text: "___ bitte ehrlich und sag die Wahrheit! (sein, du)",
          antworten: ["Sei"],
          regel: "Wiederholung (30.09.): Imperativ von sein: du → sei, ihr → seid, Sie → seien Sie."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Mein Geburtstag ist am ___ Mai.",
          optionen: ["zwanzigsten", "zwanzigten", "zwanzigen"], richtig: 0,
          regel: "Wiederholung (30.09.): Ordnungszahlen ab 20 mit -ste: am zwanzigsten."
        },
        {
          typ: "zuordnen", stufe: 2,
          paare: [["frei", "die Freiheit"], ["möglich", "die Möglichkeit"], ["krank", "die Krankheit"], ["schwierig", "die Schwierigkeit"]],
          regel: "Wiederholung (30.09.): Adjektiv → Nomen mit -heit oder -keit (nach -lich und -ig meist -keit). Immer feminin."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die ___ der Technik geht heute sehr schnell.",
          optionen: ["Entwicklung", "Spende", "Wahl"], richtig: 0,
          regel: "Wiederholung (16.09.): die Entwicklung = the development."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Erzähle von einem Ausflug oder einer Nacht draußen (zum Beispiel Zelten). Was hattest du dabei? Warst du gut vorbereitet? Was war überraschend? Sprich 5–6 Sätze im Perfekt. Nimm dich auf und höre dich an.",
          hinweis: "Zum Beispiel: Ich habe einmal am See gezeltet. Ich hatte einen Schlafsack dabei ... In der Nacht habe ich viele Geräusche gehört ..."
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 5–6 Sätze über ein Erlebnis draußen (Zelten, Wandern, Reise). Benutze mindestens drei neue Wörter aus dieser Stunde.",
          checkliste: [
            "Ich habe im Perfekt erzählt (habe gezeltet, bin gefahren ...).",
            "Ich habe mindestens drei Wörter aus der Stunde benutzt (Geräusch, Ausrüstung, vorbereitet, Überraschung ...).",
            "Ich habe einen wenn- oder als-Satz geschrieben und danach das Verb an Position 1 gestellt.",
            "Nomen schreibe ich groß, jeder Satz endet mit einem Punkt."
          ],
          muster: "Letzten Sommer habe ich mit Freunden am See gezeltet. Wir waren gut vorbereitet und hatten eine gute Ausrüstung: ein großes Zelt, warme Schlafsäcke und viel Essen. In der Nacht haben wir viele Geräusche gehört, das war ein bisschen grauenvoll. Als wir am Morgen aufgewacht sind, gab es eine Überraschung: Die Sonne schien und der See war ganz ruhig. Wenn ich wieder zelte, nehme ich eine noch wärmere Jacke mit."
        }
      ]
    },
    {
      id: "2026-11-26",
      titel: "Geld sparen und ausgeben · sich verhalten · ähnlich",
      vokabeln: [
        { de: "der Kragen", en: "the collar", fr: "le col", beispiel: "Der Hemdkragen ist zu eng." },
        { de: "ähnlich", en: "similar", fr: "semblable, similaire", beispiel: "Performance ist ähnlich wie Theater." },
        { de: "sich verhalten", en: "to behave", fr: "se comporter", beispiel: "Im Theater muss man sich ruhig verhalten." },
        { de: "das Verhalten", en: "the behaviour", fr: "le comportement", beispiel: "Sein Verhalten war sehr höflich." },
        { de: "das Angebot", en: "the offer", fr: "l'offre", beispiel: "Der Supermarkt hat heute ein gutes Angebot." },
        { de: "kaum", en: "hardly, barely", fr: "à peine, presque pas", beispiel: "Ich trinke kaum Alkohol." },
        { de: "sparen", en: "to save (money)", fr: "économiser", beispiel: "Ich spare jeden Monat 50 Euro." },
        { de: "ausgeben", en: "to spend (money)", fr: "dépenser", beispiel: "Er gibt zu viel Geld für Kleidung aus." },
        { de: "unabhängig", en: "independent", fr: "indépendant", beispiel: "Ich möchte finanziell unabhängig sein." },
        { de: "abhängig (von)", en: "dependent (on)", fr: "dépendant (de)", beispiel: "Viele Leute sind abhängig von ihrem Handy." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Der Teil vom Hemd, der um den Hals geht, heißt ___.",
          optionen: ["der Ärmel", "der Kragen", "die Tasche"], richtig: 1,
          regel: "der Kragen = the collar. Hemd + Kragen = der Hemdkragen (das letzte Wort bestimmt den Artikel)."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich habe diesen Monat ___ Geld. Ich kann nicht ins Kino gehen.",
          optionen: ["ähnlich", "unabhängig", "kaum"], richtig: 2,
          regel: "kaum = fast gar nicht (hardly)."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Mein Freund gibt jeden Monat zu viel Geld ___.",
          antworten: ["aus"],
          regel: "ausgeben ist trennbar: Das Verb steht auf Position 2, „aus“ geht ans Ende."
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "möchte", "mehr", "Geld", "sparen"],
          loesung: "Ich möchte mehr Geld sparen",
          regel: "Mit Modalverb (möchte) steht das zweite Verb im Infinitiv am Ende: … sparen."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Der Supermarkt hat heute ein gutes ___: zwei Pizzen für 10 Euro.",
          optionen: ["Verhalten", "Angebot", "Kragen"], richtig: 1,
          regel: "anbieten → das Angebot (the offer)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Im Theater muss man sich ruhig ___.",
          optionen: ["verhält", "verhielt", "verhalten"], richtig: 2,
          regel: "Nach einem Modalverb (muss) kommt der Infinitiv am Ende: sich verhalten."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Gestern ___ er sich im Stadion sehr laut. (verhalten, Präteritum)",
          antworten: ["verhielt"],
          regel: "sich verhalten ist unregelmäßig: er verhält sich – er verhielt sich – er hat sich verhalten."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wie hast du dich beim Vorstellungsgespräch ___?",
          optionen: ["verhalten", "geverhalten", "verhaltet"], richtig: 0,
          regel: "Partizip II von verhalten: verhalten (kein ge-, weil das Verb mit ver- beginnt)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Viele junge Leute wollen von ihren Eltern ___ sein.",
          optionen: ["ähnlich", "unabhängig", "kaum"], richtig: 1,
          regel: "unabhängig = independent, abhängig = dependent. Beide mit „von“."
        },
        {
          typ: "luecke", stufe: 3,
          text: "Fast alle Leute sind abhängig ___ Geld.",
          antworten: ["von"],
          regel: "abhängig von + Dativ / unabhängig von + Dativ (abhängig vom Wetter)."
        },
        {
          typ: "zuordnen", stufe: 2,
          paare: [["anbieten", "das Angebot"], ["sich verhalten", "das Verhalten"], ["ausgeben", "die Ausgabe"], ["abhängig", "die Abhängigkeit"]],
          regel: "Wortfamilien: Ein Infinitiv als Nomen ist neutral (das Verhalten). Nomen auf -keit sind feminin."
        },
        {
          typ: "mc", stufe: 3,
          frage: "Mein Bruder ist ___ Vater sehr ähnlich.",
          optionen: ["mein", "meinen", "meinem"], richtig: 2,
          regel: "jemandem ähnlich sein: ähnlich + Dativ (meinem Vater). Man kann auch sagen: ähnlich wie mein Vater."
        },
        {
          typ: "mc", stufe: 3,
          frage: "„Er trinkt kaum Alkohol.“ Was bedeutet das?",
          optionen: ["Er trinkt fast nie Alkohol.", "Er trinkt oft Alkohol.", "Er trinkt viel Alkohol, aber langsam."], richtig: 0,
          regel: "kaum = fast gar nicht, fast nie."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich ___ dir einen Kaffee an.",
          optionen: ["anbiete", "biete", "biete an"], richtig: 1,
          regel: "Wiederholung (18.11.): anbieten ist trennbar: Ich biete dir einen Kaffee an."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Am Wochenende haben wir am See ___. (zelten)",
          antworten: ["gezeltet"],
          regel: "Wiederholung (18.11.): zelten ist regelmäßig: haben + gezeltet."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wenn ich mehr Geld spare, ___ im Sommer nach Spanien.",
          optionen: ["ich fahre", "fahre ich"], richtig: 1,
          regel: "Wiederholung (18.11.): Der wenn-Satz steht auf Position 1, danach kommt sofort das Verb: …, fahre ich …"
        },
        {
          typ: "mc", stufe: 1,
          frage: "___ ich ein Kind war, habe ich kaum Geld ausgegeben.",
          optionen: ["Wenn", "Als", "Wie"], richtig: 1,
          regel: "Wiederholung (30.09.): als = ein Zeitpunkt oder eine Zeit in der Vergangenheit."
        },
        {
          typ: "zuordnen", stufe: 2,
          paare: [["der Schlafsack", "darin schläft man im Zelt"], ["die Ausrüstung", "alles, was man für eine Aktivität braucht"], ["schummeln", "beim Spielen nicht ehrlich sein"], ["grauenvoll", "sehr schlimm"]],
          regel: "Wiederholung (18.11.): Wörter auf Deutsch erklären."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Wie verhält man sich richtig im Theater und wie im Fußballstadion? Was ist ähnlich, was ist anders? Sprich 5–6 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Zum Beispiel: Im Theater muss man sich ruhig verhalten. Im Stadion darf man laut sein ... Ähnlich ist, dass ..."
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 5–6 Sätze über dich und Geld: Wofür gibst du Geld aus? Wofür sparst du? Möchtest du finanziell unabhängig sein?",
          checkliste: [
            "Ich habe „sparen“ und „ausgeben“ benutzt (und „aus“ ans Ende gestellt).",
            "Ich habe „kaum“ oder „abhängig/unabhängig von“ benutzt.",
            "Ich habe einen wenn-Satz geschrieben und danach das Verb an Position 1 gestellt.",
            "Nomen schreibe ich groß, jeder Satz endet mit einem Punkt."
          ],
          muster: "Ich gebe viel Geld für Essen und Fußballtickets aus. Für Kleidung gebe ich kaum Geld aus. Jeden Monat spare ich ein bisschen, weil ich im Sommer reisen möchte. Wenn ich genug Geld habe, kaufe ich mir einen neuen Laptop. Ich möchte finanziell unabhängig sein und nicht von anderen Leuten abhängig sein."
        }
      ]
    },
    {
      id: "2026-12-17",
      titel: "Müde oder ermüdend? · war/waren · Skifahren und Körper",
      vokabeln: [
        { de: "ermüdend", en: "tiring", fr: "fatigant", beispiel: "Die lange Wanderung war sehr ermüdend." },
        { de: "müde", en: "tired", fr: "fatigué", beispiel: "Nach dem Training bin ich immer müde." },
        { de: "die Müdigkeit", en: "the tiredness", fr: "la fatigue", beispiel: "Gegen die Müdigkeit hilft ein kurzer Spaziergang." },
        { de: "der Skistock (Schistock)", en: "the ski pole", fr: "le bâton de ski", beispiel: "Meine Skistöcke sind schwarz und orange." },
        { de: "gesegnet", en: "blessed", fr: "béni", beispiel: "Du bist gesegnet, dass du in den Bergen lebst." },
        { de: "der Segen", en: "the blessing", fr: "la bénédiction", beispiel: "Der Regen ist ein Segen für die Natur." },
        { de: "das Gesicht", en: "the face", fr: "le visage", beispiel: "Ich wasche mir das Gesicht mit kaltem Wasser." },
        { de: "zeigen", en: "to show", fr: "montrer", beispiel: "Ich kann es dir zeigen." },
        { de: "der Bauch", en: "the belly, the stomach", fr: "le ventre", beispiel: "Ich habe zu viel gegessen, mein Bauch tut weh." },
        { de: "Alle guten Dinge sind drei.", en: "Good things come in threes. / Third time's the charm.", fr: "Jamais deux sans trois.", beispiel: "Ich versuche es noch einmal. Alle guten Dinge sind drei!" }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Ich habe schlecht geschlafen. Heute bin ich sehr ___.",
          optionen: ["ermüdend", "müde", "die Müdigkeit"], richtig: 1,
          regel: "müde = tired (so fühlt sich eine Person). ermüdend = tiring (so ist eine Sache)."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Gestern ___ wir den ganzen Tag auf der Piste. (sein, Präteritum)",
          antworten: ["waren"],
          regel: "sein im Präteritum: ich war, du warst, er/sie/es war, wir waren, ihr wart, sie waren."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Die Sonne ist ___.",
          optionen: ["orangen", "gelbe", "gelb"], richtig: 2,
          regel: "Nach „sein“ hat das Adjektiv keine Endung: Die Sonne ist gelb. Aber: die gelbe Sonne."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Augen, Nase und Mund sind im ___.",
          optionen: ["Gesicht", "Bauch", "Segen"], richtig: 0,
          regel: "das Gesicht = the face, der Bauch = the belly."
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["ich", "war"], ["du", "warst"], ["wir", "waren"], ["ihr", "wart"]],
          regel: "Achtung bei du und ihr: du warst (mit -st), ihr wart (nur mit -t)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Der Weg auf den Berg war steil und sehr ___.",
          optionen: ["müde", "gesegnet", "ermüdend"], richtig: 2,
          regel: "Eine Sache (der Weg, die Arbeit) ist ermüdend. Danach ist die Person müde."
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "kann", "es", "dir", "zeigen"],
          loesung: "Ich kann es dir zeigen",
          regel: "Zwei Pronomen: zuerst Akkusativ (es), dann Dativ (dir). Der Infinitiv steht am Ende."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Kannst du ___ deine neuen Ski zeigen?",
          optionen: ["mich", "mir", "ich"], richtig: 1,
          regel: "zeigen + Dativ (Person) + Akkusativ (Sache): Ich zeige dir die Ski."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ein Skistock, zwei ___.",
          antworten: ["Skistöcke", "Schistöcke"],
          regel: "der Stock – die Stöcke (Umlaut + -e). In Österreich schreibt man oft auch „Schi“ statt „Ski“."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Das Nomen zu „müde“ heißt: die ___.",
          antworten: ["Müdigkeit"],
          regel: "müde → die Müdigkeit. Nomen auf -keit sind immer feminin."
        },
        {
          typ: "mc", stufe: 2,
          frage: "gesicht + massage: Welches Wort ist richtig?",
          optionen: ["das Gesichtmassage", "die Gesichtsmassage", "das Gesichtsmassage"], richtig: 1,
          regel: "das Gesicht + s + die Massage = die Gesichtsmassage. Das letzte Wort bestimmt den Artikel."
        },
        {
          typ: "luecke", stufe: 3,
          text: "Du bist gesegnet, ___ du so nah an den Bergen wohnst.",
          antworten: ["dass", "weil"],
          regel: "dass und weil leiten einen Nebensatz ein. Das Verb steht am Ende: …, dass du … wohnst."
        },
        {
          typ: "mc", stufe: 3,
          frage: "Du hast es schon zweimal versucht und versuchst es noch einmal. Was sagst du?",
          optionen: ["Alle guten Dinge sind drei!", "Alle gute Dinge sind drei!", "Alles guten Dinge ist drei!"], richtig: 0,
          regel: "Nach „alle“ endet das Adjektiv auf -en: alle guten Dinge."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Skifahren ist teuer. Ich gebe im Winter viel Geld dafür ___.",
          antworten: ["aus"],
          regel: "Wiederholung (26.11.): ausgeben ist trennbar: Ich gebe Geld aus."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich war so müde, ich konnte ___ die Augen offen halten.",
          optionen: ["ähnlich", "abhängig", "kaum"], richtig: 2,
          regel: "Wiederholung (26.11.): kaum = fast gar nicht (hardly)."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Beim Skifahren ist man abhängig ___ Wetter.",
          antworten: ["vom", "von dem"],
          regel: "Wiederholung (26.11.): abhängig von + Dativ. von + dem = vom."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wenn das Wetter schön ist, ___ in die Berge.",
          optionen: ["fahren wir", "wir fahren"], richtig: 0,
          regel: "Wiederholung (18.11.): Nach dem wenn-Satz kommt sofort das Verb: …, fahren wir …"
        },
        {
          typ: "zuordnen", stufe: 2,
          paare: [["vorbereitet", "Man hat alles geplant und dabei."], ["besorgt", "Man macht sich Sorgen."], ["unabhängig", "Man braucht keine Hilfe von anderen."], ["ähnlich", "Es ist fast gleich."]],
          regel: "Wiederholung (18.11. und 26.11.): Adjektive auf Deutsch erklären."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Erzähle von einem ermüdenden Tag, zum Beispiel beim Skifahren, beim Wandern oder bei der Arbeit. Wo warst du? Wie war das Wetter? Warum warst du müde? Sprich 5–6 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Zum Beispiel: Letzten Winter war ich in den Bergen. Das Wetter war ... Der Tag war ermüdend, weil ... Am Abend waren wir alle ..."
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 5–6 Sätze über einen Tag im Schnee oder in der Natur. Benutze „war/waren“ und mindestens drei neue Wörter aus dieser Stunde.",
          checkliste: [
            "Ich habe „war“ und „waren“ richtig benutzt.",
            "Ich habe „müde“ für Personen und „ermüdend“ für Sachen benutzt.",
            "Ich habe mindestens drei neue Wörter benutzt (Skistöcke, Gesicht, zeigen, gesegnet ...).",
            "Nomen schreibe ich groß, jeder Satz endet mit einem Punkt."
          ],
          muster: "Letzten Samstag war ich mit Freunden Ski fahren. Das Wetter war perfekt und die Sonne war warm im Gesicht. Ein Freund hat mir eine neue Piste gezeigt. Sie war sehr steil und ermüdend. Am Abend waren wir alle müde, aber glücklich. Wir sind gesegnet, dass wir so schöne Berge haben."
        }
      ]
    }
  ]
};
