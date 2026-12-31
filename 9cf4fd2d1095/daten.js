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
        },
    {
      id: "2026-12-05",
      titel: "Wetter, Unterricht und FIFA",
      vokabeln: [
        { de: "die Sonne", en: "the sun", fr: "le soleil", beispiel: "Es gibt heute keine Sonne." },
        { de: "scheinen", en: "to shine", fr: "briller", beispiel: "Die Sonne scheint heute nicht." },
        { de: "kalt", en: "cold", fr: "froid", beispiel: "Es ist heute kalt." },
        { de: "warm", en: "warm", fr: "chaud", beispiel: "Im Sommer ist es warm." },
        { de: "nach dem Aufstehen", en: "after getting up", fr: "après le lever", beispiel: "Nach dem Aufstehen gehe ich in meinen Unterricht." },
        { de: "dauern", en: "to last, to take", fr: "durer", beispiel: "Der Unterricht dauert zwei Stunden." },
        { de: "die Stunde, die Stunden", en: "the hour (duration)", fr: "l'heure (durée)", beispiel: "Ich lerne zwei Stunden." },
        { de: "das Zertifikat", en: "the certificate", fr: "le certificat", beispiel: "Ich möchte das Zertifikat haben." },
        { de: "letzte", en: "last", fr: "dernier", beispiel: "Ich habe die Vokabeln vom letzten Unterricht gelernt." },
        { de: "Was noch?", en: "What else?", fr: "Quoi d'autre ?", beispiel: "Was machst du heute noch?" },
        { de: "jetzt", en: "now", fr: "maintenant", beispiel: "Wer ist jetzt dein bester Spieler?" },
        { de: "kaufen", en: "to buy", fr: "acheter", beispiel: "Ich habe FIFA 27 gekauft." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Der Unterricht dauert zwei ___.",
          optionen: ["Uhr", "Stunden", "Uhren"], richtig: 1,
          regel: "die Stunde = une durée (2 Stunden). die Uhr = l'heure précise (um 12 Uhr).",
          uebers: { fr: "Choisis : une durée de deux heures." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich stehe heute um 8 ___ auf.",
          optionen: ["Stunden", "Uhr", "Stunde"], richtig: 1,
          regel: "Genaue Zeit: um 8 Uhr. Dauer: 2 Stunden.",
          uebers: { fr: "Choisis : à 8 heures (heure précise)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Nach dem Aufstehen …",
          optionen: ["ich gehe in meinen Unterricht.", "gehe ich in meinen Unterricht.", "in meinen Unterricht ich gehe."], richtig: 1,
          regel: "Nach dem Aufstehen steht am Anfang → das Verb kommt auf Platz 2: Nach dem Aufstehen gehe ich …",
          uebers: { fr: "Choisis la bonne phrase (le verbe en position 2)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Was ist richtig?",
          optionen: ["Ich habe FIFA 27 gezahlt.", "Ich habe FIFA 27 gekauft.", "Ich bin FIFA 27 gekauft."], richtig: 1,
          regel: "Ein Spiel kauft man: Ich habe FIFA 27 gekauft. zahlen = payer (Ich habe 70 Euro gezahlt).",
          uebers: { fr: "Quelle phrase est correcte ? (acheter un jeu)" }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Die Sonne ___ heute nicht. (briller)",
          antworten: ["scheint"],
          regel: "scheinen: die Sonne scheint.",
          uebers: { fr: "Complète : briller." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Es ist heute nicht warm, es ist ___. (froid)",
          antworten: ["kalt"],
          regel: "kalt ↔ warm.",
          uebers: { fr: "Complète : froid." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich habe die Vokabeln vom ___ Unterricht gelernt. (dernier)",
          antworten: ["letzten"],
          regel: "der letzte Unterricht → vom letzten Unterricht.",
          uebers: { fr: "Complète : dernier." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich muss zwei Jahre lernen, ___ das Zertifikat zu haben. (pour)",
          antworten: ["um"],
          regel: "um … zu = pour : Ich lerne, um Pilot zu werden.",
          uebers: { fr: "Complète : pour (um … zu)." }
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["jetzt", "maintenant"], ["letzte", "dernier"], ["Was noch?", "Quoi d'autre ?"], ["die Sonne", "le soleil"]],
          regel: "Neue Wörter vom 5.12.",
          uebers: { fr: "Associe les mots." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Wie", "lange", "dauert", "der", "Unterricht", "?"],
          loesung: "Wie lange dauert der Unterricht ?",
          regel: "Wie lange …? = Combien de temps …?",
          uebers: { fr: "Forme la question : Combien de temps dure le cours ?" }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Heute", "spiele", "ich", "FIFA", "."],
          loesung: "Heute spiele ich FIFA .",
          regel: "Nicht: Ich mache heute spielen FIFA. Richtig: Ich spiele heute FIFA. / Heute spiele ich FIFA.",
          uebers: { fr: "Forme la phrase : Aujourd'hui je joue à FIFA." }
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Ich", "lerne", ",", "um", "Pilot", "zu", "werden", "."],
          loesung: "Ich lerne , um Pilot zu werden .",
          regel: "um … zu + Infinitiv am Ende: um Pilot zu werden.",
          uebers: { fr: "Forme la phrase : J'apprends pour devenir pilote." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wiederholung (28.11.): Ich gehe ___ Fuß in die Schule.",
          optionen: ["mit", "zu", "auf"], richtig: 1,
          regel: "Wiederholung (28.11.): zu Fuß = à pied.",
          uebers: { fr: "Complète : à pied." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wiederholung (28.11.): Als Erstes …",
          optionen: ["stehe ich auf.", "ich stehe auf.", "ich aufstehe."], richtig: 0,
          regel: "Wiederholung (28.11.): Als Erstes stehe ich auf. Verb auf Platz 2, auf am Ende.",
          uebers: { fr: "Choisis la bonne phrase." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wiederholung (28.11.): Gestern ___ ich mit meiner Familie Sushi bestellt.",
          antworten: ["habe"],
          regel: "Wiederholung (28.11.): Perfekt mit haben: Ich habe … bestellt.",
          uebers: { fr: "Complète avec haben." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Wiederholung (28.11.): Der Unterricht beginnt ___ 8:15 Uhr.",
          antworten: ["um"],
          regel: "Wiederholung (28.11.): um + Uhrzeit.",
          uebers: { fr: "Complète : à 8 h 15." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Erzähle über deinen Tag heute: Wie ist das Wetter? Wann bist du aufgestanden? Was machst du nach dem Aufstehen? Was machst du heute noch? Nimm dich auf und höre dich an.",
          hinweis: "Achtung: Nach dem Aufstehen gehe ich … / Heute spiele ich … – das Verb steht auf Platz 2!",
          uebers: { fr: "Raconte ta journée et enregistre-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 5–6 Sätze über FIFA oder dein Lieblingsspiel: Welches Spiel hast du? Wann hast du es gekauft? Wie gut ist es? Wer ist dein bester Spieler? Wie lange spielst du am Tag?",
          checkliste: [
            "Ich habe das Perfekt richtig benutzt (Ich habe … gekauft).",
            "Ich habe Stunden (Dauer) und Uhr (genaue Zeit) richtig benutzt.",
            "Nach Heute / Dann / Am Abend steht das Verb auf Platz 2.",
            "Ich habe jeden Satz mit Großbuchstabe und Punkt geschrieben."
          ],
          uebers: { fr: "Écris 5–6 phrases sur ton jeu préféré." }
        }
      ]
    },
    {
      id: "2026-12-12",
      titel: "Geld, Geschäfte und der digitale Euro",
      vokabeln: [
        { de: "mehr", en: "more", fr: "plus", beispiel: "Ich möchte mehr Lego." },
        { de: "das Geld", en: "money", fr: "l'argent", beispiel: "Das ist Geld im Handy." },
        { de: "das Geschäft, die Geschäfte", en: "the shop", fr: "le magasin", beispiel: "In der Stadt gibt es viele Geschäfte." },
        { de: "das Land, die Länder", en: "the country", fr: "le pays", beispiel: "Frankreich und Deutschland sind Länder in der EU." },
        { de: "die Münze, die Münzen", en: "the coin", fr: "la pièce (de monnaie)", beispiel: "Ich bezahle mit Münzen." },
        { de: "der Schein, die Scheine", en: "the banknote", fr: "le billet", beispiel: "Ich bezahle mit einem Schein." },
        { de: "bezahlen", en: "to pay", fr: "payer", beispiel: "Man kann mit Münzen und Scheinen bezahlen." },
        { de: "die Regel, die Regeln", en: "the rule", fr: "la règle", beispiel: "Im Fußball gibt es viele Regeln." },
        { de: "früh", en: "early", fr: "tôt", beispiel: "Ich stehe früh auf." },
        { de: "frühestens", en: "at the earliest", fr: "au plus tôt", beispiel: "Den digitalen Euro gibt es frühestens 2029." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["die Münzen", "les pièces"], ["die Scheine", "les billets"], ["das Geschäft", "le magasin"], ["das Land", "le pays"], ["die Regel", "la règle"]],
          regel: "Neue Wörter vom 12.12.",
          uebers: { fr: "Associe les mots." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "das Land, zwei ___",
          optionen: ["Lands", "Länder", "Lände"], richtig: 1,
          regel: "das Land → die Länder (a wird ä, dazu -er).",
          uebers: { fr: "Choisis le pluriel : deux pays." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "das Geschäft, viele ___",
          optionen: ["Geschäfter", "Geschäften", "Geschäfte"], richtig: 2,
          regel: "das Geschäft → die Geschäfte (Plural mit -e).",
          uebers: { fr: "Choisis le pluriel : beaucoup de magasins." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "der Schein, zwei ___",
          optionen: ["Scheine", "Scheinen", "Scheins"], richtig: 0,
          regel: "der Schein → die Scheine. Nur nach „mit“ (Dativ Plural) kommt -n: mit Scheinen.",
          uebers: { fr: "Choisis le pluriel : deux billets." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich möchte ___ Lego. (plus)",
          antworten: ["mehr"],
          regel: "mehr = plus: Ich möchte mehr Lego.",
          uebers: { fr: "Complète : plus." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich stehe am Montag ___ auf. (tôt)",
          antworten: ["früh"],
          regel: "früh = tôt.",
          uebers: { fr: "Complète : tôt." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Den digitalen Euro gibt es ___ 2029. (au plus tôt)",
          antworten: ["frühestens"],
          regel: "frühestens = au plus tôt (nicht vorher).",
          uebers: { fr: "Complète : au plus tôt." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Text „Geld im Handy“: Was ist der digitale Euro?",
          optionen: ["ein neues Geschäft", "Geld im Handy", "eine Münze aus Gold"], richtig: 1,
          regel: "Im Text steht: Die EU plant einen digitalen Euro. Das ist Geld im Handy.",
          uebers: { fr: "Texte : qu'est-ce que l'euro numérique ?" }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Text „Geld im Handy“: Bleibt das normale Geld?",
          optionen: ["Nein, es gibt nur noch Geld im Handy.", "Nein, ab Donnerstag nicht mehr.", "Ja, man kann weiter mit Münzen und Scheinen bezahlen."], richtig: 2,
          regel: "Im Text steht: Das normale Geld bleibt.",
          uebers: { fr: "Texte : est-ce que l'argent normal reste ?" }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Man", "kann", "mit", "Münzen", "bezahlen", "."],
          loesung: "Man kann mit Münzen bezahlen .",
          regel: "kann steht auf Platz 2, der Infinitiv bezahlen steht am Ende.",
          uebers: { fr: "Forme la phrase : On peut payer avec des pièces." }
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Im", "Geschäft", "bezahle", "ich", "mit", "Scheinen", "."],
          loesung: "Im Geschäft bezahle ich mit Scheinen .",
          regel: "Im Geschäft steht am Anfang → das Verb bleibt auf Platz 2: Im Geschäft bezahle ich …",
          uebers: { fr: "Forme la phrase : Au magasin, je paie avec des billets." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Wiederholung (05.12.): Die Sonne ___ heute nicht. (scheinen)",
          antworten: ["scheint"],
          regel: "Wiederholung (05.12.): die Sonne scheint.",
          uebers: { fr: "Complète : briller." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wiederholung (05.12.): Was machst du heute ___?",
          optionen: ["nach", "noch", "nicht"], richtig: 1,
          regel: "Wiederholung (05.12.): Was noch? = Quoi d'autre ? → Was machst du heute noch?",
          uebers: { fr: "Complète : Qu'est-ce que tu fais encore aujourd'hui ?" }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Nach", "dem", "Frühstück", "gehe", "ich", "in", "die", "Schule", "."],
          loesung: "Nach dem Frühstück gehe ich in die Schule .",
          regel: "Wiederholung (05.12.): Nach dem … steht am Anfang → Verb auf Platz 2: Nach dem Frühstück gehe ich …",
          uebers: { fr: "Forme la phrase : Après le petit-déjeuner, je vais à l'école." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wiederholung (05.12.): Ich habe FIFA 27 ___. (acheté)",
          antworten: ["gekauft"],
          regel: "Wiederholung (05.12.): kaufen → Ich habe … gekauft.",
          uebers: { fr: "Complète : acheté." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Erzähle: Wie bezahlst du im Geschäft – mit Münzen, mit Scheinen oder mit dem Handy? Was kaufst du gern? Möchtest du Geld im Handy haben? Nimm dich auf und höre dich an.",
          hinweis: "Achtung: Im Geschäft bezahle ich mit … – das Verb steht auf Platz 2!",
          uebers: { fr: "Raconte comment tu paies et ce que tu achètes, et enregistre-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 4–5 Sätze: Was kaufst du gern? In welchem Geschäft? Wie bezahlst du? Was möchtest du mehr haben?",
          checkliste: [
            "Ich habe den Plural richtig geschrieben (die Geschäfte, die Münzen, die Scheine).",
            "Ich habe mit + Dativ benutzt (mit Münzen, mit Scheinen).",
            "Nach Im Geschäft / Am Samstag steht das Verb auf Platz 2.",
            "Ich habe jeden Satz mit Großbuchstabe und Punkt geschrieben."
          ],
          muster: "Ich kaufe gern Lego und Videospiele. Am Samstag gehe ich mit meiner Familie in ein Geschäft. Dort bezahle ich mit Scheinen oder mit Münzen. Ich möchte mehr Lego haben. Geld im Handy finde ich praktisch.",
          uebers: { fr: "Écris 4–5 phrases sur tes achats." }
        }
      ]
    },
    {
      id: "2026-12-31",
      titel: "Neujahr und gute Vorsätze",
      vokabeln: [
        { de: "das Neujahr", en: "New Year's Day", fr: "le Nouvel An, le jour de l'An", beispiel: "An Neujahr schlafe ich lange." },
        { de: "der Vorsatz, die Vorsätze", en: "the resolution", fr: "la résolution", beispiel: "Hast du Vorsätze für das neue Jahr?" },
        { de: "organisiert", en: "organised", fr: "organisé", beispiel: "Ich möchte organisiert sein." },
        { de: "die Note, die Noten", en: "the grade, the mark", fr: "la note", beispiel: "Ich möchte bessere Noten haben." },
        { de: "zeichnen", en: "to draw", fr: "dessiner", beispiel: "Ich möchte zeichnen lernen." },
        { de: "die Karte, die Karten", en: "the card", fr: "la carte", beispiel: "Ich bezahle mit der Karte." },
        { de: "das Bargeld", en: "cash", fr: "l'argent liquide", beispiel: "Ich habe kein Bargeld." },
        { de: "Frohe Weihnachten!", en: "Merry Christmas!", fr: "Joyeux Noël !", beispiel: "Frohe Weihnachten, liebe Oma!" },
        { de: "Frohes neues Jahr!", en: "Happy New Year!", fr: "Bonne année !", beispiel: "Frohes neues Jahr! Alles Gute!" },
        { de: "Guten Rutsch ins neue Jahr!", en: "Have a good start to the new year! (said before midnight)", fr: "Bon réveillon ! (se dit avant minuit)", beispiel: "Tschüss und guten Rutsch ins neue Jahr!" }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["der Vorsatz", "la résolution"], ["das Bargeld", "l'argent liquide"], ["die Karte", "la carte"], ["zeichnen", "dessiner"], ["die Note", "la note"]],
          regel: "Neue Wörter vom 31.12.",
          uebers: { fr: "Associe les mots." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Es ist der 25. Dezember. Was sagst du?",
          optionen: ["Frohe Weihnachten!", "Gute Nacht!", "Guten Appetit!"], richtig: 0,
          regel: "Frohe Weihnachten! = Joyeux Noël !",
          uebers: { fr: "C'est le 25 décembre. Que dis-tu ?" }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Es ist der 1. Januar. Was sagst du?",
          optionen: ["Frohe Weihnachten!", "Gute Besserung!", "Frohes neues Jahr!"], richtig: 2,
          regel: "Frohes neues Jahr! = Bonne année ! (das Jahr → frohes neues Jahr)",
          uebers: { fr: "C'est le 1er janvier. Que dis-tu ?" }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Guten ___ ins neue Jahr!",
          antworten: ["Rutsch"],
          regel: "Guten Rutsch! sagt man vor Mitternacht am 31. Dezember.",
          uebers: { fr: "Complète le souhait du 31 décembre." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "der Vorsatz, viele ___",
          optionen: ["Vorsatzen", "Vorsätze", "Vorsatz"], richtig: 1,
          regel: "der Vorsatz → die Vorsätze (a wird ä, dazu -e).",
          uebers: { fr: "Choisis le pluriel : beaucoup de résolutions." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich ___ organisiert sein. (je voudrais)",
          antworten: ["möchte"],
          regel: "ich möchte = je voudrais. Der Infinitiv steht am Ende: Ich möchte organisiert sein.",
          uebers: { fr: "Complète : je voudrais." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich möchte ___ Noten in der Schule haben. (meilleures)",
          antworten: ["bessere"],
          regel: "gut → besser: bessere Noten = de meilleures notes.",
          uebers: { fr: "Complète : meilleures." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Was ist richtig?",
          optionen: ["Ich möchte lernen zeichnen.", "Ich zeichnen möchte lernen.", "Ich möchte zeichnen lernen."], richtig: 2,
          regel: "möchte steht auf Platz 2, lernen steht ganz am Ende: Ich möchte zeichnen lernen.",
          uebers: { fr: "Quelle phrase est correcte ? (Je voudrais apprendre à dessiner.)" }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "möchte", "die", "Vokabeln", "gut", "wiederholen", "."],
          loesung: "Ich möchte die Vokabeln gut wiederholen .",
          regel: "möchte + Infinitiv am Ende: Ich möchte … wiederholen.",
          uebers: { fr: "Forme la phrase : Je voudrais bien réviser le vocabulaire." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Hast", "du", "Vorsätze", "für", "das", "neue", "Jahr", "?"],
          loesung: "Hast du Vorsätze für das neue Jahr ?",
          regel: "Ja/Nein-Frage: Das Verb steht auf Platz 1.",
          uebers: { fr: "Forme la question : As-tu des résolutions pour la nouvelle année ?" }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Münzen und Scheine sind ___.",
          optionen: ["Karten", "Bargeld", "Noten"], richtig: 1,
          regel: "das Bargeld = l'argent liquide. Achtung: die Note = la note (à l'école).",
          uebers: { fr: "Complète : Les pièces et les billets, c'est…" }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Wiederholung (12.12.): In der Stadt gibt es viele ___. (magasins)",
          antworten: ["Geschäfte"],
          regel: "Wiederholung (12.12.): das Geschäft → die Geschäfte.",
          uebers: { fr: "Complète : magasins." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wiederholung (12.12.): Ich bezahle mit zwei ___.",
          optionen: ["Scheinen", "Schein", "Scheins"], richtig: 0,
          regel: "Wiederholung (12.12.): mit + Dativ Plural: die Scheine → mit zwei Scheinen.",
          uebers: { fr: "Complète : Je paie avec deux billets." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wiederholung (05.12.): Der Film dauert zwei ___.",
          optionen: ["Uhr", "Uhren", "Stunden"], richtig: 2,
          regel: "Wiederholung (05.12.): die Stunde = la durée. die Uhr = l'heure précise.",
          uebers: { fr: "Complète : Le film dure deux heures." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Nach", "dem", "Unterricht", "spiele", "ich", "FIFA", "."],
          loesung: "Nach dem Unterricht spiele ich FIFA .",
          regel: "Wiederholung (05.12.): Nach dem Unterricht steht am Anfang → das Verb kommt auf Platz 2.",
          uebers: { fr: "Forme la phrase : Après le cours, je joue à FIFA. (Commence par « Nach ».)" }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Was sind deine Vorsätze für das neue Jahr? Sag 3–5 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Ich möchte … lernen. / Ich möchte … haben. / Ich möchte … sein. – Der Infinitiv steht am Ende!",
          uebers: { fr: "Quelles sont tes résolutions ? Dis 3–5 phrases et enregistre-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe eine kurze Neujahrskarte an einen Freund oder eine Freundin (4–5 Sätze): Wünsche ein gutes neues Jahr, erzähle deine Vorsätze und stelle eine Frage.",
          checkliste: [
            "Ich habe Frohes neues Jahr! geschrieben.",
            "Ich habe zwei Sätze mit Ich möchte … geschrieben.",
            "Der Infinitiv steht am Ende.",
            "Ich habe eine Frage gestellt."
          ],
          muster: "Lieber Tom, frohes neues Jahr! Ich habe zwei Vorsätze. Ich möchte zeichnen lernen. Ich möchte auch bessere Noten in der Schule haben. Hast du auch Vorsätze? Viele Grüße, dein Paul",
          uebers: { fr: "Écris une petite carte de Nouvel An (4–5 phrases)." }
        }
      ]
    }
  ]
};
