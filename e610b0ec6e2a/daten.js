window.HEFT = {
  vorname: "Aseem",
  niveau: "A2",
  modus: "ruhig",
  hilfe: "en",
  stunden: [
    {
      id: "2026-09-03",
      titel: "Wortschatz: Aussehen, Größe, Alltag",
      vokabeln: [
        { de: "beide", en: "both", fr: "les deux", beispiel: "Beide Brüder spielen Fußball." },
        { de: "die Geschwindigkeit", en: "speed", fr: "la vitesse", beispiel: "Die Geschwindigkeit des Autos ist hoch." },
        { de: "die Frisur", en: "hairstyle, haircut", fr: "la coiffure", beispiel: "Deine neue Frisur gefällt mir." },
        { de: "gleich", en: "the same", fr: "pareil, le même", beispiel: "Wir haben die gleiche Jacke." },
        { de: "wirklich", en: "really", fr: "vraiment", beispiel: "Das Essen ist wirklich gut." },
        { de: "wahrscheinlich", en: "probably", fr: "probablement", beispiel: "Morgen regnet es wahrscheinlich." },
        { de: "langweilig", en: "boring", fr: "ennuyeux", beispiel: "Der Film war langweilig." },
        { de: "die Höhe", en: "height (of buildings, trees)", fr: "la hauteur", beispiel: "Der Turm hat eine Höhe von fünfzig Metern." }
      ],
      aufgaben: []
    },
    {
      id: "2026-09-10",
      titel: "Wortschatz: Wahl, Entscheidung, Alltag",
      vokabeln: [
        { de: "üben", en: "to practice", fr: "s'exercer", beispiel: "Ich muss Deutsch üben." },
        { de: "schüchtern", en: "shy", fr: "timide", beispiel: "Bist du schüchtern?" },
        { de: "der Unfall", en: "the accident", fr: "l'accident", beispiel: "Es gab einen Unfall auf der Straße." },
        { de: "reich", en: "rich", fr: "riche", beispiel: "Er ist sehr reich." },
        { de: "die Wahl", en: "the election", fr: "l'élection", beispiel: "Die Wahl ist im Herbst." },
        { de: "gewinnen", en: "to win", fr: "gagner", beispiel: "Wer hat das Spiel gewonnen?" },
        { de: "bevorzugen", en: "to prefer", fr: "préférer", beispiel: "Ich bevorzuge Tee." },
        { de: "die Entscheidung", en: "the decision", fr: "la décision", beispiel: "Das ist eine schwierige Entscheidung." }
      ],
      aufgaben: []
    },
    {
      id: "2026-09-24",
      titel: "um ... zu, Wortschatz: Gefühle, Familie, Studium",
      vokabeln: [
        { de: "schaffen", en: "to manage, to make it", fr: "réussir", beispiel: "Ich habe den Test geschafft." },
        { de: "schlau", en: "smart", fr: "malin", beispiel: "Das ist eine schlaue Idee." },
        { de: "schwierig", en: "difficult", fr: "difficile", beispiel: "Die Prüfung ist schwierig." },
        { de: "halb", en: "half", fr: "demi, à moitié", beispiel: "Ich habe eine halbe Stunde Zeit." },
        { de: "ängstlich", en: "fearful, anxious", fr: "craintif, anxieux", beispiel: "Der Hund ist ängstlich." },
        { de: "die Begrüßung", en: "the greeting", fr: "le salut", beispiel: "Die Begrüßung war sehr freundlich." },
        { de: "die Tochter", en: "the daughter", fr: "la fille", beispiel: "Seine Tochter spielt Klavier." },
        { de: "die Stadtplanung", en: "urban planning", fr: "l'urbanisme", beispiel: "Sie interessiert sich für Stadtplanung." },
        { de: "die Stunde", en: "the hour", fr: "l'heure (durée)", beispiel: "Die Fahrt dauert zwei Stunden." },
        { de: "glücklich", en: "happy", fr: "heureux", beispiel: "Sie ist heute sehr glücklich." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Ich lerne viel, ___ gut Deutsch zu sprechen.",
          optionen: ["um", "dass", "weil"], richtig: 0,
          regel: "um ... zu + Infinitiv zeigt den Zweck (to ...). Das Verb im Infinitiv steht am Ende.",
          uebers: { en: "Choose the correct word. 'um ... zu' means 'in order to ...'." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich trainiere viel, um fit ___ bleiben.",
          antworten: ["zu"],
          regel: "um ... zu + Infinitiv: um fit zu bleiben.",
          uebers: { en: "Fill in the missing word." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "gehe", "in", "die", "Stadt,", "um", "Brot", "zu", "kaufen"],
          loesung: "Ich gehe in die Stadt, um Brot zu kaufen",
          regel: "Vor „um“ steht ein Komma. Am Ende des Satzes stehen „zu“ und der Infinitiv.",
          uebers: { en: "Put the words in the right order. Before 'um' there is a comma." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Das ist meine Tochter. Das sind meine ___.",
          optionen: ["Tochter", "Töchter", "Tochters"], richtig: 1,
          regel: "Plural von „die Tochter“: die Töchter (mit Umlaut ö).",
          uebers: { en: "Choose the plural form." }
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["glücklich", "traurig"], ["leicht", "schwierig"], ["richtig", "falsch"], ["gebildet", "ungebildet"]],
          regel: "Das sind Gegenteile. Mit „un-“ bildet man oft das Gegenteil: gebildet → ungebildet.",
          uebers: { en: "Match each word with its opposite." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Der Test ist nicht schwierig, er ist ___.",
          optionen: ["leicht", "traurig", "halb"], richtig: 0,
          regel: "Das Gegenteil von „schwierig“ ist „leicht“.",
          uebers: { en: "Choose the word that fits." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Was ___ du zur Begrüßung?",
          antworten: ["sagst"],
          regel: "sagen: ich sage, du sagst, er/sie sagt.",
          uebers: { en: "Fill in the correct form of 'sagen'." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich muss Deutsch ___.",
          antworten: ["üben"],
          regel: "Nach „müssen“ steht der Infinitiv am Ende: Ich muss Deutsch üben.",
          uebers: { en: "Fill in the verb (to practice)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Hast du schon ___?",
          optionen: ["gewählt", "wähle", "wählen"], richtig: 0,
          regel: "Perfekt: haben + Partizip II. wählen → gewählt: Hast du schon gewählt?",
          uebers: { en: "Choose the correct form (perfect tense)." }
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Ich", "glaube,", "dass", "die", "Übung", "leicht", "ist"],
          loesung: "Ich glaube, dass die Übung leicht ist",
          regel: "Nach „dass“ steht das Verb am Ende des Satzes.",
          uebers: { en: "Put the words in the right order. After 'dass' the verb goes to the end." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Warum lernst du Deutsch? Sprich 4 Sätze mit „um ... zu“. Nimm dich auf und höre dich an.",
          hinweis: "Zum Beispiel: Ich lerne Deutsch, um ... zu ... / Ich übe jeden Tag, um ... zu ...",
          uebers: { en: "Why do you learn German? Say 4 sentences with 'um ... zu'. Record yourself and listen." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 4 Sätze: Was machst du, um fit zu bleiben oder um gut zu lernen? Benutze „um ... zu“.",
          checkliste: [
            "Ich habe in jedem Satz „um ... zu“ benutzt.",
            "Vor „um“ steht ein Komma.",
            "Am Ende steht „zu“ + Infinitiv.",
            "Jeder Satz beginnt groß und endet mit einem Punkt."
          ],
          muster: "Ich trainiere dreimal pro Woche, um fit zu bleiben. Ich lerne jeden Tag Vokabeln, um besser Deutsch zu sprechen. Ich gehe früh schlafen, um am Morgen fit zu sein. Ich lese viel, um neue Wörter zu lernen.",
          uebers: { en: "Write 4 sentences: What do you do to stay fit or to learn well? Use 'um ... zu'." }
        }
      ]
    },
    {
      id: "2026-10-07",
      titel: "Perfekt mit haben oder sein, weil, Wohnung",
      vokabeln: [
        { de: "nur", en: "only", fr: "seulement", beispiel: "Heute essen wir nur." },
        { de: "finden (hat gefunden)", en: "to find", fr: "trouver", beispiel: "Ich habe keinen Döner gefunden." },
        { de: "das Krankenhaus", en: "the hospital", fr: "l'hôpital", beispiel: "Wir sind ins Krankenhaus gefahren." },
        { de: "die Krankenversicherung", en: "health insurance", fr: "l'assurance maladie", beispiel: "Die Krankenversicherung bezahlt den Arzt." },
        { de: "schwierig", en: "difficult", fr: "difficile", beispiel: "Deutsch ist ein bisschen schwierig." },
        { de: "leicht", en: "easy", fr: "facile", beispiel: "Englisch ist leicht." },
        { de: "aufmerksam", en: "attentive", fr: "attentif", beispiel: "Ich bin im Deutschkurs aufmerksam." },
        { de: "die Miete", en: "the rent", fr: "le loyer", beispiel: "Die Miete ist hoch." },
        { de: "der Zugang", en: "access", fr: "l'accès", beispiel: "Ich habe keinen Zugang zur Sauna." },
        { de: "Das tut weh.", en: "That hurts.", fr: "Ça fait mal.", beispiel: "Mein Bein tut weh." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Ich ___ keinen Döner gefunden.",
          optionen: ["habe", "bin"], richtig: 0,
          regel: "Perfekt meistens mit haben. Mit sein nur bei Bewegung (gehen, fahren, fliegen).",
          uebers: { en: "Choose the auxiliary verb (perfect tense)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wir ___ ins Krankenhaus gefahren.",
          optionen: ["sind", "haben"], richtig: 0,
          regel: "fahren = Bewegung → Perfekt mit sein.",
          uebers: { en: "Choose the auxiliary verb (movement → sein)." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "finden → ich habe ___",
          antworten: ["gefunden"],
          regel: "finden – fand – hat gefunden.",
          uebers: { en: "Write the past participle of 'finden'." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich mag Englisch, weil es ___",
          optionen: ["leicht ist.", "ist leicht."], richtig: 0,
          regel: "Nach weil steht das Verb am Ende.",
          uebers: { en: "After 'weil' the verb goes to the end." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Das Gegenteil von schwierig ist ___.",
          optionen: ["leicht", "aufmerksam", "krank"], richtig: 0,
          regel: "schwierig (difficult) ↔ leicht (easy).",
          uebers: { en: "What is the opposite of 'schwierig'?" }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Es ___ Wohnungen ohne Pool.",
          antworten: ["gibt"],
          regel: "es gibt = there is / there are.",
          uebers: { en: "Fill in: There are flats without a pool." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "habe", "keinen", "Zugang", "zur", "Sauna"],
          loesung: "Ich habe keinen Zugang zur Sauna",
          regel: "der Zugang → keinen Zugang (Akkusativ). zur = zu der.",
          uebers: { en: "Put the words in the right order." }
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["die Miete", "the rent"], ["das Krankenhaus", "the hospital"], ["die Krankenversicherung", "health insurance"], ["der Zugang", "access"]],
          regel: "Neue Wörter der Stunde.",
          uebers: { en: "Match the words." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Beschreibe deine Wohnung: Wie groß ist sie? Was gibt es im Haus? Sprich 4 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Meine Wohnung hat ... Quadratmeter. Es gibt ... Ich habe (keinen) Zugang zu ...",
          uebers: { en: "Describe your flat in 4 sentences. Record yourself." }
        }
      ]
    },
    {
      id: "2026-10-16",
      titel: "um ... zu, Wege beschreiben, Termine",
      vokabeln: [
        { de: "um ... zu", en: "in order to", fr: "pour", beispiel: "Ich lerne Deutsch, um in Deutschland zu arbeiten." },
        { de: "möglich", en: "possible", fr: "possible", beispiel: "Es ist möglich, Deutsch zu lernen." },
        { de: "die Möglichkeit", en: "the opportunity, possibility", fr: "la possibilité", beispiel: "Ich suche eine Arbeitsmöglichkeit." },
        { de: "gleich", en: "the same", fr: "pareil", beispiel: "Unsere Meinungen sind gleich." },
        { de: "ziemlich", en: "pretty, quite", fr: "assez", beispiel: "Das ist ziemlich schwierig." },
        { de: "die Hose", en: "the trousers", fr: "le pantalon", beispiel: "Meine Hose ist von Nike." },
        { de: "geradeaus", en: "straight ahead", fr: "tout droit", beispiel: "Gehen Sie geradeaus und dann rechts!" },
        { de: "der Termin", en: "the appointment", fr: "le rendez-vous", beispiel: "Ich habe morgen einen Termin beim Arzt." },
        { de: "der Aufzug", en: "the lift, the elevator", fr: "l'ascenseur", beispiel: "Wir fahren mit dem Aufzug." },
        { de: "versprechen", en: "to promise", fr: "promettre", beispiel: "Ich verspreche es dir." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Ich lerne Deutsch, ___ in Deutschland zu arbeiten.",
          optionen: ["um", "für", "weil"], richtig: 0,
          regel: "um ... zu + Infinitiv = in order to.",
          uebers: { en: "I learn German in order to work in Germany." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "lerne", "Medizin,", "um", "Menschen", "zu", "helfen"],
          loesung: "Ich lerne Medizin, um Menschen zu helfen",
          regel: "um ... zu: zu + Infinitiv steht am Ende.",
          uebers: { en: "Put the words in order (um ... zu)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich gehe zum Arzt, ___ gesund zu werden.",
          antworten: ["um"],
          regel: "um ... zu = in order to.",
          uebers: { en: "Fill in the gap: I go to the doctor in order to get well." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Gehen Sie ___ und dann rechts!",
          optionen: ["geradeaus", "hier", "dort"], richtig: 0,
          regel: "geradeaus = straight ahead.",
          uebers: { en: "Go straight ahead and then right!" }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Dein Freund ist krank. Was sagst du?",
          optionen: ["Das tut mir leid.", "Entschuldigung!", "Versprochen!"], richtig: 0,
          regel: "Das tut mir leid = I'm sorry (for you). Entschuldigung = Excuse me / Sorry (my fault).",
          uebers: { en: "Your friend is ill. What do you say?" }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Welcher Satz ist richtig?",
          optionen: ["Dann fand sie das richtige Zimmer.", "Dann sie fand das richtige Zimmer.", "Dann fand das richtige Zimmer sie."], richtig: 0,
          regel: "Das Verb steht auf Position 2: Dann (1) fand (2) sie ...",
          uebers: { en: "Which sentence is correct?" }
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["der Zug", "the train"], ["der Aufzug", "the lift"], ["der Termin", "the appointment"], ["die Hose", "the trousers"]],
          regel: "der Zug ≠ der Aufzug.",
          uebers: { en: "Match the words." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich habe morgen einen ___ beim Arzt.",
          antworten: ["Termin"],
          regel: "der Termin = appointment.",
          uebers: { en: "Fill in: I have an appointment at the doctor's tomorrow." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich lerne Deutsch, um in Deutschland zu ___. (arbeiten)",
          antworten: ["arbeiten"],
          regel: "Wiederholung (24.09.): um … zu + Infinitiv: Der Infinitiv steht am Ende.",
          uebers: { en: "Fill in the infinitive." }
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["schwierig", "leicht"], ["glücklich", "traurig"], ["ängstlich", "mutig"], ["reich", "arm"]],
          regel: "Wiederholung (10.09., 24.09.): Gegenteile lernt man gut zusammen.",
          uebers: { en: "Match the opposites." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Gestern ___ ich mit dem Zug nach Berlin gefahren.",
          optionen: ["bin", "habe", "war"],
          richtig: 0,
          regel: "Wiederholung (07.10.): fahren = Bewegung → Perfekt mit sein.",
          uebers: { en: "Choose: haben or sein?" }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich habe meinen Schlüssel ___.",
          optionen: ["gefunden", "gefindet", "findet"],
          richtig: 0,
          regel: "Wiederholung (07.10.): finden – fand – hat gefunden.",
          uebers: { en: "Choose the correct past participle." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Welcher Satz ist richtig?",
          optionen: ["Ich bleibe zu Hause, weil ich krank bin.", "Ich bleibe zu Hause, weil ich bin krank.", "Ich bleibe zu Hause, weil bin ich krank."],
          richtig: 0,
          regel: "Wiederholung (07.10.): Nach weil steht das Verb am Ende.",
          uebers: { en: "Which sentence is correct?" }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Warum lernst du Deutsch? Sprich 3 Sätze mit um ... zu. Nimm dich auf und höre dich an.",
          hinweis: "Ich lerne Deutsch, um ... zu ...",
          uebers: { en: "Why do you learn German? Say 3 sentences with 'um ... zu'." }
        }
      ]
    },
    {
      id: "2026-11-05",
      titel: "um … zu, noch ein, Termine und Stockwerke",
      vokabeln: [
        { de: "hören", en: "to hear, to listen", fr: "entendre, écouter", beispiel: "Ich höre gern Musik." },
        { de: "die Hörübung", en: "the listening exercise", fr: "l'exercice d'écoute", beispiel: "Ich hatte Zeit für die Hörübung." },
        { de: "noch ein / noch eine", en: "one more, another", fr: "encore un / encore une", beispiel: "Willst du noch einen Döner?" },
        { de: "dort drüben", en: "over there", fr: "là-bas", beispiel: "Der Bahnhof ist dort drüben." },
        { de: "der Arzttermin", en: "the doctor's appointment", fr: "le rendez-vous chez le médecin", beispiel: "Ich habe morgen einen Arzttermin." },
        { de: "der Friseurtermin", en: "the hairdresser's appointment", fr: "le rendez-vous chez le coiffeur", beispiel: "Vorgestern hatte ich einen Friseurtermin." },
        { de: "der Stock (das Stockwerk)", en: "the floor, the storey", fr: "l'étage", beispiel: "Ich wohne im zwölften Stock." },
        { de: "die Etage", en: "the floor, the storey", fr: "l'étage", beispiel: "Ich wohne in der dritten Etage." },
        { de: "heiraten", en: "to get married", fr: "se marier", beispiel: "Meine Mutter hat geheiratet." },
        { de: "das Alter", en: "the age", fr: "l'âge", beispiel: "Wir zwei haben das gleiche Alter." }
      ],
      aufgaben: [
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "spiele", "Fußball,", "um", "fit", "zu", "bleiben"],
          loesung: "Ich spiele Fußball, um fit zu bleiben",
          regel: "um … zu: zu + Infinitiv steht am Ende.",
          uebers: { en: "Put the words in order: I play football in order to stay fit." }
        },
        {
          typ: "luecke", stufe: 3,
          text: "Ich nehme das Auto, um meinen Freund ___. (abholen)",
          antworten: ["abzuholen"],
          regel: "Trennbare Verben: zu steht in der Mitte: abholen → abzuholen.",
          uebers: { en: "Fill in: I take the car to pick up my friend." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Willst du noch ___ Döner?",
          optionen: ["einen", "ein", "eine"], richtig: 0,
          regel: "der Döner → Akkusativ: einen Döner. noch einen = one more.",
          uebers: { en: "Do you want one more kebab?" }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Willst du noch einen Döner? – Nein, danke. Ich will ___ Döner mehr.",
          optionen: ["keinen", "nicht", "kein"], richtig: 0,
          regel: "kein + Nomen … mehr = no more. der Döner → keinen (Akkusativ).",
          uebers: { en: "No, thanks. I don't want any more kebab." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Welcher Satz ist richtig?",
          optionen: ["Vorgestern hatte ich einen Friseurtermin.", "Vorgestern, ich hatte einen Friseurtermin.", "Vorgestern ich hatte einen Friseurtermin."], richtig: 0,
          regel: "Das Verb steht auf Position 2: Vorgestern (1) hatte (2) ich …",
          uebers: { en: "Which sentence is correct?" }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Vorgestern ___ ich zu meinem Friseurtermin gegangen.",
          antworten: ["bin"],
          regel: "gehen = Bewegung → Perfekt mit sein: ich bin gegangen.",
          uebers: { en: "Fill in: haben or sein?" }
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["der Arzttermin", "the doctor's appointment"], ["der Friseurtermin", "the hairdresser's appointment"], ["die Hörübung", "the listening exercise"], ["der Aufzug", "the lift"]],
          regel: "Zusammengesetzte Wörter: der Arzt + der Termin = der Arzttermin. Der Artikel kommt vom letzten Wort.",
          uebers: { en: "Match the words." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich wohne ___ dritten Stock.",
          optionen: ["im", "in", "am"], richtig: 0,
          regel: "der Stock → im (= in dem) dritten Stock.",
          uebers: { en: "I live on the third floor." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich wohne in ___ dritten Etage.",
          antworten: ["der"],
          regel: "die Etage → in der dritten Etage (Dativ).",
          uebers: { en: "Fill in the article: I live on the third floor." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Der Bahnhof ist nicht hier, er ist dort ___. (over there)",
          antworten: ["drüben"],
          regel: "dort drüben = over there. Umgangssprachlich auch: da drüben.",
          uebers: { en: "Fill in: The station is not here, it is over there." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Meine Schwester hat letztes Jahr ___.",
          optionen: ["geheiratet", "heiratet", "geheiraten"], richtig: 0,
          regel: "heiraten → hat geheiratet. die Heirat = the marriage.",
          uebers: { en: "Choose the past participle: My sister got married last year." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wir fahren mit dem ___ in den fünften Stock.",
          optionen: ["Aufzug", "Zug", "Termin"], richtig: 0,
          regel: "Wiederholung (16.10.): der Aufzug = the lift, der Zug = the train.",
          uebers: { en: "We take the lift to the fifth floor." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ist es ___, im Ausland zu arbeiten? (possible)",
          antworten: ["möglich"],
          regel: "Wiederholung (16.10.): möglich = possible, die Möglichkeit = the possibility.",
          uebers: { en: "Fill in: Is it possible to work abroad?" }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Gestern ___ ich viel Musik gehört.",
          optionen: ["habe", "bin", "war"], richtig: 0,
          regel: "Wiederholung (07.10.): hören = keine Bewegung → Perfekt mit haben.",
          uebers: { en: "Choose: haben or sein?" }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich lerne heute nicht, weil ich sehr müde ___. (sein)",
          antworten: ["bin"],
          regel: "Wiederholung (07.10.): Nach weil steht das Verb am Ende.",
          uebers: { en: "Fill in the verb at the end: because I am very tired." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Beschreibe den Weg von deiner Wohnung zum Supermarkt. Sprich 4 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Ich wohne im … Stock. / Ich fahre mit dem Aufzug nach unten. / Dann gehe ich geradeaus … / Der Supermarkt ist dort drüben.",
          uebers: { en: "Describe the way from your flat to the supermarket. Say 4 sentences. Record yourself and listen." }
        }
      ]
    },
    {
      id: "2026-11-12",
      titel: "hoffen, noch nicht und bald, Kleidung und Geschäft",
      vokabeln: [
        { de: "hoffen", en: "to hope", fr: "espérer", beispiel: "Ich hoffe, dass du gesund bleibst." },
        { de: "die Hoffnung", en: "the hope", fr: "l'espoir", beispiel: "Ich habe Hoffnung." },
        { de: "hoffentlich", en: "hopefully", fr: "j'espère que, espérons que", beispiel: "Hoffentlich regnet es morgen nicht." },
        { de: "die Kleidung", en: "the clothes", fr: "les vêtements", beispiel: "Die Kleidung in diesem Geschäft ist billig." },
        { de: "das Geschäft", en: "the shop", fr: "le magasin", beispiel: "Das Geschäft ist noch nicht offen." },
        { de: "offen", en: "open", fr: "ouvert", beispiel: "Der Supermarkt ist bis 20 Uhr offen." },
        { de: "bald", en: "soon", fr: "bientôt", beispiel: "Du bist bald bei Niveau B1." },
        { de: "erstens / zweitens", en: "firstly / secondly", fr: "premièrement / deuxièmement", beispiel: "Erstens habe ich keine Zeit, zweitens kein Geld." },
        { de: "süß", en: "cute; sweet", fr: "mignon; sucré", beispiel: "Die Katze ist süß." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["hoffen", "to hope"], ["die Hoffnung", "the hope"], ["hoffentlich", "hopefully"], ["offen", "open"]],
          regel: "Eine Wortfamilie: hoffen (Verb), die Hoffnung (Nomen), hoffentlich (Adverb).",
          uebers: { en: "Match the German words with the English ones." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich hoffe, dass du gesund ___. (bleiben)",
          antworten: ["bleibst"],
          regel: "Nach dass steht das Verb am Ende: …, dass du gesund bleibst.",
          uebers: { en: "Fill in the correct form of “bleiben” (to stay)." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "hoffe,", "dass", "das", "Wetter", "morgen", "schön", "ist"],
          loesung: "Ich hoffe, dass das Wetter morgen schön ist",
          regel: "Ich hoffe, dass … + Verb am Ende.",
          uebers: { en: "Put the words in the right order." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "___ regnet es morgen nicht.",
          optionen: ["Hoffentlich", "Hoffnung", "Hoffe"], richtig: 0,
          regel: "hoffentlich = hopefully. Danach kommt das Verb (Position 2): Hoffentlich regnet es …",
          uebers: { en: "Choose the right word (“hopefully”)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Das Geschäft ist noch nicht ___. Es öffnet um 9 Uhr.",
          optionen: ["offen", "süß", "bald"], richtig: 0,
          regel: "offen = open, das Gegenteil ist geschlossen (closed).",
          uebers: { en: "Choose the right word." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Bist du schon bei Niveau B1? – Nein, ___. Aber bald!",
          optionen: ["noch nicht", "nicht mehr", "schon"], richtig: 0,
          regel: "noch nicht = not yet. nicht mehr = not anymore.",
          uebers: { en: "Choose: “not yet”, “not anymore” or “already”." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die ___ in diesem Geschäft ist sehr billig.",
          optionen: ["Kleidung", "Kleidungen", "Kleids"], richtig: 0,
          regel: "die Kleidung = clothes. Auf Deutsch ist das Wort Singular: Die Kleidung ist …",
          uebers: { en: "Choose the right word (“clothes”)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Das ist das Fahrrad ___ Schwester.",
          optionen: ["von meiner", "von meine", "von mein"], richtig: 0,
          regel: "von + Dativ: von meiner Schwester. Formeller mit Genitiv: das Fahrrad meiner Schwester.",
          uebers: { en: "Choose the right form (“my sister's bike”)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "___ habe ich keine Zeit. Zweitens habe ich kein Geld.",
          optionen: ["Erstens", "Erste", "Einmal"], richtig: 0,
          regel: "erstens, zweitens, drittens = firstly, secondly, thirdly. Danach kommt das Verb.",
          uebers: { en: "Choose the right word (“firstly”)." }
        },
        {
          typ: "mc", stufe: 3,
          frage: "Ich war sehr müde, ___ ich nach Hause gekommen bin.",
          optionen: ["als", "wenn", "wann"], richtig: 0,
          regel: "als = when (einmal in der Vergangenheit). wenn = when/if (Gegenwart, Zukunft, immer wieder).",
          uebers: { en: "Choose the right word for “when” (one time in the past)." }
        },
        {
          typ: "mc", stufe: 3,
          frage: "Ich weiß nicht, ___ das Geschäft heute offen ist.",
          optionen: ["ob", "dass", "wann"], richtig: 0,
          regel: "ob = whether/if. Ich weiß nicht, ob … (eine Ja/Nein-Frage). Danach Verb am Ende.",
          uebers: { en: "Choose the right word (“whether”)." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Willst du noch ___ Kaffee? (one more)",
          antworten: ["einen"],
          regel: "Wiederholung (05.11.): der Kaffee → Akkusativ: noch einen Kaffee.",
          uebers: { en: "Fill in: “one more coffee”." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich habe ___ Zeit mehr.",
          optionen: ["keine", "nicht", "kein"], richtig: 0,
          regel: "Wiederholung (05.11.): kein + Nomen … mehr = no more. die Zeit → keine Zeit mehr.",
          uebers: { en: "Choose the right word (“no more time”)." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich wohne ___ vierten Stock.",
          antworten: ["im"],
          regel: "Wiederholung (05.11.): der Stock → im (= in dem) vierten Stock.",
          uebers: { en: "Fill in the missing word (“on the fourth floor”)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Mein Zahn tut weh. Ich habe morgen einen ___.",
          optionen: ["Arzttermin", "Friseurtermin", "Aufzug"], richtig: 0,
          regel: "Wiederholung (05.11.): der Arzttermin = the doctor's appointment.",
          uebers: { en: "Choose the right word." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich lerne Deutsch, ___ in Österreich zu arbeiten.",
          antworten: ["um"],
          regel: "Wiederholung (16.10.): um … zu + Infinitiv = in order to.",
          uebers: { en: "Fill in the missing word (“in order to”)." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Was hoffst du für das nächste Jahr? Sprich 4 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Ich hoffe, dass ich bald B1 habe. / Hoffentlich … / Erstens …, zweitens …",
          uebers: { en: "What do you hope for next year? Say 4 sentences. Record yourself and listen." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Wo kaufst du gern Kleidung? Schreibe 4 Sätze.",
          checkliste: [
            "Ich habe das Wort Geschäft benutzt.",
            "Ich habe einen Satz mit hoffentlich oder ich hoffe, dass … geschrieben.",
            "Ich habe noch nicht oder bald benutzt.",
            "Jeder Satz beginnt groß und endet mit einem Punkt."
          ],
          muster: "Ich kaufe meine Kleidung meistens online. Erstens ist es billiger, zweitens habe ich wenig Zeit. In meiner Straße gibt es ein neues Geschäft, aber es ist noch nicht offen. Hoffentlich öffnet es bald.",
          uebers: { en: "Where do you like to buy clothes? Write 4 sentences." }
        }
      ]
    },
    {
      id: "2026-11-20",
      titel: "Kunden, sich freuen, ab sofort, Wörter mit -bar und -zeug",
      vokabeln: [
        { de: "falten", en: "to fold", fr: "plier", beispiel: "Ich muss die Kleidung falten." },
        { de: "der Kunde / die Kundin", en: "the customer", fr: "le client / la cliente", beispiel: "Der Kunde möchte eine Hose kaufen." },
        { de: "respektieren (+ Akk.)", en: "to respect", fr: "respecter", beispiel: "Ich respektiere meine Lehrerin." },
        { de: "sich freuen", en: "to be happy (about)", fr: "se réjouir, être content", beispiel: "Ich freue mich, dass du da bist." },
        { de: "ab sofort", en: "from now on", fr: "dès maintenant, désormais", beispiel: "Ab sofort lerne ich jeden Tag Deutsch." },
        { de: "der Grund", en: "the reason", fr: "la raison", beispiel: "Ich weiß den Grund nicht." },
        { de: "bestellen", en: "to order", fr: "commander", beispiel: "Ich bestelle ein Frühstück." },
        { de: "das Trinkgeld", en: "the tip", fr: "le pourboire", beispiel: "Im Restaurant gebe ich Trinkgeld." },
        { de: "ausprobieren", en: "to try (out)", fr: "essayer", beispiel: "Ich will Kaiserschmarrn ausprobieren." },
        { de: "teuer / billig", en: "expensive / cheap", fr: "cher / bon marché", beispiel: "Das Hotel ist teuer, das Hostel ist billig." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["falten", "to fold"], ["bestellen", "to order"], ["ausprobieren", "to try out"], ["respektieren", "to respect"]],
          regel: "Vier Verben aus der Stunde.",
          uebers: { en: "Match the German verbs with the English ones." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ein Mann kauft in unserem Geschäft ein. Er ist ein ___.",
          optionen: ["Kunde", "Kundin", "Kunden"], richtig: 0,
          regel: "der Kunde = ein Mann, die Kundin = eine Frau, die Kunden = Plural.",
          uebers: { en: "Choose the right word (one male customer)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Heute sind viele ___ im Geschäft.",
          optionen: ["Kunden", "Kunde", "Kundin"], richtig: 0,
          regel: "viele + Plural: der Kunde → die Kunden.",
          uebers: { en: "Choose the right word (many customers)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich freue ___, dass du heute Zeit hast.",
          antworten: ["mich"],
          regel: "sich freuen: ich freue mich, du freust dich, er/sie freut sich.",
          uebers: { en: "Fill in the missing word (“I am happy that …”)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Du freust ___, dass bald Wochenende ist.",
          antworten: ["dich"],
          regel: "sich freuen: du freust dich.",
          uebers: { en: "Fill in the missing word (“you are happy that …”)." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "würde", "sagen,", "dass", "der", "Döner", "lecker", "ist"],
          loesung: "Ich würde sagen, dass der Döner lecker ist",
          regel: "Ich würde sagen = I would say. Nach dass steht das Verb am Ende.",
          uebers: { en: "Put the words in the right order." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ab sofort ___ jeden Tag Deutsch.",
          optionen: ["lerne ich", "ich lerne", "lernen ich"], richtig: 0,
          regel: "Ab sofort steht auf Position 1, dann kommt das Verb (Position 2): Ab sofort lerne ich …",
          uebers: { en: "Choose the right word order (“From now on I learn …”)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wenn du nach Amerika kommst, dann ___ du Trinkgeld geben. (müssen)",
          antworten: ["musst"],
          regel: "Nach dann kommt das Verb: dann musst du … geben.",
          uebers: { en: "Fill in the correct form of “müssen” (must)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich weiß ___ nicht.",
          optionen: ["den Grund", "der Grund", "dem Grund"], richtig: 0,
          regel: "wissen + Akkusativ: der Grund → Ich weiß den Grund nicht.",
          uebers: { en: "Choose the right form (“I don't know the reason”)." }
        },
        {
          typ: "zuordnen", stufe: 2,
          paare: [["spielbar", "playable"], ["machbar", "doable"], ["erreichbar", "reachable"]],
          regel: "Verb ohne -en + -bar = man kann es machen: spielen → spielbar, machen → machbar.",
          uebers: { en: "Match the words with -bar (= “-able”)." }
        },
        {
          typ: "luecke", stufe: 3,
          text: "Man kann das Spiel jetzt spielen. Es ist ___.",
          antworten: ["spielbar"],
          regel: "spielen → spielbar (= playable).",
          uebers: { en: "Make a word with -bar (“playable”)." }
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["das Spielzeug", "the toy"], ["das Flugzeug", "the plane"], ["das Fahrzeug", "the vehicle"]],
          regel: "Wörter mit -zeug sind immer neutral: das …zeug.",
          uebers: { en: "Match the words with -zeug." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ein Hotel für 400 Euro pro Nacht ist sehr ___.",
          optionen: ["teuer", "billig", "offen"], richtig: 0,
          regel: "teuer = expensive, billig = cheap.",
          uebers: { en: "Choose the right word." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "___ Woche gehe ich ins Fitnessstudio.",
          optionen: ["Jede", "Jeden", "Jedes"], richtig: 0,
          regel: "jede Woche (die), jeden Tag (der), jedes Jahr (das).",
          uebers: { en: "Choose the right form of “every”." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Das Geschäft ist ___ nicht offen. Es öffnet morgen.",
          optionen: ["noch", "schon", "mehr"], richtig: 0,
          regel: "Wiederholung (12.11.): noch nicht = not yet.",
          uebers: { en: "Choose the right word (“not yet”)." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "hoffe,", "dass", "du", "bald", "kommst"],
          loesung: "Ich hoffe, dass du bald kommst",
          regel: "Wiederholung (12.11.): Ich hoffe, dass … + Verb am Ende.",
          uebers: { en: "Put the words in the right order." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich gehe ins Geschäft, ___ eine Hose zu kaufen.",
          antworten: ["um"],
          regel: "Wiederholung (05.11.): um … zu + Infinitiv = in order to.",
          uebers: { en: "Fill in the missing word (“in order to”)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich wohne ___ dritten Stock.",
          optionen: ["im", "in", "am"], richtig: 0,
          regel: "Wiederholung (05.11.): der Stock → im (= in dem) dritten Stock.",
          uebers: { en: "Choose the right word (“on the third floor”)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Willst du noch ___ Döner?",
          optionen: ["einen", "ein", "eine"], richtig: 0,
          regel: "Wiederholung (05.11.): der Döner → Akkusativ: noch einen Döner.",
          uebers: { en: "Choose the right form (“one more döner”)." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Welches Essen hast du schon ausprobiert? Was willst du noch ausprobieren? Sprich 4 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Ich habe schon … ausprobiert. / Ich will … ausprobieren. / Ich freue mich, dass … / Ab sofort …",
          uebers: { en: "Which food have you already tried? What do you still want to try? Say 4 sentences. Record yourself and listen." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Du arbeitest in einem Kleidungsgeschäft. Schreibe 4 Sätze über deine Arbeit und die Kunden.",
          checkliste: [
            "Ich habe Kunde, Kundin oder Kunden benutzt.",
            "Ich habe einen Satz mit sich freuen geschrieben.",
            "Ich habe ab sofort oder Ich würde sagen, dass … benutzt.",
            "Jeder Satz beginnt groß und endet mit einem Punkt."
          ],
          muster: "Ich arbeite in einem Geschäft für Kleidung. Ich muss jeden Tag Kleidung falten. Die meisten Kunden sind nett, und ich freue mich, wenn sie etwas kaufen. Ab sofort arbeite ich auch an der Kasse.",
          uebers: { en: "You work in a clothing shop. Write 4 sentences about your work and the customers." }
        }
      ]
    },
    {
      id: "2026-11-27",
      titel: "Truthahn, Kater, Gewalt – Perfekt mit essen",
      vokabeln: [
        { de: "die Gewalt", en: "violence", fr: "la violence", beispiel: "Gewalt ist keine Lösung." },
        { de: "gewalttätig", en: "violent", fr: "violent", beispiel: "Der Gangster im Film ist sehr gewalttätig." },
        { de: "der Truthahn", en: "the turkey", fr: "la dinde", beispiel: "An Thanksgiving essen viele Amerikaner Truthahn." },
        { de: "das Kartoffelpüree", en: "mashed potatoes", fr: "la purée de pommes de terre", beispiel: "Zum Truthahn gibt es Kartoffelpüree." },
        { de: "der Kater (Tier)", en: "the tomcat (male cat)", fr: "le chat (mâle)", beispiel: "Unser Kater schläft den ganzen Tag." },
        { de: "einen Kater haben", en: "to have a hangover", fr: "avoir la gueule de bois", beispiel: "Nach der Party hat er einen Kater." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["die Gewalt", "violence"], ["gewalttätig", "violent"], ["der Truthahn", "the turkey"], ["das Kartoffelpüree", "mashed potatoes"]],
          regel: "Neue Wörter der Stunde.",
          uebers: { en: "Match the German words with the English ones." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich habe gestern einen Truthahn ___.",
          optionen: ["gegessen", "essen", "gegesst"], richtig: 0,
          regel: "Perfekt: haben + Partizip am Ende. essen → gegessen.",
          uebers: { en: "Choose the right form (“I ate a turkey yesterday”)." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "habe", "gestern", "Kartoffelpüree", "gegessen"],
          loesung: "Ich habe gestern Kartoffelpüree gegessen",
          regel: "Perfekt: habe auf Position 2, gegessen ganz am Ende.",
          uebers: { en: "Put the words in the right order." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich habe ___ Truthahn gegessen.",
          optionen: ["einen", "ein", "eine"], richtig: 0,
          regel: "der Truthahn → Akkusativ: einen Truthahn.",
          uebers: { en: "Choose the right article (accusative)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Nach der Party hat Tom Kopfschmerzen. Er hat einen ___.",
          optionen: ["Kater", "Truthahn", "Grund"], richtig: 0,
          regel: "einen Kater haben = to have a hangover.",
          uebers: { en: "Choose the right word (“he has a hangover”)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Eine männliche Katze ist ein ___.",
          optionen: ["Kater", "Hund", "Truthahn"], richtig: 0,
          regel: "der Kater = male cat. Achtung: einen Kater haben = to have a hangover.",
          uebers: { en: "What is a male cat called?" }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich mag keine Filme mit viel ___.",
          optionen: ["Gewalt", "gewalttätig", "Gewalten"], richtig: 0,
          regel: "die Gewalt = Nomen (violence), gewalttätig = Adjektiv (violent).",
          uebers: { en: "Choose the noun (“violence”)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Der Gangster im Spiel schlägt alle. Er ist sehr ___. (violent)",
          antworten: ["gewalttätig"],
          regel: "gewalttätig = violent (Adjektiv).",
          uebers: { en: "Fill in the German word for “violent”." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Er hat zu viel Bier getrunken. Er ist ___.",
          optionen: ["betrunken", "süß", "offen"], richtig: 0,
          regel: "Wiederholung (12.11.): betrunken = drunk.",
          uebers: { en: "Choose the right word (“drunk”)." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Hoffentlich", "bleibst", "du", "gesund"],
          loesung: "Hoffentlich bleibst du gesund",
          regel: "Wiederholung (12.11.): Hoffentlich auf Position 1, dann das Verb.",
          uebers: { en: "Put the words in the right order (“Hopefully you stay healthy”)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ab sofort ___ weniger Döner.",
          optionen: ["esse ich", "ich esse", "essen ich"], richtig: 0,
          regel: "Wiederholung (20.11.): Ab sofort auf Position 1 → Verb auf Position 2: Ab sofort esse ich …",
          uebers: { en: "Choose the right word order (“From now on I eat …”)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wir freuen ___ auf das Wochenende.",
          antworten: ["uns"],
          regel: "Wiederholung (20.11.): sich freuen: wir freuen uns.",
          uebers: { en: "Fill in the missing word (“we look forward to …”)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "In den USA gibt man im Restaurant oft 20 Prozent ___.",
          optionen: ["Trinkgeld", "Kunde", "Grund"], richtig: 0,
          regel: "Wiederholung (20.11.): Trinkgeld geben = to tip.",
          uebers: { en: "Choose the right word (“tip”)." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Was hast du bei deinem letzten Festessen gegessen? Was magst du, was magst du nicht? Sprich 4 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Ich habe … gegessen. / Es gab … / Ich mag … / Ich freue mich auf …",
          uebers: { en: "What did you eat at your last big festive meal? What do you like and not like? Say 4 sentences. Record yourself and listen." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 4 Sätze über dein letztes Festessen.",
          checkliste: [
            "Ich habe das Perfekt benutzt (habe … gegessen).",
            "Ich habe einen + Nomen (der) benutzt.",
            "Ich habe ein Wort aus der Stunde benutzt.",
            "Jeder Satz beginnt groß und endet mit einem Punkt."
          ],
          muster: "Gestern war Thanksgiving. Ich habe einen Truthahn mit Kartoffelpüree gegessen. Danach habe ich noch Mac and Cheese gegessen. Ich freue mich schon auf das nächste Festessen.",
          uebers: { en: "Write 4 sentences about your last festive meal." }
        }
      ]
    },
    {
      id: "2026-12-10",
      titel: "deshalb und außerdem, Fußball, sicher, Perfekt mit sein",
      vokabeln: [
        { de: "um ehrlich zu sein", en: "to be honest", fr: "pour être honnête", beispiel: "Um ehrlich zu sein, mag ich Europa sehr." },
        { de: "spannend", en: "exciting", fr: "passionnant", beispiel: "Das Spiel ist sehr spannend." },
        { de: "das Ende / beenden", en: "the end / to finish", fr: "la fin / terminer", beispiel: "Ich muss meine Hausübung beenden." },
        { de: "das Tor", en: "the goal", fr: "le but", beispiel: "Er hat zwei Tore geschossen." },
        { de: "das Tor treffen", en: "to score (to hit the goal)", fr: "marquer (toucher le but)", beispiel: "Er trifft das Tor nicht." },
        { de: "deshalb", en: "therefore, that's why", fr: "c'est pourquoi", beispiel: "Es regnet. Deshalb bleibe ich zu Hause." },
        { de: "die Mannschaft", en: "the team", fr: "l'équipe", beispiel: "Unsere Mannschaft hat gewonnen." },
        { de: "sicher", en: "safe / sure", fr: "sûr", beispiel: "Österreich ist ein sicheres Land." },
        { de: "außerdem", en: "besides, in addition", fr: "en plus", beispiel: "Außerdem esse ich gern Döner." },
        { de: "der Strand", en: "the beach", fr: "la plage", beispiel: "Im Sommer liege ich gern am Strand." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["das Tor", "the goal"], ["die Mannschaft", "the team"], ["der Strand", "the beach"], ["spannend", "exciting"]],
          regel: "Vier Wörter aus der Stunde.",
          uebers: { en: "Match the German words with the English words." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Gestern bin ich mit dem Auto nach Hause ___.",
          optionen: ["gefahren", "gefahrt", "fahren"], richtig: 0,
          regel: "fahren → ich bin gefahren (Perfekt mit sein, weil man sich bewegt).",
          uebers: { en: "Choose the correct past participle (\"driven\")." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Gestern ___ ich nach Hause gefahren.",
          optionen: ["habe", "bin", "war"], richtig: 1,
          regel: "Verben der Bewegung (fahren, gehen, fliegen) bilden das Perfekt mit sein: ich bin gefahren.",
          uebers: { en: "Choose the correct helping verb." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Du bist Österreicher. Deshalb ___ Schnitzel.",
          optionen: ["du magst", "magst du", "du mögen"], richtig: 1,
          regel: "Nach deshalb kommt sofort das Verb: Deshalb magst du …",
          uebers: { en: "Choose the correct word order after \"deshalb\" (therefore)." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Außerdem", "esse", "ich", "jeden", "Tag", "Obst"],
          loesung: "Außerdem esse ich jeden Tag Obst",
          regel: "Nach außerdem kommt das Verb auf Position 2: Außerdem esse ich …",
          uebers: { en: "Put the words in the correct order." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich muss ___ Hausübung beenden. (mein)",
          antworten: ["meine"],
          regel: "die Hausübung ist feminin → meine Hausübung.",
          uebers: { en: "Fill in the correct form of \"my\"." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Mbappé hat zwei ___ geschossen.",
          optionen: ["Tore", "Tor", "Toren"], richtig: 0,
          regel: "das Tor → die Tore (Plural).",
          uebers: { en: "Choose the correct plural (\"goals\")." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Österreich ist ein ___ Land.",
          optionen: ["sicher", "sicheres", "sichere"], richtig: 1,
          regel: "ein + neutrales Nomen (das Land): ein sicheres Land.",
          uebers: { en: "Choose the correct adjective ending (\"a safe country\")." }
        },
        {
          typ: "zuordnen", stufe: 2,
          paare: [["das Achtelfinale", "round of 16"], ["das Viertelfinale", "quarter-final"], ["das Halbfinale", "semi-final"], ["das Finale", "final"]],
          regel: "Achtel = 1/8, Viertel = 1/4, halb = 1/2.",
          uebers: { en: "Match the tournament rounds." }
        },
        {
          typ: "luecke", stufe: 3,
          text: "Ich hoffe, dass meine Mannschaft das Finale ___. (gewinnen)",
          antworten: ["gewinnt"],
          regel: "Im dass-Satz steht das Verb am Ende: …, dass meine Mannschaft das Finale gewinnt.",
          uebers: { en: "Fill in the verb (\"wins\") – remember: verb at the end." }
        },
        {
          typ: "mc", stufe: 3,
          frage: "Ich mag Europa, weil das Leben hier sicher ___.",
          optionen: ["ist", "sind", "bin"], richtig: 0,
          regel: "weil-Satz: Verb am Ende. das Leben → ist (Singular).",
          uebers: { en: "Choose the correct verb form." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Das Spiel war super ___. Ich habe bis zum Ende zugeschaut!",
          optionen: ["spannend", "sicher", "teuer"], richtig: 0,
          regel: "spannend = exciting.",
          uebers: { en: "Choose the correct word (\"exciting\")." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Zu Thanksgiving habe ich Truthahn ___.",
          optionen: ["gegessen", "geessen", "gegesst"], richtig: 0,
          regel: "Wiederholung (27.11.): essen → ich habe gegessen.",
          uebers: { en: "Choose the correct past participle (\"eaten\")." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ab sofort ___ jeden Tag Deutsch.",
          optionen: ["ich lerne", "lerne ich", "lernen ich"], richtig: 1,
          regel: "Wiederholung (20.11.): Nach ab sofort kommt das Verb zuerst: Ab sofort lerne ich …",
          uebers: { en: "Choose the correct word order (\"from now on I learn\")." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Im Restaurant gebe ich immer ein gutes ___. (tip)",
          antworten: ["Trinkgeld"],
          regel: "Wiederholung (20.11.): das Trinkgeld = the tip.",
          uebers: { en: "Fill in the German word for \"tip\"." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich freue mich ___ das Wochenende.",
          optionen: ["auf", "mit", "von"], richtig: 0,
          regel: "Wiederholung (20.11.): sich freuen auf + Akkusativ = to look forward to.",
          uebers: { en: "Choose the correct preposition (\"to look forward to\")." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Welche Fußballmannschaft magst du? Erzähle 4 Sätze: Wer spielt gut? Wer schießt viele Tore? Was hoffst du für das Finale?",
          hinweis: "Ich mag … / Um ehrlich zu sein, … / Deshalb … / Ich hoffe, dass …",
          uebers: { en: "Which football team do you like? Say 4 sentences. Record yourself and listen." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 4 Sätze über deinen Tag gestern. Was hast du gemacht?",
          checkliste: [
            "Ich habe einen Satz mit „ich bin … gefahren/gegangen“ geschrieben.",
            "Ich habe deshalb oder außerdem benutzt (danach kommt das Verb).",
            "Ich habe einen Satz mit weil geschrieben (Verb am Ende).",
            "Jeder Satz beginnt groß und endet mit einem Punkt."
          ],
          muster: "Gestern bin ich mit dem Auto zur Arbeit gefahren. Ich hatte viele Kunden, deshalb war ich müde. Außerdem habe ich einen Döner gegessen. Am Abend habe ich Fußball geschaut, weil das Spiel spannend war.",
          uebers: { en: "Write 4 sentences about your day yesterday." }
        }
      ]
    },
    {
      id: "2026-12-17",
      titel: "Weihnachten, welcher/welche/welches, Nachbarschaft, scharf",
      vokabeln: [
        { de: "(das) Weihnachten", en: "Christmas", fr: "Noël", beispiel: "Zu Weihnachten esse ich mit meiner Familie." },
        { de: "das Weihnachtsgeschenk", en: "the Christmas present", fr: "le cadeau de Noël", beispiel: "Mein Weihnachtsgeschenk ist ein neues Handy." },
        { de: "der Weihnachtsmann", en: "Santa Claus", fr: "le père Noël", beispiel: "Der Weihnachtsmann bringt die Geschenke." },
        { de: "der Weihnachtsmarkt", en: "the Christmas market", fr: "le marché de Noël", beispiel: "Am Freitag gehe ich auf den Weihnachtsmarkt." },
        { de: "der Nachbar / die Nachbarin", en: "the neighbour (man / woman)", fr: "le voisin / la voisine", beispiel: "Meine Nachbarin ist sehr nett." },
        { de: "die Nachbarschaft", en: "the neighbourhood", fr: "le voisinage, le quartier", beispiel: "Meine Nachbarschaft ist ruhig." },
        { de: "scharf", en: "spicy", fr: "épicé", beispiel: "Das Curry ist sehr scharf." },
        { de: "bestellen", en: "to order", fr: "commander", beispiel: "Ich habe die Jacke online bestellt." },
        { de: "Was ich sagen will, …", en: "What I want to say …", fr: "Ce que je veux dire …", beispiel: "Was ich sagen will: Das Essen war super." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["das Weihnachtsgeschenk", "the Christmas present"], ["der Weihnachtsmann", "Santa Claus"], ["der Weihnachtsmarkt", "the Christmas market"], ["die Nachbarschaft", "the neighbourhood"]],
          regel: "Vier Wörter aus der Stunde. Weihnachts- + Nomen: Der Artikel kommt vom letzten Wort.",
          uebers: { en: "Match the German words with the English words." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "___ Pullover gefällt dir?",
          optionen: ["Welche", "Welcher", "Welches"], richtig: 1,
          regel: "der Pullover → welcher Pullover.",
          uebers: { en: "Choose the correct form of \"which\"." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "___ Jacke hast du gekauft?",
          optionen: ["Welcher", "Welches", "Welche"], richtig: 2,
          regel: "die Jacke → welche Jacke (auch im Akkusativ: welche).",
          uebers: { en: "Choose the correct form of \"which\"." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "___ Geschenk möchtest du zu Weihnachten?",
          optionen: ["Welches", "Welchen", "Welche"], richtig: 0,
          regel: "das Geschenk → welches Geschenk.",
          uebers: { en: "Choose the correct form of \"which\"." }
        },
        {
          typ: "mc", stufe: 3,
          frage: "In ___ Geschäft hast du die Jacke gekauft?",
          optionen: ["welches", "welcher", "welchem"], richtig: 2,
          regel: "in + Dativ (wo?): das Geschäft → in welchem Geschäft.",
          uebers: { en: "Choose the correct form (\"in which shop\")." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich habe die Jacke online ___. (bestellen)",
          antworten: ["bestellt"],
          regel: "bestellen → bestellt (kein ge-, weil das Verb mit be- beginnt).",
          uebers: { en: "Fill in the past participle (\"ordered\")." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "habe", "ihn", "online", "bestellt"],
          loesung: "Ich habe ihn online bestellt",
          regel: "Perfekt: habe auf Position 2, das Partizip (bestellt) am Ende.",
          uebers: { en: "Put the words in the correct order (\"I ordered it online\")." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Hast du schon Momos ___? (essen)",
          antworten: ["gegessen"],
          regel: "essen → ich habe gegessen.",
          uebers: { en: "Fill in the past participle (\"eaten\")." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Nein, ich habe Momos ___ nicht gegessen.",
          optionen: ["schon", "noch", "mehr"], richtig: 1,
          regel: "noch nicht = not yet.",
          uebers: { en: "Choose the correct word (\"not yet\")." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Meine ___ wohnt neben mir. Sie ist sehr nett.",
          optionen: ["Nachbar", "Nachbarschaft", "Nachbarin"], richtig: 2,
          regel: "der Nachbar = Mann, die Nachbarin = Frau, die Nachbarschaft = neighbourhood.",
          uebers: { en: "Choose the correct word (a woman who lives next to me)." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Das Curry ist sehr ___. Ich brauche Wasser! (spicy)",
          antworten: ["scharf"],
          regel: "scharf = spicy.",
          uebers: { en: "Fill in the German word for \"spicy\"." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Am Freitag gehe ich auf den ___. (Christmas market)",
          antworten: ["Weihnachtsmarkt"],
          regel: "der Weihnachtsmarkt; auf den Weihnachtsmarkt gehen (wohin? → Akkusativ).",
          uebers: { en: "Fill in the German word for \"Christmas market\"." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Mbappé hat das Tor ___.",
          optionen: ["getroffen", "getrefft", "treffen"], richtig: 0,
          regel: "Wiederholung (10.12.): treffen → getroffen; das Tor treffen = to score.",
          uebers: { en: "Choose the correct past participle." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Österreich ist ein sicheres Land. ___ wohne ich gern hier.",
          optionen: ["Weil", "Deshalb", "Dass"], richtig: 1,
          regel: "Wiederholung (10.12.): deshalb = therefore; danach kommt sofort das Verb: Deshalb wohne ich …",
          uebers: { en: "Choose the correct word (\"therefore\")." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Im Sommer liege ich gern am ___.",
          optionen: ["Tor", "Strand", "Ende"], richtig: 1,
          regel: "Wiederholung (10.12.): der Strand = the beach.",
          uebers: { en: "Choose the correct word (\"beach\")." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Gestern habe ich zu viel getrunken. Heute habe ich einen ___. (hangover)",
          antworten: ["Kater"],
          regel: "Wiederholung (27.11.): der Kater = the hangover (und auch: the male cat).",
          uebers: { en: "Fill in the German word for \"hangover\"." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Wie verbringst du Weihnachten oder die Feiertage? Erzähle 4 Sätze: Was isst du? Welches Geschenk möchtest du? Gehst du auf einen Weihnachtsmarkt?",
          hinweis: "Zu Weihnachten … / Ich möchte … / Was ich sagen will: …",
          uebers: { en: "How do you spend Christmas or the holidays? Say 4 sentences. Record yourself and listen." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 4–5 Sätze über deine Nachbarschaft und dein Lieblingsessen.",
          checkliste: [
            "Ich habe Nachbar, Nachbarin oder Nachbarschaft benutzt.",
            "Ich habe eine Frage mit welcher / welche / welches geschrieben.",
            "Ich habe einen Satz im Perfekt geschrieben (ich habe … gegessen / bestellt).",
            "Ich habe das Wort scharf benutzt."
          ],
          muster: "Meine Nachbarschaft ist ruhig und international. Mein Nachbar kocht sehr scharf. Gestern habe ich bei ihm Curry gegessen. Welches Essen magst du am liebsten? Ich bestelle oft Döner online.",
          uebers: { en: "Write 4–5 sentences about your neighbourhood and your favourite food." }
        }
      ]
    },
    {
      id: "2026-12-24",
      titel: "Geschenke zeigen, Geräusche, Reifen kaputt – nur, kochen, speichern",
      vokabeln: [
        { de: "zeigen", en: "to show", fr: "montrer", beispiel: "Ich zeige dir mein Geschenk." },
        { de: "recherchieren", en: "to research", fr: "faire des recherches", beispiel: "Ich recherchiere im Internet." },
        { de: "die Waffe, die Waffen", en: "the weapon, the gun", fr: "l'arme", beispiel: "Im Spiel gibt es viele Waffen." },
        { de: "das Geräusch, die Geräusche", en: "the sound, the noise", fr: "le bruit", beispiel: "Das Auto macht ein komisches Geräusch." },
        { de: "nur", en: "only", fr: "seulement", beispiel: "Ich habe nur fünf Euro." },
        { de: "der Reifen, die Reifen", en: "the tyre / tire", fr: "le pneu", beispiel: "Ich brauche neue Reifen." },
        { de: "kaputt", en: "broken", fr: "cassé", beispiel: "Mein Handy ist kaputt." },
        { de: "das Ei, die Eier", en: "the egg, the eggs", fr: "l'œuf, les œufs", beispiel: "Zum Frühstück esse ich zwei Eier." },
        { de: "der Koch / die Köchin", en: "the cook, the chef (man / woman)", fr: "le cuisinier / la cuisinière", beispiel: "Die Köchin arbeitet in einem Restaurant." },
        { de: "speichern", en: "to save (a file, a picture)", fr: "enregistrer", beispiel: "Ich habe das Bild gespeichert." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["das Geräusch", "the sound"], ["der Reifen", "the tyre / tire"], ["das Ei", "the egg"], ["das Geschenk", "the present"], ["der Rollkragen", "the turtleneck"]],
          regel: "Fünf Nomen aus der Stunde. Lerne sie immer mit Artikel.",
          uebers: { en: "Match the German words with the English words." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich habe ein Geschenk für dich. Ich ___ es dir.",
          optionen: ["koche", "speichere", "zeige"], richtig: 2,
          regel: "zeigen = to show: Ich zeige dir das Geschenk.",
          uebers: { en: "Choose the correct verb (\"show\")." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Die Autos im Spiel haben realistische ___. (sounds)",
          antworten: ["Geräusche"],
          regel: "das Geräusch → die Geräusche (Plural mit -e).",
          uebers: { en: "Fill in the plural (\"sounds\")." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Mein Auto fährt nicht. Es ist ___.",
          optionen: ["kaputt", "scharf", "spannend"], richtig: 0,
          regel: "kaputt = broken.",
          uebers: { en: "Choose the correct word (\"broken\")." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Meine Reifen sind alt. Ich habe neue Reifen ___. (kaufen)",
          antworten: ["gekauft"],
          regel: "kaufen → ich habe gekauft (ge- … -t).",
          uebers: { en: "Fill in the past participle (\"bought\")." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Zum Frühstück esse ich zwei ___.",
          optionen: ["Ei", "Eier", "Eis"], richtig: 1,
          regel: "das Ei → die Eier. Achtung: das Eis = ice, ice cream.",
          uebers: { en: "Choose the correct plural (\"eggs\")." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Sie arbeitet in einem Restaurant und kocht sehr gut. Sie ist ___.",
          optionen: ["Koch", "Köchin", "Küche"], richtig: 1,
          regel: "der Koch = Mann, die Köchin = Frau. die Küche = the kitchen.",
          uebers: { en: "Choose the correct word (a woman who cooks)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Das Bild ist super. Ich habe es auf meinem Handy ___. (speichern)",
          antworten: ["gespeichert"],
          regel: "speichern → ich habe gespeichert.",
          uebers: { en: "Fill in the past participle (\"saved\")." }
        },
        {
          typ: "mc", stufe: 3,
          frage: "Ich trinke Kaffee, aber nur ___ Kaffee.",
          optionen: ["billiger", "billiges", "billigen"], richtig: 2,
          regel: "der Kaffee, Akkusativ ohne Artikel → billigen Kaffee (wie: den Kaffee).",
          uebers: { en: "Choose the correct ending (\"only cheap coffee\")." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich mag ___ Rollkragen.",
          optionen: ["deinen", "deine", "dein"], richtig: 0,
          regel: "der Rollkragen, Akkusativ (wen oder was mag ich?) → deinen Rollkragen.",
          uebers: { en: "Choose the correct form of \"your\"." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "habe", "das", "Bild", "gespeichert"],
          loesung: "Ich habe das Bild gespeichert",
          regel: "Perfekt: habe auf Position 2, das Partizip am Ende.",
          uebers: { en: "Put the words in the correct order (\"I saved the picture\")." }
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Ich", "muss", "dir", "mein", "Geschenk", "zeigen"],
          loesung: "Ich muss dir mein Geschenk zeigen",
          regel: "müssen auf Position 2, das zweite Verb (zeigen) steht im Infinitiv am Ende.",
          uebers: { en: "Put the words in the correct order (\"I have to show you my present\"). Start with \"Ich\"." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "In ___ Restaurant arbeitet der Koch?",
          optionen: ["welchem", "welcher", "welches"], richtig: 0,
          regel: "Wiederholung (17.12.): in + Dativ (wo?): das Restaurant → in welchem Restaurant.",
          uebers: { en: "Choose the correct form (\"in which restaurant\")." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich habe die Reifen online ___. (bestellen)",
          antworten: ["bestellt"],
          regel: "Wiederholung (17.12.): bestellen → bestellt (kein ge-, weil das Verb mit be- beginnt).",
          uebers: { en: "Fill in the past participle (\"ordered\")." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Deshalb", "kaufe", "ich", "neue", "Reifen"],
          loesung: "Deshalb kaufe ich neue Reifen",
          regel: "Wiederholung (10.12.): Nach deshalb kommt sofort das Verb, dann ich.",
          uebers: { en: "Put the words in the correct order. Start with \"Deshalb\" (therefore)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Zu Thanksgiving essen viele Familien einen ___.",
          optionen: ["Reifen", "Truthahn", "Strand"], richtig: 1,
          regel: "Wiederholung (27.11.): der Truthahn = the turkey.",
          uebers: { en: "Choose the correct word (\"turkey\")." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Erzähle 4 Sätze über ein Videospiel oder ein Auto: Wie sind die Geräusche? Was ist gut? Was ist kaputt oder schlecht?",
          hinweis: "Die Geräusche sind … / Ich mag … / Ich habe … gekauft. / Deshalb …",
          uebers: { en: "Say 4 sentences about a video game or a car. Record yourself and listen." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 4–5 Sätze: Was hast du verschenkt oder bekommen? Was hast du gekocht oder gegessen?",
          checkliste: [
            "Ich habe das Wort Geschenk benutzt.",
            "Ich habe zwei Sätze im Perfekt geschrieben (ich habe … gekauft / gekocht).",
            "Ich habe das Wort nur benutzt.",
            "Ich habe einen Satz mit deshalb geschrieben (deshalb + Verb)."
          ],
          muster: "Ich habe ein Geschenk für meinen Bruder gekauft. Sein Rucksack war kaputt, deshalb habe ich einen neuen Rucksack gekauft. Am Abend habe ich gekocht. Es gab Reis und Eier. Ich habe nur wenig gegessen, aber es war lecker.",
          uebers: { en: "Write 4–5 sentences: What presents did you give or get? What did you cook or eat?" }
        }
      ]
    }
  ]
};
