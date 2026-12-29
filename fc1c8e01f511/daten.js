window.HEFT = {
  vorname: "Olga und Evan",
  niveau: "A1",
  modus: "spielerisch",
  hilfe: "fr",
  stunden: [
    {
      id: "2026-09-17",
      titel: "Wortschatz: drinnen, draußen, Wecker, Gesundheit",
      vokabeln: [
        { de: "drinnen", en: "inside", fr: "à l'intérieur", beispiel: "Bei Regen bleiben wir drinnen." },
        { de: "draußen", en: "outside", fr: "dehors, à l'extérieur", beispiel: "Heute spielen wir draußen Fußball." },
        { de: "wählen", en: "to choose", fr: "choisir", beispiel: "Ich wähle ein Eis." },
        { de: "die Zähne putzen", en: "to brush one's teeth", fr: "se laver les dents", beispiel: "Ich putze jeden Tag die Zähne." },
        { de: "die Comics", en: "the comics", fr: "les BD", beispiel: "Ich lese gern Comics." },
        { de: "laut", en: "loud", fr: "fort, bruyant", beispiel: "Der Wecker ist laut." },
        { de: "die Bewegung", en: "the movement, exercise", fr: "le mouvement", beispiel: "Bewegung ist gesund." },
        { de: "verlieren", en: "to lose", fr: "perdre", beispiel: "Ich verliere nie meinen Schlüssel." },
        { de: "der Schnupfen", en: "the runny nose, cold", fr: "le rhume", beispiel: "Ich habe Schnupfen und Husten." },
        { de: "Gute Besserung!", en: "Get well soon!", fr: "Bon rétablissement !", beispiel: "Du bist krank? Gute Besserung!" }
      ],
      aufgaben: []
    },
    {
      id: "2026-09-21",
      titel: "Wortschatz: Mittelalter, Straßenbahn, Körper",
      vokabeln: [
        { de: "das Mittelalter", en: "the Middle Ages", fr: "le Moyen Âge", beispiel: "Im Museum sehen wir Dinge aus dem Mittelalter." },
        { de: "kämpfen", en: "to fight", fr: "se battre", beispiel: "Die Ritter kämpfen mit Schwertern." },
        { de: "die Straßenbahn", en: "the tram", fr: "le tramway", beispiel: "Die Straßenbahn fährt durch die Stadt." },
        { de: "der Wecker", en: "the alarm clock", fr: "le réveil", beispiel: "Mein Wecker klingelt um sieben Uhr." },
        { de: "wecken", en: "to wake (someone)", fr: "réveiller (quelqu'un)", beispiel: "Ich wecke meinen Bruder um sieben Uhr." },
        { de: "gegen", en: "against", fr: "contre", beispiel: "Ich bin gegen Spinnen." },
        { de: "die Nase", en: "the nose", fr: "le nez", beispiel: "Meine Nase ist kalt." },
        { de: "atmen", en: "to breathe", fr: "respirer", beispiel: "Ich atme durch die Nase." },
        { de: "die Kopfschmerzen", en: "the headache", fr: "le mal de tête", beispiel: "Ich habe Kopfschmerzen." },
        { de: "der Wackelzahn", en: "the loose tooth", fr: "la dent qui bouge", beispiel: "Ich habe einen Wackelzahn." }
      ],
      aufgaben: []
    },
    {
      id: "2026-09-28",
      titel: "Taschengeld, Museum, weit und nah",
      vokabeln: [
        { de: "separat", en: "separately", fr: "séparément", beispiel: "Wir zahlen separat im Restaurant." },
        { de: "das Taschengeld", en: "the pocket money", fr: "l'argent de poche", beispiel: "Ich bekomme zehn Euro Taschengeld." },
        { de: "regelmäßig", en: "regularly", fr: "régulièrement", beispiel: "Ich lese regelmäßig Comics." },
        { de: "verbieten", en: "to forbid", fr: "interdire", beispiel: "Meine Eltern verbieten mir Süßigkeiten am Abend." },
        { de: "das Museum, die Museen", en: "the museum", fr: "le musée", beispiel: "Wir gehen oft in Museen." },
        { de: "das Bein", en: "the leg", fr: "la jambe", beispiel: "Meine Beine sind müde." },
        { de: "weit", en: "far", fr: "loin", beispiel: "Die Schweiz ist weit von hier." },
        { de: "nah", en: "near, close", fr: "proche", beispiel: "Die Schule ist nah." },
        { de: "vergessen", en: "to forget", fr: "oublier", beispiel: "Du vergisst immer deine Sachen." },
        { de: "empfehlen", en: "to recommend", fr: "recommander, conseiller", beispiel: "Ich empfehle dir ein Buch." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Wie heißt der Plural von „das Museum“?",
          optionen: ["die Museums", "die Museen", "die Museume"], richtig: 1,
          regel: "das Museum → die Museen. Merke: Das Wort endet im Plural auf -en.",
          uebers: { fr: "Quel est le pluriel de « das Museum » ?" }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Die Schule ist nur 200 Meter von meinem Haus. Sie ist ___.",
          optionen: ["weit", "nah"], richtig: 1,
          regel: "nah = proche, kurze Entfernung. weit = loin, lange Entfernung.",
          uebers: { fr: "Choisis le bon mot : loin ou proche ?" }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Du ___ immer deine Sachen.",
          antworten: ["vergisst"],
          regel: "vergessen: ich vergesse, du vergisst, er/sie vergisst.",
          uebers: { fr: "Complète avec la bonne forme de « vergessen »." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich ___ dir ein Buch.",
          antworten: ["empfehle"],
          regel: "empfehlen + Dativ: Ich empfehle dir ein Buch. (ich empfehle, du empfiehlst)",
          uebers: { fr: "Complète avec la bonne forme de « empfehlen »." }
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["das Taschengeld", "Kinder bekommen dieses Geld von den Eltern."], ["regelmäßig", "jede Woche, immer wieder"], ["verbieten", "Du sagst: Das darfst du nicht!"], ["separat", "nicht zusammen, getrennt"]],
          regel: "Das sind Erklärungen auf Deutsch. So kannst du neue Wörter auch selbst erklären.",
          uebers: { fr: "Associe chaque mot à son explication en allemand." }
        },
        {
          typ: "zuordnen", stufe: 2,
          paare: [["stehen", "gestanden"], ["sitzen", "gesessen"], ["verlieren", "verloren"], ["verbieten", "verboten"]],
          regel: "Das Partizip II ist hier unregelmäßig: stehen → gestanden, sitzen → gesessen, verlieren → verloren, verbieten → verboten.",
          uebers: { fr: "Associe le verbe à son participe passé (Partizip II)." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Wir", "zahlen", "getrennt", "im", "Restaurant"],
          loesung: "Wir zahlen getrennt im Restaurant",
          regel: "Das Verb steht an Position 2: Wir (1) zahlen (2).",
          uebers: { fr: "Remets les mots dans le bon ordre. Le verbe est en deuxième position." }
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Ich", "bekomme", "nicht", "regelmäßig", "Taschengeld"],
          loesung: "Ich bekomme nicht regelmäßig Taschengeld",
          regel: "„nicht“ steht hier vor „regelmäßig“ (nicht regelmäßig = unregelmäßig).",
          uebers: { fr: "Remets les mots dans le bon ordre." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Welcher Artikel passt? ___ Empfehlung",
          optionen: ["der", "die", "das"], richtig: 1,
          regel: "Wörter auf -ung sind fast immer feminin: die Empfehlung, die Bewegung, die Übung.",
          uebers: { fr: "Quel article convient ? Les mots en -ung sont presque toujours féminins." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich ___ meinen Bruder um sieben Uhr.",
          antworten: ["wecke"],
          regel: "jemanden wecken (Akkusativ): Ich wecke meinen Bruder.",
          uebers: { fr: "Complète avec la bonne forme de « wecken »." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Sprich 4 Sätze: Was ist nah? Was ist weit? Nimm dich auf und höre dich an.",
          hinweis: "Zum Beispiel: Die Schule ist nah. / Der Supermarkt ist ... / Frankreich ist weit von ...",
          uebers: { fr: "Dis 4 phrases : qu'est-ce qui est proche ? qu'est-ce qui est loin ? Enregistre-toi et écoute-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 4 Sätze über Taschengeld. Bekommst du Taschengeld? Wie oft? Was kaufst du?",
          checkliste: [
            "Ich habe das Wort „Taschengeld“ benutzt.",
            "Ich habe „regelmäßig“ oder „nicht regelmäßig“ benutzt.",
            "Das Verb steht in jedem Satz an Position 2.",
            "Jeder Satz beginnt groß und endet mit einem Punkt."
          ],
          muster: "Ich bekomme regelmäßig Taschengeld. Ich bekomme zehn Euro im Monat. Ich kaufe Comics und Eis. Ich vergesse mein Geld nie.",
          uebers: { fr: "Écris 4 phrases sur l'argent de poche. En reçois-tu ? À quelle fréquence ? Que t'achètes-tu ?" }
        }
      ]
    },
    {
      id: "2026-10-05",
      titel: "Zimmer, Gegenteile, zu zweit, zu dritt",
      vokabeln: [
        { de: "zeichnen", en: "to draw", fr: "dessiner", beispiel: "Ich zeichne einen Dinosaurier." },
        { de: "suchen", en: "to look for", fr: "chercher", beispiel: "Ich suche meine Sachen." },
        { de: "zu dritt", en: "the three of us", fr: "à trois", beispiel: "Wir haben zu dritt Tennis gespielt." },
        { de: "der Rechtshänder", en: "right-handed person", fr: "le droitier", beispiel: "Im Tennis bin ich Rechtshänder." },
        { de: "dünn", en: "thin", fr: "mince", beispiel: "Die Katze ist dünn." },
        { de: "empfehlen", en: "to recommend", fr: "recommander", beispiel: "Ich empfehle dir das Buch." },
        { de: "verboten", en: "forbidden", fr: "interdit", beispiel: "Das ist verboten." },
        { de: "raten", en: "to guess", fr: "deviner", beispiel: "Rate mal, wie alt ich bin!" },
        { de: "das Wohnzimmer", en: "the living room", fr: "le salon", beispiel: "Wir spielen im Wohnzimmer." },
        { de: "die Versicherungskarte", en: "the health insurance card", fr: "la carte d'assurance maladie", beispiel: "Im Krankenhaus brauchst du die Versicherungskarte." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["das Wohnzimmer", "le salon"], ["das Badezimmer", "la salle de bain"], ["die Küche", "la cuisine"], ["das Schlafzimmer", "la chambre"]],
          regel: "Die Zimmer in der Wohnung.",
          uebers: { fr: "Relie les pièces de la maison." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wir sind drei Personen. Wir spielen ___.",
          optionen: ["zu dritt", "zu zweit", "allein"], richtig: 0,
          regel: "allein = 1, zu zweit = 2, zu dritt = 3, zu viert = 4.",
          uebers: { fr: "Nous sommes trois. Nous jouons ..." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Das Gegenteil von dick ist ___.",
          optionen: ["dünn", "nah", "weit"], richtig: 0,
          regel: "dick = gros, dünn = mince.",
          uebers: { fr: "Le contraire de « dick » (gros) est ..." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Das Gegenteil von weit ist ___.",
          optionen: ["nah", "dünn", "dick"], richtig: 0,
          regel: "weit = loin, nah = proche.",
          uebers: { fr: "Le contraire de « weit » (loin) est ..." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich ___ meine Sachen.",
          antworten: ["suche"],
          regel: "suchen: ich suche, du suchst, er sucht.",
          uebers: { fr: "Complète avec « suchen » (chercher)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Kaugummi ist in der Schule ___.",
          antworten: ["verboten"],
          regel: "verbieten (interdire) → verboten (interdit).",
          uebers: { fr: "Complète : le chewing-gum est interdit à l'école." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "empfehle", "dir", "das", "Buch"],
          loesung: "Ich empfehle dir das Buch",
          regel: "empfehlen: wem? (dir) + was? (das Buch).",
          uebers: { fr: "Remets les mots dans l'ordre." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich ___ einen Dinosaurier.",
          antworten: ["zeichne"],
          regel: "zeichnen: ich zeichne, du zeichnest.",
          uebers: { fr: "Complète avec « zeichnen » (dessiner)." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Beschreibe deine Wohnung: Welche Zimmer gibt es? Was machst du dort? Sprich 3 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Es gibt ein Wohnzimmer, eine Küche ... / In der Küche essen wir.",
          uebers: { fr: "Décris ton appartement en 3 phrases. Enregistre-toi." }
        }
      ]
    },
    {
      id: "2026-10-18",
      titel: "Der erste, der zweite, Schmerzen, Zimmer",
      vokabeln: [
        { de: "der Gegner", en: "the opponent", fr: "l'adversaire", beispiel: "Ich kenne meinen Gegner nicht." },
        { de: "das Gemüse", en: "vegetables", fr: "les légumes", beispiel: "Spinat ist ein Gemüse." },
        { de: "die Ferien", en: "the holidays", fr: "les vacances", beispiel: "Nächste Woche sind Ferien." },
        { de: "normalerweise", en: "normally", fr: "normalement", beispiel: "Normalerweise schlafe ich bis acht Uhr." },
        { de: "duschen", en: "to shower", fr: "se doucher", beispiel: "Ich dusche mit warmem Wasser." },
        { de: "die Kopfschmerzen", en: "headache", fr: "le mal de tête", beispiel: "Ich habe Kopfschmerzen." },
        { de: "die Bauchschmerzen", en: "stomach ache", fr: "le mal de ventre", beispiel: "Er hat Bauchschmerzen." },
        { de: "das Krankenhaus", en: "the hospital", fr: "l'hôpital", beispiel: "Mein Freund geht ins Krankenhaus." },
        { de: "malen", en: "to paint", fr: "peindre", beispiel: "Ich male ein Bild." },
        { de: "der dritte Platz", en: "third place", fr: "la troisième place", beispiel: "Spinat ist auf dem dritten Platz." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["die Kopfschmerzen", "le mal de tête"], ["die Bauchschmerzen", "le mal de ventre"], ["die Halsschmerzen", "le mal de gorge"], ["die Beinschmerzen", "le mal aux jambes"]],
          regel: "Körperteil + Schmerzen: der Kopf → die Kopfschmerzen.",
          uebers: { fr: "Relie les douleurs." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Was machst du im Badezimmer?",
          optionen: ["Ich dusche und putze meine Zähne.", "Ich koche das Essen.", "Ich schlafe im Bett."], richtig: 0,
          regel: "das Badezimmer: duschen, Zähne putzen.",
          uebers: { fr: "Que fais-tu dans la salle de bain ?" }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wo schläfst du?",
          optionen: ["Im Schlafzimmer.", "In der Küche.", "Im Badezimmer."], richtig: 0,
          regel: "im = in dem (Wo? → Dativ).",
          uebers: { fr: "Où dors-tu ?" }
        },
        {
          typ: "luecke", stufe: 1,
          text: "1. der erste, 2. der zweite, 3. der ___",
          antworten: ["dritte"],
          regel: "der erste und der dritte sind besonders. Sonst: vier → der vierte, fünf → der fünfte.",
          uebers: { fr: "Complète : premier, deuxième, troisième." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "4. der vierte, 5. der ___",
          antworten: ["fünfte"],
          regel: "Zahl + -te: fünf → der fünfte.",
          uebers: { fr: "Complète : quatrième, cinquième." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Mein Freund hat Fußschmerzen. Er geht ___ Krankenhaus.",
          optionen: ["ins", "im", "in der"], richtig: 0,
          regel: "Wohin? → ins (in das) Krankenhaus. Wo? → im Krankenhaus.",
          uebers: { fr: "Il va à l'hôpital : « ins » ou « im » ?" }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Normalerweise", "schlafe", "ich", "bis", "acht", "Uhr"],
          loesung: "Normalerweise schlafe ich bis acht Uhr",
          regel: "Das Verb steht auf Position 2.",
          uebers: { fr: "Remets les mots dans l'ordre." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Spinat ist ein ___.",
          antworten: ["Gemüse"],
          regel: "das Gemüse = les légumes.",
          uebers: { fr: "Complète : les épinards sont un légume." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Was machst du in den Ferien? Sprich 3 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "In den Ferien spiele ich ... / schlafe ich ... / zeichne ich ...",
          uebers: { fr: "Que fais-tu pendant les vacances ? Dis 3 phrases." }
        }
      ]
    },
    {
      id: "2026-10-20",
      titel: "Lesetext: Ein Tag in Wien",
      vokabeln: [
        { de: "der Unterschied", en: "the difference", fr: "la différence", beispiel: "Ich kenne den Unterschied." },
        { de: "am Handy", en: "on the phone", fr: "sur le portable", beispiel: "Ich spiele am Handy." },
        { de: "sich entspannen", en: "to relax", fr: "se détendre", beispiel: "Ich entspanne mich zu Hause." },
        { de: "die Pflaume", en: "the plum", fr: "la prune", beispiel: "Die Pflaume hat einen Kern." },
        { de: "versprechen", en: "to promise", fr: "promettre", beispiel: "Ich verspreche dir, dass ich komme." },
        { de: "die Hauptstadt", en: "the capital", fr: "la capitale", beispiel: "Wien ist die Hauptstadt von Österreich." },
        { de: "der Turm", en: "the tower", fr: "la tour", beispiel: "Die Glocke hängt im Turm." },
        { de: "die Glocke", en: "the bell", fr: "la cloche", beispiel: "Die Pummerin ist eine große Glocke." },
        { de: "das Riesenrad", en: "the Ferris wheel", fr: "la grande roue", beispiel: "Im Prater fahren sie mit dem Riesenrad." },
        { de: "die Straßenbahn", en: "the tram", fr: "le tramway", beispiel: "Sie fahren mit der Straßenbahn." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Was ist die Hauptstadt von Österreich?",
          optionen: ["Wien", "Salzburg", "Graz"], richtig: 0,
          regel: "Wien ist die Hauptstadt von Österreich.",
          uebers: { fr: "Quelle est la capitale de l'Autriche ?" }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wie fährt Familie Huber in die Innenstadt?",
          optionen: ["Mit der U-Bahn.", "Mit dem Fahrrad.", "Mit dem Auto."], richtig: 0,
          regel: "Im Text: Das Auto bleibt im Parkhaus, sie fahren mit der U-Bahn weiter.",
          uebers: { fr: "Comment la famille Huber va-t-elle au centre-ville ?" }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Was ist die Pummerin?",
          optionen: ["Eine große Glocke.", "Eine Kirche.", "Ein Park."], richtig: 0,
          regel: "Die Pummerin ist die größte Glocke Österreichs. Sie hängt im Stephansdom.",
          uebers: { fr: "Qu'est-ce que la Pummerin ?" }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Was essen sie beim Würstelstand?",
          optionen: ["Eine Burenwurst.", "Ein Schnitzel.", "Eine Pizza."], richtig: 0,
          regel: "Beim Würstelstand essen sie eine Burenwurst. Das Schnitzel essen sie später.",
          uebers: { fr: "Que mangent-ils au stand de saucisses ?" }
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["die Kirche", "l'église"], ["das Riesenrad", "la grande roue"], ["die Straßenbahn", "le tramway"], ["der Turm", "la tour"]],
          regel: "Wörter aus dem Text.",
          uebers: { fr: "Relie les mots du texte." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich ___ mich zu Hause.",
          antworten: ["entspanne"],
          regel: "sich entspannen: ich entspanne mich, du entspannst dich.",
          uebers: { fr: "Complète : je me détends à la maison." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich verspreche dir, dass ich heute in den Park ___.",
          optionen: ["gehe", "geht", "gehst"], richtig: 0,
          regel: "Nach dass steht das Verb am Ende: ..., dass ich in den Park gehe.",
          uebers: { fr: "Choisis la bonne forme du verbe." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Wien", "ist", "die", "Hauptstadt", "von", "Österreich"],
          loesung: "Wien ist die Hauptstadt von Österreich",
          regel: "Das Verb steht auf Position 2.",
          uebers: { fr: "Remets les mots dans l'ordre." }
        },
        {
          typ: "sprechen", stufe: 3,
          auftrag: "Was möchtest du in Wien sehen? Sprich 3 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Ich möchte ... sehen. / Ich möchte mit dem Riesenrad fahren.",
          uebers: { fr: "Que voudrais-tu voir à Vienne ? Dis 3 phrases." }
        }
      ]
    },
    {
      id: "2026-10-26",
      titel: "Wochentage, kein, Wörter aus dem Park",
      vokabeln: [
        { de: "die Rutsche", en: "the slide", fr: "le toboggan", beispiel: "Im Park gibt es eine Rutsche." },
        { de: "rutschen", en: "to slide", fr: "glisser", beispiel: "Ich rutsche gern." },
        { de: "scheinen", en: "to shine", fr: "briller", beispiel: "Die Sonne scheint." },
        { de: "in der Nähe", en: "nearby", fr: "à côté, près", beispiel: "Der Park ist in der Nähe." },
        { de: "das Obst", en: "fruit", fr: "les fruits", beispiel: "Ich esse gern Obst." },
        { de: "besteigen", en: "to climb", fr: "monter (en haut de)", beispiel: "Man kann den Turm besteigen." },
        { de: "der Hai", en: "the shark", fr: "le requin", beispiel: "Im Aquarium habe ich einen Hai gesehen." },
        { de: "die Krücken", en: "the crutches", fr: "les béquilles", beispiel: "Er geht mit Krücken." },
        { de: "die Impfung", en: "the vaccination", fr: "le vaccin", beispiel: "Ich habe beim Arzt eine Impfung bekommen." }
      ],
      aufgaben: [
        {
          typ: "luecke", stufe: 1,
          text: "Montag, Dienstag, ___, Donnerstag",
          antworten: ["Mittwoch"],
          regel: "Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag.",
          uebers: { fr: "Complète les jours de la semaine." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Freitag, Samstag, ___",
          antworten: ["Sonntag"],
          regel: "Sonntag kommt von die Sonne.",
          uebers: { fr: "Complète les jours de la semaine." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Halloween ist am Samstag. Welcher Tag ist vor Samstag?",
          optionen: ["Freitag", "Sonntag", "Montag"], richtig: 0,
          regel: "Freitag, dann Samstag, dann Sonntag.",
          uebers: { fr: "Quel jour vient avant samedi ?" }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich mag ___ Pflaumen.",
          optionen: ["keine", "nicht", "kein"], richtig: 0,
          regel: "Nomen ohne Artikel → kein/keine. Pflaumen (Plural) → keine Pflaumen.",
          uebers: { fr: "Je n'aime pas les prunes : choisis la bonne négation." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die Sonne ___ heute nicht.",
          optionen: ["scheint", "scheinst", "scheinen"], richtig: 0,
          regel: "die Sonne = sie → sie scheint.",
          uebers: { fr: "Choisis la bonne forme de « scheinen »." }
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["der Hai", "le requin"], ["die Rutsche", "le toboggan"], ["die Impfung", "le vaccin"], ["die Krücken", "les béquilles"]],
          regel: "Neue Wörter der Stunde.",
          uebers: { fr: "Relie les mots." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Der", "Park", "ist", "in", "der", "Nähe"],
          loesung: "Der Park ist in der Nähe",
          regel: "in der Nähe = près d'ici.",
          uebers: { fr: "Remets les mots dans l'ordre." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich ___ mich draußen.",
          optionen: ["entspanne", "entspannst", "entspannt"], richtig: 0,
          regel: "ich entspanne mich, du entspannst dich, er entspannt sich.",
          uebers: { fr: "Choisis la bonne forme." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wir spielen ___: Olga, Evan und Mama.",
          optionen: ["zu dritt", "zu zweit", "allein"],
          richtig: 0,
          regel: "Wiederholung (05.10.): zu zweit = 2, zu dritt = 3, zu viert = 4.",
          uebers: { fr: "Choisis la bonne réponse." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich ___ meinen Schlüssel. (suchen)",
          antworten: ["suche"],
          regel: "Wiederholung (05.10.): suchen: ich suche, du suchst, er sucht.",
          uebers: { fr: "Conjugue « suchen » (ich)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Mein Kopf tut weh. Ich habe ___.",
          optionen: ["Kopfschmerzen", "Bauchschmerzen", "Zahnschmerzen"],
          richtig: 0,
          regel: "Wiederholung (18.10.): der Kopf → die Kopfschmerzen.",
          uebers: { fr: "Choisis le bon mot." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Der Opa ist ___ Krankenhaus.",
          optionen: ["im", "ins", "in die"],
          richtig: 0,
          regel: "Wiederholung (18.10.): Wo? → im Krankenhaus. Wohin? → ins Krankenhaus.",
          uebers: { fr: "Choisis : où est-il ?" }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Platz 3 = der ___ Platz",
          optionen: ["dritte", "dreite", "drei"],
          richtig: 0,
          regel: "Wiederholung (18.10.): der erste, der zweite, der dritte, der vierte.",
          uebers: { fr: "Choisis la bonne forme." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Am Abend entspanne ich ___.",
          antworten: ["mich"],
          regel: "Wiederholung (20.10.): sich entspannen: ich entspanne mich, du entspannst dich.",
          uebers: { fr: "Complète avec le pronom réfléchi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 4 Sätze: Was machst du an Halloween? Welcher Tag ist das?",
          checkliste: [
            "Ich habe einen Wochentag genannt.",
            "Das Verb steht auf Position 2.",
            "Ich habe mindestens ein neues Wort benutzt.",
            "Jeder Satz beginnt groß und endet mit einem Punkt."
          ],
          muster: "Halloween ist am Samstag. Am Abend gehe ich mit Freunden raus. Wir essen viele Süßigkeiten. Danach entspanne ich mich zu Hause.",
          uebers: { fr: "Écris 4 phrases : que fais-tu à Halloween ?" }
        }
      ]
    },
    {
      id: "2026-11-02",
      titel: "impfen, bleiben, verboten, prächtig",
      vokabeln: [
        { de: "impfen", en: "to vaccinate", fr: "vacciner", beispiel: "Der Arzt impft meinen Bruder." },
        { de: "der Nachbar / die Nachbarin", en: "the neighbour", fr: "le voisin / la voisine", beispiel: "Unser Nachbar ist sehr nett." },
        { de: "verbieten", en: "to forbid", fr: "interdire", beispiel: "Mama verbietet das Handy am Tisch." },
        { de: "verboten", en: "forbidden", fr: "interdit", beispiel: "Das ist verboten." },
        { de: "bleiben", en: "to stay", fr: "rester", beispiel: "Ich bleibe heute zu Hause." },
        { de: "zu Hause", en: "at home", fr: "à la maison", beispiel: "Ich bin zu Hause." },
        { de: "beeindruckt sein", en: "to be impressed", fr: "être impressionné", beispiel: "Ich bin von dir beeindruckt." },
        { de: "prächtig", en: "magnificent", fr: "magnifique, splendide", beispiel: "Dein Pullover ist prächtig." },
        { de: "bewundern", en: "to admire", fr: "admirer", beispiel: "Ich bewundere die Mathematik." },
        { de: "eine Rast machen", en: "to take a break", fr: "faire une pause", beispiel: "Beim Wandern machen wir eine Rast." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Der Arzt ___ meinen Bruder.",
          optionen: ["impft", "impfst", "impfen"], richtig: 0,
          regel: "impfen: ich impfe, du impfst, er impft.",
          uebers: { fr: "Choisis la bonne forme de « impfen » (vacciner)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich ___ heute zu Hause.",
          optionen: ["bleibe", "bleibst", "bleibt"], richtig: 0,
          regel: "bleiben: ich bleibe, du bleibst, er bleibt.",
          uebers: { fr: "Choisis la bonne forme de « bleiben » (rester)." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich bleibe heute zu ___.",
          antworten: ["Hause"],
          regel: "zu Hause = à la maison (Wo?). nach Hause = vers la maison (Wohin?).",
          uebers: { fr: "Complète : je reste à la maison." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Am Handy spielen ist in der Schule ___.",
          optionen: ["verboten", "verbieten", "verbiete"], richtig: 0,
          regel: "verbieten → verboten (interdit): Das ist verboten.",
          uebers: { fr: "Choisis : c'est interdit." }
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["der Nachbar", "le voisin"], ["die Nachbarin", "la voisine"], ["die Impfung", "le vaccin"], ["das Rezept (vom Arzt)", "l'ordonnance"]],
          regel: "Neue Wörter der Stunde. Achtung: das Rezept ist auch la recette (Kochrezept).",
          uebers: { fr: "Relie les mots." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Dein schwarzer Pullover ist sehr, sehr schön. Er ist ___.",
          optionen: ["prächtig", "verboten", "müde"], richtig: 0,
          regel: "prächtig = wunderschön, sehr sehr schön.",
          uebers: { fr: "Choisis le bon mot : magnifique." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich ___ die Mathematik. (bewundern)",
          antworten: ["bewundere"],
          regel: "bewundern: ich bewundere, du bewunderst, er bewundert.",
          uebers: { fr: "Conjugue « bewundern » (admirer) avec « ich »." }
        },
        {
          typ: "mc", stufe: 3,
          frage: "Ich bin ___ dir beeindruckt.",
          optionen: ["von", "mit", "für"], richtig: 0,
          regel: "beeindruckt sein von: Ich bin von dir beeindruckt.",
          uebers: { fr: "Choisis : je suis impressionné par toi." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wir wandern schon lange. Jetzt machen wir eine ___.",
          optionen: ["Rast", "Rutsche", "Impfung"], richtig: 0,
          regel: "eine Rast machen = eine Pause machen (faire une pause).",
          uebers: { fr: "Choisis le bon mot : faire une pause." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Am ___ gehe ich schlafen.",
          optionen: ["Abend", "Mittag", "Morgen"], richtig: 0,
          regel: "der Morgen (le matin), der Mittag (le midi), der Abend (le soir). Mit am: am Abend.",
          uebers: { fr: "Le soir, je vais dormir : choisis le bon mot." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Der", "Arzt", "impft", "meinen", "Bruder"],
          loesung: "Der Arzt impft meinen Bruder",
          regel: "Das Verb steht auf Position 2. mein Bruder → meinen Bruder (Akkusativ).",
          uebers: { fr: "Remets les mots dans l'ordre." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Montag, ___, Mittwoch",
          antworten: ["Dienstag"],
          regel: "Wiederholung (26.10.): Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag.",
          uebers: { fr: "Complète les jours de la semaine." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich esse ___ Obst.",
          optionen: ["kein", "nicht", "keine"], richtig: 0,
          regel: "Wiederholung (26.10.): das Obst → kein Obst. Nomen ohne Artikel → kein/keine.",
          uebers: { fr: "Je ne mange pas de fruits : choisis la bonne négation." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Im Park gibt es eine ___. Ich rutsche gern.",
          optionen: ["Rutsche", "Glocke", "Krücke"], richtig: 0,
          regel: "Wiederholung (26.10.): rutschen → die Rutsche.",
          uebers: { fr: "Choisis le bon mot (toboggan)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Im Prater fahren sie mit dem ___.",
          optionen: ["Riesenrad", "Turm", "Hai"], richtig: 0,
          regel: "Wiederholung (20.10.): das Riesenrad = la grande roue.",
          uebers: { fr: "Choisis le bon mot (grande roue)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Platz 1 = der ___ Platz",
          optionen: ["erste", "einste", "eins"], richtig: 0,
          regel: "Wiederholung (18.10.): der erste, der zweite, der dritte, der vierte.",
          uebers: { fr: "Choisis la bonne forme (premier)." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Was ist bei dir zu Hause verboten? Sprich 3 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Bei uns ist … verboten. / Am Tisch ist … verboten. / Am Abend bleibe ich …",
          uebers: { fr: "Qu'est-ce qui est interdit chez toi ? Dis 3 phrases. Enregistre-toi et écoute-toi." }
        }
      ]
    },
    {
      id: "2026-11-23",
      titel: "aussuchen, ausleihen, bestellen, Dorf und Stadt",
      vokabeln: [
        { de: "die Wissenschaft", en: "science", fr: "la science", beispiel: "Chemie und Physik sind Wissenschaften." },
        { de: "aussuchen", en: "to choose, to pick", fr: "choisir", beispiel: "Ich suche mein Geschenk aus." },
        { de: "ausleihen", en: "to borrow", fr: "emprunter", beispiel: "Ich habe Bücher ausgeliehen." },
        { de: "beenden", en: "to finish", fr: "finir, terminer", beispiel: "Wir beenden das Spiel." },
        { de: "bestellen", en: "to order", fr: "commander", beispiel: "Ich bestelle Pizza." },
        { de: "das Müsli", en: "the muesli, cereal", fr: "le muesli, les céréales", beispiel: "Ich esse Müsli zum Frühstück." },
        { de: "schicken", en: "to send", fr: "envoyer", beispiel: "Ich schicke einen Brief." },
        { de: "die Bushaltestelle", en: "the bus stop", fr: "l'arrêt de bus", beispiel: "Ich sehe eine Bushaltestelle." },
        { de: "das Dorf", en: "the village", fr: "le village", beispiel: "Ich wohne in einem Dorf." },
        { de: "der Dieb", en: "the thief", fr: "le voleur", beispiel: "Die Polizei sucht den Dieb." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Ich ___ mein Geschenk aus.",
          optionen: ["suche", "suchst", "sucht"], richtig: 0,
          regel: "aussuchen ist trennbar: ich suche … aus. Das „aus“ steht am Ende.",
          uebers: { fr: "Choisis la bonne forme de « aussuchen » (choisir)." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "suche", "ein", "Buch", "aus"],
          loesung: "Ich suche ein Buch aus",
          regel: "Trennbares Verb: suche auf Position 2, aus ganz am Ende.",
          uebers: { fr: "Remets les mots dans l'ordre." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich habe Bücher ___.",
          optionen: ["ausgeliehen", "ausgeleiht", "geausleiht"], richtig: 0,
          regel: "ausleihen → ich habe ausgeliehen. Bei trennbaren Verben steht „ge“ in der Mitte.",
          uebers: { fr: "Choisis le participe passé de « ausleihen » (emprunter)." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich ___ eine Pizza. (bestellen)",
          antworten: ["bestelle"],
          regel: "bestellen: ich bestelle, du bestellst, er bestellt.",
          uebers: { fr: "Conjugue « bestellen » (commander) avec « ich »." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich esse ___ zum Frühstück.",
          optionen: ["Müsli", "Dieb", "Dorf"], richtig: 0,
          regel: "das Müsli = le muesli, les céréales.",
          uebers: { fr: "Je mange des céréales au petit-déjeuner : choisis le bon mot." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich ___ einen Brief. (schicken)",
          antworten: ["schicke"],
          regel: "schicken: ich schicke, du schickst, er schickt. der Brief = la lettre.",
          uebers: { fr: "Conjugue « schicken » (envoyer) avec « ich »." }
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["die Stadt", "la ville"], ["das Dorf", "le village"], ["die Bushaltestelle", "l'arrêt de bus"], ["der Dieb", "le voleur"]],
          regel: "Neue Wörter der Stunde.",
          uebers: { fr: "Relie les mots." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich wohne in einem ___.",
          optionen: ["Dorf", "Stadt", "Bushaltestelle"], richtig: 0,
          regel: "das Dorf → in einem Dorf. die Stadt → in einer Stadt.",
          uebers: { fr: "J'habite dans un village : choisis le mot qui va avec « einem »." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "ein Dieb, zwei ___",
          optionen: ["Diebe", "Dieben", "Diebs"], richtig: 0,
          regel: "der Dieb → die Diebe (pluriel).",
          uebers: { fr: "Choisis le pluriel de « der Dieb » (le voleur)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Chemie, Biologie und Physik sind ___.",
          optionen: ["Wissenschaften", "Wissenschaft", "Wissenschafts"], richtig: 0,
          regel: "die Wissenschaft → die Wissenschaften (pluriel).",
          uebers: { fr: "Choisis le pluriel de « die Wissenschaft » (la science)." }
        },
        {
          typ: "mc", stufe: 3,
          frage: "Ich habe einen Dieb ___.",
          optionen: ["gesehen", "gesieht", "sehen"], richtig: 0,
          regel: "sehen → ich habe gesehen. der Dieb → einen Dieb (Akkusativ).",
          uebers: { fr: "J'ai vu un voleur : choisis le participe passé de « sehen »." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wir ___ das Spiel um 18 Uhr.",
          optionen: ["beenden", "beendet", "beende"], richtig: 0,
          regel: "beenden: ich beende, du beendest, wir beenden.",
          uebers: { fr: "Conjugue « beenden » (finir) avec « wir »." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich ___ mich zu Hause.",
          optionen: ["entspanne", "entspannst", "entspannt"], richtig: 0,
          regel: "Wiederholung (02.11.): sich entspannen = se détendre. Ich entspanne mich.",
          uebers: { fr: "Je me détends à la maison : choisis la bonne forme." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wir ___ den Berg.",
          optionen: ["besteigen", "besteigt", "besteige"], richtig: 0,
          regel: "Wiederholung (02.11.): besteigen = monter, faire l'ascension. Wir besteigen den Berg.",
          uebers: { fr: "Nous montons sur la montagne : choisis la bonne forme." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ist der Park weit weg? Nein, er ist ganz ___.",
          optionen: ["nah", "weit", "laut"], richtig: 0,
          regel: "Wiederholung (26.10.): weit = loin, nah = proche.",
          uebers: { fr: "Le parc n'est pas loin, il est tout près : choisis le bon mot." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Heute ___ die Sonne.",
          optionen: ["scheint", "scheinst", "scheinen"], richtig: 0,
          regel: "Wiederholung (26.10.): scheinen = briller. Die Sonne scheint.",
          uebers: { fr: "Aujourd'hui le soleil brille : choisis la bonne forme." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Du bist im Restaurant. Was suchst du aus? Was bestellst du? Sprich 3 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Ich suche … aus. / Ich bestelle … / Zum Frühstück esse ich …",
          uebers: { fr: "Tu es au restaurant. Qu'est-ce que tu choisis ? Qu'est-ce que tu commandes ? Dis 3 phrases. Enregistre-toi et écoute-toi." }
        }
      ]
    },
    {
      id: "2026-11-30",
      titel: "Weihnachtsmarkt, König und Königin, Wetter und Himmelsrichtungen",
      vokabeln: [
        { de: "der Weihnachtsmarkt", en: "the Christmas market", fr: "le marché de Noël", beispiel: "Wir gehen auf den Weihnachtsmarkt." },
        { de: "das Riesenrad", en: "the Ferris wheel", fr: "la grande roue", beispiel: "Ich habe ein Riesenrad gesehen." },
        { de: "das Karussell", en: "the merry-go-round", fr: "le manège", beispiel: "Ich bin Karussell gefahren." },
        { de: "der König / die Königin", en: "the king / the queen", fr: "le roi / la reine", beispiel: "Der König hat eine goldene Krone." },
        { de: "die Farbe", en: "the colour", fr: "la couleur", beispiel: "Meine Lieblingsfarbe ist Blau." },
        { de: "das Tal (die Täler)", en: "the valley", fr: "la vallée", beispiel: "Das Dorf liegt in einem Tal." },
        { de: "der Nebel", en: "the fog", fr: "le brouillard", beispiel: "Heute ist viel Nebel." },
        { de: "glatt", en: "slippery; smooth", fr: "glissant ; lisse", beispiel: "Vorsicht, das Eis ist glatt!" },
        { de: "der Norden, der Süden, der Osten, der Westen", en: "north, south, east, west", fr: "le nord, le sud, l'est, l'ouest", beispiel: "Die Sonne geht im Osten auf." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["das Riesenrad", "la grande roue"], ["das Karussell", "le manège"], ["der König", "le roi"], ["der Nebel", "le brouillard"], ["das Tal", "la vallée"]],
          regel: "Neue Wörter der Stunde.",
          uebers: { fr: "Relie les mots." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "der König, die ___",
          optionen: ["Königin", "Königen", "Könige"], richtig: 0,
          regel: "Frauen bekommen oft -in: der König → die Königin, der Lehrer → die Lehrerin.",
          uebers: { fr: "le roi, la reine : choisis le bon mot." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "ein Tal, zwei ___",
          optionen: ["Täler", "Tals", "Tale"], richtig: 0,
          regel: "das Tal → die Täler (a wird zu ä).",
          uebers: { fr: "Choisis le pluriel de « das Tal » (la vallée)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Auf dem Weihnachtsmarkt gibt es ein großes ___. Von oben sieht man die ganze Stadt.",
          optionen: ["Riesenrad", "Karussell", "Tal"], richtig: 0,
          regel: "das Riesenrad = la grande roue (sehr hoch).",
          uebers: { fr: "Au marché de Noël, il y a une grande roue : choisis le bon mot." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Evan ___ immer mit dem Auto nach Hause.",
          optionen: ["fährt", "fahrt", "fahren"], richtig: 0,
          regel: "fahren: ich fahre, du fährst, er fährt (mit ä).",
          uebers: { fr: "Evan rentre toujours en voiture : choisis la bonne forme de « fahren »." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich ___ nach Hause gefahren.",
          optionen: ["bin", "habe", "ist"], richtig: 0,
          regel: "fahren → ich bin gefahren (Perfekt mit sein).",
          uebers: { fr: "Je suis rentré à la maison : choisis le bon verbe." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Wie ___ bist du?",
          antworten: ["alt"],
          regel: "Wie alt bist du? = Quel âge as-tu ? das Alter = l'âge.",
          uebers: { fr: "Quel âge as-tu ? Complète la question." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Es ist sehr ___. Ich sehe nichts!",
          optionen: ["nebelig", "glatt", "Nebel"], richtig: 0,
          regel: "der Nebel → nebelig (oder neblig): Das Wetter ist nebelig.",
          uebers: { fr: "Il y a beaucoup de brouillard, je ne vois rien : choisis le bon mot." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Vorsicht! Das Eis ist ___.",
          optionen: ["glatt", "nebelig", "alt"], richtig: 0,
          regel: "glatt = glissant, lisse.",
          uebers: { fr: "Attention, la glace est glissante : choisis le bon mot." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die Sonne geht im ___ auf.",
          optionen: ["Osten", "Westen", "Norden"], richtig: 0,
          regel: "Die Sonne geht im Osten auf und im Westen unter.",
          uebers: { fr: "Le soleil se lève à l'est : choisis le bon mot." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Rot, Blau und Grün sind ___.",
          optionen: ["Farben", "Farbe", "Färben"], richtig: 0,
          regel: "die Farbe → die Farben (pluriel).",
          uebers: { fr: "Rouge, bleu et vert sont des couleurs : choisis le pluriel." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Der König hat eine goldene ___.",
          optionen: ["Krone", "Königin", "Farbe"], richtig: 0,
          regel: "die Krone = la couronne.",
          uebers: { fr: "Le roi a une couronne dorée : choisis le bon mot." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wir wohnen in einer ___.",
          optionen: ["Stadt", "Dorf", "Tal"], richtig: 0,
          regel: "Wiederholung (23.11.): die Stadt → in einer Stadt. das Dorf → in einem Dorf.",
          uebers: { fr: "Nous habitons dans une ville : choisis le mot qui va avec « einer »." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Wir ___ Pommes. (bestellen)",
          antworten: ["bestellen"],
          regel: "Wiederholung (23.11.): bestellen: ich bestelle, wir bestellen.",
          uebers: { fr: "Conjugue « bestellen » (commander) avec « wir »." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Du ___ ein Geschenk aus.",
          optionen: ["suchst", "suche", "sucht"], richtig: 0,
          regel: "Wiederholung (23.11.): aussuchen ist trennbar: du suchst … aus.",
          uebers: { fr: "Tu choisis un cadeau : choisis la bonne forme." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Im Park ___ ich mich.",
          optionen: ["entspanne", "entspannst", "entspannt"], richtig: 0,
          regel: "Wiederholung (02.11.): sich entspannen = se détendre. Ich entspanne mich.",
          uebers: { fr: "Je me détends au parc : choisis la bonne forme." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Du bist auf dem Weihnachtsmarkt. Was siehst du? Was machst du? Sprich 3 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Ich sehe ein Riesenrad. / Ich fahre Karussell. / Es ist kalt und nebelig.",
          uebers: { fr: "Tu es au marché de Noël. Qu'est-ce que tu vois ? Qu'est-ce que tu fais ? Dis 3 phrases. Enregistre-toi et écoute-toi." }
        }
      ]
    },
    {
      id: "2026-12-07",
      titel: "Weihnachtsmarkt, Winter und Glatteis",
      vokabeln: [
        { de: "gegangen (gehen)", en: "gone (to go)", fr: "allé (aller)", beispiel: "Ich bin zum Weihnachtsmarkt gegangen." },
        { de: "violett", en: "purple", fr: "violet", beispiel: "Meine Lieblingsfarbe ist Violett." },
        { de: "glatt", en: "slippery; smooth", fr: "glissant ; lisse", beispiel: "Das Eis ist glatt." },
        { de: "das Glatteis", en: "black ice", fr: "le verglas", beispiel: "Vorsicht, Glatteis!" },
        { de: "die Handschuhe", en: "the gloves", fr: "les gants", beispiel: "Im Winter trage ich Handschuhe." },
        { de: "vorsichtig", en: "careful", fr: "prudent", beispiel: "Du musst vorsichtig sein." },
        { de: "der Frosch", en: "the frog", fr: "la grenouille", beispiel: "Ich habe einen Frosch gesehen." },
        { de: "der Schnee", en: "the snow", fr: "la neige", beispiel: "Der Schnee ist weiß." },
        { de: "schneien", en: "to snow", fr: "neiger", beispiel: "Heute schneit es." },
        { de: "der Unterschied", en: "the difference", fr: "la différence", beispiel: "Was ist der Unterschied?" }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["der Frosch", "la grenouille"], ["die Handschuhe", "les gants"], ["der Schnee", "la neige"], ["das Glatteis", "le verglas"], ["violett", "violet"]],
          regel: "Neue Wörter der Stunde.",
          uebers: { fr: "Relie les mots." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich ___ zum Weihnachtsmarkt gegangen.",
          optionen: ["habe", "bin", "ist"], richtig: 1,
          regel: "gehen → Perfekt mit sein: ich bin gegangen.",
          uebers: { fr: "Je suis allé au marché de Noël : choisis le bon mot." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Evan ___ nach Hause gegangen.",
          optionen: ["ist", "hat", "bin"], richtig: 0,
          regel: "sein: ich bin, du bist, er/sie ist → Evan ist gegangen.",
          uebers: { fr: "Evan est rentré à la maison : choisis le bon mot." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Schuhe für die Hände sind …",
          optionen: ["Hausschuhe", "Fußschuhe", "Handschuhe"], richtig: 2,
          regel: "die Hand + die Schuhe = die Handschuhe (les gants).",
          uebers: { fr: "Des « chaussures » pour les mains, ce sont …" }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Vorsicht! Das Eis ist ___. (glissant)",
          antworten: ["glatt"],
          regel: "glatt = glissant. Glattes Eis = das Glatteis.",
          uebers: { fr: "Complète : glissant." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Heute ___ es. (il neige)",
          antworten: ["schneit"],
          regel: "schneien → es schneit.",
          uebers: { fr: "Complète : il neige." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Du musst ___ sein! (prudent)",
          antworten: ["vorsichtig"],
          regel: "Vorsicht! = Attention ! vorsichtig = prudent.",
          uebers: { fr: "Complète : prudent." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Der Schnee ist …",
          optionen: ["violett", "weiß", "grün"], richtig: 1,
          regel: "weiß = blanc. Der Schnee ist weiß.",
          uebers: { fr: "La neige est …" }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "habe", "einen", "Frosch", "gesehen", "."],
          loesung: "Ich habe einen Frosch gesehen .",
          regel: "Perfekt: habe auf Platz 2, gesehen am Ende.",
          uebers: { fr: "Forme la phrase : J'ai vu une grenouille." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Im", "Winter", "trage", "ich", "Handschuhe", "."],
          loesung: "Im Winter trage ich Handschuhe .",
          regel: "Im Winter steht am Anfang → das Verb trage kommt auf Platz 2.",
          uebers: { fr: "Forme la phrase : En hiver, je porte des gants." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wiederholung (30.11.): Ich habe ein ___ gesehen. (la grande roue)",
          optionen: ["Karussell", "Riesenrad", "Tal"], richtig: 1,
          regel: "Wiederholung (30.11.): das Riesenrad = la grande roue.",
          uebers: { fr: "J'ai vu une grande roue." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Wiederholung (30.11.): der König, die ___",
          antworten: ["Königin"],
          regel: "Wiederholung (30.11.): der König → die Königin.",
          uebers: { fr: "le roi, la reine." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wiederholung (30.11.): Heute ist viel ___. Ich sehe nichts!",
          optionen: ["Nebel", "Sonne", "Schnee"], richtig: 0,
          regel: "Wiederholung (30.11.): der Nebel = le brouillard.",
          uebers: { fr: "Il y a beaucoup de brouillard, je ne vois rien !" }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wiederholung (30.11.): Die Sonne geht im ___ auf.",
          optionen: ["Westen", "Osten", "Norden"], richtig: 1,
          regel: "Wiederholung (30.11.): Die Sonne geht im Osten auf und im Westen unter.",
          uebers: { fr: "Le soleil se lève à l'…" }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Erzähle: Warst du auf dem Weihnachtsmarkt? Was hast du gesehen? Was ziehst du im Winter an? Nimm dich auf und höre dich an.",
          hinweis: "Ich bin … gegangen. Ich habe … gesehen. Im Winter trage ich …",
          uebers: { fr: "Raconte et enregistre-toi : le marché de Noël et l'hiver." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 3–4 Sätze über den Winter.",
          checkliste: [
            "Ich habe mindestens zwei neue Wörter benutzt (der Schnee, glatt, die Handschuhe …).",
            "Nach Im Winter / Heute steht das Verb auf Platz 2.",
            "Ich habe jeden Satz mit Großbuchstabe und Punkt geschrieben."
          ],
          muster: "Im Winter schneit es. Der Schnee ist weiß. Ich trage Handschuhe. Das Eis ist glatt, ich muss vorsichtig sein.",
          uebers: { fr: "Écris 3–4 phrases sur l'hiver." }
        }
      ]
    },
    {
      id: "2026-12-15",
      titel: "Mini-Wiederholung: riesig, die Heizung, umziehen",
      vokabeln: [
        { de: "riesig", en: "huge", fr: "gigantesque, énorme", beispiel: "Ein Flugzeug ist riesig." },
        { de: "die Heizung", en: "the heating", fr: "le chauffage", beispiel: "Die Heizung ist kalt." },
        { de: "umziehen", en: "to move (house)", fr: "déménager", beispiel: "Ich ziehe nach Wien um." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["riesig", "gigantesque"], ["die Heizung", "le chauffage"], ["umziehen", "déménager"], ["der Schnee", "la neige"]],
          regel: "Neue Wörter vom 15.12. und ein Wort vom 7.12.",
          uebers: { fr: "Relie les mots." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Was ist riesig?",
          optionen: ["eine Maus", "ein Flugzeug", "ein Frosch"], richtig: 1,
          regel: "riesig = sehr, sehr groß.",
          uebers: { fr: "Qu'est-ce qui est gigantesque ?" }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Die Heizung ___ kalt. (est)",
          antworten: ["ist"],
          regel: "Ein Satz braucht ein Verb: Die Heizung ist kalt.",
          uebers: { fr: "Complète : Le chauffage est froid." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "ziehe", "nach", "Wien", "um", "."],
          loesung: "Ich ziehe nach Wien um .",
          regel: "umziehen ist trennbar: ich ziehe … um.",
          uebers: { fr: "Forme la phrase : Je déménage à Vienne." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wiederholung (07.12.): Ich ___ nach Hause gegangen.",
          optionen: ["habe", "hat", "bin"], richtig: 2,
          regel: "Wiederholung (07.12.): gehen → ich bin gegangen.",
          uebers: { fr: "Je suis rentré à la maison." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Wiederholung (07.12.): Im Winter trage ich ___. (des gants)",
          antworten: ["Handschuhe"],
          regel: "Wiederholung (07.12.): die Handschuhe = les gants.",
          uebers: { fr: "Complète : des gants." }
        },
        {
          typ: "sprechen", stufe: 1,
          auftrag: "Was ist riesig? Nenne drei Dinge: „… ist riesig.“ Nimm dich auf und höre dich an.",
          hinweis: "Ein Flugzeug ist riesig. Wien ist riesig. Ein Berg ist riesig.",
          uebers: { fr: "Nomme trois choses gigantesques et enregistre-toi." }
        }
      ]
    },
    {
      id: "2026-12-20",
      titel: "Flugzeug, Länder, besuchen, Strand",
      vokabeln: [
        { de: "das Flugzeug", en: "the plane", fr: "l'avion", beispiel: "Das Flugzeug ist riesig." },
        { de: "der Flug", en: "the flight", fr: "le vol", beispiel: "Der Flug dauert zwei Stunden." },
        { de: "der Flughafen", en: "the airport", fr: "l'aéroport", beispiel: "Wir fahren zum Flughafen." },
        { de: "fliegen", en: "to fly", fr: "voler, prendre l'avion", beispiel: "Ich fliege in ein anderes Land." },
        { de: "das Land, die Länder", en: "the country, the countries", fr: "le pays, les pays", beispiel: "Ich habe zwölf Länder besucht." },
        { de: "besuchen", en: "to visit", fr: "visiter", beispiel: "Ich besuche das Schloss." },
        { de: "der Strand", en: "the beach", fr: "la plage", beispiel: "Ich gehe oft zum Strand." },
        { de: "das Sandschloss", en: "the sandcastle", fr: "le château de sable", beispiel: "Am Strand baue ich ein Sandschloss." },
        { de: "das Juwel", en: "the jewel", fr: "le joyau, la pierre précieuse", beispiel: "Das Juwel ist rot." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["das Flugzeug", "l'avion"], ["der Flughafen", "l'aéroport"], ["das Land", "le pays"], ["der Strand", "la plage"], ["das Juwel", "le joyau"]],
          regel: "Fünf Wörter aus der Stunde.",
          uebers: { fr: "Relie les mots." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wo landet das Flugzeug?",
          optionen: ["am Strand", "am Flughafen", "im Schloss"], richtig: 1,
          regel: "Flugzeug, Flug, Flughafen: alle Wörter kommen von fliegen.",
          uebers: { fr: "Où atterrit l'avion ?" }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich ___ in ein anderes Land. (je prends l'avion)",
          antworten: ["fliege"],
          regel: "fliegen: ich fliege, du fliegst, er fliegt.",
          uebers: { fr: "Complète : Je prends l'avion pour un autre pays." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ein Land, zwei ___.",
          optionen: ["Lands", "Länder", "Lande"], richtig: 1,
          regel: "das Land → die Länder (a wird ä, dazu -er).",
          uebers: { fr: "Un pays, deux pays." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich habe zwölf ___ besucht. (pays)",
          antworten: ["Länder"],
          regel: "Mehrzahl: die Länder.",
          uebers: { fr: "Complète : J'ai visité douze pays." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "besuche", "das", "Schloss", "."],
          loesung: "Ich besuche das Schloss .",
          regel: "Das Verb steht auf Platz 2: Ich besuche …",
          uebers: { fr: "Forme la phrase : Je visite le château." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Am Strand baue ich ein ___.",
          optionen: ["Sandschloss", "Flugzeug", "Juwel"], richtig: 0,
          regel: "der Sand + das Schloss = das Sandschloss.",
          uebers: { fr: "À la plage, je construis un château de sable." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ein Strand mit Steinen ist ein …",
          optionen: ["Sandstrand", "Steinstrand", "Steinschloss"], richtig: 1,
          regel: "der Stein + der Strand = der Steinstrand.",
          uebers: { fr: "Une plage avec des pierres, c'est …" }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich gehe oft zum ___. (plage)",
          antworten: ["Strand"],
          regel: "der Strand → zum Strand.",
          uebers: { fr: "Complète : Je vais souvent à la plage." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wiederholung (15.12.): Ein Flugzeug ist ___.",
          optionen: ["riesig", "kalt", "klein"], richtig: 0,
          regel: "Wiederholung (15.12.): riesig = sehr, sehr groß.",
          uebers: { fr: "Un avion est gigantesque." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Wiederholung (15.12.): Die ___ ist kalt. (le chauffage)",
          antworten: ["Heizung"],
          regel: "Wiederholung (15.12.): die Heizung = le chauffage.",
          uebers: { fr: "Complète : Le chauffage est froid." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wiederholung (07.12.): Ich ___ zum Strand gegangen.",
          optionen: ["habe", "bin", "ist"], richtig: 1,
          regel: "Wiederholung (07.12.): gehen → ich bin gegangen.",
          uebers: { fr: "Je suis allé à la plage." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Welche Länder hast du besucht? Gehst du gern zum Strand? Erzähle in drei Sätzen. Nimm dich auf und höre dich an.",
          hinweis: "Ich habe … besucht. Ich fliege nach … Am Strand baue ich ein Sandschloss.",
          uebers: { fr: "Raconte quels pays tu as visités et si tu aimes la plage. Enregistre-toi." }
        }
      ]
    },
    {
      id: "2026-12-22",
      titel: "Wahrscheinlich, etwa, ein bisschen, tief, springen",
      vokabeln: [
        { de: "wahrscheinlich", en: "probably", fr: "probablement", beispiel: "Heute schneit es wahrscheinlich." },
        { de: "etwa", en: "about", fr: "environ", beispiel: "Heute hat es etwa 6 Grad." },
        { de: "ein bisschen", en: "a little bit", fr: "un petit peu", beispiel: "Ich bin ein bisschen müde." },
        { de: "tief", en: "deep, low", fr: "profond, bas", beispiel: "Das Wasser ist tief." },
        { de: "springen", en: "to jump", fr: "sauter", beispiel: "Der Frosch springt." },
        { de: "der Sprung", en: "the jump", fr: "le saut", beispiel: "Das war ein großer Sprung!" }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["wahrscheinlich", "probablement"], ["etwa", "environ"], ["ein bisschen", "un petit peu"], ["tief", "profond"], ["springen", "sauter"]],
          regel: "Fünf Wörter aus der Stunde.",
          uebers: { fr: "Relie les mots." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Welches Tier springt gern?",
          optionen: ["der Fisch", "die Schnecke", "der Frosch"], richtig: 2,
          regel: "springen = sauter. Der Frosch springt.",
          uebers: { fr: "Quel animal aime sauter ?" }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Der Frosch ___ ins Wasser. (saute)",
          antworten: ["springt"],
          regel: "springen: ich springe, du springst, er springt.",
          uebers: { fr: "Complète : La grenouille saute dans l'eau." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Der See ist 50 Meter ___.",
          optionen: ["tief", "müde", "alt"], richtig: 0,
          regel: "tief = profond.",
          uebers: { fr: "Le lac est profond de 50 mètres." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Es ist kalt. Heute schneit es ___. (probablement)",
          antworten: ["wahrscheinlich"],
          regel: "wahrscheinlich = probablement.",
          uebers: { fr: "Complète : Aujourd'hui, il va probablement neiger." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Was bedeutet „etwa 6 Grad“?",
          optionen: ["genau 6 Grad", "ungefähr 6 Grad", "nie 6 Grad"], richtig: 1,
          regel: "etwa = circa = ungefähr: vielleicht 5, 6 oder 7 Grad.",
          uebers: { fr: "Que veut dire « environ 6 degrés » ?" }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich spreche ein ___ Deutsch. (un petit peu)",
          antworten: ["bisschen"],
          regel: "ein bisschen = un petit peu.",
          uebers: { fr: "Complète : Je parle un petit peu allemand." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Heute", "schneit", "es", "wahrscheinlich", "."],
          loesung: "Heute schneit es wahrscheinlich .",
          regel: "Das Verb steht auf Platz 2: Heute schneit es …",
          uebers: { fr: "Forme la phrase : Aujourd'hui, il neige probablement." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wiederholung (20.12.): Womit fliegst du?",
          optionen: ["mit dem Flugzeug", "mit dem Auto", "mit dem Karussell"], richtig: 0,
          regel: "Wiederholung (20.12.): fliegen → das Flugzeug = l'avion.",
          uebers: { fr: "Avec quoi voles-tu ?" }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Wiederholung (20.12.): Am ___ baue ich ein Sandschloss. (plage)",
          antworten: ["Strand"],
          regel: "Wiederholung (20.12.): der Strand = la plage.",
          uebers: { fr: "Complète : À la plage, je construis un château de sable." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wiederholung (07.12.): Das Eis ist glatt. Du musst ___ sein!",
          optionen: ["violett", "vorsichtig", "riesig"], richtig: 1,
          regel: "Wiederholung (07.12.): vorsichtig = prudent.",
          uebers: { fr: "La glace est glissante. Tu dois être prudent !" }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Wiederholung (07.12.): Der ___ ist weiß. (la neige)",
          antworten: ["Schnee"],
          regel: "Wiederholung (07.12.): der Schnee = la neige, schneien = neiger.",
          uebers: { fr: "Complète : La neige est blanche." }
        },
        {
          typ: "sprechen", stufe: 1,
          auftrag: "Wie ist das Wetter heute? Schneit es wahrscheinlich? Wie viel Grad hat es etwa? Nimm dich auf und höre dich an.",
          hinweis: "Heute hat es etwa … Grad. Es ist ein bisschen kalt. Morgen schneit es wahrscheinlich.",
          uebers: { fr: "Quel temps fait-il aujourd'hui ? Enregistre-toi." }
        }
      ]
    },
    {
      id: "2026-12-29",
      titel: "Winter und das neue Jahr: Hexe, Ofen, Mütze, schmelzen, im Vergleich zu",
      vokabeln: [
        { de: "der Ofen", en: "the oven", fr: "le four", beispiel: "Die Pizza ist im Ofen." },
        { de: "die Hexe", en: "the witch", fr: "la sorcière", beispiel: "Die Hexe hat einen großen Hut." },
        { de: "das neue Jahr", en: "the new year", fr: "la nouvelle année", beispiel: "Ich feiere das neue Jahr." },
        { de: "schmelzen", en: "to melt", fr: "fondre", beispiel: "Das Eis schmilzt." },
        { de: "der Gletscher", en: "the glacier", fr: "le glacier", beispiel: "Der Gletscher schmilzt." },
        { de: "im Vergleich zu", en: "compared to", fr: "par rapport à", beispiel: "Ich bin groß im Vergleich zu meinem Bruder." },
        { de: "die Mütze", en: "the woolly hat", fr: "le bonnet", beispiel: "Ich habe meine Mütze im Zug vergessen." },
        { de: "vergessen", en: "to forget", fr: "oublier", beispiel: "Ich habe mein Buch vergessen." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["der Ofen", "le four"], ["die Hexe", "la sorcière"], ["die Mütze", "le bonnet"], ["schmelzen", "fondre"], ["das neue Jahr", "la nouvelle année"]],
          regel: "Fünf Wörter aus der Stunde.",
          uebers: { fr: "Relie les mots." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Es ist kalt. Was trägst du auf dem Kopf?",
          optionen: ["die Schuhe", "die Mütze", "die Handschuhe"], richtig: 1,
          regel: "die Mütze = le bonnet.",
          uebers: { fr: "Il fait froid. Que portes-tu sur la tête ?" }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Die Pizza ist im ___. (four)",
          antworten: ["Ofen"],
          regel: "der Ofen = le four. Im Ofen ist es heiß.",
          uebers: { fr: "Complète : La pizza est dans le four." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wer fliegt im Märchen auf einem Besen?",
          optionen: ["die Hexe", "der Frosch", "der Gletscher"], richtig: 0,
          regel: "die Hexe = la sorcière. der Besen = le balai.",
          uebers: { fr: "Dans les contes, qui vole sur un balai ?" }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die Sonne scheint. Der Schnee ___.",
          optionen: ["schmelzt", "schmelzen", "schmilzt"], richtig: 2,
          regel: "schmelzen: Aus e wird i: der Schnee schmilzt.",
          uebers: { fr: "Le soleil brille. La neige fond." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich feiere das neue ___. (année)",
          antworten: ["Jahr"],
          regel: "das Jahr = l'année. Man sagt: „Frohes neues Jahr!“",
          uebers: { fr: "Complète : Je fête la nouvelle année." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich bin groß im ___ zu meinem Bruder. (par rapport à)",
          antworten: ["Vergleich"],
          regel: "im Vergleich zu = par rapport à.",
          uebers: { fr: "Complète : Je suis grand par rapport à mon frère." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich habe meine Mütze im Zug ___.",
          optionen: ["vergisst", "vergessen", "gevergessen"], richtig: 1,
          regel: "vergessen: ich habe … vergessen. Ohne ge- am Anfang!",
          uebers: { fr: "J'ai oublié mon bonnet dans le train." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "esse", "ein", "bisschen", "Eis", "."],
          loesung: "Ich esse ein bisschen Eis .",
          regel: "Das Verb steht auf Platz 2: Ich esse …",
          uebers: { fr: "Forme la phrase : Je mange un petit peu de glace." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wiederholung (22.12.): Er ist ___ 14 Jahre alt. (environ)",
          optionen: ["tief", "etwa", "nie"], richtig: 1,
          regel: "Wiederholung (22.12.): etwa = environ.",
          uebers: { fr: "Il a environ 14 ans." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Wiederholung (22.12.): Das Meer ist sehr ___. (profond)",
          antworten: ["tief"],
          regel: "Wiederholung (22.12.): tief = profond.",
          uebers: { fr: "Complète : La mer est très profonde." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wiederholung (20.12.): Das Flugzeug landet am ___.",
          optionen: ["Sandschloss", "Juwel", "Flughafen"], richtig: 2,
          regel: "Wiederholung (20.12.): der Flughafen = l'aéroport.",
          uebers: { fr: "L'avion atterrit à l'aéroport." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Wiederholung (15.12.): Ein Gletscher ist ___. (gigantesque)",
          antworten: ["riesig"],
          regel: "Wiederholung (15.12.): riesig = sehr, sehr groß.",
          uebers: { fr: "Complète : Un glacier est gigantesque." }
        },
        {
          typ: "sprechen", stufe: 1,
          auftrag: "Wie feierst du das neue Jahr? Was isst du? Ist es kalt? Erzähle in drei Sätzen. Nimm dich auf und höre dich an.",
          hinweis: "Ich feiere das neue Jahr mit … Ich esse ein bisschen … Es ist kalt, ich trage eine Mütze.",
          uebers: { fr: "Comment fêtes-tu la nouvelle année ? Enregistre-toi." }
        }
      ]
    }
  ]
};
