window.HEFT = {
  vorname: "Mark",
  niveau: "A2",
  modus: "ruhig",
  hilfe: "fr",
  stunden: [
    {
      id: "2026-09-15",
      titel: "Fragen, Urlaub, Alltag",
      vokabeln: [
        { de: "die Frage", en: "the question", fr: "la question", beispiel: "Ich habe eine Frage." },
        { de: "entdecken", en: "to discover", fr: "découvrir", beispiel: "Kolumbus hat Amerika für Europa entdeckt." },
        { de: "der Urlaub", en: "the vacation", fr: "les vacances", beispiel: "Im Urlaub möchte ich viel schwimmen." },
        { de: "die Angst", en: "the fear", fr: "la peur", beispiel: "Ich habe Angst vor Spinnen." },
        { de: "der Streit", en: "the quarrel", fr: "la dispute", beispiel: "Der Streit war schnell vorbei." },
        { de: "die Farbe", en: "the colour", fr: "la couleur", beispiel: "Blau ist meine Lieblingsfarbe." },
        { de: "wechseln", en: "to change", fr: "changer", beispiel: "Ich wechsle die Batterie." },
        { de: "genau", en: "exactly", fr: "exactement", beispiel: "Das ist genau richtig." }
      ],
      aufgaben: []
    },
    {
      id: "2026-09-22",
      titel: "Art, Kunst, Gesundheit",
      vokabeln: [
        { de: "die Art", en: "the type, the kind", fr: "le type, la sorte", beispiel: "Es gibt viele Fischarten." },
        { de: "unglaublich", en: "unbelievable", fr: "incroyable", beispiel: "Das Essen ist unglaublich gut." },
        { de: "die Kunst", en: "the art", fr: "l'art", beispiel: "Ich hatte heute Kunstunterricht." },
        { de: "der Künstler", en: "the artist", fr: "l'artiste", beispiel: "Der Künstler malt ein Bild." },
        { de: "als", en: "when (in the past)", fr: "quand (au passé)", beispiel: "Als ich klein war, habe ich viel gespielt." },
        { de: "zwischen", en: "between", fr: "entre", beispiel: "Ich schlafe zwischen acht und neun Stunden." },
        { de: "die Wissenschaft", en: "the science", fr: "la science", beispiel: "Physik ist eine Wissenschaft." },
        { de: "das Gemüse", en: "the vegetables", fr: "les légumes", beispiel: "Gemüse ist gesund." }
      ],
      aufgaben: []
    },
    {
      id: "2026-09-29",
      titel: "Wortschatz: Schule, Gesundheit, Körper",
      vokabeln: [
        { de: "immer", en: "always", fr: "toujours", beispiel: "Ich nehme immer die Tram." },
        { de: "das Fach", en: "the school subject", fr: "la matière", beispiel: "Mein Lieblingsfach ist Physik." },
        { de: "das Fleisch", en: "the meat", fr: "la viande", beispiel: "Ich esse gern Fleisch." },
        { de: "sich entscheiden", en: "to decide", fr: "se décider", beispiel: "Ich entscheide mich für das blaue Shirt." },
        { de: "gesund", en: "healthy", fr: "en bonne santé, sain", beispiel: "Obst ist gesund." },
        { de: "verletzen", en: "to hurt, to injure", fr: "blesser", beispiel: "Er hat seinen Fuß verletzt." },
        { de: "das Bein", en: "the leg", fr: "la jambe", beispiel: "Mein Bein tut weh." },
        { de: "das Knie", en: "the knee", fr: "le genou", beispiel: "Das Knie ist in der Mitte vom Bein." },
        { de: "der Schmerz, die Schmerzen", en: "the pain", fr: "la douleur", beispiel: "Ich nehme eine Schmerztablette gegen die Schmerzen." },
        { de: "sagen", en: "to say", fr: "dire", beispiel: "Was hast du gesagt?" }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Er hat seinen Fuß ___.",
          optionen: ["verletzt", "verletzen", "verletzte"], richtig: 0,
          regel: "Perfekt = haben + Partizip II. verletzen → er hat verletzt.",
          uebers: { fr: "Choisis la bonne forme (participe passé, Partizip II)." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Mein Lieblingsfach ist Physik. Was ist dein ___?",
          antworten: ["Lieblingsfach"],
          regel: "Lieblings- + Fach = Lieblingsfach (das Fach, die Fächer).",
          uebers: { fr: "Complète le mot." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Was hast du ___?",
          antworten: ["gesagt"],
          regel: "sagen → hast gesagt. Perfekt: haben + Partizip II (am Ende).",
          uebers: { fr: "Complète avec le participe passé de « sagen »." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Mein Bein tut weh. Ich habe ___ im Bein.",
          optionen: ["Schmerzen", "Fleisch", "Fächer"], richtig: 0,
          regel: "Schmerzen = pain (meistens im Plural): Ich habe Schmerzen.",
          uebers: { fr: "Choisis le mot qui convient." }
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["das Bein", "Damit gehst du."], ["das Knie", "Es ist in der Mitte vom Bein."], ["das Fleisch", "Zum Beispiel Huhn oder Rind"], ["gesund", "nicht krank"]],
          regel: "Das sind einfache Erklärungen auf Deutsch. So kannst du neue Wörter selbst erklären.",
          uebers: { fr: "Associe chaque mot à son explication en allemand." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wie heißt das Nomen zu „gesund“?",
          optionen: ["die Gesundheit", "der Gesund", "das Gesunde"], richtig: 0,
          regel: "Aus einem Adjektiv wird mit -heit ein Nomen: gesund → die Gesundheit (feminin).",
          uebers: { fr: "Quel est le nom qui correspond à « gesund » ?" }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich ___ mich für den roten Pullover.",
          antworten: ["entscheide"],
          regel: "sich entscheiden: ich entscheide mich, du entscheidest dich, er entscheidet sich.",
          uebers: { fr: "Conjugue le verbe « sich entscheiden » (ich)." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Er", "hat", "sein", "Bein", "verletzt"],
          loesung: "Er hat sein Bein verletzt",
          regel: "Perfekt: hat auf Position 2, das Partizip (verletzt) am Ende.",
          uebers: { fr: "Mets les mots dans le bon ordre. Le participe passé va à la fin." }
        },
        {
          typ: "zuordnen", stufe: 2,
          paare: [["Warum bist du müde?", "Weil ich wenig geschlafen habe."], ["Wie viel kostet das Buch?", "Zehn Euro."], ["Wo ist dein Handy?", "Auf dem Tisch."], ["Wer ist das?", "Das ist mein Bruder."]],
          regel: "Wiederholung Fragewörter: warum → weil, wie viel → Preis/Menge, wo → Ort, wer → Person.",
          uebers: { fr: "Associe chaque question à la bonne réponse." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wasser trinken ist gut ___ die Gesundheit.",
          optionen: ["für", "mit", "zu"], richtig: 0,
          regel: "gut für + Akkusativ: gut für die Gesundheit. Auch: schlecht für die Gesundheit.",
          uebers: { fr: "Choisis la bonne préposition." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Was machst du für deine Gesundheit? Sprich 4 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Zum Beispiel: Ich trinke ... / Ich mache ... / Ich esse (nicht) ...",
          uebers: { fr: "Que fais-tu pour ta santé ? Dis 4 phrases. Enregistre-toi et écoute-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 5 Sätze über dein Lieblingsfach und über Gesundheit. Benutze mindestens drei neue Wörter.",
          checkliste: [
            "Ich habe mein Lieblingsfach genannt.",
            "Ich habe mindestens drei neue Wörter benutzt.",
            "Das Verb steht auf Position 2.",
            "Jeder Satz beginnt groß und endet mit einem Punkt."
          ],
          muster: "Mein Lieblingsfach ist Physik. Ich bin gesund und mache viel Sport. Ich esse gern Fleisch und Gemüse. Gestern hat mein Freund sein Knie verletzt. Er hatte starke Schmerzen im Bein.",
          uebers: { fr: "Écris 5 phrases sur ta matière préférée et sur la santé. Utilise au moins trois mots nouveaux." }
        }
      ]
    },
    {
      id: "2026-10-06",
      titel: "Perfekt mit sein, sagen oder sprechen",
      vokabeln: [
        { de: "der Flughafen", en: "the airport", fr: "l'aéroport", beispiel: "Wir fahren zum Flughafen." },
        { de: "fliegen (ist geflogen)", en: "to fly", fr: "prendre l'avion, voler", beispiel: "Letzten Sommer bin ich nach Spanien geflogen." },
        { de: "gesund", en: "healthy", fr: "sain, en bonne santé", beispiel: "Gemüse ist gesund." },
        { de: "die Verletzung", en: "the injury", fr: "la blessure", beispiel: "Die Verletzung ist nicht schlimm." },
        { de: "der Gips", en: "the cast", fr: "le plâtre", beispiel: "Mein Bein ist im Gips." },
        { de: "das Fleisch", en: "meat", fr: "la viande", beispiel: "Magst du veganes Fleisch?" },
        { de: "probieren", en: "to try", fr: "essayer, goûter", beispiel: "Ich habe es nie probiert." },
        { de: "sich entscheiden", en: "to decide", fr: "se décider", beispiel: "Mein Bruder entscheidet sich, einen PC zu bauen." },
        { de: "bauen", en: "to build", fr: "construire", beispiel: "Bob der Baumeister baut ein Haus." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Letzten Sommer ___ ich nach Spanien geflogen.",
          optionen: ["bin", "habe", "war"], richtig: 0,
          regel: "fliegen = Bewegung → Perfekt mit sein: ich bin geflogen.",
          uebers: { fr: "Choisis l'auxiliaire (passé composé)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Welcher Satz ist richtig?",
          optionen: ["Letzten Sommer bin ich nach Spanien geflogen.", "Letzten Sommer ich bin nach Spanien geflogen.", "Letzten Sommer bin ich geflogen nach Spanien."], richtig: 0,
          regel: "Verb (bin) auf Position 2, Partizip (geflogen) am Ende.",
          uebers: { fr: "Quelle phrase est correcte ?" }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich habe veganes Fleisch nie ___. (probieren)",
          antworten: ["probiert"],
          regel: "Verben auf -ieren bilden das Partizip ohne ge-: probieren → probiert.",
          uebers: { fr: "Complète avec le participe passé de « probieren »." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich ___ Deutsch und Französisch.",
          optionen: ["spreche", "sage"], richtig: 0,
          regel: "sprechen = eine Sprache sprechen / mit jemandem reden. sagen = etwas sagen (einen Satz).",
          uebers: { fr: "« sprechen » (parler) ou « sagen » (dire) ?" }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Kannst du das noch einmal ___?",
          antworten: ["sagen"],
          regel: "etwas sagen = dire quelque chose.",
          uebers: { fr: "Complète : tu peux le redire ?" }
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["der Flughafen", "l'aéroport"], ["das Flugzeug", "l'avion"], ["der Flug", "le vol"], ["der Gips", "le plâtre"]],
          regel: "Flughafen, Flugzeug, Flug kommen von fliegen.",
          uebers: { fr: "Relie les mots." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Mein Bruder ___ sich, einen PC zu bauen.",
          antworten: ["entscheidet"],
          regel: "sich entscheiden: er entscheidet sich.",
          uebers: { fr: "Complète avec « sich entscheiden »." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Nach", "der", "Stunde", "gehe", "ich", "nach", "Hause"],
          loesung: "Nach der Stunde gehe ich nach Hause",
          regel: "nach + Dativ: nach der Stunde. Das Verb steht auf Position 2.",
          uebers: { fr: "Remets les mots dans l'ordre." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Erzähle von einer Reise mit dem Flugzeug. Sprich 4 Sätze im Perfekt. Nimm dich auf und höre dich an.",
          hinweis: "Ich bin nach ... geflogen. Der Flug hat ... Stunden gedauert. Ich habe ... gegessen.",
          uebers: { fr: "Raconte un voyage en avion (4 phrases au passé composé)." }
        }
      ]
    },
    {
      id: "2026-10-13",
      titel: "weil, es gibt / es gab, Vorteile und Nachteile",
      vokabeln: [
        { de: "studieren", en: "to study (at university)", fr: "faire des études", beispiel: "Er studiert an der Universität." },
        { de: "lernen", en: "to learn, to study", fr: "apprendre, réviser", beispiel: "Ich lerne für den Test." },
        { de: "der Speck", en: "bacon", fr: "le lard", beispiel: "Ich esse Eier mit Speck." },
        { de: "faul", en: "lazy", fr: "paresseux", beispiel: "Am Samstag bin ich faul." },
        { de: "gewinnen", en: "to win", fr: "gagner", beispiel: "Wer gewinnt das Spiel?" },
        { de: "der Durchschnitt", en: "the average", fr: "la moyenne", beispiel: "Was war der Durchschnitt im Test?" },
        { de: "bekommen (bekam)", en: "to get", fr: "recevoir", beispiel: "Er bekam eine gute Note." },
        { de: "der Vorteil", en: "the advantage", fr: "l'avantage", beispiel: "Ein Vorteil ist: Fliegen ist schnell." },
        { de: "der Nachteil", en: "the disadvantage", fr: "l'inconvénient", beispiel: "Ein Nachteil ist: Der Flug ist langweilig." },
        { de: "gegen", en: "against", fr: "contre", beispiel: "Ich spiele Schach gegen meine Familie." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Ich esse Eier ohne Salz, ___",
          optionen: ["weil ich faul bin.", "weil ich bin faul.", "weil bin ich faul."], richtig: 0,
          regel: "Nach weil steht das Verb am Ende.",
          uebers: { fr: "Après « weil », le verbe va à la fin." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Gestern ___ es einen Test.",
          optionen: ["gab", "gibt", "gegeben"], richtig: 0,
          regel: "es gibt (heute) → es gab (gestern).",
          uebers: { fr: "Il y avait un test hier : choisis la bonne forme." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Heute ___ es viele Hausübungen.",
          antworten: ["gibt"],
          regel: "es gibt = il y a (+ Akkusativ).",
          uebers: { fr: "Complète : il y a beaucoup de devoirs." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Nach", "dem", "Aufstehen", "esse", "ich", "zwei", "Eier"],
          loesung: "Nach dem Aufstehen esse ich zwei Eier",
          regel: "Zeit am Anfang → Verb auf Position 2, dann ich.",
          uebers: { fr: "Remets les mots dans l'ordre." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Für den zweiten Test ___ er eine neue Note. (bekommen, Präteritum)",
          antworten: ["bekam"],
          regel: "bekommen – bekam – hat bekommen. Achtung: bekommen = recevoir.",
          uebers: { fr: "Complète au prétérit de « bekommen » (recevoir)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich ___ heute für den Deutschtest.",
          optionen: ["lerne", "studiere"], richtig: 0,
          regel: "lernen = für die Schule oder einen Test. studieren = an der Universität.",
          uebers: { fr: "« lernen » ou « studieren » ?" }
        },
        {
          typ: "zuordnen", stufe: 2,
          paare: [["der Vorteil", "l'avantage"], ["der Nachteil", "l'inconvénient"], ["der Durchschnitt", "la moyenne"], ["faul", "paresseux"]],
          regel: "der Vorteil ↔ der Nachteil.",
          uebers: { fr: "Relie les mots." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich spiele Schach ___ meine Familie.",
          antworten: ["gegen"],
          regel: "gegen + Akkusativ = contre.",
          uebers: { fr: "Complète : je joue aux échecs contre ma famille." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Fliegen: Schreibe 2 Vorteile und 2 Nachteile.",
          checkliste: [
            "Ich habe „Ein Vorteil ist, dass …“ und „Ein Nachteil ist, dass …“ benutzt.",
            "Nach dass steht das Verb am Ende.",
            "Ich habe 4 Sätze geschrieben.",
            "Jeder Satz beginnt groß und endet mit einem Punkt."
          ],
          muster: "Ein Vorteil ist, dass Fliegen schnell ist. Ein anderer Vorteil ist, dass man weit reisen kann. Ein Nachteil ist, dass der Flug langweilig ist. Ein anderer Nachteil ist, dass Fliegen teuer ist.",
          uebers: { fr: "Écris 2 avantages et 2 inconvénients de l'avion." }
        }
      ]
    },
    {
      id: "2026-10-30",
      titel: "von … bis, Schlaf, trennbare Verben",
      vokabeln: [
        { de: "von … bis", en: "from … to", fr: "de … à", beispiel: "Ich habe von 8:30 Uhr bis 12 Uhr Schule." },
        { de: "nehmen", en: "to take", fr: "prendre", beispiel: "Ich nehme den Bus und die Tram." },
        { de: "wiederholen", en: "to repeat", fr: "répéter", beispiel: "Wiederhole das Wort bitte." },
        { de: "zu Bett gehen", en: "to go to bed", fr: "aller se coucher", beispiel: "Ich gehe um 22 Uhr zu Bett." },
        { de: "einschlafen", en: "to fall asleep", fr: "s'endormir", beispiel: "Ich schlafe um 23 Uhr ein." },
        { de: "bauen", en: "to build", fr: "construire", beispiel: "Ich will ein Haus bauen." },
        { de: "bereit", en: "ready", fr: "prêt", beispiel: "Bist du bereit?" },
        { de: "brechen (hat gebrochen)", en: "to break", fr: "casser", beispiel: "Er hat sich das Bein gebrochen." },
        { de: "sich ausruhen", en: "to rest", fr: "se reposer", beispiel: "Am Sonntag ruhe ich mich aus." },
        { de: "die Ruhe", en: "the calm, the quiet", fr: "le calme", beispiel: "Ich brauche Ruhe." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Ich habe Schule ___ 8:30 Uhr ___ 12 Uhr.",
          optionen: ["von … bis", "seit … bis", "von … nach"], richtig: 0,
          regel: "von … bis = de … à (für die Zeit).",
          uebers: { fr: "Choisis : de 8h30 à 12h." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich ___ den Bus und die Tram.",
          antworten: ["nehme"],
          regel: "nehmen: ich nehme, du nimmst, er nimmt.",
          uebers: { fr: "Complète avec « nehmen » (prendre)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Am Freitag ___ um 23 Uhr zu Bett.",
          optionen: ["gehe ich", "ich gehe"], richtig: 0,
          regel: "Zeit am Anfang → Verb auf Position 2, dann ich.",
          uebers: { fr: "Choisis le bon ordre des mots." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich gehe um 22 Uhr zu Bett, aber ich schlafe erst um 23 Uhr ___.",
          antworten: ["ein"],
          regel: "einschlafen ist trennbar: ich schlafe … ein.",
          uebers: { fr: "Complète : je m'endors seulement à 23 h." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Am", "Montag", "hatte", "ich", "kein", "Handy"],
          loesung: "Am Montag hatte ich kein Handy",
          regel: "Zeit am Anfang → Verb auf Position 2. Nicht „nicht mein Handy“, sondern „kein Handy“.",
          uebers: { fr: "Remets les mots dans l'ordre." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ivan sagt zu dir: „___ das Wort bitte!“",
          optionen: ["Wiederhole", "Wiederholst", "Wiederholen"], richtig: 0,
          regel: "Imperativ mit du: wiederholen → Wiederhole!",
          uebers: { fr: "L'impératif (tu) : répète le mot !" }
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["einschlafen", "s'endormir"], ["bauen", "construire"], ["bereit", "prêt"], ["die Ruhe", "le calme"]],
          regel: "die Ruhe → sich ausruhen.",
          uebers: { fr: "Relie les mots." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ein Nachteil von Schule ist, dass sie langweilig ___.",
          antworten: ["ist"],
          regel: "Nach dass steht das Verb am Ende.",
          uebers: { fr: "Complète : un inconvénient de l'école, c'est qu'elle est ennuyeuse." }
        },
        {
          typ: "mc", stufe: 3,
          frage: "Er hat sich beim Fußball das Bein ___.",
          optionen: ["gebrochen", "gebrecht", "brechen"], richtig: 0,
          regel: "brechen – brach – hat gebrochen.",
          uebers: { fr: "Il s'est cassé la jambe : choisis le participe." }
        },
        {
          typ: "luecke", stufe: 3,
          text: "Am Sonntag ruhe ich mich ___.",
          antworten: ["aus"],
          regel: "sich ausruhen ist trennbar: ich ruhe mich aus.",
          uebers: { fr: "Complète : le dimanche, je me repose." }
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["der Vorteil", "der Nachteil"], ["gesund", "krank"], ["faul", "fleißig"], ["gewinnen", "verlieren"]],
          regel: "Wiederholung (29.09., 13.10.): Gegenteile lernt man gut zusammen.",
          uebers: { fr: "Associe les contraires." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Letztes Jahr ___ ich nach Spanien geflogen.",
          optionen: ["bin", "habe", "war"],
          richtig: 0,
          regel: "Wiederholung (06.10.): fliegen = Bewegung → Perfekt mit sein.",
          uebers: { fr: "Choisis : haben ou sein ?" }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Hast du den Kuchen schon ___? (probieren)",
          antworten: ["probiert"],
          regel: "Wiederholung (06.10.): Verben auf -ieren bilden das Partizip ohne ge-: probiert.",
          uebers: { fr: "Complète avec le participe passé de « probieren »." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich komme heute nicht, ___ ich krank bin.",
          optionen: ["weil", "deshalb", "dass"],
          richtig: 0,
          regel: "Wiederholung (13.10.): Nach weil steht das Verb am Ende.",
          uebers: { fr: "Choisis le bon mot (« parce que »)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Mein Bruder ___ an der Universität Medizin.",
          optionen: ["studiert", "lernt", "bekommt"],
          richtig: 0,
          regel: "Wiederholung (13.10.): studieren = an der Universität. lernen = für die Schule oder einen Test.",
          uebers: { fr: "Choisis le bon verbe." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Wie schläfst du? Sprich 4 Sätze: Wann gehst du zu Bett? Wann schläfst du ein? Was machst du vorher? Nimm dich auf und höre dich an.",
          hinweis: "Ich gehe um … Uhr zu Bett. Ich schlafe um … Uhr ein. Vorher lese ich … Am Wochenende …",
          uebers: { fr: "Parle de ton sommeil (4 phrases)." }
        }
      ]
    },
    {
      id: "2026-11-03",
      titel: "aufpassen, tragen, Tageszeiten, der erste …",
      vokabeln: [
        { de: "aufpassen", en: "to pay attention", fr: "faire attention", beispiel: "In Mathe passe ich gut auf." },
        { de: "der erste, der zweite, der dritte", en: "the first, the second, the third", fr: "le premier, le deuxième, le troisième", beispiel: "Sonntag war der erste November." },
        { de: "tragen (du trägst)", en: "to wear", fr: "porter (un vêtement)", beispiel: "Ich trage ein T-Shirt und eine Jeans." },
        { de: "der Alltag", en: "everyday life", fr: "le quotidien", beispiel: "Im Alltag trage ich keine Jogginghose." },
        { de: "außer", en: "except, apart from", fr: "sauf, à part", beispiel: "Ich trinke nichts außer Wasser." },
        { de: "das Sprudelwasser", en: "sparkling water", fr: "l'eau gazeuse", beispiel: "Ich trinke gern Sprudelwasser." },
        { de: "der Vormittag", en: "the morning (before noon)", fr: "la matinée", beispiel: "Am Vormittag habe ich Schule." },
        { de: "der Nachmittag", en: "the afternoon", fr: "l'après-midi", beispiel: "Am Nachmittag mache ich Sport." },
        { de: "einfach, leicht", en: "easy", fr: "facile", beispiel: "Englisch ist für mich einfach." },
        { de: "sollen (sollte)", en: "to be supposed to", fr: "devoir (être prévu)", beispiel: "Der Kurs sollte gestern starten." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "In Mathe passe ich gut ___.",
          optionen: ["auf", "an", "zu"], richtig: 0,
          regel: "aufpassen ist trennbar: ich passe … auf.",
          uebers: { fr: "Choisis le bon mot : je fais bien attention en maths." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Welcher Satz ist richtig?",
          optionen: ["Ich passe in Englisch nicht auf.", "Ich passe nicht in Englisch nicht auf.", "Ich nicht passe in Englisch auf."], richtig: 0,
          regel: "Nur ein „nicht“ im Satz. Das Verb (passe) steht auf Position 2, „auf“ am Ende.",
          uebers: { fr: "Quelle phrase est correcte ?" }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Sonntag war der ___ November. (1.)",
          antworten: ["erste"],
          regel: "1. = der erste, 2. = der zweite, 3. = der dritte, 4. = der vierte.",
          uebers: { fr: "Complète : dimanche, c'était le premier novembre." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "___ du eine Jogginghose?",
          optionen: ["Trägst", "Tragst", "Tragt"], richtig: 0,
          regel: "tragen: ich trage, du trägst, er trägt (mit ä).",
          uebers: { fr: "Choisis la bonne forme de « tragen » (porter)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Er ___ ein weißes T-Shirt und eine graue Jeans. (tragen)",
          antworten: ["trägt"],
          regel: "tragen: er trägt (mit ä).",
          uebers: { fr: "Conjugue « tragen » (er)." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Beim Sport trage ich eine Jogginghose, aber nicht im ___.",
          antworten: ["Alltag"],
          regel: "der Alltag = le quotidien → im Alltag.",
          uebers: { fr: "Complète : mais pas au quotidien." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich passe in Englisch nicht auf, ___",
          optionen: ["weil ich sehr gut Englisch spreche.", "weil ich spreche sehr gut Englisch.", "weil spreche ich sehr gut Englisch."], richtig: 0,
          regel: "Nach weil steht das Verb am Ende.",
          uebers: { fr: "Après « weil », le verbe va à la fin." }
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Ich", "frage", "meine", "Mutter,", "ob", "ich", "das", "alte", "Handy", "haben", "kann"],
          loesung: "Ich frage meine Mutter, ob ich das alte Handy haben kann",
          regel: "ob = si (question). Nach ob steht das Verb am Ende: …, ob ich das Handy haben kann.",
          uebers: { fr: "Remets les mots dans l'ordre. Après « ob », le verbe va à la fin." }
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["der Morgen", "le matin"], ["der Vormittag", "la matinée"], ["der Nachmittag", "l'après-midi"], ["der Abend", "le soir"]],
          regel: "Morgen → Vormittag → Mittag → Nachmittag → Abend. Mit am: am Morgen, am Abend.",
          uebers: { fr: "Relie les moments de la journée." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich trinke nichts ___ Wasser.",
          optionen: ["außer", "ohne", "mit"], richtig: 0,
          regel: "außer = sauf, à part: nichts außer Wasser = seulement de l'eau.",
          uebers: { fr: "Je ne bois rien à part de l'eau : choisis le bon mot." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Magst du lieber Eistee Pfirsich oder Zitrone? – Ich mag ___ Eistee Zitrone.",
          optionen: ["lieber", "gern", "viel"], richtig: 0,
          regel: "gern → lieber → am liebsten. Für einen Vergleich: lieber.",
          uebers: { fr: "Tu préfères quoi ? Choisis le bon mot." }
        },
        {
          typ: "luecke", stufe: 3,
          text: "Der Kurs ___ gestern starten, aber der Lehrer konnte nicht. (sollen, Präteritum)",
          antworten: ["sollte"],
          regel: "sollen → sollte (Präteritum) = es war so geplant.",
          uebers: { fr: "Complète au prétérit de « sollen » : le cours devait commencer hier." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich habe ___ 8 Uhr ___ 13 Uhr Schule.",
          optionen: ["von … bis", "seit … bis", "ab … nach"], richtig: 0,
          regel: "Wiederholung (30.10.): von … bis = de … à.",
          uebers: { fr: "Choisis : de 8 h à 13 h." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wann schläfst du ___? – Um 23 Uhr.",
          optionen: ["ein", "auf", "aus"], richtig: 0,
          regel: "Wiederholung (30.10.): einschlafen ist trennbar: Ich schlafe um 23 Uhr ein.",
          uebers: { fr: "Choisis le bon mot (s'endormir)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Am Wochenende ___ ich mich aus.",
          optionen: ["ruhe", "ruhst", "ruht"], richtig: 0,
          regel: "Wiederholung (30.10.): sich ausruhen: ich ruhe mich aus.",
          uebers: { fr: "Conjugue « sich ausruhen » (ich)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Gestern ___ es einen Test. (es gibt → Präteritum)",
          antworten: ["gab"],
          regel: "Wiederholung (13.10.): es gibt (heute) → es gab (gestern).",
          uebers: { fr: "Complète au passé : il y avait un test hier." }
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["der Flughafen", "l'aéroport"], ["der Gips", "le plâtre"], ["die Ruhe", "le calme"], ["der Durchschnitt", "la moyenne"]],
          regel: "Wiederholung (06.10., 13.10., 30.10.): Wörter der letzten Stunden.",
          uebers: { fr: "Relie les mots." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Was ist dein Style? Was trägst du im Alltag und was beim Sport? Sprich 4 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Im Alltag trage ich … / Beim Sport trage ich … / Ich trage gern … / Ich trage nie …",
          uebers: { fr: "Quel est ton style ? Que portes-tu au quotidien et au sport ? Dis 4 phrases." }
        }
      ]
    },
    {
      id: "2026-11-10",
      titel: "schwierig und leicht, hatte und war, wahrscheinlich",
      vokabeln: [
        { de: "schwierig", en: "difficult", fr: "difficile", beispiel: "Chinesisch ist eine schwierige Sprache." },
        { de: "die Sprache", en: "the language", fr: "la langue", beispiel: "Ich spreche zwei Sprachen." },
        { de: "der Test (der Englischtest)", en: "the test", fr: "le contrôle, l'examen", beispiel: "Der Englischtest war am Freitag." },
        { de: "circa (ca.)", en: "about, approximately", fr: "environ", beispiel: "Der Test dauert circa eine Stunde." },
        { de: "die Korrektur", en: "the marking, the correction", fr: "la correction", beispiel: "Die Lehrerin hat eine Woche für die Korrektur." },
        { de: "die Seite", en: "the page", fr: "la page", beispiel: "Der Test war zwei Seiten lang." },
        { de: "wahrscheinlich", en: "probably", fr: "probablement", beispiel: "Morgen regnet es wahrscheinlich." },
        { de: "die Wahrscheinlichkeit", en: "the probability", fr: "la probabilité", beispiel: "Die Wahrscheinlichkeit ist klein." },
        { de: "bestellen", en: "to order", fr: "commander", beispiel: "Ich bestelle eine Pizza." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Mathe in der Schule ist sehr einfach. Mathe in der Olympiade ist sehr ___.",
          optionen: ["schwierig", "leicht", "einfach"], richtig: 0,
          regel: "schwierig ist das Gegenteil von leicht und einfach.",
          uebers: { fr: "Choisis le contraire de « einfach » (facile)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Chinesisch ist eine ___ Sprache.",
          optionen: ["schwierige", "schwierig", "schwieriger"], richtig: 0,
          regel: "Ein Adjektiv vor einem Nomen bekommt eine Endung: die Sprache → eine schwierige Sprache.",
          uebers: { fr: "Choisis la bonne terminaison de l'adjectif." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich ___ Deutsch und Englisch. (sprechen)",
          antworten: ["spreche"],
          regel: "sprechen: ich spreche, du sprichst, er/sie spricht.",
          uebers: { fr: "Conjugue « sprechen » (ich)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Letzte Woche ___ ich einen Englischtest. (haben, Präteritum)",
          antworten: ["hatte"],
          regel: "haben im Präteritum: ich hatte, du hattest, er/sie hatte.",
          uebers: { fr: "Complète avec « haben » au prétérit (ich)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wann ___ du den Englischtest?",
          optionen: ["hattest", "hatte", "hattet"], richtig: 0,
          regel: "du hattest – bei du immer -st am Ende.",
          uebers: { fr: "Choisis la bonne forme de « haben » au prétérit (du)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Der Englischtest ___ am Freitag.",
          optionen: ["war", "hatte", "warst"], richtig: 0,
          regel: "sein im Präteritum: ich war, du warst, er/sie/es war.",
          uebers: { fr: "Choisis la bonne forme de « sein » au prétérit." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Der Test dauert ___ eine Stunde – vielleicht 55 oder 65 Minuten.",
          optionen: ["circa", "genau", "nie"], richtig: 0,
          regel: "circa (ca.) = environ: nicht genau.",
          uebers: { fr: "Choisis le mot qui veut dire « environ »." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Der Test war zwei ___ lang. (die Seite → Plural)",
          antworten: ["Seiten"],
          regel: "die Seite → die Seiten (Plural mit -n).",
          uebers: { fr: "Complète avec le pluriel de « die Seite » (la page)." }
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["schwierig", "difficile"], ["die Seite", "la page"], ["bestellen", "commander"], ["wahrscheinlich", "probablement"]],
          regel: "Die neuen Wörter der Stunde.",
          uebers: { fr: "Relie les mots." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Wahrscheinlich", "gewinne", "ich", "nicht"],
          loesung: "Wahrscheinlich gewinne ich nicht",
          regel: "Steht wahrscheinlich vorne, kommt das Verb direkt danach: Wahrscheinlich gewinne ich …",
          uebers: { fr: "Remets les mots dans l'ordre. Après « wahrscheinlich » au début, le verbe vient tout de suite." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "wahrscheinlich → das Nomen heißt ___",
          optionen: ["die Wahrscheinlichkeit", "die Wahrscheinlichung", "der Wahrscheinlich"], richtig: 0,
          regel: "Adjektiv + -keit → Nomen, immer feminin: wahrscheinlich → die Wahrscheinlichkeit.",
          uebers: { fr: "Quel est le nom qui vient de « wahrscheinlich » ?" }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich ___ eine Pizza. (bestellen)",
          antworten: ["bestelle"],
          regel: "bestellen = commander: ich bestelle, du bestellst, er bestellt.",
          uebers: { fr: "Conjugue « bestellen » (ich)." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Du ___ heute eine Jogginghose. (tragen)",
          antworten: ["trägst"],
          regel: "Wiederholung (03.11.): tragen: ich trage, du trägst, er trägt (mit ä).",
          uebers: { fr: "Conjugue « tragen » (du)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich passe im Unterricht gut ___.",
          optionen: ["auf", "an", "zu"], richtig: 0,
          regel: "Wiederholung (03.11.): aufpassen ist trennbar: ich passe … auf.",
          uebers: { fr: "Choisis le bon mot : je fais bien attention en cours." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich frage meine Mutter, ___ ich das alte Handy haben kann.",
          optionen: ["ob", "weil", "wenn"], richtig: 0,
          regel: "Wiederholung (03.11.): ob = si (question). Nach ob steht das Verb am Ende.",
          uebers: { fr: "Choisis le bon mot (« si » dans une question)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich ___ den Bus zur Schule. (nehmen)",
          optionen: ["nehme", "nimmst", "nimmt"], richtig: 0,
          regel: "Wiederholung (30.10.): nehmen: ich nehme, du nimmst, er nimmt.",
          uebers: { fr: "Choisis la bonne forme de « nehmen » (ich)." }
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["der Alltag", "le quotidien"], ["das Sprudelwasser", "l'eau gazeuse"], ["einschlafen", "s'endormir"], ["die Ruhe", "le calme"]],
          regel: "Wiederholung (30.10., 03.11.): Wörter der letzten Stunden.",
          uebers: { fr: "Relie les mots." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Welche Fächer sind für dich leicht, welche schwierig? Sprich 4 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Mathe ist für mich … / … ist schwierig, weil … / Mein letzter Test war … / Wahrscheinlich …",
          uebers: { fr: "Quelles matières sont faciles pour toi, lesquelles sont difficiles ? Dis 4 phrases. Enregistre-toi et écoute-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Dein letzter Test: Wann war er? Wie war er? Schreibe 4–5 Sätze.",
          checkliste: [
            "Ich habe hatte oder war benutzt (Präteritum).",
            "Ich habe schwierig, leicht oder einfach benutzt.",
            "Ich habe wahrscheinlich benutzt.",
            "Jeder Satz beginnt groß und endet mit einem Punkt."
          ],
          muster: "Letzte Woche hatte ich einen Englischtest. Der Test war zwei Seiten lang. Er war sehr leicht für mich. Die Lehrerin hat circa eine Woche für die Korrektur. Ich bekomme wahrscheinlich eine gute Note.",
          uebers: { fr: "Ton dernier contrôle : quand ? comment ? Écris 4–5 phrases." }
        }
      ]
    },
    {
      id: "2026-11-17",
      titel: "langweilig, versuchen, teuer und billig, vielleicht",
      vokabeln: [
        { de: "langweilig / die Langeweile", en: "boring / boredom", fr: "ennuyeux / l'ennui", beispiel: "Der Film ist langweilig." },
        { de: "die Schwierigkeit", en: "the difficulty", fr: "la difficulté", beispiel: "Ich habe Schwierigkeiten mit der Grammatik." },
        { de: "korrigieren", en: "to correct", fr: "corriger", beispiel: "Die Lehrerin korrigiert den Test." },
        { de: "versuchen / der Versuch", en: "to try / the try", fr: "essayer / l'essai", beispiel: "Guter Versuch!" },
        { de: "drehen", en: "to turn", fr: "tourner", beispiel: "Ich drehe den Schlüssel." },
        { de: "teuer / billig", en: "expensive / cheap", fr: "cher / bon marché", beispiel: "Das Handy ist teuer, das Buch ist billig." },
        { de: "die Bestellung", en: "the order", fr: "la commande", beispiel: "Meine Bestellung kommt morgen." },
        { de: "vielleicht", en: "maybe", fr: "peut-être", beispiel: "Vielleicht spiele ich heute Fußball." },
        { de: "hinausgehen (ist hinausgegangen)", en: "to go out", fr: "sortir", beispiel: "Ich gehe mit dem Hund hinaus." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["langweilig", "ennuyeux"], ["teuer", "cher"], ["billig", "bon marché"], ["vielleicht", "peut-être"]],
          regel: "Neue Wörter der Stunde.",
          uebers: { fr: "Relie les mots à leur traduction." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Welcher Artikel? ___ Langeweile",
          optionen: ["die", "der", "das"], richtig: 0,
          regel: "die Langeweile (Nomen) – langweilig (Adjektiv).",
          uebers: { fr: "Choisis le bon article." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "schwierig → die ___",
          antworten: ["Schwierigkeit"],
          regel: "Adjektiv + -keit → Nomen, immer feminin: schwierig → die Schwierigkeit.",
          uebers: { fr: "Forme le nom à partir de « schwierig »." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich lerne Deutsch auf ___ A2.",
          optionen: ["Niveau", "Schwierigkeit", "Seite"], richtig: 0,
          regel: "A1, A2, B1 … sind Niveaus: auf Niveau A2 (= au niveau A2).",
          uebers: { fr: "Choisis le bon mot (niveau)." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Die Lehrerin ___ unsere Tests. (korrigieren)",
          antworten: ["korrigiert"],
          regel: "korrigieren: ich korrigiere, du korrigierst, sie korrigiert.",
          uebers: { fr: "Conjugue « korrigieren » (sie)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich ___, heute alle Hausaufgaben zu machen.",
          optionen: ["versuche", "versuchen", "Versuch"], richtig: 0,
          regel: "versuchen + zu + Infinitiv: Ich versuche, … zu machen.",
          uebers: { fr: "Choisis la bonne forme de « versuchen » (essayer)." }
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Ich", "glaube,", "dass", "ich", "meine", "Hausaufgaben", "machen", "will"],
          loesung: "Ich glaube, dass ich meine Hausaufgaben machen will",
          regel: "Nach dass steht das Verb am Ende: …, dass ich … machen will (nicht: dass ich will …).",
          uebers: { fr: "Mets les mots dans le bon ordre." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Das Handy kostet 1000 Euro. Es ist sehr ___.",
          optionen: ["teuer", "billig", "langweilig"], richtig: 0,
          regel: "teuer = cher, billig = bon marché.",
          uebers: { fr: "Choisis le bon mot." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Das Buch kostet 5 Euro. Es ist ___ als das Handy. (billig)",
          antworten: ["billiger"],
          regel: "Vergleich: billig → billiger als (moins cher que).",
          uebers: { fr: "Complète avec le comparatif de « billig »." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Welcher Satz ist richtig?",
          optionen: ["Vielleicht spiele ich heute Fußball.", "Vielleicht ich spiele heute Fußball.", "Vielleicht ich heute Fußball spiele."], richtig: 0,
          regel: "Steht vielleicht vorne, kommt das Verb direkt danach (Position 2).",
          uebers: { fr: "Quelle phrase est correcte ?" }
        },
        {
          typ: "luecke", stufe: 1,
          text: "bestellen → die ___",
          antworten: ["Bestellung"],
          regel: "Verb → Nomen mit -ung, immer feminin: die Bestellung.",
          uebers: { fr: "Forme le nom à partir de « bestellen »." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Am Abend gehe ich mit dem Hund ___. (sortir)",
          antworten: ["hinaus", "raus"],
          regel: "hinausgehen ist trennbar: Ich gehe … hinaus. Umgangssprache: rausgehen.",
          uebers: { fr: "Complète le verbe séparable (sortir)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Gestern ___ ich keine Zeit.",
          optionen: ["hatte", "war", "habe"], richtig: 0,
          regel: "Wiederholung (10.11.): haben im Präteritum: ich hatte, du hattest.",
          uebers: { fr: "Choisis la bonne forme du passé." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Mein Bruder ___ gut Englisch. (sprechen)",
          antworten: ["spricht"],
          regel: "Wiederholung (10.11.): sprechen: ich spreche, du sprichst, er spricht.",
          uebers: { fr: "Conjugue « sprechen » (er)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Im Winter ___ ich eine warme Jacke.",
          optionen: ["trage", "trägt", "tragst"], richtig: 0,
          regel: "Wiederholung (03.11.): tragen: ich trage, du trägst, er trägt.",
          uebers: { fr: "Choisis la bonne forme de « tragen » (porter)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Im Unterricht passe ich gut ___.",
          optionen: ["auf", "an", "zu"], richtig: 0,
          regel: "Wiederholung (03.11.): aufpassen ist trennbar: ich passe … auf.",
          uebers: { fr: "Complète le verbe séparable (faire attention)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich trinke nichts ___ Wasser.",
          optionen: ["außer", "ohne", "mit"], richtig: 0,
          regel: "Wiederholung (03.11.): außer = sauf, à part.",
          uebers: { fr: "Choisis le bon mot (sauf)." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Was ist für dich langweilig, was ist schwierig? Sprich 4 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "… ist langweilig, weil … / Für mich ist … schwierig. / Vielleicht … / Ich versuche, … zu …",
          uebers: { fr: "Qu'est-ce qui est ennuyeux pour toi, qu'est-ce qui est difficile ? Dis 4 phrases. Enregistre-toi et écoute-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Du bestellst etwas online. Schreibe 4–5 Sätze.",
          checkliste: [
            "Ich habe bestellen oder die Bestellung benutzt.",
            "Ich habe teuer, billig oder billiger als benutzt.",
            "Ich habe einen Satz mit vielleicht geschrieben (Verb auf Position 2).",
            "Ich habe versuchen … zu benutzt."
          ],
          muster: "Ich will neue Kopfhörer bestellen. Im Geschäft sind sie sehr teuer. Online sind sie billiger. Ich versuche, ein gutes Angebot zu finden. Vielleicht kommt meine Bestellung schon am Freitag.",
          uebers: { fr: "Tu commandes quelque chose en ligne. Écris 4–5 phrases." }
        }
      ]
    },
    {
      id: "2026-11-26",
      titel: "Krank sein, falls und also",
      vokabeln: [
        { de: "falls", en: "if, in case", fr: "si, au cas où", beispiel: "Falls ich Zeit habe, spiele ich Fußball." },
        { de: "stellen", en: "to put (upright)", fr: "poser, mettre (debout)", beispiel: "Ich stelle die PS5 neben das Fenster." },
        { de: "das Fieber", en: "the fever", fr: "la fièvre", beispiel: "Ich habe Fieber." },
        { de: "die Erkältung", en: "the cold", fr: "le rhume", beispiel: "Im Winter habe ich oft eine Erkältung." },
        { de: "die Halsschmerzen (Pl.)", en: "sore throat", fr: "le mal de gorge", beispiel: "Ich habe Halsschmerzen." },
        { de: "der Streik", en: "the strike", fr: "la grève", beispiel: "Heute gibt es einen Streik." },
        { de: "die KI (künstliche Intelligenz)", en: "AI (artificial intelligence)", fr: "l'IA (intelligence artificielle)", beispiel: "Die KI hilft mir beim Lernen." },
        { de: "Angst haben", en: "to be afraid", fr: "avoir peur", beispiel: "Ich habe Angst vor dem Test." },
        { de: "bekommen (hat bekommen)", en: "to get, to receive", fr: "recevoir, obtenir", beispiel: "Ich habe ein neues Handy bekommen." },
        { de: "der Schlüssel", en: "the key", fr: "la clé", beispiel: "Ich habe meinen Schlüssel verloren." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["das Fieber", "la fièvre"], ["die Erkältung", "le rhume"], ["die Halsschmerzen", "le mal de gorge"], ["der Streik", "la grève"], ["der Schlüssel", "la clé"]],
          regel: "Neue Wörter der Stunde.",
          uebers: { fr: "Relie les mots à leur traduction." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich habe 39 Grad ___.",
          optionen: ["Fieber", "Erkältung", "Halsschmerzen"], richtig: 0,
          regel: "39 Grad = Fieber (la fièvre).",
          uebers: { fr: "Choisis le bon mot." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Falls", "ich", "Zeit", "habe,", "spiele", "ich", "Fußball."],
          loesung: "Falls ich Zeit habe, spiele ich Fußball.",
          regel: "Nach falls steht das Verb am Ende (… Zeit habe). Danach kommt zuerst das Verb: spiele ich.",
          uebers: { fr: "Mets les mots dans le bon ordre." }
        },
        {
          typ: "mc", stufe: 3,
          frage: "Welcher Satz ist richtig?",
          optionen: ["Falls ich die PS5 mitbringe, spielen wir zusammen.", "Falls ich bringe die PS5 mit, spielen wir zusammen.", "Falls ich die PS5 mitbringe, wir spielen zusammen."], richtig: 0,
          regel: "falls wie wenn: Verb am Ende (mitbringe), danach Verb zuerst (spielen wir).",
          uebers: { fr: "Quelle phrase est correcte ?" }
        },
        {
          typ: "mc", stufe: 3,
          frage: "Ich stelle die Lampe neben ___ Bett.",
          optionen: ["das", "dem", "der"], richtig: 0,
          regel: "stellen = Bewegung (Wohin?) → Akkusativ: neben das Bett (das Bett).",
          uebers: { fr: "Choisis le bon article (« stellen » + accusatif)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich mache die Hausaufgaben ___ dem Essen. (after)",
          optionen: ["nach", "vor", "seit"], richtig: 0,
          regel: "nach = after (après), vor = before (avant). Beide + Dativ: nach dem Essen.",
          uebers: { fr: "Choisis la bonne préposition (« après »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Welcher Satz ist richtig?",
          optionen: ["Ich war krank, also bin ich zu Hause geblieben.", "Ich war krank, also ich bin zu Hause geblieben.", "Ich war krank, also ich zu Hause geblieben bin."], richtig: 0,
          regel: "also (= so, donc) + Verb direkt danach: also bin ich …",
          uebers: { fr: "Quelle phrase est correcte ?" }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich habe ___ vor dem Test. (avoir peur)",
          antworten: ["Angst"],
          regel: "Angst haben (vor + Dativ) = avoir peur (de).",
          uebers: { fr: "Complète : « avoir peur »." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Gestern habe ich ein neues Handy ___. (bekommen)",
          antworten: ["bekommen"],
          regel: "Verben mit be- haben kein ge- im Perfekt: bekommen → hat bekommen.",
          uebers: { fr: "Complète avec le participe passé de « bekommen »." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich habe meinen Schlüssel ___. (verlieren)",
          antworten: ["verloren"],
          regel: "verlieren → hat verloren (kein ge-, weil ver-).",
          uebers: { fr: "Complète avec le participe passé de « verlieren »." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "KI bedeutet ___ Intelligenz.",
          optionen: ["künstliche", "künstlich", "künstlichen"], richtig: 0,
          regel: "die Intelligenz ist feminin: künstliche Intelligenz (KI).",
          uebers: { fr: "Choisis la bonne forme (« artificielle »)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Heute fährt kein Zug. Es gibt einen ___.",
          optionen: ["Streik", "Schlüssel", "Versuch"], richtig: 0,
          regel: "der Streik = la grève.",
          uebers: { fr: "Choisis le bon mot." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Welcher Satz ist richtig?",
          optionen: ["Vielleicht bekomme ich eine gute Note.", "Vielleicht ich bekomme eine gute Note.", "Vielleicht ich eine gute Note bekomme."], richtig: 0,
          regel: "Wiederholung (17.11.): Steht vielleicht vorne, kommt das Verb direkt danach (Position 2).",
          uebers: { fr: "Quelle phrase est correcte ?" }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Der Film ist sehr ___. (ennuyeux)",
          antworten: ["langweilig"],
          regel: "Wiederholung (17.11.): langweilig = ennuyeux, die Langeweile = l'ennui.",
          uebers: { fr: "Complète avec le mot « ennuyeux »." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "weiß,", "dass", "Chinesisch", "schwierig", "ist."],
          loesung: "Ich weiß, dass Chinesisch schwierig ist.",
          regel: "Wiederholung (17.11.): Nach dass steht das Verb am Ende.",
          uebers: { fr: "Mets les mots dans le bon ordre." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich gewinne ___ nicht. (probably)",
          optionen: ["wahrscheinlich", "circa", "schwierig"], richtig: 0,
          regel: "Wiederholung (10.11.): wahrscheinlich = probably (probablement).",
          uebers: { fr: "Choisis le bon mot (« probablement »)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wann ___ du den Englischtest? (haben, Präteritum)",
          antworten: ["hattest"],
          regel: "Wiederholung (10.11.): haben im Präteritum: ich hatte, du hattest, er hatte.",
          uebers: { fr: "Conjugue « haben » au passé (du)." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Du bist krank. Was hast du? Was machst du? Sprich 4 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Ich habe Fieber / Halsschmerzen / eine Erkältung. / Also bleibe ich … / Falls es nicht besser wird, …",
          uebers: { fr: "Tu es malade. Qu'est-ce que tu as ? Qu'est-ce que tu fais ? Dis 4 phrases. Enregistre-toi et écoute-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Ein Tag, an dem du krank warst: Schreibe 4–5 Sätze.",
          checkliste: [
            "Ich habe Fieber, Erkältung oder Halsschmerzen benutzt.",
            "Ich habe einen Satz mit also geschrieben (Verb direkt danach).",
            "Ich habe das Perfekt benutzt (bin geblieben, habe getrunken).",
            "Ich habe einen Satz mit falls geschrieben."
          ],
          muster: "Letzte Woche hatte ich eine Erkältung. Ich hatte Fieber und Halsschmerzen. Also bin ich am Nachmittag zu Hause geblieben. Ich habe viel Tee getrunken und geschlafen. Falls ich wieder krank bin, gehe ich zum Arzt.",
          uebers: { fr: "Un jour où tu étais malade : écris 4–5 phrases." }
        }
      ]
    },
    {
      id: "2026-12-01",
      titel: "stellen + Akkusativ, Schmerzen, Angst vor, hoch/die Höhe",
      vokabeln: [
        { de: "falls", en: "if, in case", fr: "si, au cas où", beispiel: "Falls es regnet, bleibe ich zu Hause." },
        { de: "stellen", en: "to put (upright)", fr: "poser, mettre (debout)", beispiel: "Ich stelle das Glas auf den Tisch." },
        { de: "die Halsschmerzen (Pl.)", en: "sore throat", fr: "le mal de gorge", beispiel: "Ich habe Halsschmerzen." },
        { de: "die Bauchschmerzen (Pl.)", en: "stomach ache", fr: "le mal de ventre", beispiel: "Nach der Pizza habe ich Bauchschmerzen." },
        { de: "die Kopfschmerzen (Pl.)", en: "headache", fr: "le mal de tête", beispiel: "Ich habe Kopfschmerzen." },
        { de: "der Streik", en: "the strike", fr: "la grève", beispiel: "Heute gibt es einen Streik." },
        { de: "die Abkürzung", en: "abbreviation; shortcut", fr: "l'abréviation ; le raccourci", beispiel: "„z. B.“ ist eine Abkürzung." },
        { de: "die Höhe", en: "the height", fr: "la hauteur", beispiel: "Ich habe Angst vor der Höhe." },
        { de: "hoch", en: "high, tall", fr: "haut", beispiel: "Der Burj Khalifa ist 828 Meter hoch." },
        { de: "der Schlüssel", en: "the key", fr: "la clé", beispiel: "Wo ist mein Autoschlüssel?" },
        { de: "die Beziehung", en: "the relationship", fr: "la relation", beispiel: "Ich habe eine gute Beziehung zu meiner Mutter." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["die Halsschmerzen", "le mal de gorge"], ["die Kopfschmerzen", "le mal de tête"], ["die Bauchschmerzen", "le mal de ventre"], ["die Höhe", "la hauteur"], ["die Beziehung", "la relation"]],
          regel: "Neue Wörter der Stunde. Hals + Schmerzen = Halsschmerzen.",
          uebers: { fr: "Relie les mots." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich stelle das Glas auf ___ Tisch.",
          optionen: ["den", "dem", "der"], richtig: 0,
          regel: "stellen: wohin? → Akkusativ. der Tisch → auf den Tisch.",
          uebers: { fr: "Je pose le verre sur la table : choisis le bon article." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Mein Kopf tut weh. Ich habe ___.",
          optionen: ["Kopfschmerzen", "Bauchschmerzen", "Halsschmerzen"], richtig: 0,
          regel: "der Kopf + die Schmerzen = die Kopfschmerzen (le mal de tête).",
          uebers: { fr: "J'ai mal à la tête : choisis le bon mot." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich habe Angst ___ der Höhe.",
          optionen: ["vor", "von", "für"], richtig: 0,
          regel: "Angst haben vor + Dativ: Angst vor der Höhe, vor dem Test.",
          uebers: { fr: "J'ai peur de la hauteur : choisis la bonne préposition." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wie ___ ist der Burj Khalifa?",
          optionen: ["hoch", "Höhe", "hohe"], richtig: 0,
          regel: "hoch = Adjektiv (haut), die Höhe = Nomen (la hauteur).",
          uebers: { fr: "Quelle est la hauteur du Burj Khalifa ? Choisis le bon mot." }
        },
        {
          typ: "mc", stufe: 3,
          frage: "Das ist ein sehr ___ Turm.",
          optionen: ["hoher", "hocher", "hoch"], richtig: 0,
          regel: "Vor einem Nomen verliert hoch das c: ein hoher Turm, ein hohes Haus.",
          uebers: { fr: "C'est une très haute tour : choisis la bonne forme." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "___ GTA 6 für den Computer herauskommt, kaufe ich es.",
          optionen: ["Falls", "Weil", "Dass"], richtig: 0,
          regel: "falls = si, au cas où. Im falls-Satz steht das Verb am Ende.",
          uebers: { fr: "Si GTA 6 sort pour l'ordinateur, je l'achète : choisis le bon mot." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Falls", "es", "regnet,", "bleibe", "ich", "zu", "Hause."],
          loesung: "Falls es regnet, bleibe ich zu Hause.",
          regel: "Nebensatz mit falls: Verb am Ende. Danach kommt sofort das Verb: bleibe ich.",
          uebers: { fr: "Mets les mots dans le bon ordre." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die Lehrer arbeiten heute nicht. Sie ___.",
          optionen: ["streiken", "streikt", "Streik"], richtig: 0,
          regel: "der Streik (la grève) → streiken (faire grève): sie streiken, sie haben gestreikt.",
          uebers: { fr: "Les professeurs font grève : choisis la bonne forme." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich habe eine gute ___ zu meiner Mutter.",
          optionen: ["Beziehung", "Höhe", "Abkürzung"], richtig: 0,
          regel: "die Beziehung = la relation.",
          uebers: { fr: "J'ai une bonne relation avec ma mère : choisis le bon mot." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Wo ist mein ___? Ich kann die Tür nicht öffnen.",
          antworten: ["Schlüssel"],
          regel: "der Schlüssel = la clé. Plural: die Schlüssel.",
          uebers: { fr: "Où est ma clé ? Complète avec le bon mot." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "„z. B.“ ist eine ___ für „zum Beispiel“.",
          optionen: ["Abkürzung", "Beziehung", "Höhe"], richtig: 0,
          regel: "die Abkürzung = l'abréviation (aussi : le raccourci).",
          uebers: { fr: "« z. B. » est une abréviation : choisis le bon mot." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich war müde, ___ bin ich früh ins Bett gegangen.",
          optionen: ["also", "weil", "dass"], richtig: 0,
          regel: "Wiederholung (26.11.): also (= donc) + Verb direkt danach: also bin ich …",
          uebers: { fr: "J'étais fatigué, donc je suis allé au lit tôt : choisis le bon mot." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich habe meinen Schlüssel ___. (verlieren)",
          antworten: ["verloren"],
          regel: "Wiederholung (26.11.): verlieren → hat verloren (kein ge-, weil ver-).",
          uebers: { fr: "Complète avec le participe passé de « verlieren »." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "hoffe,", "dass", "ich", "eine", "gute", "Note", "bekomme."],
          loesung: "Ich hoffe, dass ich eine gute Note bekomme.",
          regel: "Wiederholung (17.11.): Nach dass steht das Verb am Ende.",
          uebers: { fr: "Mets les mots dans le bon ordre." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Welcher Satz ist richtig?",
          optionen: ["Vielleicht gehe ich ins Kino.", "Vielleicht ich gehe ins Kino.", "Vielleicht ich ins Kino gehe."], richtig: 0,
          regel: "Wiederholung (17.11.): Steht vielleicht vorne, kommt das Verb direkt danach.",
          uebers: { fr: "Quelle phrase est correcte ?" }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Wovor hast du Angst? Wovor hast du keine Angst? Sprich 4 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Ich habe Angst vor der Höhe / vor Spinnen … / Ich habe keine Angst vor … / Falls …, dann …",
          uebers: { fr: "De quoi as-tu peur ? De quoi n'as-tu pas peur ? Dis 4 phrases. Enregistre-toi et écoute-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Dein Zimmer: Wohin stellst du deine Sachen? Schreibe 4–5 Sätze.",
          checkliste: [
            "Ich habe stellen mit Akkusativ benutzt (auf den Tisch, in das Regal).",
            "Ich habe einen Satz mit falls geschrieben.",
            "Ich habe mindestens ein neues Wort benutzt (Schlüssel, hoch, Höhe …)."
          ],
          muster: "Ich stelle meinen Computer auf den Schreibtisch. Meine Bücher stelle ich in das Regal. Den Schlüssel lege ich neben die Tür. Mein Regal ist zwei Meter hoch. Falls ich etwas nicht finde, frage ich meine Mutter.",
          uebers: { fr: "Ta chambre : où ranges-tu tes affaires ? Écris 4–5 phrases." }
        }
      ]
    },
    {
      id: "2026-12-08",
      titel: "weil-Sätze, von … bis, dauern, es gibt / es gab, dabei sein, zuerst",
      vokabeln: [
        { de: "offensichtlich", fr: "évident, évidemment", en: "obvious, obviously", beispiel: "Das ist offensichtlich falsch." },
        { de: "vorbereiten / die Vorbereitung", fr: "préparer / la préparation", en: "to prepare / the preparation", beispiel: "Ich hatte eine Vorbereitung für die Mathe-Olympiade." },
        { de: "Wie sagt man …?", fr: "Comment dit-on … ?", en: "How do you say …?", beispiel: "Wie sagt man „from“ auf Deutsch?" },
        { de: "von … bis", fr: "de … à", en: "from … to", beispiel: "Die Schule dauert von 8 Uhr bis 13 Uhr." },
        { de: "dauern / die Dauer", fr: "durer / la durée", en: "to last / the duration", beispiel: "Der Film dauert zwei Stunden." },
        { de: "schrecklich", fr: "horrible", en: "horrible", beispiel: "Pizza Hawaii ist schrecklich!" },
        { de: "ausscheiden (ist ausgeschieden)", fr: "être éliminé", en: "to be eliminated", beispiel: "Im Turnier sind viele Teams ausgeschieden." },
        { de: "es gibt / es gab", fr: "il y a / il y avait", en: "there is / there was", beispiel: "Gestern gab es Pizza." },
        { de: "dabei sein", fr: "être présent, participer", en: "to be there, to take part", beispiel: "Morgen will ich in der Schule dabei sein." },
        { de: "zuerst … danach", fr: "d'abord … ensuite", en: "first … then", beispiel: "Zuerst esse ich, danach spiele ich." },
        { de: "bekommen", fr: "recevoir", en: "to get, to receive", beispiel: "Zu Weihnachten will ich Geld bekommen." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["schrecklich", "horrible"], ["bekommen", "recevoir"], ["dauern", "durer"], ["vorbereiten", "préparer"]],
          regel: "Vier Wörter aus der Stunde.",
          uebers: { fr: "Associe les mots allemands aux mots français." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich habe eine gute Note in Mathe, weil ich viel ___.",
          optionen: ["gelernt habe", "habe gelernt", "lerne habe"], richtig: 0,
          regel: "Im weil-Satz steht das konjugierte Verb ganz am Ende: …, weil ich viel gelernt habe.",
          uebers: { fr: "Choisis le bon ordre (« parce que j'ai beaucoup appris »)." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "bin", "müde,", "weil", "ich", "lange", "gespielt", "habe"],
          loesung: "Ich bin müde, weil ich lange gespielt habe",
          regel: "weil-Satz: Verb (habe) am Ende.",
          uebers: { fr: "Mets les mots dans le bon ordre." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich bleibe heute zu Hause, weil ich krank ___.",
          optionen: ["bin", "habe", "ist"], richtig: 0,
          regel: "weil-Satz: Verb am Ende. ich → bin.",
          uebers: { fr: "Choisis le bon verbe (« je suis »)." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Die Vorbereitung dauert ___ 10 Uhr bis 16:45 Uhr.",
          antworten: ["von"],
          regel: "von … bis = de … à.",
          uebers: { fr: "Complète : « de 10 h à 16 h 45 »." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wie lange ___ der Film? – Zwei Stunden.",
          optionen: ["dauert", "dauern", "Dauer"], richtig: 0,
          regel: "dauern = durer: der Film dauert. Das Nomen: die Dauer.",
          uebers: { fr: "Choisis la bonne forme (« combien de temps dure le film ? »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Im Turnier ___ viele Teams ausgeschieden.",
          optionen: ["sind", "haben", "ist"], richtig: 0,
          regel: "ausscheiden bildet das Perfekt mit sein: Die Teams sind ausgeschieden.",
          uebers: { fr: "Choisis le bon auxiliaire (« beaucoup d'équipes ont été éliminées »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Gestern ___ in der Schule Pizza.",
          optionen: ["gab es", "es gab", "gibt es"], richtig: 0,
          regel: "es gibt (il y a) → Präteritum: es gab (il y avait). Gestern steht vorne, dann kommt das Verb: Gestern gab es …",
          uebers: { fr: "Choisis la bonne forme (« hier, il y avait »)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Bist du morgen beim Turnier ___?",
          optionen: ["dabei", "davon", "danach"], richtig: 0,
          regel: "dabei sein = être présent.",
          uebers: { fr: "Choisis le bon mot (« être présent »)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Zuerst mache ich die Hausübung, ___ spiele ich Counter-Strike.",
          antworten: ["danach", "dann"],
          regel: "zuerst … danach/dann = d'abord … ensuite. Nach danach kommt das Verb: danach spiele ich.",
          uebers: { fr: "Complète : « ensuite »." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Pizza Hawaii? Das ist ___!",
          optionen: ["schrecklich", "dabei", "offensichtlich"], richtig: 0,
          regel: "schrecklich = horrible.",
          uebers: { fr: "Choisis le bon mot (« horrible »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Zu Weihnachten will ich ein neues Spiel ___.",
          optionen: ["bekommen", "bekomme", "bekommt"], richtig: 0,
          regel: "Mit wollen steht das zweite Verb im Infinitiv am Ende: ich will … bekommen.",
          uebers: { fr: "Choisis la bonne forme (« recevoir »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich habe Angst ___ dem Test.",
          optionen: ["vor", "von", "mit"], richtig: 0,
          regel: "Wiederholung (01.12.): Angst haben vor + Dativ.",
          uebers: { fr: "Choisis la bonne préposition (« avoir peur de »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich stelle die Flasche auf ___ Tisch.",
          optionen: ["den", "dem", "der"], richtig: 0,
          regel: "Wiederholung (01.12.): stellen (wohin?) + Akkusativ: auf den Tisch.",
          uebers: { fr: "Choisis le bon article (« sur la table »)." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich bin krank. Ich habe ___schmerzen. (mal à la gorge)",
          antworten: ["Hals"],
          regel: "Wiederholung (26.11. und 01.12.): die Halsschmerzen, die Kopfschmerzen, die Bauchschmerzen.",
          uebers: { fr: "Complète : « mal à la gorge »." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "___ es morgen regnet, bleibe ich zu Hause.",
          optionen: ["Falls", "Also", "Weil"], richtig: 0,
          regel: "Wiederholung (26.11.): falls = au cas où, si.",
          uebers: { fr: "Choisis le bon mot (« au cas où »)." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Erzähle von deinem Samstag: Was hast du zuerst gemacht, was danach? Wie lange hat es gedauert? Sprich 4–5 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Zuerst habe ich … / Danach … / Es hat von … bis … gedauert / Ich war müde, weil …",
          uebers: { fr: "Raconte ton samedi : qu'as-tu fait d'abord, et ensuite ? Combien de temps cela a duré ? Dis 4–5 phrases." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Was wünschst du dir zu Weihnachten und warum? Schreibe 4 Sätze.",
          checkliste: [
            "Ich habe „Ich will … bekommen“ geschrieben.",
            "Ich habe zwei weil-Sätze geschrieben (Verb am Ende).",
            "Ich habe zuerst oder danach benutzt.",
            "Jeder Satz beginnt groß und endet mit einem Punkt."
          ],
          muster: "Zu Weihnachten will ich ein neues Spiel bekommen, weil mein altes Spiel langweilig ist. Ich will auch Bücher bekommen, weil ich gern lese. Zuerst essen wir mit der Familie. Danach öffnen wir die Geschenke.",
          uebers: { fr: "Qu'est-ce que tu veux pour Noël et pourquoi ? Écris 4 phrases." }
        }
      ]
    },
    {
      id: "2026-12-15",
      titel: "Wiederholen, Weihnachten und Neujahrsvorsätze",
      vokabeln: [
        { de: "wiederholen", en: "to revise, to repeat", fr: "réviser, répéter", beispiel: "Ich habe die Vokabeln wiederholt." },
        { de: "die Wiederholung", en: "the revision", fr: "la révision", beispiel: "Heute machen wir eine Wiederholung." },
        { de: "wiederkommen", en: "to come back", fr: "revenir", beispiel: "Ich komme morgen wieder." },
        { de: "Stimmt das?", en: "Is that true?", fr: "C'est vrai ?", beispiel: "Du spielst jeden Tag Counter-Strike. Stimmt das?" },
        { de: "Wie bitte?", en: "Pardon?", fr: "Pardon ?", beispiel: "Wie bitte? Kannst du das wiederholen?" },
        { de: "beide", en: "both", fr: "les deux", beispiel: "Ich mag beide Fächer." },
        { de: "mögen", en: "to like", fr: "aimer bien", beispiel: "Ich mag Pizza, aber keine Pizza Hawaii." },
        { de: "der Vorsatz, die Vorsätze", en: "the resolution", fr: "la résolution", beispiel: "Hast du Neujahrsvorsätze?" },
        { de: "der Durchschnitt", en: "the average", fr: "la moyenne", beispiel: "Der Durchschnitt ist 4,7." },
        { de: "zählen", en: "to count", fr: "compter", beispiel: "Zähle auf Deutsch von 15 bis 20." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["wiederholen", "réviser"], ["beide", "les deux"], ["der Durchschnitt", "la moyenne"], ["zählen", "compter"], ["der Vorsatz", "la résolution"]],
          regel: "Neue Wörter vom 15.12.",
          uebers: { fr: "Associe les mots." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich habe die Vokabeln ___.",
          optionen: ["gewiederholt", "wiederholt", "wiedergeholt"], richtig: 1,
          regel: "wiederholen (= réviser) ist nicht trennbar: Partizip ohne ge- → wiederholt.",
          uebers: { fr: "Choisis le participe : J'ai révisé le vocabulaire." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Was heißt „wiederkommen“?",
          optionen: ["refaire", "réviser", "revenir"], richtig: 2,
          regel: "wieder = noch einmal (re-): wiederkommen = revenir, wieder machen = refaire.",
          uebers: { fr: "Que veut dire « wiederkommen » ?" }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Du hast etwas nicht verstanden. Was sagst du höflich?",
          optionen: ["Wie bitte?", "Was ist?", "Stimmt das?"], richtig: 0,
          regel: "Wie bitte? = Pardon ? (höflich nachfragen).",
          uebers: { fr: "Tu n'as pas compris. Que dis-tu poliment ?" }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Du willst fragen: „C'est vrai ?“",
          optionen: ["Ist das stimmt?", "Stimmt das?", "Stimmst du?"], richtig: 1,
          regel: "Stimmt das? = C'est vrai ? Antwort: Ja, das stimmt.",
          uebers: { fr: "Tu veux demander : C'est vrai ?" }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich ___ Pizza.",
          optionen: ["mögen", "möge", "mag"], richtig: 2,
          regel: "mögen: ich mag, du magst, er/sie mag, wir mögen.",
          uebers: { fr: "Complète : J'aime bien la pizza." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Du ___ Counter-Strike. (mögen)",
          antworten: ["magst"],
          regel: "mögen: ich mag, du magst, er mag.",
          uebers: { fr: "Complète avec mögen (tu)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Hast du ___ für das neue Jahr? (des résolutions)",
          antworten: ["Vorsätze"],
          regel: "der Vorsatz → die Vorsätze (Plural mit ä). Neujahr + Vorsätze = die Neujahrsvorsätze.",
          uebers: { fr: "Complète : des résolutions." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Mein ___ in Mathe ist sehr gut. (la moyenne)",
          antworten: ["Durchschnitt"],
          regel: "der Durchschnitt = la moyenne.",
          uebers: { fr: "Complète : la moyenne." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "___ auf Deutsch von 15 bis 20! (compte – à une personne)",
          antworten: ["Zähle", "Zähl"],
          regel: "Imperativ (du): zählen → Zähl! / Zähle!",
          uebers: { fr: "Complète avec l'impératif de zählen." }
        },
        {
          typ: "satz", stufe: 1,
          woerter: ["Ich", "mag", "beide", "Fächer", "."],
          loesung: "Ich mag beide Fächer .",
          regel: "beide = les deux: Ich mag beide Fächer.",
          uebers: { fr: "Forme la phrase : J'aime bien les deux matières." }
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Ich", "wiederhole", "die", "Vokabeln", ",", "weil", "ich", "morgen", "einen", "Test", "habe", "."],
          loesung: "Ich wiederhole die Vokabeln , weil ich morgen einen Test habe .",
          regel: "Nach weil steht das Verb am Ende: …, weil ich morgen einen Test habe.",
          uebers: { fr: "Forme la phrase : Je révise le vocabulaire parce que j'ai un test demain." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wiederholung (08.12.): Die Vorbereitung dauert ___ 10 Uhr ___ 16:45 Uhr.",
          optionen: ["von … zu", "von … bis", "ab … bis zu"], richtig: 1,
          regel: "Wiederholung (08.12.): von … bis = de … à.",
          uebers: { fr: "Complète : de 10 h à 16 h 45." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Wiederholung (08.12.): ___ habe ich gegessen, danach habe ich gespielt. (d'abord)",
          antworten: ["Zuerst"],
          regel: "Wiederholung (08.12.): zuerst = d'abord. Danach steht das Verb auf Platz 2: Zuerst habe ich …",
          uebers: { fr: "Complète : d'abord." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wiederholung (08.12.): Ich habe eine gute Note, …",
          optionen: ["weil ich habe viel gelernt.", "weil habe ich viel gelernt.", "weil ich viel gelernt habe."], richtig: 2,
          regel: "Wiederholung (08.12.): weil → Verb am Ende: …, weil ich viel gelernt habe.",
          uebers: { fr: "Choisis la bonne phrase avec weil." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Wiederholung (01.12.): Ich ___ Geld zu Weihnachten. (recevoir, ich)",
          antworten: ["bekomme"],
          regel: "Wiederholung (01.12.): bekommen = recevoir: ich bekomme, du bekommst.",
          uebers: { fr: "Complète : je reçois." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wiederholung (01.12.): ___ GTA 6 für den Computer erscheint, kaufe ich es.",
          optionen: ["Weil", "Falls", "Dass"], richtig: 1,
          regel: "Wiederholung (01.12.): falls = au cas où / si. Das Verb steht am Ende: Falls GTA 6 … erscheint, …",
          uebers: { fr: "Complète : Si GTA 6 sort pour l'ordinateur, je l'achète." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Erzähle: Feierst du Weihnachten? Was machst du in den Ferien? Hast du Neujahrsvorsätze? Nimm dich auf und höre dich an.",
          hinweis: "Mein Vorsatz ist … / Ich will mehr …, weil … (Verb am Ende!)",
          uebers: { fr: "Parle de Noël, des vacances et de tes résolutions, et enregistre-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 4–6 Sätze über deine Neujahrsvorsätze: Was willst du im neuen Jahr besser machen? Warum?",
          checkliste: [
            "Ich habe mindestens einen Satz mit weil (Verb am Ende).",
            "Ich habe den Plural die Vorsätze richtig geschrieben.",
            "Ich habe wollen/mögen richtig konjugiert (ich will, ich mag).",
            "Ich habe jeden Satz mit Großbuchstabe und Punkt geschrieben."
          ],
          muster: "Ich habe drei Neujahrsvorsätze. Zuerst will ich mehr Deutsch lernen, weil Deutsch wichtig ist. Dann will ich jeden Tag die Vokabeln wiederholen. Ich möchte auch weniger Counter-Strike spielen. Mein Durchschnitt in Französisch soll besser werden.",
          uebers: { fr: "Écris 4–6 phrases sur tes résolutions du nouvel an." }
        }
      ]
    },
    {
      id: "2026-12-22",
      titel: "Wo und wohin, draußen und drinnen, Kleidung",
      vokabeln: [
        { de: "wo", en: "where", fr: "où (lieu)", beispiel: "Wo ist deine Schule?" },
        { de: "wohin", en: "where to", fr: "où (direction)", beispiel: "Wohin gehst du nach der Schule?" },
        { de: "draußen", en: "outside", fr: "dehors", beispiel: "Der Garten ist draußen." },
        { de: "drinnen", en: "inside", fr: "à l'intérieur", beispiel: "Vor dem Unterricht warten wir drinnen." },
        { de: "die Tasche", en: "the bag", fr: "le sac", beispiel: "Ich nehme meine Tasche mit zur Schule." },
        { de: "niemand", en: "no one", fr: "personne", beispiel: "Niemand in meiner Klasse heißt Ivan." },
        { de: "die Überraschung", en: "the surprise", fr: "la surprise", beispiel: "Unsere Lehrerin hat eine Überraschung für uns." },
        { de: "die Kleidung", en: "the clothes", fr: "les vêtements", beispiel: "Meine Kleidung ist in der Garderobe." },
        { de: "das Hemd", en: "the shirt", fr: "la chemise", beispiel: "Das Hemd ist weiß." },
        { de: "die Hose", en: "the trousers, the pants", fr: "le pantalon", beispiel: "Ich trage heute eine Hose." },
        { de: "bequem", en: "comfortable", fr: "confortable", beispiel: "Mein Stuhl ist bequem." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["draußen", "dehors"], ["drinnen", "à l'intérieur"], ["das Hemd", "la chemise"], ["die Hose", "le pantalon"], ["niemand", "personne"]],
          regel: "Neue Wörter vom 22.12.",
          uebers: { fr: "Associe les mots." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "___ ist deine Tasche? – Sie ist im Zimmer.",
          optionen: ["Wohin", "Wo", "Wer"], richtig: 1,
          regel: "wo = ein Ort, keine Bewegung: Wo ist …? – Im Zimmer.",
          uebers: { fr: "Où est ton sac ? – Il est dans la chambre." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "___ gehst du nach der Schule? – Nach Hause. (direction)",
          antworten: ["Wohin"],
          regel: "wohin = eine Richtung, mit Bewegung: Wohin gehst du? – Nach Hause.",
          uebers: { fr: "Complète : Où vas-tu après l'école ?" }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Meine Mutter sagt: „Geh ___!“",
          optionen: ["draußen", "drinnen", "nach draußen"], richtig: 2,
          regel: "Mit Bewegung: nach draußen gehen. Ohne Bewegung: draußen sein.",
          uebers: { fr: "Ma mère dit : « Va dehors ! »" }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Es regnet. Wir bleiben ___. (à l'intérieur)",
          antworten: ["drinnen"],
          regel: "drinnen = à l'intérieur ↔ draußen = dehors.",
          uebers: { fr: "Complète : Il pleut. Nous restons à l'intérieur." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Vor dem Unterricht ___ drinnen.",
          optionen: ["warten wir", "wir warten", "wir wartet"], richtig: 0,
          regel: "Das Verb steht auf Platz 2: Vor dem Unterricht (1) warten (2) wir.",
          uebers: { fr: "Avant le cours, nous attendons à l'intérieur." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Er ___ sein Handy mit zur Schule. (nehmen)",
          antworten: ["nimmt"],
          regel: "nehmen: ich nehme, du nimmst, er nimmt.",
          uebers: { fr: "Complète : Il prend son portable à l'école." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "___ in meiner Klasse heißt Ivan. (personne)",
          antworten: ["Niemand"],
          regel: "niemand = personne. Das Verb steht in der Einzahl und man braucht kein „nicht“.",
          uebers: { fr: "Complète : Personne dans ma classe ne s'appelle Ivan." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die Lehrerin hat ___ für uns.",
          optionen: ["ein Überraschung", "einen Überraschung", "eine Überraschung"], richtig: 2,
          regel: "Wörter auf -ung sind feminin: die Überraschung, die Kleidung.",
          uebers: { fr: "La professeure a une surprise pour nous." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich will meine Mutter ___. (surprendre)",
          antworten: ["überraschen"],
          regel: "jemanden überraschen = surprendre quelqu'un. Nach „will“ steht der Infinitiv am Ende.",
          uebers: { fr: "Complète : Je veux surprendre ma mère." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Die Jogginghose ist weich und ___.",
          optionen: ["bequem", "langweilig", "überraschend"], richtig: 0,
          regel: "bequem = confortable.",
          uebers: { fr: "Le pantalon de jogging est doux et confortable." }
        },
        {
          typ: "satz", stufe: 1,
          woerter: ["Ich", "mag", "lieber", "Jeanshosen", "."],
          loesung: "Ich mag lieber Jeanshosen .",
          regel: "lieber mögen = préférer: Ich mag lieber Jeanshosen.",
          uebers: { fr: "Forme la phrase : Je préfère les jeans." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Wiederholung (15.12.): Morgen ist der Test. Ich ___ die Vokabeln. (réviser)",
          antworten: ["wiederhole"],
          regel: "Wiederholung (15.12.): wiederholen = réviser, répéter: ich wiederhole.",
          uebers: { fr: "Complète : Je révise le vocabulaire." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wiederholung (15.12.): Ich mag ___ Spiele.",
          optionen: ["beides", "beide", "beiden"], richtig: 1,
          regel: "Wiederholung (15.12.): beide = les deux: beide Spiele, beide Fächer.",
          uebers: { fr: "J'aime les deux jeux." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wiederholung (08.12.): Ich bin drinnen, …",
          optionen: ["weil es draußen kalt ist.", "weil es ist draußen kalt.", "weil ist es draußen kalt."], richtig: 0,
          regel: "Wiederholung (08.12.): weil → Verb am Ende: …, weil es draußen kalt ist.",
          uebers: { fr: "Choisis la bonne phrase avec weil." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wiederholung (08.12.): Morgen bin ich in der Schule ___. (présent)",
          antworten: ["dabei"],
          regel: "Wiederholung (08.12.): dabei sein = être présent.",
          uebers: { fr: "Complète : Demain, je serai présent à l'école." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wiederholung (01.12.): Ich öffne die Tür mit dem ___.",
          optionen: ["Streik", "Schlüssel", "Apfel"], richtig: 1,
          regel: "Wiederholung (01.12.): der Schlüssel = la clé.",
          uebers: { fr: "J'ouvre la porte avec la clé." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Erzähle: Wohin gehst du gern nach der Schule? Bist du lieber draußen oder drinnen? Warum? Welche Kleidung ist für dich bequem? Nimm dich auf und höre dich an.",
          hinweis: "Nach der Schule gehe ich … / Ich bin lieber …, weil … (Verb am Ende!)",
          uebers: { fr: "Où vas-tu après l'école ? Préfères-tu être dehors ou à l'intérieur ? Enregistre-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 4–6 Sätze über deinen Schultag im Winter: Was trägst du? Was nimmst du mit? Wo wartest du vor dem Unterricht?",
          checkliste: [
            "Ich habe draußen oder drinnen benutzt.",
            "Ich habe mindestens zwei Wörter für Kleidung benutzt.",
            "Nach „Im Winter“ oder „Vor dem Unterricht“ steht das Verb auf Platz 2.",
            "Ich habe einen Satz mit weil (Verb am Ende)."
          ],
          muster: "Im Winter trage ich eine Hose und ein Hemd. Ich nehme meine Tasche und mein Handy mit zur Schule. Vor dem Unterricht warten wir drinnen, weil es draußen kalt ist. Nach der Schule gehe ich nach Hause. Dort trage ich lieber eine Jogginghose, weil sie bequem ist.",
          uebers: { fr: "Écris 4–6 phrases sur ta journée d'école en hiver." }
        }
      ]
    }
  ]
};
