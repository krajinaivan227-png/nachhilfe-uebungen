window.HEFT = {
  vorname: "Victor",
  niveau: "A1",
  modus: "ruhig",
  hilfe: "fr",
  stunden: [
    {
      id: "2026-09-11",
      titel: "Wortschatz: Schule, Ferien, Zeit",
      vokabeln: [
        { de: "heute", en: "today", fr: "aujourd'hui", beispiel: "Heute habe ich Biologie." },
        { de: "beginnen", en: "to begin", fr: "commencer", beispiel: "Die Schule beginnt um 8 Uhr." },
        { de: "enden", en: "to end", fr: "finir, se terminer", beispiel: "Die Schule endet um 4 Uhr." },
        { de: "brauchen", en: "to need, to take (time)", fr: "avoir besoin de, mettre (du temps)", beispiel: "Ich brauche eine Stunde für die Hausübung." },
        { de: "die Ferien", en: "the holidays", fr: "les vacances", beispiel: "Die Ferien sind lang." },
        { de: "das Land", en: "the country", fr: "le pays", beispiel: "Spanien ist ein schönes Land." },
        { de: "die Klasse", en: "the class", fr: "la classe", beispiel: "Ich gehe in die fünfte Klasse." },
        { de: "die Stunde", en: "the lesson, the hour", fr: "la leçon, l'heure", beispiel: "Die Stunde dauert eine Stunde." }
      ],
      aufgaben: []
    },
    {
      id: "2026-09-18",
      titel: "Wortschatz: Fächer, Lieder, immer und manchmal",
      vokabeln: [
        { de: "das Wort, die Wörter", en: "the word", fr: "le mot", beispiel: "Die Übung hat viele Wörter." },
        { de: "das Fach, die Fächer", en: "the school subject", fr: "la matière", beispiel: "Mein Lieblingsfach ist Sport." },
        { de: "das Lied", en: "the song", fr: "la chanson", beispiel: "Das ist mein Lieblingslied." },
        { de: "wiederholen", en: "to repeat, to review", fr: "répéter, réviser", beispiel: "Ich wiederhole die Wörter." },
        { de: "circa", en: "approximately", fr: "environ", beispiel: "Die Schule dauert circa acht Stunden." },
        { de: "manchmal", en: "sometimes", fr: "parfois", beispiel: "Manchmal spiele ich Fußball." },
        { de: "immer", en: "always", fr: "toujours", beispiel: "Ich lerne immer am Abend." },
        { de: "neu", en: "new", fr: "nouveau, nouvelle", beispiel: "Ich habe eine neue Hausübung." },
        { de: "Entschuldigung", en: "excuse me, sorry", fr: "excusez-moi, pardon", beispiel: "Entschuldigung, wie spät ist es?" },
        { de: "der Tisch", en: "the table", fr: "la table", beispiel: "Der Tisch ist groß." }
      ],
      aufgaben: []
    },
    {
      id: "2026-09-25",
      titel: "Flughafen, zwischen, trotzdem, schon und schön",
      vokabeln: [
        { de: "der Flughafen", en: "the airport", fr: "l'aéroport", beispiel: "Am Flughafen warten viele Leute." },
        { de: "das Flugzeug", en: "the airplane", fr: "l'avion", beispiel: "Das Flugzeug fliegt nach Spanien." },
        { de: "fliegen", en: "to fly", fr: "voler, prendre l'avion", beispiel: "Wir fliegen im Sommer nach Italien." },
        { de: "zwischen", en: "between", fr: "entre", beispiel: "Ich brauche zwischen einer und zwei Stunden." },
        { de: "trotzdem", en: "nevertheless, anyway", fr: "quand même", beispiel: "Es regnet, aber ich gehe trotzdem raus." },
        { de: "das Mal", en: "the time (occasion)", fr: "la fois", beispiel: "Das ist das erste Mal." },
        { de: "schon", en: "already", fr: "déjà", beispiel: "Die Hausübung ist schon fertig." },
        { de: "schön", en: "beautiful, nice", fr: "beau, joli", beispiel: "Die Stadt ist schön." },
        { de: "dauern", en: "to last", fr: "durer", beispiel: "Der Flug dauert zwei Stunden." },
        { de: "treffen", en: "to meet", fr: "rencontrer", beispiel: "Ich treffe einen Freund." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Das ___ fliegt nach Spanien.",
          optionen: ["Flughafen", "Flugzeug", "Flug"], richtig: 1,
          regel: "Das Flugzeug fliegt. Der Flughafen ist der Ort, der Flug ist die Reise.",
          uebers: { fr: "Choisis le bon mot." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Die Stadt ist sehr ___.",
          optionen: ["schon", "schön"], richtig: 1,
          regel: "schön = beau (mit ö). schon = déjà (ohne Punkte). Die Wörter klingen verschieden!",
          uebers: { fr: "Choisis le bon mot : beau ou déjà ?" }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Meine Hausübung ist ___ fertig.",
          antworten: ["schon"],
          regel: "schon = déjà. Ohne Punkte auf dem o.",
          uebers: { fr: "Complète la phrase (déjà)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich brauche ___ fünf und sechs Stunden.",
          optionen: ["zwischen", "von", "für"], richtig: 0,
          regel: "zwischen ... und ... = entre ... et ...",
          uebers: { fr: "Choisis le bon mot (entre ... et ...)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Es regnet, aber ich gehe ___ raus.",
          antworten: ["trotzdem"],
          regel: "trotzdem = quand même: Es regnet, aber ich gehe trotzdem raus.",
          uebers: { fr: "Complète la phrase (quand même)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Von 8 Uhr ___ 4 Uhr habe ich Schule.",
          antworten: ["bis"],
          regel: "von ... bis ... = de ... à ...",
          uebers: { fr: "Complète la phrase (de ... à ...)." }
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["machen", "gemacht"], ["lernen", "gelernt"], ["spielen", "gespielt"], ["sehen", "gesehen"]],
          regel: "Partizip II: machen → gemacht, lernen → gelernt, spielen → gespielt, sehen → gesehen.",
          uebers: { fr: "Associe le verbe à son participe passé (Partizip II)." }
        },
        {
          typ: "satz", stufe: 1,
          woerter: ["Das", "Flugzeug", "fliegt", "nach", "Spanien"],
          loesung: "Das Flugzeug fliegt nach Spanien",
          regel: "Das Verb steht an Position 2: Das Flugzeug (1) fliegt (2).",
          uebers: { fr: "Remets les mots dans le bon ordre. Le verbe est en deuxième position." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wie sagt man „la deuxième fois“ auf Deutsch?",
          optionen: ["das zweite Mal", "der zweite Mal", "die zweite Mal"], richtig: 0,
          regel: "das Mal ist neutral: das erste Mal, das zweite Mal, das dritte Mal.",
          uebers: { fr: "Comment dit-on « la deuxième fois » en allemand ?" }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wie lange ___ du für die Hausübung?",
          optionen: ["brauchst", "brauche", "braucht"], richtig: 0,
          regel: "brauchen: ich brauche, du brauchst, er/sie braucht.",
          uebers: { fr: "Choisis la bonne forme de « brauchen »." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Sprich 4 Sätze: Was machst du gern, auch wenn das Wetter schlecht ist? Benutze „trotzdem“. Nimm dich auf und höre dich an.",
          hinweis: "Zum Beispiel: Es regnet, aber ich ... trotzdem. / Es ist kalt, aber ...",
          uebers: { fr: "Dis 4 phrases : qu'aimes-tu faire même quand il fait mauvais ? Utilise « trotzdem ». Enregistre-toi et écoute-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 4 Sätze über deinen Schultag. Benutze „von ... bis“ und „zwischen“.",
          checkliste: [
            "Ich habe „von ... bis“ benutzt.",
            "Ich habe „zwischen ... und ...“ benutzt.",
            "Das Verb steht in jedem Satz an Position 2.",
            "Jeder Satz beginnt groß und endet mit einem Punkt."
          ],
          muster: "Ich habe von acht Uhr bis vier Uhr Schule. Ich brauche zwischen einer und zwei Stunden für die Hausübung. Danach spiele ich Fußball. Ich bin müde, aber ich spiele trotzdem.",
          uebers: { fr: "Écris 4 phrases sur ta journée d'école. Utilise « von ... bis » et « zwischen »." }
        }
      ]
    },
    {
      id: "2026-10-02",
      titel: "Schule, Wochenende, Wörter mit -heit",
      vokabeln: [
        { de: "die Geschichte", en: "history", fr: "l'histoire", beispiel: "Heute habe ich Geschichte." },
        { de: "das Fach", en: "the (school) subject", fr: "la matière", beispiel: "Mein Lieblingsfach ist Biologie." },
        { de: "das Wochenende", en: "the weekend", fr: "le week-end", beispiel: "Am Wochenende mache ich Sport." },
        { de: "der Roman", en: "the novel", fr: "le roman", beispiel: "Ich lese gern Romane." },
        { de: "meistens", en: "mostly", fr: "la plupart du temps", beispiel: "Ich lese meistens am Abend." },
        { de: "trotzdem", en: "anyway, still", fr: "quand même", beispiel: "Es regnet, aber ich mache trotzdem Sport." },
        { de: "zwischen", en: "between", fr: "entre", beispiel: "Ich habe Unterricht zwischen fünf und sechs Uhr." },
        { de: "der Flughafen", en: "the airport", fr: "l'aéroport", beispiel: "Das Flugzeug steht am Flughafen." },
        { de: "die Gesundheit", en: "health", fr: "la santé", beispiel: "Sport ist gut für die Gesundheit." },
        { de: "der Schmerz", en: "the pain", fr: "la douleur", beispiel: "Ich habe Schmerzen im Bein." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Welcher Satz ist richtig?",
          optionen: ["Heute habe ich Geschichte.", "Heute ich habe Geschichte.", "Heute Geschichte ich habe."], richtig: 0,
          regel: "Das Verb steht auf Position 2: Heute (1) habe (2) ich ...",
          uebers: { fr: "Quelle phrase est correcte ?" }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich habe Unterricht ___ fünf und sechs Uhr.",
          antworten: ["zwischen"],
          regel: "zwischen ... und ... = entre ... et ...",
          uebers: { fr: "Complète avec le bon mot." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Es regnet, aber ich mache ___ Sport.",
          optionen: ["trotzdem", "zwischen", "meistens"], richtig: 0,
          regel: "trotzdem = quand même.",
          uebers: { fr: "Choisis le bon mot." }
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["der Flughafen", "l'aéroport"], ["das Flugzeug", "l'avion"], ["der Flug", "le vol"], ["fliegen", "voler"]],
          regel: "Alle Wörter kommen von fliegen.",
          uebers: { fr: "Relie le mot allemand et le mot français." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "schön → die ___",
          antworten: ["Schönheit"],
          regel: "Adjektiv + -heit = Nomen: schön → die Schönheit, frei → die Freiheit.",
          uebers: { fr: "Forme le nom avec -heit." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Welcher Artikel? ___ Gesundheit",
          optionen: ["der", "die", "das"], richtig: 1,
          regel: "Nomen mit -heit sind immer feminin: die Gesundheit, die Freiheit.",
          uebers: { fr: "Quel article ?" }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Am", "Wochenende", "lese", "ich", "einen", "Roman"],
          loesung: "Am Wochenende lese ich einen Roman",
          regel: "Zeit am Anfang → Verb auf Position 2, dann ich.",
          uebers: { fr: "Remets les mots dans l'ordre." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich komme um halb fünf nach ___.",
          antworten: ["Hause"],
          regel: "nach Hause = (je rentre) à la maison. Nicht: in mein Haus.",
          uebers: { fr: "Complète : je rentre à la maison à quatre heures et demie." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Erzähle von deinem Wochenende: Was machst du? Sprich 4 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Am Wochenende lese ich ... / mache ich ... – das Verb steht auf Position 2.",
          uebers: { fr: "Raconte ton week-end en 4 phrases. Enregistre-toi et écoute-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 4 Sätze über deinen Schultag: Welche Fächer hast du? Wann kommst du nach Hause?",
          checkliste: [
            "Ich habe das Verb auf Position 2 gestellt.",
            "Ich habe mindestens zwei Fächer genannt.",
            "Ich habe nach Hause benutzt.",
            "Jeder Satz beginnt groß und endet mit einem Punkt."
          ],
          muster: "Heute habe ich Mathematik und Geschichte. Mein Lieblingsfach ist Biologie. Ich habe meistens sieben Stunden Unterricht. Um halb fünf komme ich nach Hause.",
          uebers: { fr: "Écris 4 phrases sur ta journée d'école : quelles matières, quand tu rentres à la maison." }
        }
      ]
    },
    {
      id: "2026-10-09",
      titel: "Wetter, wissen, wo und wohin",
      vokabeln: [
        { de: "das Wetter", en: "the weather", fr: "le temps (la météo)", beispiel: "Wie ist das Wetter heute?" },
        { de: "windig", en: "windy", fr: "venteux", beispiel: "Heute ist es windig." },
        { de: "bewölkt", en: "cloudy", fr: "nuageux", beispiel: "Der Himmel ist grau und bewölkt." },
        { de: "wissen", en: "to know", fr: "savoir", beispiel: "Ich weiß es nicht." },
        { de: "verstehen", en: "to understand", fr: "comprendre", beispiel: "Ich verstehe dich." },
        { de: "trainieren", en: "to train", fr: "s'entraîner", beispiel: "Ich trainiere am Wochenende Tischtennis." },
        { de: "der Schläger", en: "the racket, the bat", fr: "la raquette", beispiel: "Mein Schläger ist rot und schwarz." },
        { de: "die Farbe", en: "the colour", fr: "la couleur", beispiel: "Welche Farbe hat dein Schläger?" },
        { de: "die Sprache", en: "the language", fr: "la langue", beispiel: "Ich spreche vier Sprachen." },
        { de: "durchsichtig", en: "transparent", fr: "transparent", beispiel: "Die Flasche ist durchsichtig." }
      ],
      aufgaben: [
        {
          typ: "luecke", stufe: 1,
          text: "Ich ___ es nicht.",
          antworten: ["weiß"],
          regel: "wissen: ich weiß, du weißt, er/sie/es weiß.",
          uebers: { fr: "Complète avec « wissen » (savoir)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Du ___ die Antwort.",
          optionen: ["weißt", "weiß", "wisst"], richtig: 0,
          regel: "du weißt.",
          uebers: { fr: "Choisis la bonne forme de « wissen »." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wir ___ das Alter von den Spielern nicht.",
          antworten: ["wissen"],
          regel: "wir wissen, ihr wisst, sie/Sie wissen.",
          uebers: { fr: "Complète avec « wissen »." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Welcher Satz ist richtig?",
          optionen: ["Heute ist es windig.", "Heute es ist windig.", "Es heute ist windig."], richtig: 0,
          regel: "Das Verb steht auf Position 2: Heute (1) ist (2) es ...",
          uebers: { fr: "Quelle phrase est correcte ?" }
        },
        {
          typ: "mc", stufe: 1,
          frage: "___ fährst du mit dem Scooter? – In die Schule.",
          optionen: ["Wohin", "Wo"], richtig: 0,
          regel: "Wohin? = Richtung (in die Schule). Wo? = Ort (in der Schule).",
          uebers: { fr: "« Wo » ou « wohin » ?" }
        },
        {
          typ: "mc", stufe: 2,
          frage: "___ wohnst du? – In Paris.",
          optionen: ["Wo", "Wohin"], richtig: 0,
          regel: "Wo? = Ort, keine Bewegung.",
          uebers: { fr: "« Wo » ou « wohin » ?" }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "verstehe", "die", "Frage", "nicht"],
          loesung: "Ich verstehe die Frage nicht",
          regel: "nicht steht hier am Ende.",
          uebers: { fr: "Remets les mots dans l'ordre." }
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Ich", "bin", "müde,", "weil", "ich", "viel", "trainiere"],
          loesung: "Ich bin müde, weil ich viel trainiere",
          regel: "Nach weil steht das Verb am Ende.",
          uebers: { fr: "Remets les mots dans l'ordre. Attention : après « weil », le verbe va à la fin." }
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["rot", "rouge"], ["schwarz", "noir"], ["grau", "gris"], ["grün", "vert"]],
          regel: "Farben: rot, schwarz, grau, grün.",
          uebers: { fr: "Relie les couleurs." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Wie ist das Wetter heute bei dir? Sprich 3–4 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Heute ist es ... / Der Himmel ist ... / Es regnet (nicht).",
          uebers: { fr: "Quel temps fait-il chez toi aujourd'hui ? Dis 3 ou 4 phrases." }
        }
      ]
    },
    {
      id: "2026-10-16",
      titel: "Dativ mit mit, kein und nicht, Gesundheit",
      vokabeln: [
        { de: "schon", en: "already", fr: "déjà", beispiel: "Ich habe schon Physik gelernt." },
        { de: "zusammen", en: "together", fr: "ensemble", beispiel: "Ich lerne zusammen mit meinem Bruder." },
        { de: "sich entscheiden", en: "to decide", fr: "se décider", beispiel: "Ich kann mich nicht entscheiden." },
        { de: "die Fortbildung", en: "further training", fr: "la formation (continue)", beispiel: "Die Lehrerin ist heute in der Fortbildung." },
        { de: "der Unfall", en: "the accident", fr: "l'accident", beispiel: "Er hatte einen kleinen Unfall." },
        { de: "überraschen", en: "to surprise", fr: "surprendre", beispiel: "Die Lehrerin hat den Schummler überrascht." },
        { de: "schummeln", en: "to cheat", fr: "tricher", beispiel: "Beim Test darf man nicht schummeln." },
        { de: "der Nachbar", en: "the neighbour", fr: "le voisin", beispiel: "Ich kenne meine Nachbarn nicht." },
        { de: "dauern", en: "to last", fr: "durer", beispiel: "Ein Tag dauert 24 Stunden." },
        { de: "wichtig", en: "important", fr: "important", beispiel: "Schlafen ist wichtig für die Gesundheit." },
        { de: "außer", en: "except", fr: "sauf", beispiel: "Ich mag alle Sportarten außer Gymnastik." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["der Bruder", "mit dem Bruder"], ["die Mutter", "mit der Mutter"], ["das Kind", "mit dem Kind"], ["die Freunde (Pl.)", "mit den Freunden"]],
          regel: "mit + Dativ: der → dem, die → der, das → dem, die (Pl.) → den (+ n).",
          uebers: { fr: "Relie : « mit » + datif." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich lebe mit ___ Familie.",
          antworten: ["meiner"],
          regel: "mit + Dativ: die Familie → meiner Familie.",
          uebers: { fr: "Complète : je vis avec ma famille." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich lerne Deutsch zusammen mit ___ Bruder.",
          antworten: ["meinem"],
          regel: "mit + Dativ: der Bruder → meinem Bruder.",
          uebers: { fr: "Complète : avec mon frère." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich habe ___ Deutschhausübung.",
          optionen: ["keine", "nicht", "kein"], richtig: 0,
          regel: "Ein Nomen ohne Artikel verneint man mit kein/keine: die Hausübung → keine Hausübung.",
          uebers: { fr: "Choisis la bonne négation." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Welcher Satz ist richtig?",
          optionen: ["Ich kenne meine Nachbarn nicht.", "Ich kenne nicht meine Nachbarn.", "Ich nicht kenne meine Nachbarn."], richtig: 0,
          regel: "nicht steht hier am Satzende.",
          uebers: { fr: "Quelle phrase est correcte ?" }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Meine Schule beginnt ___ um 8 Uhr. (jeden Tag, 100 %)",
          optionen: ["immer", "manchmal", "nie"], richtig: 0,
          regel: "immer = toujours, meistens = la plupart du temps, manchmal = parfois, nie = jamais.",
          uebers: { fr: "Choisis le bon mot (100 % = toujours)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ein Tag ___ 24 Stunden.",
          antworten: ["dauert"],
          regel: "dauern = durer: er/sie/es dauert.",
          uebers: { fr: "Complète avec « dauern » (durer)." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Schlafen", "ist", "wichtig", "für", "die", "Gesundheit"],
          loesung: "Schlafen ist wichtig für die Gesundheit",
          regel: "für + Akkusativ: für die Gesundheit.",
          uebers: { fr: "Remets les mots dans l'ordre." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich mag alle Sportarten, ___ Gymnastik.",
          optionen: ["außer", "mit", "zwischen"], richtig: 0,
          regel: "außer = sauf.",
          uebers: { fr: "Choisis le bon mot." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich war ___ in Paris. (déjà)",
          optionen: ["schon", "schön", "trotzdem"],
          richtig: 0,
          regel: "Wiederholung (25.09.): schon = déjà, schön = beau.",
          uebers: { fr: "Choisis le mot qui veut dire « déjà »." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Es regnet, aber ich gehe ___ raus.",
          antworten: ["trotzdem"],
          regel: "Wiederholung (25.09., 02.10.): trotzdem = quand même.",
          uebers: { fr: "Complète avec « quand même »." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Am", "Wochenende", "lese", "ich", "einen", "Roman"],
          loesung: "Am Wochenende lese ich einen Roman",
          regel: "Wiederholung (02.10.): Zeit am Anfang → Verb auf Position 2, dann ich.",
          uebers: { fr: "Mets les mots dans le bon ordre." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "frei → die ___",
          antworten: ["Freiheit"],
          regel: "Wiederholung (02.10.): Adjektiv + -heit = Nomen, immer feminin.",
          uebers: { fr: "Forme le nom avec -heit." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Du ___ die Antwort.",
          optionen: ["weißt", "wisst", "weiß"],
          richtig: 0,
          regel: "Wiederholung (09.10.): wissen: ich weiß, du weißt, er weiß.",
          uebers: { fr: "Conjugue « wissen » (du)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich gehe ___ Schule.",
          optionen: ["in die", "in der", "im"],
          richtig: 0,
          regel: "Wiederholung (09.10.): Wohin? → in die Schule (Akkusativ). Wo? → in der Schule.",
          uebers: { fr: "Choisis : où vas-tu ?" }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 4 Sätze: Was ist wichtig für die Gesundheit?",
          checkliste: [
            "Ich habe wichtig für + Akkusativ benutzt.",
            "Ich habe meistens, immer oder manchmal benutzt.",
            "Das Verb steht auf Position 2.",
            "Jeder Satz beginnt groß und endet mit einem Punkt."
          ],
          muster: "Schlafen ist wichtig für die Gesundheit. Ich schlafe meistens neun Stunden. Sport ist auch wichtig. Ich esse gern Obst und trinke Milch.",
          uebers: { fr: "Écris 4 phrases : qu'est-ce qui est important pour la santé ?" }
        }
      ]
    },
    {
      id: "2026-11-20",
      titel: "besser und schlechter, Schulfächer, Unfall und Verletzung, dass",
      vokabeln: [
        { de: "der Arm", fr: "le bras", en: "the arm", beispiel: "Mein Arm tut weh." },
        { de: "besser / schlechter", fr: "mieux, meilleur / pire, moins bien", en: "better / worse", beispiel: "Heute geht es mir besser." },
        { de: "das Fach, die Fächer", fr: "la matière (à l'école)", en: "the school subject", beispiel: "Welche Fächer hast du heute?" },
        { de: "der / die / das einzige", fr: "le seul / la seule", en: "the only", beispiel: "Französisch war das einzige Fach ohne Test." },
        { de: "die Verletzung", fr: "la blessure", en: "the injury", beispiel: "Wie ist die Verletzung passiert?" },
        { de: "rutschig", fr: "glissant", en: "slippery", beispiel: "Das Tor ist nass und rutschig." },
        { de: "der Schmerz, die Schmerzen", fr: "la douleur", en: "the pain", beispiel: "Ich habe Schmerzen im Arm." },
        { de: "das Krankenhaus", fr: "l'hôpital", en: "the hospital", beispiel: "Nach dem Unfall war er im Krankenhaus." },
        { de: "vorher", fr: "avant", en: "before", beispiel: "Jetzt habe ich keine Angst, aber vorher hatte ich Angst." },
        { de: "Gute Besserung!", fr: "Bon rétablissement !", en: "Get well soon!", beispiel: "Du bist krank? Gute Besserung!" }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["der Arm", "le bras"], ["die Verletzung", "la blessure"], ["das Krankenhaus", "l'hôpital"], ["rutschig", "glissant"]],
          regel: "Vier Wörter aus der Stunde.",
          uebers: { fr: "Associe les mots allemands aux mots français." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Die Schule ist ___ als der Kindergarten.",
          optionen: ["schlechter", "schlecht", "gut"], richtig: 0,
          regel: "Vergleich: schlechter als = pire que, besser als = meilleur que.",
          uebers: { fr: "Choisis le bon mot (« pire que »)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Mein Arm tut nicht mehr so weh. Es geht mir ___.",
          optionen: ["besser", "schlechter", "krank"], richtig: 0,
          regel: "Es geht mir besser = je vais mieux.",
          uebers: { fr: "Choisis le bon mot (« je vais mieux »)." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich ___ am Sonntag beim Friseur. (sein, passé)",
          antworten: ["war"],
          regel: "sein in der Vergangenheit: ich war, du warst, er war.",
          uebers: { fr: "Complète avec « sein » au passé (j'étais)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wann ___ du beim Friseur?",
          optionen: ["warst", "war", "bist"], richtig: 0,
          regel: "du warst = tu étais.",
          uebers: { fr: "Choisis la bonne forme (« tu étais »)." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Welche ___ hattest du heute? – Englisch, Physik und Biologie. (das Fach, Plural)",
          antworten: ["Fächer"],
          regel: "das Fach → die Fächer (mit Umlaut).",
          uebers: { fr: "Écris le pluriel de « das Fach » (la matière)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Französisch war das ___ Fach ohne Test.",
          optionen: ["einzige", "einzig", "einzigen"], richtig: 0,
          regel: "das einzige Fach = la seule matière.",
          uebers: { fr: "Choisis le bon mot (« la seule matière »)." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "weiß,", "dass", "ich", "Deutsch", "kann"],
          loesung: "Ich weiß, dass ich Deutsch kann",
          regel: "dass = que. Nach dass steht das Verb am Ende.",
          uebers: { fr: "Mets les mots dans le bon ordre." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Der Englischtest ___ eine Stunde.",
          optionen: ["dauert", "dauern", "dauerst"], richtig: 0,
          regel: "dauern = durer: der Test dauert.",
          uebers: { fr: "Choisis la bonne forme de « dauern » (durer)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "30 Minuten = eine ___ Stunde.",
          optionen: ["halbe", "halb", "halben"], richtig: 0,
          regel: "eine halbe Stunde = une demi-heure.",
          uebers: { fr: "Choisis le bon mot (« une demi-heure »)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Das Tor ist nass und ___. Ich bin gefallen. (glissant)",
          antworten: ["rutschig"],
          regel: "rutschig = glissant; rutschen = glisser; die Rutsche = le toboggan.",
          uebers: { fr: "Écris le mot allemand pour « glissant »." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Es brennt! Ruf die ___!",
          optionen: ["Feuerwehr", "Schule", "Rutsche"], richtig: 0,
          regel: "die Feuerwehr = les pompiers; das Feuer = le feu.",
          uebers: { fr: "Choisis le bon mot (« les pompiers »)." }
        },
        {
          typ: "mc", stufe: 3,
          frage: "Jetzt habe ich keine Angst, aber vorher ___ Angst.",
          optionen: ["hatte ich", "ich hatte", "ich habe"], richtig: 0,
          regel: "vorher steht vorne, dann kommt das Verb: vorher hatte ich (= j'avais) Angst.",
          uebers: { fr: "Choisis le bon ordre (« avant, j'avais peur »)." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Du bist krank? Gute ___!",
          antworten: ["Besserung"],
          regel: "Gute Besserung! = Bon rétablissement !",
          uebers: { fr: "Complète : « Bon rétablissement ! »" }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich lerne Deutsch zusammen mit ___ Bruder.",
          optionen: ["meinem", "mein", "meinen"], richtig: 0,
          regel: "Wiederholung (16.10.): mit + Dativ: der Bruder → mit meinem Bruder.",
          uebers: { fr: "Choisis la bonne forme (« avec mon frère »)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich mag alle Sportarten, ___ Gymnastik.",
          optionen: ["außer", "mit", "zwischen"], richtig: 0,
          regel: "Wiederholung (16.10.): außer = sauf.",
          uebers: { fr: "Choisis le bon mot (« sauf »)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Hast du ___ Wochenende Hausübung? (ce week-end)",
          antworten: ["dieses"],
          regel: "Wiederholung (16.10.): das Wochenende → dieses Wochenende; der → dieser, die → diese.",
          uebers: { fr: "Complète : « ce week-end »." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Mein Freund hat beim Test ___.",
          optionen: ["geschummelt", "schummelt", "geschummeln"], richtig: 0,
          regel: "Wiederholung (16.10.): schummeln (tricher) → er hat geschummelt.",
          uebers: { fr: "Choisis la bonne forme (« il a triché »)." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Erzähle von deinem Schultag: Welche Fächer hattest du? Wie lange dauern die Tests? Sprich 4 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Heute hatte ich … / Der Test dauert … / … war das einzige Fach ohne …",
          uebers: { fr: "Raconte ta journée d'école : quelles matières ? combien de temps durent les tests ? Dis 4 phrases. Enregistre-toi et écoute-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Ein Freund hatte einen Unfall. Schreibe ihm eine Nachricht mit 4 Sätzen.",
          checkliste: [
            "Ich habe Gute Besserung! geschrieben.",
            "Ich habe Schmerzen oder Verletzung benutzt.",
            "Ich habe eine Frage gestellt (Wie …? Wann …?).",
            "Jeder Satz beginnt groß und endet mit einem Punkt oder Fragezeichen."
          ],
          muster: "Hallo Tom! Ich habe gehört, dass du einen Unfall hattest. Wie ist das passiert? Hast du noch Schmerzen? Gute Besserung!",
          uebers: { fr: "Un ami a eu un accident. Écris-lui un message de 4 phrases." }
        }
      ]
    },
    {
      id: "2026-12-04",
      titel: "wegen, wie, wenn-Satz, Farben und Wetter, nett und böse",
      vokabeln: [
        { de: "der Monat, die Monate", fr: "le mois, les mois", en: "the month", beispiel: "Ein Jahr hat zwölf Monate." },
        { de: "stark", fr: "fort", en: "strong", beispiel: "Ich hatte starke Schmerzen." },
        { de: "wegen", fr: "à cause de", en: "because of", beispiel: "Ich mache keinen Sport wegen meiner Verletzung." },
        { de: "sich verletzen", fr: "se blesser", en: "to get hurt", beispiel: "Ich habe mich vor drei Wochen verletzt." },
        { de: "der Saft", fr: "le jus", en: "the juice", beispiel: "Ich trinke gern Orangensaft." },
        { de: "die Farbe", fr: "la couleur", en: "the colour", beispiel: "Welche Farbe hat dein Saft?" },
        { de: "wie", fr: "comme", en: "like, as", beispiel: "Der Saft ist gelb wie die Sonne." },
        { de: "kühl", fr: "frais", en: "cool", beispiel: "Heute ist es kühl." },
        { de: "die Kunst", fr: "l'art", en: "art", beispiel: "In der Schule haben wir Kunst." },
        { de: "nett / böse", fr: "sympa, gentil / méchant", en: "nice / mean", beispiel: "Mein Sportlehrer ist sehr nett." },
        { de: "ohne", fr: "sans", en: "without", beispiel: "Französisch war das einzige Fach ohne Test." },
        { de: "die Angst", fr: "la peur", en: "the fear", beispiel: "Ich habe keine Angst." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["der Saft", "le jus"], ["die Farbe", "la couleur"], ["die Kunst", "l'art"], ["die Angst", "la peur"]],
          regel: "Vier Wörter aus der Stunde.",
          uebers: { fr: "Associe les mots allemands aux mots français." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ein Jahr hat zwölf ___.",
          optionen: ["Monate", "Monat", "Monaten"], richtig: 0,
          regel: "der Monat → die Monate (Plural).",
          uebers: { fr: "Choisis le bon pluriel (« les mois »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich mache keinen Sport ___ meiner Verletzung.",
          optionen: ["wegen", "ohne", "mit"], richtig: 0,
          regel: "wegen = à cause de: wegen meiner Verletzung.",
          uebers: { fr: "Choisis le bon mot (« à cause de »)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich habe mich vor drei Wochen ___. (verletzen)",
          antworten: ["verletzt"],
          regel: "Perfekt: sich verletzen → ich habe mich verletzt (= je me suis blessé).",
          uebers: { fr: "Complète au passé composé (« je me suis blessé »)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Die Sonne ist gelb. In der Nacht ist der Himmel ___.",
          optionen: ["schwarz", "gelb", "nett"], richtig: 0,
          regel: "schwarz = noir, gelb = jaune.",
          uebers: { fr: "Choisis la bonne couleur (« noir »)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Der Saft ist gelb ___ die Sonne.",
          optionen: ["wie", "als", "mit"], richtig: 0,
          regel: "wie = comme: gelb wie die Sonne.",
          uebers: { fr: "Choisis le bon mot (« comme »)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Was ist dein ___? – Orangensaft!",
          optionen: ["Lieblingssaft", "Lieblingsfarbe", "Lieblingsfach"], richtig: 0,
          regel: "Lieblings- + Nomen = préféré: der Lieblingssaft, die Lieblingsfarbe, das Lieblingsfach.",
          uebers: { fr: "Choisis le bon mot (« ton jus préféré »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wenn es kühl ist, ___ Ski.",
          optionen: ["fahre ich", "ich fahre", "fahren ich"], richtig: 0,
          regel: "Nach dem wenn-Satz kommt zuerst das Verb: …, fahre ich Ski. Ski fahren = faire du ski.",
          uebers: { fr: "Choisis le bon ordre (« je fais du ski »)." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["In", "der", "Schule", "haben", "wir", "Kunst"],
          loesung: "In der Schule haben wir Kunst",
          regel: "Das Verb steht auf Position 2: In der Schule haben wir …",
          uebers: { fr: "Mets les mots dans le bon ordre." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Mein Sportlehrer ist nicht böse, er ist sehr ___.",
          optionen: ["nett", "böse", "schwarz"], richtig: 0,
          regel: "nett = sympa, gentil. böse = méchant.",
          uebers: { fr: "Choisis le bon mot (« sympa »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Französisch war das einzige Fach ___ Test.",
          optionen: ["ohne", "wegen", "mit"], richtig: 0,
          regel: "ohne = sans: ohne Test.",
          uebers: { fr: "Choisis le bon mot (« sans »)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Welcher Tag kommt nach Mittwoch?",
          optionen: ["Donnerstag", "Dienstag", "Freitag"], richtig: 0,
          regel: "Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag.",
          uebers: { fr: "Quel jour vient après mercredi ?" }
        },
        {
          typ: "luecke", stufe: 3,
          text: "Ivan ist der ___ Lehrer! (gut → le meilleur)",
          antworten: ["beste"],
          regel: "gut – besser – am besten. der beste Lehrer = le meilleur professeur.",
          uebers: { fr: "Complète : « le meilleur professeur »." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Jetzt habe ich ein bisschen Schmerzen, aber vorher ___ starke Schmerzen.",
          optionen: ["hatte ich", "ich hatte", "ich habe"], richtig: 0,
          regel: "Wiederholung (20.11.): vorher steht vorne, dann kommt das Verb: vorher hatte ich …",
          uebers: { fr: "Choisis le bon ordre (« avant, j'avais »)." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Du hast eine Verletzung? Gute ___!",
          antworten: ["Besserung"],
          regel: "Wiederholung (20.11.): Gute Besserung! = Bon rétablissement !",
          uebers: { fr: "Complète : « Bon rétablissement ! »" }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Welche ___ hast du heute? – Mathe und Physik.",
          optionen: ["Fächer", "Fach", "Fachs"], richtig: 0,
          regel: "Wiederholung (20.11.): das Fach → die Fächer.",
          uebers: { fr: "Choisis le bon pluriel (« les matières »)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Pass auf! Das Eis ist ___.",
          optionen: ["rutschig", "nett", "kühl"], richtig: 0,
          regel: "Wiederholung (20.11.): rutschig = glissant.",
          uebers: { fr: "Choisis le bon mot (« glissant »)." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Welchen Sport machst du im Winter und welchen im Sommer? Was ist dein Lieblingssaft und welche Farbe hat er? Sprich 4 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Im Winter fahre ich … / Im Sommer spiele ich … / Mein Lieblingssaft ist … / Er ist gelb wie …",
          uebers: { fr: "Quel sport fais-tu en hiver et en été ? Quel est ton jus préféré et de quelle couleur est-il ? Dis 4 phrases. Enregistre-toi et écoute-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Wie ist das Wetter heute? Schreibe 4 Sätze.",
          checkliste: [
            "Ich habe eine Farbe benutzt (schwarz, gelb, grau …).",
            "Ich habe kühl oder warm benutzt.",
            "Ich habe einen wenn-Satz geschrieben (Wenn es …, … ich …).",
            "Jeder Satz beginnt groß und endet mit einem Punkt."
          ],
          muster: "Heute ist der Himmel schwarz. Es ist kühl und es regnet ein bisschen. Wenn es kühl ist, trinke ich Tee. Morgen ist das Wetter vielleicht besser.",
          uebers: { fr: "Quel temps fait-il aujourd'hui ? Écris 4 phrases." }
        }
      ]
    },
    {
      id: "2026-12-11",
      titel: "dass-Satz, also, legen, Überraschung – Weihnachten naht",
      vokabeln: [
        { de: "erkennen", fr: "reconnaître, se rendre compte", en: "to recognise, to realise", beispiel: "Ich erkenne meinen Bruder sofort." },
        { de: "nah / in der Nähe", fr: "proche / à proximité", en: "near / nearby", beispiel: "Die Schule ist in der Nähe." },
        { de: "dass", fr: "que", en: "that", beispiel: "Ich bin glücklich, dass Weihnachten bald kommt." },
        { de: "auch", fr: "aussi", en: "also, too", beispiel: "Mein Bruder ist auch glücklich." },
        { de: "also", fr: "donc", en: "so, therefore", beispiel: "Es ist kalt, also trage ich eine Jacke." },
        { de: "legen", fr: "mettre, poser (à plat)", en: "to put, to lay", beispiel: "Ich lege meinen Stift auf den Tisch." },
        { de: "der Unterricht", fr: "le cours, la leçon", en: "the lesson, class", beispiel: "Heute habe ich Französischunterricht." },
        { de: "die Überraschung", fr: "la surprise", en: "the surprise", beispiel: "Das Geschenk ist eine Überraschung." },
        { de: "überraschen", fr: "surprendre", en: "to surprise", beispiel: "Ich überrasche meine Eltern mit einem Geschenk." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["auch", "aussi"], ["also", "donc"], ["dass", "que"], ["die Überraschung", "la surprise"]],
          regel: "Achtung: also = donc (nicht « aussi »!). auch = aussi.",
          uebers: { fr: "Associe les mots allemands aux mots français." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Mein Bruder ist ___ glücklich.",
          optionen: ["auch", "also", "dass"], richtig: 0,
          regel: "auch = aussi.",
          uebers: { fr: "Choisis le bon mot (« aussi »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Weihnachten kommt bald, ___ sind die Kinder glücklich.",
          optionen: ["also", "auch", "dass"], richtig: 0,
          regel: "also = donc. Nach also kommt das Verb: also sind die Kinder …",
          uebers: { fr: "Choisis le bon mot (« donc »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich bin glücklich, dass Weihnachten bald ___.",
          optionen: ["kommt", "kommen", "komme"], richtig: 0,
          regel: "Im dass-Satz steht das Verb am Ende: …, dass Weihnachten bald kommt.",
          uebers: { fr: "Choisis le bon verbe (« que Noël arrive bientôt »)." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "weiß,", "dass", "mein", "Bruder", "glücklich", "ist"],
          loesung: "Ich weiß, dass mein Bruder glücklich ist",
          regel: "dass-Satz: Das Verb (ist) steht am Ende.",
          uebers: { fr: "Mets les mots dans le bon ordre." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich lege meinen Stift auf ___ Tisch.",
          optionen: ["den", "der", "dem"], richtig: 0,
          regel: "legen (wohin?) + Akkusativ: auf den Tisch.",
          uebers: { fr: "Choisis le bon article (« sur la table »)." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich ___ das Buch auf den Tisch. (legen, ich)",
          antworten: ["lege"],
          regel: "legen: ich lege, du legst, er legt.",
          uebers: { fr: "Complète : « je pose »." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Heute habe ich Französisch___.",
          optionen: ["unterricht", "unterrichte", "unterrichten"], richtig: 0,
          regel: "der Unterricht = le cours: Französischunterricht, Matheunterricht.",
          uebers: { fr: "Choisis la bonne fin (« le cours de français »)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Das Geschenk ist eine große ___! (la surprise)",
          antworten: ["Überraschung"],
          regel: "überraschen → die Überraschung (-ung, immer feminin).",
          uebers: { fr: "Complète : « une grosse surprise »." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich ___ meine Eltern mit einem Geschenk.",
          optionen: ["überrasche", "Überraschung", "überraschend"], richtig: 0,
          regel: "überraschen = surprendre: ich überrasche.",
          uebers: { fr: "Choisis la bonne forme (« je surprends »)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Die Schule ist nicht weit, sie ist in der ___.",
          optionen: ["Nähe", "nah", "Nacht"], richtig: 0,
          regel: "nah = proche, in der Nähe = à proximité.",
          uebers: { fr: "Choisis le bon mot (« à proximité »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich mache keinen Sport ___ meiner Verletzung.",
          optionen: ["wegen", "also", "dass"], richtig: 0,
          regel: "Wiederholung (04.12.): wegen = à cause de.",
          uebers: { fr: "Choisis le bon mot (« à cause de »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wenn es schneit, ___ Ski.",
          optionen: ["fahre ich", "ich fahre", "fahren ich"], richtig: 0,
          regel: "Wiederholung (04.12.): Nach dem wenn-Satz kommt zuerst das Verb: …, fahre ich Ski.",
          uebers: { fr: "Choisis le bon ordre (« je fais du ski »)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ein Jahr hat zwölf ___.",
          optionen: ["Monate", "Monat", "Monaten"], richtig: 0,
          regel: "Wiederholung (04.12.): der Monat → die Monate.",
          uebers: { fr: "Choisis le bon pluriel (« les mois »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Heute ___ Physik.",
          optionen: ["habe ich", "ich habe", "haben ich"], richtig: 0,
          regel: "Wiederholung (20.11.): Nach einer Zeitangabe (heute) kommt das Verb zuerst: Heute habe ich …",
          uebers: { fr: "Choisis le bon ordre (« aujourd'hui j'ai »)." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Weihnachten kommt bald! Was machst du an Weihnachten? Wen möchtest du überraschen? Sprich 4 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Ich bin glücklich, dass … / An Weihnachten … ich … / Ich überrasche … mit …",
          uebers: { fr: "Noël arrive bientôt ! Que fais-tu à Noël ? Qui veux-tu surprendre ? Dis 4 phrases. Enregistre-toi et écoute-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 4 Sätze über Weihnachten.",
          checkliste: [
            "Ich habe einen dass-Satz geschrieben (Verb am Ende).",
            "Ich habe also oder auch benutzt.",
            "Ich habe die Überraschung oder überraschen benutzt.",
            "Jeder Satz beginnt groß und endet mit einem Punkt."
          ],
          muster: "Ich bin glücklich, dass Weihnachten bald kommt. Mein Bruder ist auch glücklich. Ich überrasche meine Eltern mit einem Geschenk. Es ist kalt, also bleiben wir zu Hause und essen viel.",
          uebers: { fr: "Écris 4 phrases sur Noël." }
        }
      ]
    }
  ]
};
