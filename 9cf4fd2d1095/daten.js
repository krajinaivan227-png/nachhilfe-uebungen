window.HEFT = {
  vorname: "Wais",
  niveau: "A1",
  modus: "ruhig",
  hilfe: "fr",
  stunden: [
    {
      id: "2026-08-24",
      titel: "wissen, müssen, dass",
      vokabeln: [
        { de: "wissen", en: "to know", fr: "savoir", beispiel: "Ich weiß es nicht." },
        { de: "müssen", en: "to have to, must", fr: "devoir", beispiel: "Ich muss heute lernen." },
        { de: "in der Nähe", en: "nearby", fr: "à proximité, près d'ici", beispiel: "Ich spiele in der Nähe Fußball." },
        { de: "der Garten", en: "the garden", fr: "le jardin", beispiel: "Ich spiele in meinem Garten." },
        { de: "es gibt", en: "there is, there are", fr: "il y a", beispiel: "Es gibt Kekse." },
        { de: "wiederholen", en: "to repeat", fr: "répéter", beispiel: "Ich wiederhole meinen Satz." },
        { de: "mehr", en: "more", fr: "plus", beispiel: "Ich möchte mehr Zeit." },
        { de: "weniger", en: "less", fr: "moins", beispiel: "Ich habe weniger Hausübung." },
        { de: "bekannt", en: "famous, well-known", fr: "connu", beispiel: "Ronaldo ist sehr bekannt." }
      ],
      aufgaben: []
    },
    {
      id: "2026-08-25",
      titel: "glauben, gut – besser – am besten",
      vokabeln: [
        { de: "glauben", en: "to believe, to think", fr: "croire, penser", beispiel: "Ich glaube, dass das richtig ist." },
        { de: "das Frühstück", en: "the breakfast", fr: "le petit-déjeuner", beispiel: "Zum Frühstück trinke ich Orangensaft." },
        { de: "beide", en: "both", fr: "tous les deux", beispiel: "Beide müssen im Garten arbeiten." },
        { de: "wählen", en: "to choose", fr: "choisir", beispiel: "Ich wähle die Pizza." },
        { de: "bezahlen", en: "to pay", fr: "payer", beispiel: "Ich bezahle das Essen." },
        { de: "die Zahl, die Zahlen", en: "the number", fr: "le nombre, le chiffre", beispiel: "Sieben ist meine Lieblingszahl." },
        { de: "warten", en: "to wait", fr: "attendre", beispiel: "Du wartest auf den Bus." }
      ],
      aufgaben: []
    },
    {
      id: "2026-11-28",
      titel: "Mein Schultag und meine Routine",
      vokabeln: [
        { de: "das Fach, die Fächer", en: "the school subject", fr: "la matière", beispiel: "Was sind deine Lieblingsfächer?" },
        { de: "normalerweise", en: "usually", fr: "normalement, d'habitude", beispiel: "Normalerweise habe ich bis 17 Uhr Schule." },
        { de: "der Unterricht", en: "the lesson, class", fr: "le cours", beispiel: "Der Unterricht beginnt um 8:15 Uhr." },
        { de: "aufstehen", en: "to get up", fr: "se lever", beispiel: "Ich stehe um 6:50 Uhr auf." },
        { de: "nah", en: "near, close", fr: "proche, près", beispiel: "Die Schule ist nah." },
        { de: "weit", en: "far", fr: "loin", beispiel: "Mein Freund wohnt weit weg." },
        { de: "zu Fuß", en: "on foot", fr: "à pied", beispiel: "Ich gehe zu Fuß in die Schule." },
        { de: "circa", en: "about, approximately", fr: "environ", beispiel: "Das dauert circa fünf Minuten." },
        { de: "bestellen", en: "to order", fr: "commander", beispiel: "Gestern haben wir Sushi bestellt." },
        { de: "Bis später!", en: "See you later!", fr: "À plus tard !", beispiel: "Tschüss, bis später!" }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Ich habe ___ 8 Uhr ___ 17 Uhr Schule.",
          optionen: ["um … bis", "von … bis", "von … um"], richtig: 1,
          regel: "von … bis … = de … à … (Anfang und Ende).",
          uebers: { fr: "Choisis la bonne réponse (de … à …)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich bleibe ___ eine Stunde in der Bibliothek.",
          optionen: ["um", "bis", "für"], richtig: 2,
          regel: "für eine Stunde = pendant une heure (une durée). Um 8 Uhr = à 8 heures (un moment fixe).",
          uebers: { fr: "Choisis le bon mot : une durée (pendant une heure)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Was ist richtig? (demain)",
          optionen: ["morgen", "am Morgen", "gestern"], richtig: 0,
          regel: "morgen = demain. am Morgen = le matin. gestern = hier.",
          uebers: { fr: "Quel mot veut dire « demain » ?" }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Die Schule ist nicht weit, sie ist ___. (proche)",
          antworten: ["nah"],
          regel: "nah = proche, weit = loin.",
          uebers: { fr: "Complète : proche." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich gehe zu ___ in die Schule, circa fünf Minuten.",
          antworten: ["Fuß", "Fuss"],
          regel: "zu Fuß = à pied. Fuß schreibt man groß (Nomen).",
          uebers: { fr: "Complète : à pied." }
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["am Morgen", "le matin"], ["am Vormittag", "la matinée (avant midi)"], ["am Nachmittag", "l'après-midi"], ["am Abend", "le soir"]],
          regel: "Tageszeiten immer mit am: am Morgen, am Vormittag, am Nachmittag, am Abend.",
          uebers: { fr: "Associe les moments de la journée." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich ___ normalerweise um 6:50 Uhr auf. (aufstehen)",
          antworten: ["stehe"],
          regel: "aufstehen ist trennbar: Ich stehe … auf. „auf“ kommt ans Ende.",
          uebers: { fr: "Complète avec « aufstehen » (verbe séparable)." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Wann", "stehst", "du", "am", "Morgen", "auf", "?"],
          loesung: "Wann stehst du am Morgen auf ?",
          regel: "Frage mit W-Wort: Wann + Verb + du … auf?",
          uebers: { fr: "Forme la question : Quand est-ce que tu te lèves le matin ?" }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Als Erstes ___ auf.",
          optionen: ["ich stehe", "stehe ich", "ich aufstehe"], richtig: 1,
          regel: "Das Verb steht immer auf Platz 2: Als Erstes (1) stehe (2) ich auf.",
          uebers: { fr: "Le verbe est toujours en 2e position." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Dann", "ziehe", "ich", "meine", "Kleidung", "an"],
          loesung: "Dann ziehe ich meine Kleidung an",
          regel: "Dann (1) ziehe (2) ich … an. anziehen ist trennbar.",
          uebers: { fr: "Forme la phrase : Ensuite je m'habille." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Danach ___ ich mein Frühstück.",
          optionen: ["esse", "isst", "essen"], richtig: 0,
          regel: "essen: ich esse, du isst, er isst.",
          uebers: { fr: "Choisis la bonne forme de « essen » (manger)." }
        },
        {
          typ: "mc", stufe: 3,
          frage: "Gestern ___ ich mit meiner Familie Sushi bestellt.",
          optionen: ["bin", "hatte", "habe"], richtig: 2,
          regel: "Perfekt: haben + Partizip II (bestellt). Gestern (1) habe (2) ich … bestellt.",
          uebers: { fr: "Hier : choisis le bon auxiliaire (passé composé)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "___ Spieler von PSG sind gut. (tous)",
          antworten: ["Alle"],
          regel: "alle = tous. Am Satzanfang groß: Alle.",
          uebers: { fr: "Complète : tous." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wiederholung: Wir ___ heute lernen.",
          optionen: ["muss", "müssen", "müsst"], richtig: 1,
          regel: "Wiederholung (24.08.): ich muss, du musst, er muss, wir müssen, ihr müsst, sie müssen.",
          uebers: { fr: "Révision : choisis la bonne forme de « müssen » (devoir)." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Wiederholung: Du ___ das nicht. (wissen)",
          antworten: ["weißt"],
          regel: "Wiederholung (24.08.): ich weiß, du weißt, er weiß, wir wissen.",
          uebers: { fr: "Révision : conjugue « wissen » (savoir)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wiederholung: gut – besser – am ___",
          optionen: ["guten", "bestens", "besten"], richtig: 2,
          regel: "Wiederholung (25.08.): gut – besser – am besten (bon – meilleur – le meilleur).",
          uebers: { fr: "Révision : bon – meilleur – le meilleur." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wiederholung: Du ___ auf den Bus. (warten)",
          antworten: ["wartest"],
          regel: "Wiederholung (25.08.): Verben auf -ten/-den bekommen ein e: du wartest, er wartet, du redest.",
          uebers: { fr: "Révision : conjugue « warten » (attendre)." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "glaube", ",", "dass", "Ronaldo", "bekannt", "ist"],
          loesung: "Ich glaube , dass Ronaldo bekannt ist",
          regel: "Wiederholung (24.08./25.08.): Nach dass steht das Verb am Ende: …, dass Ronaldo bekannt ist.",
          uebers: { fr: "Révision : après « dass » (que), le verbe va à la fin." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Erzähle deine Routine am Morgen in 5 Sätzen: Als Erstes …, dann …, danach …, zum Schluss … Nimm dich auf und höre dich an.",
          hinweis: "Achtung: Das Verb steht auf Platz 2! Als Erstes stehe ich auf. Dann putze ich meine Zähne.",
          uebers: { fr: "Raconte ta routine du matin en 5 phrases et enregistre-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 5–6 Sätze über deinen Schultag: Wann stehst du auf? Wann beginnt der Unterricht? Wie lange hast du Schule? Was isst du zu Mittag? Was sind deine Lieblingsfächer?",
          checkliste: [
            "Ich habe von … bis … benutzt.",
            "Ich habe aufstehen richtig geteilt (Ich stehe … auf).",
            "Nach Als Erstes / Dann / Danach steht das Verb auf Platz 2.",
            "Ich habe jeden Satz mit Großbuchstabe und Punkt geschrieben."
          ],
          muster: "Normalerweise stehe ich um 6:50 Uhr auf. Als Erstes putze ich meine Zähne, dann ziehe ich mich an. Der Unterricht beginnt um 8:15 Uhr. Ich habe von 8 Uhr bis 17 Uhr Schule. Zu Mittag esse ich in der Schule. Meine Lieblingsfächer sind Sport und Mathe.",
          uebers: { fr: "Écris 5–6 phrases sur ta journée d'école." }
        }
      ]
    }
  ]
};
