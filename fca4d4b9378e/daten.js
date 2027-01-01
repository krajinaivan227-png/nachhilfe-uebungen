window.HEFT = {
  vorname: "Daniel",
  niveau: "B1",
  modus: "ruhig",
  hilfe: "fr",
  stunden: [
    {
      id: "2026-09-28",
      titel: "Reflexive Verben und Wortschatz: Gefühle, Teilnahme",
      vokabeln: [
        { de: "sich interessieren (für)", en: "to be interested (in)", fr: "s'intéresser (à)", beispiel: "Ich interessiere mich für Geschichte." },
        { de: "sich freuen (auf/über)", en: "to be happy / to look forward to", fr: "se réjouir (de)", beispiel: "Ich freue mich auf das Wochenende." },
        { de: "sich schämen", en: "to be ashamed", fr: "avoir honte", beispiel: "Er schämt sich für den Fehler." },
        { de: "sich zurückhalten", en: "to hold back", fr: "se retenir", beispiel: "Bei der Diskussion hat er sich zurückgehalten." },
        { de: "vorsichtig", en: "careful", fr: "prudent", beispiel: "Fahr bitte vorsichtig!" },
        { de: "das Hindernis", en: "the obstacle", fr: "l'obstacle", beispiel: "Der Baum ist ein Hindernis auf dem Weg." },
        { de: "teilnehmen (an + Dativ)", en: "to take part (in)", fr: "participer (à)", beispiel: "Viele Leute nehmen an dem Fest teil." },
        { de: "die Abwechslung", en: "variety", fr: "la variété, le changement", beispiel: "Der Alltag braucht etwas Abwechslung." }
      ],
      aufgaben: []
    },
    {
      id: "2026-09-29",
      titel: "Wortschatz: Morgen, Essen, Dank",
      vokabeln: [
        { de: "aufwachen", en: "to wake up", fr: "se réveiller", beispiel: "Ich bin um sieben Uhr aufgewacht." },
        { de: "wecken", en: "to wake (someone) up", fr: "réveiller", beispiel: "Meine Mutter weckt mich jeden Morgen." },
        { de: "der Wecker", en: "the alarm clock", fr: "le réveil", beispiel: "Mein Wecker klingelt um sechs Uhr." },
        { de: "backen", en: "to bake", fr: "cuire au four", beispiel: "Er hat ein Brot gebacken." },
        { de: "füttern", en: "to feed (an animal)", fr: "nourrir", beispiel: "Ich füttere die Katze." },
        { de: "fressen", en: "to eat (animals)", fr: "manger (en parlant d'un animal)", beispiel: "Die Katze frisst Fisch." },
        { de: "erzählen", en: "to tell", fr: "raconter", beispiel: "Sie erzählt eine Geschichte." },
        { de: "der Buchstabe", en: "the letter (of the alphabet)", fr: "la lettre", beispiel: "Das Wort hat fünf Buchstaben." },
        { de: "sich bedanken (bei)", en: "to thank", fr: "remercier", beispiel: "Ich bedanke mich bei dir." },
        { de: "sich einsetzen (für)", en: "to stand up for", fr: "s'engager (pour)", beispiel: "Sie setzt sich für den Umweltschutz ein." }
      ],
      aufgaben: []
    },
    {
      id: "2026-10-01",
      titel: "aber / sondern, als (Rolle), Partizip II",
      vokabeln: [
        { de: "der Bezirk", en: "the district", fr: "l'arrondissement", beispiel: "Wien hat dreiundzwanzig Bezirke." },
        { de: "das Pferd", en: "the horse", fr: "le cheval", beispiel: "Das Pferd frisst Gras." },
        { de: "die Kutsche", en: "the carriage", fr: "la calèche", beispiel: "Zwei Pferde ziehen die Kutsche." },
        { de: "malen", en: "to paint", fr: "peindre", beispiel: "Sie hat ein Bild gemalt." },
        { de: "schmieren", en: "to spread", fr: "tartiner", beispiel: "Ich schmiere Butter auf das Brot." },
        { de: "zujubeln", en: "to cheer (for someone)", fr: "acclamer", beispiel: "Die Fans jubeln dem Team zu." },
        { de: "das Feld", en: "the field", fr: "le champ, le terrain", beispiel: "Das Pferd steht auf dem Feld." },
        { de: "die Kartoffel", en: "the potato", fr: "la pomme de terre", beispiel: "Ich koche heute Kartoffeln." },
        { de: "geduldig", en: "patient", fr: "patient", beispiel: "Die Lehrerin ist sehr geduldig." },
        { de: "ungeduldig", en: "impatient", fr: "impatient", beispiel: "Die Kinder sind ungeduldig." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Ich trinke keinen Kaffee, ___ Tee.",
          optionen: ["aber", "sondern"], richtig: 1,
          regel: "„sondern“ steht nach einer Verneinung (nicht/kein) und nennt die richtige Alternative: kein Kaffee, sondern Tee."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Er ist müde, ___ er geht trotzdem zum Training.",
          optionen: ["aber", "sondern"], richtig: 0,
          regel: "„aber“ nennt einen Gegensatz ohne Verneinung des ersten Teils: Er ist müde, aber er geht trotzdem."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich habe die Butter auf das Brot ___. (schmieren)",
          antworten: ["geschmiert"],
          regel: "Perfekt: haben + Partizip II. schmieren → geschmiert (regelmäßig: ge- + Stamm + -t)."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Meine Oma hat gestern ein Brot ___. (backen)",
          antworten: ["gebacken"],
          regel: "backen → gebacken (unregelmäßig, mit -en am Ende)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich interessiere mich ___ Geschichte.",
          optionen: ["für", "an", "auf"], richtig: 0,
          regel: "sich interessieren für + Akkusativ."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Du bist sehr geduldig ___ Schüler.",
          optionen: ["als", "wie", "so"], richtig: 0,
          regel: "„als“ nennt eine Rolle oder Funktion: als Schüler, als Lehrerin, als Kind (= en tant que)."
        },
        {
          typ: "zuordnen", stufe: 2,
          paare: [["der Wecker", "Das Gerät weckt dich am Morgen."], ["füttern", "Ein Tier bekommt Essen."], ["die Kutsche", "Pferde ziehen den Wagen."], ["geduldig", "Man kann gut warten."]],
          regel: "Das sind Erklärungen auf Deutsch. So kannst du neue Wörter auch selbst erklären."
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Er", "kauft", "kein", "Brot,", "sondern", "Kartoffeln"],
          loesung: "Er kauft kein Brot, sondern Kartoffeln",
          regel: "Vor „sondern“ steht immer ein Komma. Davor steht eine Verneinung (kein)."
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Ich", "glaube,", "dass", "du", "sehr", "geduldig", "bist"],
          loesung: "Ich glaube, dass du sehr geduldig bist",
          regel: "Nach „dass“ steht das Verb am Ende des Satzes."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Erzähle von deinem Morgen: Wann bist du aufgewacht? Hat dich ein Wecker geweckt? Was hast du gegessen? Sprich 5 Sätze im Perfekt. Nimm dich auf und höre dich an.",
          hinweis: "Zum Beispiel: Ich bin um ... aufgewacht. / Mein Wecker hat mich geweckt. / Ich habe ... gegessen."
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 5 Sätze mit „aber“ und „sondern“ über deine Gewohnheiten und Pläne.",
          checkliste: [
            "Ich habe mindestens zwei Sätze mit „aber“ geschrieben.",
            "Ich habe mindestens zwei Sätze mit „sondern“ geschrieben.",
            "Vor „aber“ und „sondern“ steht ein Komma.",
            "Vor „sondern“ steht eine Verneinung (nicht/kein)."
          ],
          muster: "Ich trinke keinen Kaffee, sondern Tee. Ich habe wenig Zeit, aber ich lerne jeden Tag Deutsch. Heute spiele ich nicht Fußball, sondern ich fahre Fahrrad. Ich bin müde, aber ich bin glücklich. Ich esse kein Fleisch, sondern nur Gemüse."
        }
      ]
    },
    {
      id: "2026-10-05",
      titel: "beibringen, versichern + Dativ, abhängen von",
      vokabeln: [
        { de: "die Spur", en: "the lane", fr: "la voie (de circulation)", beispiel: "In Österreich fährt man auf der rechten Spur." },
        { de: "jemandem etwas beibringen", en: "to teach sb sth", fr: "apprendre qc à qn", beispiel: "Ich habe dir etwas Neues beigebracht." },
        { de: "das Schlüsselbein", en: "the collarbone", fr: "la clavicule", beispiel: "Er hat sich das Schlüsselbein gebrochen." },
        { de: "der Bruch", en: "the fracture", fr: "la fracture", beispiel: "Der Bruch heilt in sechs Wochen." },
        { de: "entgegenkommend", en: "accommodating", fr: "arrangeant", beispiel: "Du bist sehr entgegenkommend." },
        { de: "die Fortsetzung", en: "the sequel, continuation", fr: "la suite", beispiel: "Es gibt eine Fortsetzung des Films." },
        { de: "jemandem etwas versichern", en: "to assure sb of sth", fr: "assurer qc à qn", beispiel: "Ich versichere dir, dass wir viele neue Wörter lernen." },
        { de: "die Vorlesung", en: "the lecture", fr: "le cours magistral", beispiel: "Die Vorlesung beginnt um acht Uhr." },
        { de: "zelten", en: "to camp", fr: "camper", beispiel: "Im Sommer zelten wir am See." },
        { de: "von etwas abhängen", en: "to depend on sth", fr: "dépendre de qc", beispiel: "Es hängt davon ab, was die anderen machen." }
      ],
      aufgaben: [
        {
          typ: "luecke", stufe: 1,
          text: "Ich habe dir etwas Neues ___. (beibringen)",
          antworten: ["beigebracht"],
          regel: "beibringen – brachte bei – hat beigebracht (trennbar: bei + gebracht)."
        },
        {
          typ: "mc", stufe: 1,
          frage: "In Österreich fährt man auf ___ rechten Spur.",
          optionen: ["der", "die", "dem"], richtig: 0,
          regel: "Wo? → auf + Dativ: die Spur → auf der Spur."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich versichere ___, dass wir viele neue Wörter lernen.",
          optionen: ["dir", "dich", "du"], richtig: 0,
          regel: "jemandem (Dativ) etwas versichern: ich versichere dir."
        },
        {
          typ: "mc", stufe: 1,
          frage: "An der Universität besucht man eine ___.",
          optionen: ["Vorlesung", "Unterricht"], richtig: 0,
          regel: "der Unterricht = Schule; die Vorlesung = Universität."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Es hängt ___ ab, was die anderen machen.",
          antworten: ["davon"],
          regel: "abhängen von → es hängt davon ab, ob/was ..."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Es gibt eine ___ des Videos. (fortsetzen → Nomen)",
          antworten: ["Fortsetzung"],
          regel: "fortsetzen → die Fortsetzung (+ Genitiv: des Videos)."
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Du", "musst", "dich", "heute", "entscheiden"],
          loesung: "Du musst dich heute entscheiden",
          regel: "Modalverb auf Position 2, Infinitiv am Ende; das Reflexivpronomen steht früh."
        },
        {
          typ: "zuordnen", stufe: 2,
          paare: [["das Schlüsselbein", "la clavicule"], ["der Bruch", "la fracture"], ["das Zelt", "la tente"], ["entgegenkommend", "arrangeant"]],
          regel: "Neue Wörter der Stunde."
        }
      ]
    },
    {
      id: "2026-10-08",
      titel: "sagen + Dativ, versuchen, staatlich und privat",
      vokabeln: [
        { de: "die U-Bahn", en: "the underground", fr: "le métro", beispiel: "Ich fahre mit der U-Bahn zur Uni." },
        { de: "das U-Boot", en: "the submarine", fr: "le sous-marin", beispiel: "Das U-Boot fährt unter Wasser." },
        { de: "versuchen", en: "to try", fr: "essayer", beispiel: "Ich versuche, heute früher zu kommen." },
        { de: "der Versuch", en: "the attempt", fr: "l'essai, la tentative", beispiel: "Es war ein guter Versuch." },
        { de: "das Erdbeben", en: "the earthquake", fr: "le tremblement de terre", beispiel: "In Japan gibt es oft Erdbeben." },
        { de: "beben", en: "to shake", fr: "trembler", beispiel: "Die Erde hat gebebt." },
        { de: "nicht abreißen", en: "not to stop", fr: "ne pas cesser", beispiel: "Das schlechte Wetter reißt nicht ab." },
        { de: "staatlich", en: "state, public", fr: "public, d'État", beispiel: "Die Universität ist staatlich." },
        { de: "privat", en: "private", fr: "privé", beispiel: "Die Schule ist privat." },
        { de: "bauen (hat gebaut)", en: "to build", fr: "construire", beispiel: "Die Engländer haben die Züge gebaut." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Ich sage ___, dass ich heute eine Anatomievorlesung hatte.",
          optionen: ["dir", "dich"], richtig: 0,
          regel: "jemandem (Dativ) etwas sagen: ich sage dir."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich ___, heute eine Stunde mit Ivan zu haben. (versuchen)",
          antworten: ["versuche"],
          regel: "versuchen + zu + Infinitiv: Ich versuche, ... zu haben."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Die Engländer haben die Züge in Frankreich ___. (bauen)",
          antworten: ["gebaut"],
          regel: "bauen – baute – hat gebaut (regelmäßig)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "„Das schlechte Wetter reißt nicht ab.“ Das bedeutet:",
          optionen: ["Das schlechte Wetter hört nicht auf.", "Das Wetter wird besser.", "Das Wetter zerstört die Häuser."], richtig: 0,
          regel: "nicht abreißen = nicht aufhören (ne pas cesser)."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Das Gegenteil von staatlich ist ___.",
          optionen: ["privat", "unterirdisch", "blöd"], richtig: 0,
          regel: "staatlich (public) ↔ privat (privé)."
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["die U-Bahn", "le métro"], ["das U-Boot", "le sous-marin"], ["das Erdbeben", "le tremblement de terre"], ["der Versuch", "l'essai"]],
          regel: "U-Bahn = Untergrundbahn, U-Boot = Unterseeboot."
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "finde", "nicht,", "dass", "Histologie", "blöd", "ist"],
          loesung: "Ich finde nicht, dass Histologie blöd ist",
          regel: "Im dass-Satz steht das Verb am Ende."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Erzähle von einer Vorlesung an der Uni: Was war interessant, was war schwierig? Sprich etwa eine Minute. Nimm dich auf und höre dich an.",
          hinweis: "Ich finde, dass ... / Ich versuche, ... zu ... / Es hängt davon ab, ..."
        }
      ]
    },
    {
      id: "2026-10-27",
      titel: "auf etwas stoßen, Passiv, bezüglich + Genitiv",
      vokabeln: [
        { de: "auf etwas stoßen (ist gestoßen)", en: "to come across sth", fr: "tomber sur qc", beispiel: "Wir sind auf ein neues Wort gestoßen." },
        { de: "einen Verband anlegen", en: "to apply a bandage", fr: "mettre un bandage", beispiel: "Die Ärztin legt einen Verband an." },
        { de: "der Streik", en: "the strike", fr: "la grève", beispiel: "Nächsten Donnerstag gibt es einen Streik." },
        { de: "die Gewerkschaft", en: "the trade union", fr: "le syndicat", beispiel: "Die Gewerkschaft organisiert den Streik." },
        { de: "das Gerücht", en: "the rumour", fr: "la rumeur", beispiel: "Es gibt viele Gerüchte." },
        { de: "das Gericht", en: "the court; the dish", fr: "le tribunal ; le plat", beispiel: "Das Gericht hat ihn verurteilt." },
        { de: "fliehen (ist geflohen)", en: "to flee", fr: "s'enfuir", beispiel: "Die Touristen sind aus der Stadt geflohen." },
        { de: "der Gegensatz", en: "the contrast, the opposite", fr: "le contraire", beispiel: "Sie haben gegensätzliche Meinungen." },
        { de: "bezüglich (+ Genitiv)", en: "regarding", fr: "concernant, quant à", beispiel: "Wir haben Fragen bezüglich der Prüfung." },
        { de: "die Gewalt", en: "violence", fr: "la violence", beispiel: "Gewalt ist keine Lösung." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Wir sind auf ein neues Wort ___.",
          optionen: ["gestoßen", "gestoßt", "stoßen"], richtig: 0,
          regel: "auf etwas stoßen – stieß – ist gestoßen."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Die Touristen ___ aus Paris geflohen.",
          optionen: ["sind", "haben"], richtig: 0,
          regel: "fliehen = Bewegung → Perfekt mit sein."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich ___ auf den Bus. (warten)",
          antworten: ["warte"],
          regel: "warten auf + Akkusativ: ich warte, du wartest, er wartet."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Es gibt viele ___ über den Streik.",
          optionen: ["Gerüchte", "Gerichte"], richtig: 0,
          regel: "das Gerücht = la rumeur; das Gericht = le tribunal / le plat."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Der Angeklagte ___ vom Gericht verurteilt. (Passiv Präteritum)",
          antworten: ["wurde"],
          regel: "Passiv Präteritum: wurde + Partizip II."
        },
        {
          typ: "luecke", stufe: 3,
          text: "Der Angeklagte ist vom Gericht verurteilt ___. (Passiv Perfekt)",
          antworten: ["worden"],
          regel: "Passiv Perfekt: ist + Partizip II + worden (nicht: geworden)."
        },
        {
          typ: "mc", stufe: 3,
          frage: "Sie haben gegensätzliche Meinungen bezüglich ___ Atomenergie.",
          optionen: ["der", "die", "dem"], richtig: 0,
          regel: "bezüglich + Genitiv: die Atomenergie → der Atomenergie."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Die Ärztin legt einen Verband ___.",
          antworten: ["an"],
          regel: "anlegen ist trennbar: Sie legt einen Verband an."
        },
        {
          typ: "zuordnen", stufe: 2,
          paare: [["der Streik", "la grève"], ["die Gewerkschaft", "le syndicat"], ["die Wahl", "l'élection"], ["der Arbeiter", "l'ouvrier"]],
          regel: "Wortschatz Politik und Arbeit."
        }
      ]
    },
    {
      id: "2026-10-29",
      titel: "Feiertage, gefallen oder auffallen, namens",
      vokabeln: [
        { de: "Allerheiligen", en: "All Saints' Day", fr: "la Toussaint", beispiel: "An Allerheiligen haben viele Menschen frei." },
        { de: "Allerseelen", en: "All Souls' Day", fr: "le jour des morts", beispiel: "An Allerseelen gehen viele auf den Friedhof." },
        { de: "der Friedhof", en: "the cemetery", fr: "le cimetière", beispiel: "Der Friedhof ist sehr alt." },
        { de: "wahr", en: "true", fr: "vrai", beispiel: "Ist das wirklich wahr?" },
        { de: "die Wahrheit", en: "the truth", fr: "la vérité", beispiel: "Sag mir die Wahrheit." },
        { de: "auffallen", en: "to notice, to stand out", fr: "remarquer, être remarqué", beispiel: "Dein blauer Pullover fällt mir auf." },
        { de: "gefallen", en: "to please, to like", fr: "plaire", beispiel: "Dein blauer Pullover gefällt mir." },
        { de: "schwach", en: "weak", fr: "faible", beispiel: "Nach der Krankheit war ich schwach." },
        { de: "namens", en: "named", fr: "nommé, du nom de", beispiel: "Ich kenne ein Gericht namens Bolognese." },
        { de: "berufstätig", en: "working, employed", fr: "qui travaille", beispiel: "Meine Eltern sind beide berufstätig." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "___ Allerheiligen gehen viele Menschen auf den Friedhof.",
          optionen: ["An", "Im", "Um"], richtig: 0,
          regel: "an + Feiertag: an Allerheiligen, an Weihnachten, an Ostern."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Christi Himmelfahrt ist 40 Tage nach ___.",
          antworten: ["Ostern"],
          regel: "Christi Himmelfahrt = 40 Tage nach Ostern."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich mag deinen Pullover. Welcher Satz passt?",
          optionen: ["Dein Pullover gefällt mir.", "Dein Pullover fällt mir auf.", "Dein Pullover fällt mir."], richtig: 0,
          regel: "gefallen = plaire."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich habe deinen Pullover bemerkt. Welcher Satz passt?",
          optionen: ["Dein Pullover fällt mir auf.", "Dein Pullover gefällt mir.", "Dein Pullover fällt mir."], richtig: 0,
          regel: "auffallen = bemerkt werden (trennbar): Er fällt mir auf."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Das ist nicht falsch, das ist ___.",
          antworten: ["wahr"],
          regel: "wahr (vrai) ≠ war (Präteritum von sein)."
        },
        {
          typ: "luecke", stufe: 2,
          text: "schwach → die ___",
          antworten: ["Schwäche"],
          regel: "schwach → die Schwäche (mit Umlaut)."
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ivan", "isst", "oft", "ein", "Gericht", "namens", "Bolognese"],
          loesung: "Ivan isst oft ein Gericht namens Bolognese",
          regel: "namens = mit dem Namen; steht direkt vor dem Namen."
        },
        {
          typ: "zuordnen", stufe: 2,
          paare: [["Allerheiligen", "la Toussaint"], ["der Friedhof", "le cimetière"], ["die Wahrheit", "la vérité"], ["die Gewalt", "la violence"]],
          regel: "Neue Wörter der Stunde."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Kannst du ___ das Schwimmen beibringen?",
          optionen: ["mir", "mich", "ich"],
          richtig: 0,
          regel: "Wiederholung (05.10.): jemandem (Dativ) etwas beibringen: Kannst du mir … beibringen?"
        },
        {
          typ: "luecke", stufe: 2,
          text: "Es hängt ___ ab, ob es morgen regnet.",
          antworten: ["davon"],
          regel: "Wiederholung (05.10.): abhängen von → Es hängt davon ab, ob …"
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich versuche, jeden Tag Sport ___ machen.",
          antworten: ["zu"],
          regel: "Wiederholung (08.10.): versuchen + zu + Infinitiv."
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["das Gerücht", "la rumeur"], ["das Gericht", "le tribunal / le plat"], ["die Gewerkschaft", "le syndicat"], ["staatlich", "public"]],
          regel: "Wiederholung (08.10., 27.10.): Ähnliche Wörter nicht verwechseln: Gerücht ≠ Gericht."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Das Haus ___ 1990 gebaut.",
          optionen: ["wurde", "ist geworden", "hat"],
          richtig: 0,
          regel: "Wiederholung (27.10.): Passiv Präteritum = wurde + Partizip II."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die Familie ___ vor dem Krieg geflohen.",
          optionen: ["ist", "hat", "wird"],
          richtig: 0,
          regel: "Wiederholung (27.10.): fliehen = Bewegung → Perfekt mit sein."
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 5 Sätze über einen Feiertag in Frankreich: Was machen die Leute an diesem Tag?",
          checkliste: [
            "Ich habe an + Feiertag benutzt (an Allerheiligen …).",
            "Ich habe mindestens einen Nebensatz mit dem Verb am Ende geschrieben.",
            "Ich habe mindestens zwei neue Wörter benutzt.",
            "Das Verb im Hauptsatz steht auf Position 2."
          ],
          muster: "An Allerheiligen haben in Frankreich viele Menschen frei. Viele Familien fahren zu ihren Verwandten. An Allerseelen gehen manche auf den Friedhof, weil sie an die Verstorbenen denken. Sie bringen Blumen mit. Am Abend essen sie oft zusammen."
        }
      ]
    },
    {
      id: "2026-11-02",
      titel: "Bargeld und Trinkgeld, verbreiten, Länder und Einwohner",
      vokabeln: [
        { de: "das Bargeld", en: "cash", fr: "l'argent liquide, les espèces", beispiel: "Ich zahle lieber mit Bargeld." },
        { de: "bar zahlen", en: "to pay cash", fr: "payer en espèces", beispiel: "Kann ich hier bar zahlen?" },
        { de: "das Trinkgeld", en: "the tip", fr: "le pourboire", beispiel: "Wie viel Trinkgeld gibt man im Restaurant?" },
        { de: "üblich", en: "usual, customary", fr: "habituel, d'usage", beispiel: "Zehn Prozent Trinkgeld sind hier üblich." },
        { de: "die Milz", en: "the spleen", fr: "la rate", beispiel: "Die Milz liegt links im Bauch." },
        { de: "die Leber", en: "the liver", fr: "le foie", beispiel: "Zu viel Alkohol ist schlecht für die Leber." },
        { de: "(sich) verbreiten", en: "to spread", fr: "(se) répandre, (se) propager", beispiel: "Das Virus hat sich schnell verbreitet." },
        { de: "der Geruch", en: "the smell", fr: "l'odeur", beispiel: "Der Geruch von Kaffee ist angenehm." },
        { de: "gewalttätig", en: "violent", fr: "violent", beispiel: "Der Film ist sehr gewalttätig." },
        { de: "der Albtraum (auch: Alptraum)", en: "the nightmare", fr: "le cauchemar", beispiel: "Letzte Nacht hatte ich einen Albtraum." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Ich zahle lieber ___, weil ich das Geld gern in der Hand habe.",
          optionen: ["bar", "Trinkgeld", "Karte"], richtig: 0,
          regel: "bar zahlen = mit Bargeld zahlen. Aber: mit Karte zahlen."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Im Restaurant gibt man oft ungefähr zehn Prozent ___.",
          antworten: ["Trinkgeld"],
          regel: "das Trinkgeld = le pourboire. Man gibt Trinkgeld."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wie viel Trinkgeld ist in Frankreich ___?",
          optionen: ["üblich", "gewöhnt", "gebraucht"], richtig: 0,
          regel: "üblich = so macht man es normalerweise (habituel)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Das Coronavirus hat sich 2020 sehr schnell ___.",
          optionen: ["verbreitet", "verbreitert", "verbreiten"], richtig: 0,
          regel: "sich verbreiten = se propager (ein Virus, ein Gerücht, eine Nachricht). verbreitern = breiter machen."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die Lehrerin ___ die Tests an die Schüler.",
          optionen: ["verteilt", "verbreitet", "verbreitert"], richtig: 0,
          regel: "verteilen (oder austeilen) = distribuer. verbreiten = répandre: ein Gerücht verbreiten."
        },
        {
          typ: "luecke", stufe: 2,
          text: "verbreiten → die ___",
          antworten: ["Verbreitung"],
          regel: "Verb → Nomen mit -ung (immer feminin): verbreiten → die Verbreitung."
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["Russland", "die Russen"], ["Frankreich", "die Franzosen"], ["Kroatien", "die Kroaten"], ["Österreich", "die Österreicher"]],
          regel: "Land → die Menschen aus dem Land (Plural)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "riechen → das Nomen heißt ___",
          optionen: ["der Geruch", "die Riechung", "der Riech"], richtig: 0,
          regel: "riechen → der Geruch (l'odeur), wie: fliegen → der Flug."
        },
        {
          typ: "mc", stufe: 3,
          frage: "Man sagt, dass der Chef bald geht. Aber das ist nur ein ___.",
          optionen: ["Gerücht", "Gericht", "Geruch"], richtig: 0,
          regel: "das Gerücht = la rumeur, das Gericht = le tribunal / le plat, der Geruch = l'odeur."
        },
        {
          typ: "luecke", stufe: 2,
          text: "die Gewalt + tätig: Ein Mensch, der Gewalt anwendet, ist ___.",
          antworten: ["gewalttätig"],
          regel: "die Gewalt → gewalttätig (violent). Genauso: der Beruf → berufstätig."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich träume oft ___ meinem nächsten Urlaub.",
          optionen: ["von", "über", "an"], richtig: 0,
          regel: "träumen von + Dativ: Ich träume von meinem Urlaub."
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Letzte", "Nacht", "hatte", "ich", "einen", "schlimmen", "Albtraum"],
          loesung: "Letzte Nacht hatte ich einen schlimmen Albtraum",
          regel: "Zeit am Anfang → Verb auf Position 2, dann das Subjekt."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Der rote Mantel fällt mir sofort ___.",
          antworten: ["auf"],
          regel: "Wiederholung (29.10.): auffallen ist trennbar: Er fällt mir auf."
        },
        {
          typ: "mc", stufe: 1,
          frage: "___ Weihnachten essen wir mit der ganzen Familie.",
          optionen: ["An", "Im", "Um"], richtig: 0,
          regel: "Wiederholung (29.10.): an + Feiertag: an Weihnachten, an Allerheiligen."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Die Brücke ist 1990 gebaut ___. (Passiv Perfekt)",
          antworten: ["worden"],
          regel: "Wiederholung (27.10.): Passiv Perfekt: ist + Partizip II + worden."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wir haben Fragen bezüglich ___ Hausübung.",
          optionen: ["der", "die", "dem"], richtig: 0,
          regel: "Wiederholung (27.10.): bezüglich + Genitiv: die Hausübung → der Hausübung."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Beim Lesen sind wir auf ein interessantes Thema ___.",
          optionen: ["gestoßen", "gestoßt", "gestanden"], richtig: 0,
          regel: "Wiederholung (27.10.): auf etwas stoßen – ist gestoßen."
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 5 Sätze: Zahlst du lieber bar oder mit Karte? Und was denkst du über Trinkgeld?",
          checkliste: [
            "Ich habe „lieber“ und „weil“ benutzt (Verb am Ende).",
            "Ich habe mindestens drei neue Wörter benutzt (Bargeld, Trinkgeld, üblich …).",
            "Das Verb im Hauptsatz steht auf Position 2.",
            "Ich habe meine Meinung mit „Ich finde, dass …“ gesagt."
          ],
          muster: "Ich zahle lieber mit Karte, weil es schneller geht. Auf dem Markt zahle ich aber meistens bar. In vielen Restaurants ist Trinkgeld üblich. Oft gibt man ungefähr zehn Prozent. Ich finde, dass Trinkgeld eine nette Geste ist."
        }
      ]
    },
    {
      id: "2026-11-05",
      titel: "austeilen, riechen nach, zögern, Fußball",
      vokabeln: [
        { de: "austeilen", en: "to hand out", fr: "distribuer", beispiel: "Der Lehrer teilt die Übungen aus." },
        { de: "der Betrag", en: "the amount", fr: "le montant", beispiel: "Das Trinkgeld ist ungefähr zehn Prozent vom Betrag." },
        { de: "zögern", en: "to hesitate", fr: "hésiter", beispiel: "Er hat nicht gezögert und sofort geantwortet." },
        { de: "riechen nach (+ Dativ)", en: "to smell of", fr: "sentir (qc)", beispiel: "Hier riecht es nach frischem Kaffee." },
        { de: "der Geruchssinn", en: "the sense of smell", fr: "l'odorat", beispiel: "Hunde haben einen sehr guten Geruchssinn." },
        { de: "die Verpflichtung", en: "the obligation", fr: "l'obligation", beispiel: "Das ist keine Verpflichtung, nur ein Angebot." },
        { de: "der Schiedsrichter", en: "the referee", fr: "l'arbitre", beispiel: "Der Schiedsrichter pfeift ein Foul." },
        { de: "der Stürmer", en: "the striker", fr: "l'attaquant", beispiel: "Der Stürmer hat zwei Tore geschossen." },
        { de: "mitbestimmen", en: "to have a say", fr: "avoir son mot à dire", beispiel: "In der Stunde darf ich mitbestimmen, was wir machen." },
        { de: "Ich glaub, mein Schwein pfeift!", en: "I can't believe it!", fr: "Je n'y crois pas !", beispiel: "Du hast im Lotto gewonnen? Ich glaub, mein Schwein pfeift!" }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Der Lehrer teilt die Prüfungen ___.",
          optionen: ["aus", "an", "ab"], richtig: 0,
          regel: "austeilen ist trennbar: Er teilt … aus. Synonym: verteilen."
        },
        {
          typ: "zuordnen", stufe: 2,
          paare: [["austeilen", "Jeder Schüler bekommt ein Blatt."], ["verbreiten", "Eine Nachricht geht schnell von Person zu Person."], ["mitbestimmen", "Man darf bei einer Entscheidung mitreden."], ["zögern", "Man wartet kurz, weil man unsicher ist."]],
          regel: "austeilen/verteilen = distribuer, verbreiten = répandre."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Sie hat kurz ___, dann hat sie Ja gesagt. (zögern)",
          antworten: ["gezögert"],
          regel: "zögern → hat gezögert (regelmäßig)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "In der Bäckerei riecht es ___ frischem Brot.",
          optionen: ["nach", "von", "wie"], richtig: 0,
          regel: "riechen nach + Dativ: Es riecht nach Kaffee / nach frischem Brot."
        },
        {
          typ: "luecke", stufe: 2,
          text: "riechen – roch – hat ___",
          antworten: ["gerochen"],
          regel: "riechen ist unregelmäßig: roch, hat gerochen."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die Milz liegt auf der linken Seite ___ Bauches.",
          optionen: ["des", "dem", "der"], richtig: 0,
          regel: "Genitiv maskulin: der Bauch → des Bauches. „die Seite des Bauches“ = le côté du ventre."
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["der Stürmer", "schießt die meisten Tore"], ["der Verteidiger", "hilft vor dem eigenen Tor"], ["der Schiedsrichter", "pfeift bei einem Foul"], ["der Mittelfeldspieler", "spielt in der Mitte des Feldes"]],
          regel: "Fußball-Wortschatz: Wer macht was?"
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich fühle mich schlecht, weil ich kein Trinkgeld ___ habe.",
          optionen: ["gegeben", "geben", "gegebt"], richtig: 0,
          regel: "Perfekt im weil-Satz: Partizip II + haben am Ende. geben → gegeben."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Das Trinkgeld ist ungefähr zehn Prozent vom ___.",
          antworten: ["Betrag"],
          regel: "der Betrag = le montant (die Summe)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "üblich → das Adverb heißt ___",
          optionen: ["üblicherweise", "üblichweise", "üblicherlich"], richtig: 0,
          regel: "Adjektiv + -erweise: üblicherweise, normalerweise, glücklicherweise."
        },
        {
          typ: "mc", stufe: 3,
          frage: "Für Ärzte ist das Berufsgeheimnis eine wichtige ___.",
          optionen: ["Verpflichtung", "Verpflegung", "Vermutung"], richtig: 0,
          regel: "die Verpflichtung = l'obligation (verpflichten). die Verpflegung = la nourriture, die Vermutung = la supposition."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Kann ich hier ___ zahlen?",
          optionen: ["bar", "Bargeld", "Trinkgeld"], richtig: 0,
          regel: "Wiederholung (02.11.): bar zahlen = mit Bargeld zahlen."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Italien → die ___ (Plural)",
          antworten: ["Italiener"],
          regel: "Wiederholung (02.11.): Land → Einwohner: Italien → die Italiener, Österreich → die Österreicher."
        },
        {
          typ: "mc", stufe: 1,
          frage: "___ Ostern besuchen wir meine Großeltern.",
          optionen: ["An", "Im", "Um"], richtig: 0,
          regel: "Wiederholung (29.10.): an + Feiertag: an Ostern, an Weihnachten."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Das Haus ___ 1900 gebaut. (Passiv, Präteritum)",
          antworten: ["wurde"],
          regel: "Wiederholung (27.10.): Passiv Präteritum: wurde + Partizip II."
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Hast du einmal lange gezögert? Beschreibe in 5 Sätzen eine Situation, in der du unsicher warst.",
          checkliste: [
            "Ich habe das Perfekt benutzt (ich habe gezögert …).",
            "Ich habe einen weil-Satz geschrieben (Verb am Ende).",
            "Ich habe mindestens drei neue Wörter benutzt (zögern, mitbestimmen, Verpflichtung …).",
            "Das Verb im Hauptsatz steht auf Position 2."
          ],
          muster: "Letztes Jahr musste ich eine Universität wählen. Ich habe lange gezögert, weil beide Städte schön waren. Meine Eltern durften mitbestimmen, aber es war keine Verpflichtung. Am Ende habe ich die kleinere Stadt gewählt. Heute bin ich sehr zufrieden."
        }
      ]
    },
    {
      id: "2026-11-06",
      titel: "Redewendungen, abtasten, wegen + Genitiv",
      vokabeln: [
        { de: "Das ist mir Wurst.", en: "I don't care.", fr: "Ça m'est égal.", beispiel: "Pizza oder Pasta? Das ist mir Wurst. (österreichisch: Wurscht)" },
        { de: "berufstätig", en: "employed, working", fr: "qui travaille, actif", beispiel: "Bist du Student oder schon berufstätig?" },
        { de: "abtasten", en: "to palpate, to feel", fr: "palper", beispiel: "Die Ärztin tastet den Bauch ab." },
        { de: "die Brutalität", en: "the brutality", fr: "la brutalité", beispiel: "Die Brutalität im Film hat mich schockiert." },
        { de: "Wenn ich ehrlich bin, …", en: "To be honest, …", fr: "Pour être honnête, …", beispiel: "Wenn ich ehrlich bin, trinke ich zu viel Kaffee." },
        { de: "wegen (+ Genitiv)", en: "because of", fr: "à cause de", beispiel: "Wegen des Stresses schlafe ich schlecht." },
        { de: "die Schale", en: "the bowl (Austria also: the cup)", fr: "le bol (en Autriche aussi : la tasse)", beispiel: "Zum Frühstück esse ich eine Schale Müsli." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "„Das ist mir Wurst“ bedeutet: ___",
          optionen: ["Das ist mir egal.", "Ich habe Hunger.", "Das schmeckt mir."], richtig: 0,
          regel: "Das ist mir Wurst (österreichisch: Wurscht) = Das ist mir egal."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wenn ich ehrlich bin, ___ zu viel Kaffee.",
          optionen: ["trinke ich", "ich trinke", "trinken ich"], richtig: 0,
          regel: "Der wenn-Satz steht auf Position 1, danach kommt sofort das Verb, dann das Subjekt."
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Wenn", "ich", "ehrlich", "bin,", "bin", "ich", "oft", "müde"],
          loesung: "Wenn ich ehrlich bin, bin ich oft müde",
          regel: "Nebensatz zuerst (Verb am Ende), dann Hauptsatz mit Verb zuerst."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich trinke mehr Kaffee wegen ___ Stresses.",
          optionen: ["des", "dem", "den"], richtig: 0,
          regel: "wegen + Genitiv: der Stress → wegen des Stresses. Gesprochen hört man oft auch den Dativ."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Die Ärztin tastet den Bauch ___. (abtasten)",
          antworten: ["ab"],
          regel: "abtasten ist trennbar: Sie tastet den Bauch ab."
        },
        {
          typ: "luecke", stufe: 2,
          text: "brutal → die ___",
          antworten: ["Brutalität"],
          regel: "Adjektiv auf -al → Nomen auf -ität, immer feminin: brutal → die Brutalität, normal → die Normalität."
        },
        {
          typ: "zuordnen", stufe: 2,
          paare: [["das Gerücht", "la rumeur"], ["der Geruch", "l'odeur"], ["das Gericht", "le tribunal / le plat"], ["die Gewalt", "la violence"]],
          regel: "Achtung, ähnliche Wörter: Gerücht – Geruch – Gericht."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Bist du Student oder schon ___?",
          optionen: ["berufstätig", "berühmt", "beruhigt"], richtig: 0,
          regel: "berufstätig = man hat einen Beruf und arbeitet."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Zum Frühstück esse ich eine ___ Müsli.",
          optionen: ["Schale", "Flasche", "Dose"], richtig: 0,
          regel: "die Schale = le bol. In Österreich sagt man auch „eine Schale Kaffee“ (= eine Tasse)."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Dein neuer Pullover ___ mir sofort auf.",
          optionen: ["fällt", "gefällt", "fallt"], richtig: 0,
          regel: "Wiederholung (29.10.): auffallen (trennbar) = remarquer. gefallen = plaire."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Der ___ pfeift das Spiel ab.",
          optionen: ["Schiedsrichter", "Stürmer", "Verteidiger"], richtig: 0,
          regel: "Wiederholung (05.11.): der Schiedsrichter = l'arbitre."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich habe eine Frage bezüglich ___ Termins.",
          optionen: ["des", "dem", "den"], richtig: 0,
          regel: "Wiederholung (27.10.): bezüglich + Genitiv: der Termin → des Termins."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich träume oft ___ einer Reise nach Japan.",
          optionen: ["von", "über", "an"], richtig: 0,
          regel: "Wiederholung (02.11.): träumen von + Dativ."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Was ist dir Wurst und was ist dir wichtig? Sprich 4–5 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Mode ist mir Wurst. / Wenn ich ehrlich bin, … / Wichtig ist mir … , weil …"
        }
      ]
    },
    {
      id: "2026-11-09",
      titel: "roh, sich räuspern, selbstständig, abpfeifen",
      vokabeln: [
        { de: "sich räuspern", en: "to clear one's throat", fr: "se racler la gorge", beispiel: "Vor seiner Rede räuspert er sich kurz." },
        { de: "roh", en: "raw", fr: "cru", beispiel: "Rohes Fleisch esse ich nicht." },
        { de: "die Jakobsmuschel, -n", en: "the scallop", fr: "la coquille Saint-Jacques", beispiel: "Im Restaurant habe ich Jakobsmuscheln gegessen." },
        { de: "die Muschel, -n", en: "the mussel, the shell", fr: "la moule, le coquillage", beispiel: "In Belgien isst man gern Muscheln mit Pommes." },
        { de: "ausschalten", en: "to switch off", fr: "éteindre", beispiel: "Kannst du bitte dein Mikrofon ausschalten?" },
        { de: "selbstständig", en: "self-employed, independent", fr: "indépendant, à son compte", beispiel: "Viele Ärzte sind selbstständig und haben eine eigene Praxis." },
        { de: "die Selbstständigkeit", en: "independence, self-employment", fr: "l'indépendance", beispiel: "Die Selbstständigkeit ist ihm sehr wichtig." },
        { de: "anpfeifen / abpfeifen", en: "to blow the whistle to start / to end (a match)", fr: "siffler le début / la fin (du match)", beispiel: "Der Schiedsrichter pfeift das Spiel um 20 Uhr an." },
        { de: "fit sein", en: "to be fit, to feel good", fr: "être en forme", beispiel: "Heute bin ich fit, ich habe gut geschlafen." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Vor seiner Rede ___ er sich kurz.",
          optionen: ["räuspert", "räuspern", "geräuspert"], richtig: 0,
          regel: "sich räuspern ist reflexiv: ich räuspere mich, du räusperst dich, er räuspert sich."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich esse den ___ Fisch nicht gern.",
          optionen: ["rohen", "rohe", "roher"], richtig: 0,
          regel: "Nach „den“ (Akkusativ maskulin) endet das Adjektiv auf -en: den rohen Fisch."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Gestern habe ich ___ Jakobsmuscheln gegessen.",
          optionen: ["rohe", "rohen", "rohes"], richtig: 0,
          regel: "Plural ohne Artikel, Akkusativ: Das Adjektiv endet auf -e: rohe Muscheln, frische Äpfel."
        },
        {
          typ: "luecke", stufe: 3,
          text: "Sushi isst man mit ___ Fisch. (roh)",
          antworten: ["rohem"],
          regel: "mit + Dativ, ohne Artikel, maskulin: Das Adjektiv zeigt den Fall: mit rohem Fisch (wie „mit dem“)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Am 11. November erinnert man in Frankreich an das Ende ___ Ersten Weltkriegs.",
          optionen: ["des", "dem", "der"], richtig: 0,
          regel: "das Ende + Genitiv: der Krieg → das Ende des Krieges / des Kriegs."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Es ist Winter und du frierst. Was sagt man auf Deutsch?",
          optionen: ["Mir ist kalt.", "Ich bin kalt.", "Ich habe kalt."], richtig: 0,
          regel: "Mir ist kalt = j'ai froid (Dativ). „Ich bin kalt“ heißt: Ich bin ein kalter, unfreundlicher Mensch."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich ___ den Computer jetzt aus. (ausschalten)",
          antworten: ["schalte"],
          regel: "ausschalten ist trennbar: Ich schalte den Computer aus. Gegenteil: einschalten."
        },
        {
          typ: "luecke", stufe: 2,
          text: "selbstständig → die ___",
          antworten: ["Selbstständigkeit"],
          regel: "Adjektiv auf -ig → Nomen auf -keit, immer feminin: selbstständig → die Selbstständigkeit, möglich → die Möglichkeit."
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["glücklich", "unglücklich"], ["selbstständig", "unselbstständig"], ["einschalten", "ausschalten"], ["anpfeifen", "abpfeifen"]],
          regel: "Gegenteile: un- vor dem Adjektiv macht das Gegenteil; bei Verben wechselt oft die Vorsilbe (ein/aus, an/ab)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Der Schiedsrichter hat das Spiel in der 90. Minute ___.",
          optionen: ["abgepfiffen", "abgepfeift", "abpfiffen"], richtig: 0,
          regel: "pfeifen ist unregelmäßig: pfiff, hat gepfiffen → abpfeifen: hat abgepfiffen."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Pizza oder Pasta? Das ist mir ___.",
          optionen: ["Wurst", "Brot", "Käse"], richtig: 0,
          regel: "Wiederholung (06.11.): Das ist mir Wurst (Wurscht) = Das ist mir egal."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich schlafe schlecht wegen ___ Lärms.",
          optionen: ["des", "dem", "den"], richtig: 0,
          regel: "Wiederholung (06.11.): wegen + Genitiv: der Lärm → wegen des Lärms."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Der Lehrer teilt die Übungen ___. (austeilen)",
          antworten: ["aus"],
          regel: "Wiederholung (05.11.): austeilen = verteilen, trennbar: Er teilt die Übungen aus."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Das Virus hat sich sehr schnell ___.",
          optionen: ["verbreitet", "geverbreitet", "verbreit"], richtig: 0,
          regel: "Wiederholung (02.11.): sich verbreiten → hat sich verbreitet. Verben mit ver- bekommen kein ge-."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Frankreich → die ___ (Plural)",
          antworten: ["Franzosen"],
          regel: "Wiederholung (02.11.): Frankreich → die Franzosen, Russland → die Russen, Kroatien → die Kroaten."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Was isst du gern roh, was nur gekocht? Erzähle von einem Essen aus Frankreich. Sprich 4–5 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Ich esse gern rohe … / Den rohen … mag ich nicht, weil … / Wenn ich ehrlich bin, …"
        }
      ]
    },
    {
      id: "2026-11-11",
      titel: "mündlich/schriftlich, streichen, Eroberung, Einmarsch",
      vokabeln: [
        { de: "mündlich / schriftlich", en: "oral / written", fr: "oral / écrit", beispiel: "Morgen habe ich eine mündliche Prüfung." },
        { de: "der Streik, -s", en: "the strike", fr: "la grève", beispiel: "Wegen des Streiks fahren heute keine Züge." },
        { de: "der Schiedsrichter, -", en: "the referee", fr: "l'arbitre", beispiel: "Der Schiedsrichter pfeift das Spiel an." },
        { de: "der Richter, -", en: "the judge", fr: "le juge", beispiel: "Der Richter hat lange überlegt." },
        { de: "entscheiden (entschied, hat entschieden)", en: "to decide", fr: "décider", beispiel: "Ich habe mich für Medizin entschieden." },
        { de: "streichen (strich, hat gestrichen)", en: "to spread; to paint", fr: "étaler, tartiner; peindre", beispiel: "Ich streiche Butter auf das Brot." },
        { de: "der Weltkrieg, -e", en: "the world war", fr: "la guerre mondiale", beispiel: "Der Zweite Weltkrieg endete 1945." },
        { de: "erobern / die Eroberung", en: "to conquer / the conquest", fr: "conquérir / la conquête", beispiel: "Die Römer haben Gallien erobert." },
        { de: "einmarschieren / der Einmarsch", en: "to invade / the invasion", fr: "envahir / l'invasion", beispiel: "1939 marschierte die deutsche Armee in Polen ein." },
        { de: "sich schämen", en: "to be ashamed", fr: "avoir honte", beispiel: "Ich schäme mich für meinen Fehler." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 2,
          frage: "Du hast einen ___ Test und keinen schriftlichen Test.",
          optionen: ["mündlichen", "mündliche", "mündlicher"], richtig: 0,
          regel: "der Test, Akkusativ nach ein/kein: Das Adjektiv endet auf -en: einen mündlichen Test, keinen schriftlichen Test."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Morgen habe ich eine ___ Prüfung. (schriftlich)",
          antworten: ["schriftliche"],
          regel: "die Prüfung, Akkusativ nach eine: Das Adjektiv endet auf -e: eine schriftliche Prüfung."
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["der Schiedsrichter", "l'arbitre"], ["der Richter", "le juge"], ["der Streik", "la grève"], ["die Eroberung", "la conquête"]],
          regel: "Der Schiedsrichter entscheidet im Spiel, der Richter entscheidet vor Gericht."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Der Schiedsrichter hat ___: Es war kein Tor.",
          optionen: ["entschieden", "geentscheidet", "entscheidet"], richtig: 0,
          regel: "entscheiden ist unregelmäßig: entschied, hat entschieden. Verben mit ent- bekommen kein ge-."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich ___ Butter auf das Brot. (streichen)",
          antworten: ["streiche"],
          regel: "streichen: ich streiche, du streichst, er streicht."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich habe Butter auf das Brot ___.",
          optionen: ["gestrichen", "gestreicht", "gestrichtet"], richtig: 0,
          regel: "streichen ist unregelmäßig: strich, hat gestrichen (wie pfeifen – pfiff – hat gepfiffen)."
        },
        {
          typ: "mc", stufe: 1,
          frage: "die Welt + der Krieg = ___",
          optionen: ["der Weltkrieg", "die Weltkrieg", "das Weltkrieg"], richtig: 0,
          regel: "Bei zusammengesetzten Nomen bestimmt das letzte Wort den Artikel: der Krieg → der Weltkrieg."
        },
        {
          typ: "luecke", stufe: 2,
          text: "erobern → die ___",
          antworten: ["Eroberung"],
          regel: "Verb → Nomen mit -ung, immer feminin: erobern → die Eroberung, entscheiden → die Entscheidung."
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["1939", "marschierte", "die", "deutsche", "Armee", "in", "Polen", "ein"],
          loesung: "1939 marschierte die deutsche Armee in Polen ein",
          regel: "einmarschieren ist trennbar: Das Verb steht an Position 2, „ein“ ganz am Ende. Nomen: der Einmarsch."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich habe einen dummen Fehler gemacht. Ich schäme ___.",
          optionen: ["mich", "mir", "sich"], richtig: 0,
          regel: "sich schämen ist reflexiv (Akkusativ): ich schäme mich, du schämst dich, er schämt sich."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wegen ___ Streiks fahren heute keine Züge.",
          optionen: ["des", "dem", "der"], richtig: 0,
          regel: "wegen + Genitiv: der Streik → wegen des Streiks."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Kannst du bitte das Licht ___?",
          optionen: ["ausschalten", "ausgeschaltet", "schaltest aus"], richtig: 0,
          regel: "Wiederholung (09.11.): Modalverb + Infinitiv am Ende: Kannst du das Licht ausschalten?"
        },
        {
          typ: "mc", stufe: 2,
          frage: "Hier riecht es gut. Der ___ kommt aus der Küche.",
          optionen: ["Geruch", "Gerücht", "Geruchssinn"], richtig: 0,
          regel: "Wiederholung (06.11.): der Geruch = l'odeur, das Gerücht = la rumeur, der Geruchssinn = l'odorat."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wenn ich ehrlich bin, ___ ich zu viel Kaffee. (trinken)",
          antworten: ["trinke"],
          regel: "Wiederholung (06.11.): Nach dem Nebensatz mit „wenn“ steht das Verb sofort: Wenn …, trinke ich …"
        },
        {
          typ: "mc", stufe: 1,
          frage: "Im Sezierraum riecht es ___ Desinfektionsmittel.",
          optionen: ["nach", "von", "mit"], richtig: 0,
          regel: "Wiederholung (05.11.): riechen nach + Dativ: Es riecht nach Kaffee."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Sie hat keine Sekunde ___.",
          optionen: ["gezögert", "gezögt", "zögerte"], richtig: 0,
          regel: "Wiederholung (05.11.): zögern → hat gezögert (regelmäßig)."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Hast du lieber mündliche oder schriftliche Prüfungen? Warum? Sprich 4–5 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Ich habe lieber … , weil … / Einen mündlichen Test finde ich … / Wenn ich ehrlich bin, …"
        }
      ]
    },
    {
      id: "2026-11-13",
      titel: "Glück, Beeren, anrufen/verzeihen, löschen, Speiseröhre",
      vokabeln: [
        { de: "das Glück / das Unglück", en: "luck, happiness / misfortune, accident", fr: "la chance, le bonheur / la malchance, le malheur", beispiel: "Ich hatte Glück: Der Bus war noch da." },
        { de: "die Johannisbeere, -n", en: "the currant", fr: "la groseille", beispiel: "Heute Morgen habe ich Brot mit Johannisbeeren gegessen." },
        { de: "die Erdbeere / Himbeere / Blaubeere", en: "strawberry / raspberry / blueberry", fr: "la fraise / la framboise / la myrtille", beispiel: "Im Sommer esse ich gern Erdbeeren." },
        { de: "anschalten / ausschalten", en: "to switch on / to switch off", fr: "allumer / éteindre", beispiel: "Ich war wach, aber mein Handy war ausgeschaltet." },
        { de: "anrufen (+ Akk.) (rief an, hat angerufen)", en: "to call (on the phone)", fr: "appeler (au téléphone)", beispiel: "Ich habe dich gestern angerufen." },
        { de: "verzeihen (+ Dat.) (verzieh, hat verziehen)", en: "to forgive", fr: "pardonner", beispiel: "Ich verstehe dich und ich verzeihe dir." },
        { de: "löschen", en: "to delete; to put out (a fire)", fr: "supprimer; éteindre (un feu)", beispiel: "Die Feuerwehr hat das Feuer gelöscht." },
        { de: "flüchten (ist geflüchtet)", en: "to flee", fr: "fuir", beispiel: "Wegen des Krieges sind viele Menschen geflüchtet." },
        { de: "die Leiche, -n", en: "the corpse", fr: "le cadavre", beispiel: "Im Anatomiekurs arbeiten die Studenten an einer Leiche." },
        { de: "die Speiseröhre / die Luftröhre", en: "the oesophagus / the windpipe", fr: "l'œsophage / la trachée", beispiel: "Das Essen kommt in die Speiseröhre." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["die Erdbeere", "la fraise"], ["die Himbeere", "la framboise"], ["die Blaubeere", "la myrtille"], ["die Johannisbeere", "la groseille"]],
          regel: "Alle Beeren sind feminin: die Beere → die Erdbeere, die Himbeere. Plural: die Beeren."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich habe 50 Euro auf der Straße gefunden. Ich hatte ___!",
          optionen: ["Glück", "Unglück", "glücklich"], richtig: 0,
          regel: "Glück haben = avoir de la chance. Das Gegenteil ist Pech haben."
        },
        {
          typ: "luecke", stufe: 1,
          text: "das Glück → das Gegenteil: das ___",
          antworten: ["Unglück"],
          regel: "un- macht das Gegenteil, der Artikel bleibt gleich: das Glück → das Unglück."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich war wach, aber mein Handy war ___.",
          optionen: ["aus", "ab", "weg"], richtig: 0,
          regel: "aus sein = ausgeschaltet sein, an sein = angeschaltet sein: Das Handy ist aus."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich rufe ___ morgen an.",
          optionen: ["dich", "dir", "du"], richtig: 0,
          regel: "anrufen + Akkusativ: Ich rufe dich an, ich rufe ihn an (nicht: dir, ihm)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich verstehe dich und ich verzeihe ___.",
          optionen: ["dir", "dich", "du"], richtig: 0,
          regel: "verzeihen + Dativ (Person): Ich verzeihe dir, ich verzeihe ihm."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich habe die Nachricht ___. (löschen)",
          antworten: ["gelöscht"],
          regel: "löschen ist regelmäßig: löschte, hat gelöscht."
        },
        {
          typ: "zuordnen", stufe: 2,
          paare: [["Butter aufs Brot streichen", "tartiner du beurre"], ["die Wand streichen", "peindre le mur"], ["das Feuer löschen", "éteindre le feu"], ["die Nachricht löschen", "supprimer le message"]],
          regel: "streichen und löschen haben mehrere Bedeutungen – der Kontext entscheidet."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wegen des Krieges ___ viele Menschen geflüchtet.",
          optionen: ["sind", "haben", "werden"], richtig: 0,
          regel: "flüchten ist eine Bewegung von A nach B → Perfekt mit sein: Sie sind geflüchtet."
        },
        {
          typ: "luecke", stufe: 1,
          text: "bedeuten → die ___",
          antworten: ["Bedeutung"],
          regel: "Verb → Nomen mit -ung, immer feminin: bedeuten → die Bedeutung. Frage: Was bedeutet das?"
        },
        {
          typ: "mc", stufe: 2,
          frage: "Das Essen kommt in die ___, die Luft kommt in die Luftröhre.",
          optionen: ["Speiseröhre", "Luftröhre", "Leiche"], richtig: 0,
          regel: "die Speise = das Essen → die Speiseröhre (l'œsophage); die Luft → die Luftröhre (la trachée)."
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Die", "Feuerwehr", "hat", "das", "Feuer", "gelöscht"],
          loesung: "Die Feuerwehr hat das Feuer gelöscht",
          regel: "Perfekt: haben an Position 2, das Partizip (gelöscht) am Ende."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die Römer haben Gallien ___.",
          optionen: ["erobert", "geerobert", "eroberte"], richtig: 0,
          regel: "Wiederholung (11.11.): erobern → hat erobert. Verben mit er- bekommen kein ge-."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Der Schiedsrichter pfeift das Spiel ___. (Das Spiel beginnt.)",
          antworten: ["an"],
          regel: "Wiederholung (09.11.): anpfeifen = das Spiel beginnt, abpfeifen = das Spiel endet."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich esse den ___ Fisch nicht gern.",
          optionen: ["rohen", "rohe", "roher"], richtig: 0,
          regel: "Wiederholung (09.11.): der Fisch, Akkusativ nach den: Das Adjektiv endet auf -en: den rohen Fisch."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wegen der Kälte räuspere ich ___.",
          optionen: ["mich", "mir", "sich"], richtig: 0,
          regel: "Wiederholung (09.11.): sich räuspern ist reflexiv: ich räuspere mich, du räusperst dich."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Der Arzt tastet den Bauch ___. (abtasten)",
          antworten: ["ab"],
          regel: "Wiederholung (09.11.): abtasten ist trennbar: Der Arzt tastet den Bauch ab."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Welche Beeren isst du gern? Wann und wie isst du sie? Sprich 4–5 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Ich esse gern … / Am Morgen esse ich … mit … / Wenn ich ehrlich bin, mag ich keine …"
        }
      ]
    },
    {
      id: "2026-11-16",
      titel: "Ebbe und Flut, schwimmen im Perfekt, sammeln, antreten",
      vokabeln: [
        { de: "die Ebbe / die Flut", en: "low tide / high tide", fr: "la marée basse / la marée haute", beispiel: "Im Atlantik gibt es Ebbe und Flut." },
        { de: "schwimmen (schwamm, ist geschwommen)", en: "to swim", fr: "nager", beispiel: "In Portugal bin ich im Meer geschwommen." },
        { de: "Mir ist kalt.", en: "I am cold.", fr: "J'ai froid.", beispiel: "Im Atlantik war mir sehr kalt." },
        { de: "sammeln", en: "to collect, to gather", fr: "ramasser, cueillir ; collectionner", beispiel: "Ich habe in den Bergen Blaubeeren gesammelt." },
        { de: "die Sammlung, -en", en: "the collection", fr: "la collection", beispiel: "Er hat eine große Briefmarkensammlung." },
        { de: "antreten (trat an, ist angetreten)", en: "to compete, to take part", fr: "concourir, participer", beispiel: "Unsere Mannschaft tritt bei einem Turnier an." },
        { de: "gegen (+ Akk.) antreten", en: "to compete against", fr: "affronter", beispiel: "Morgen treten wir gegen eine starke Mannschaft an." },
        { de: "konkurrieren (mit + Dat.)", en: "to compete (with)", fr: "être en concurrence (avec)", beispiel: "Die beiden Firmen konkurrieren miteinander." },
        { de: "das Turnier, -e", en: "the tournament", fr: "le tournoi", beispiel: "Das Turnier dauert zwei Tage." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["die Ebbe", "la marée basse"], ["die Flut", "la marée haute"], ["die Sammlung", "la collection"], ["das Turnier", "le tournoi"]],
          regel: "Neue Wörter der Stunde."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Gestern ___ ich im Meer geschwommen.",
          antworten: ["bin"],
          regel: "schwimmen – schwamm – ist geschwommen. In Österreich und Süddeutschland immer mit sein; „habe geschwommen“ hört man nur im Norden."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wir ___ über den ganzen See geschwommen.",
          optionen: ["sind", "haben", "werden"], richtig: 0,
          regel: "Mit Ziel oder Strecke (über den See, ans Ufer) immer sein: Wir sind … geschwommen."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Das Wasser war 14 Grad. ___ sehr kalt.",
          optionen: ["Mir war", "Ich war", "Ich hatte"], richtig: 0,
          regel: "Mir ist kalt / mir war kalt (Dativ) = j'ai froid. „Ich bin kalt“ bedeutet etwas anderes (= unfreundlich)."
        },
        {
          typ: "luecke", stufe: 1,
          text: "sammeln → die ___",
          antworten: ["Sammlung"],
          regel: "Verb → Nomen mit -ung, immer feminin: die Sammlung."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Im Herbst haben wir im Wald Pilze ___.",
          optionen: ["gesammelt", "gesammt", "sammelt"], richtig: 0,
          regel: "sammeln ist regelmäßig: sammelte, hat gesammelt."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Nächste Woche trete ich bei einem Schachturnier ___.",
          antworten: ["an"],
          regel: "antreten ist trennbar: ich trete … an."
        },
        {
          typ: "mc", stufe: 3,
          frage: "Letztes Jahr ___ ich bei einem Fußballturnier angetreten.",
          optionen: ["bin", "habe", "wurde"], richtig: 0,
          regel: "antreten bildet das Perfekt mit sein: Ich bin angetreten."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Im Finale treten wir ___ eine starke Mannschaft an.",
          optionen: ["gegen", "mit", "für"], richtig: 0,
          regel: "gegen + Akkusativ antreten = affronter."
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Im", "Finale", "treten", "wir", "gegen", "eine", "starke", "Mannschaft", "an"],
          loesung: "Im Finale treten wir gegen eine starke Mannschaft an",
          regel: "Trennbares Verb: treten auf Position 2, an ganz am Ende."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die beiden Firmen konkurrieren ___.",
          optionen: ["miteinander", "füreinander", "aneinander"], richtig: 0,
          regel: "konkurrieren mit + Dativ: Wir konkurrieren miteinander."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich habe dich gestern ___. (anrufen)",
          antworten: ["angerufen"],
          regel: "Wiederholung (13.11.): anrufen – rief an – hat angerufen; anrufen + Akkusativ."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich verstehe dich und ich verzeihe ___.",
          optionen: ["dir", "dich", "du"], richtig: 0,
          regel: "Wiederholung (13.11.): verzeihen + Dativ (Person)."
        },
        {
          typ: "mc", stufe: 1,
          frage: "___ Himbeere ist rot.",
          optionen: ["Die", "Der", "Das"], richtig: 0,
          regel: "Wiederholung (13.11.): Alle Beeren sind feminin: die Beere → die Himbeere."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wegen ___ fahren heute keine Züge.",
          optionen: ["des Streiks", "der Streik", "den Streik"], richtig: 0,
          regel: "Wiederholung (11.11.): wegen + Genitiv: der Streik → wegen des Streiks."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Morgen habe ich eine ___ Prüfung. (mündlich)",
          antworten: ["mündliche"],
          regel: "Wiederholung (11.11.): eine + Adjektiv + -e (Akkusativ feminin): eine mündliche Prüfung."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Erzähl von einem Tag am Meer oder in den Bergen: Bist du geschwommen? Hast du etwas gesammelt? Sprich etwa 1 Minute. Nimm dich auf und höre dich an.",
          hinweis: "Ich bin … geschwommen. / Mir war kalt / warm. / Bei Ebbe … / Ich habe … gesammelt."
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Ein Wettkampf: Schreibe 5–6 Sätze über ein Turnier oder einen Test, bei dem du angetreten bist.",
          checkliste: [
            "Ich habe antreten im Perfekt mit sein benutzt.",
            "Ich habe gegen + Akkusativ benutzt.",
            "Ich habe sammeln oder die Sammlung benutzt.",
            "Ich habe mir war kalt / warm (Dativ) benutzt."
          ],
          muster: "Letzten Sommer bin ich bei einem Volleyballturnier am Strand angetreten. Im ersten Spiel sind wir gegen eine sehr starke Mannschaft angetreten. Es war Ebbe, deshalb war der Strand sehr breit. Nach dem Spiel bin ich im Meer geschwommen, aber mir war sehr kalt. Am Ende haben wir genug Punkte gesammelt und den dritten Platz gewonnen."
        }
      ]
    },
    {
      id: "2026-11-20",
      titel: "Erinnerung an, sich Sorgen machen, angenehm/unangenehm, Läden",
      vokabeln: [
        { de: "schwanken", fr: "vaciller, tanguer", en: "to sway", beispiel: "Das Schiff schwankt, aber es geht nicht unter." },
        { de: "untergehen (ging unter, ist untergegangen)", fr: "couler, sombrer", en: "to sink", beispiel: "Die Titanic ist 1912 untergegangen." },
        { de: "die Erinnerung an (+ Akk.)", fr: "le souvenir de", en: "the memory of", beispiel: "Ich habe eine schöne Erinnerung an den Urlaub." },
        { de: "der Anschlag, die Anschläge", fr: "l'attentat", en: "the attack", beispiel: "Ich erinnere mich nicht an den Anschlag in Paris." },
        { de: "der Kater, -", fr: "le chat (mâle)", en: "the tomcat", beispiel: "Mein Kater hat die ganze Nacht miaut." },
        { de: "der Laden, die Läden", fr: "le magasin, la boutique", en: "the shop", beispiel: "Am Sonntag sind die Läden geschlossen." },
        { de: "günstig", fr: "bon marché, avantageux", en: "cheap, good value", beispiel: "Im Supermarkt ist das Brot günstiger." },
        { de: "angenehm / unangenehm", fr: "agréable / désagréable", en: "pleasant / unpleasant", beispiel: "Das Wetter ist heute sehr angenehm." },
        { de: "der Kommilitone / die Kommilitonin", fr: "le camarade / la camarade d'études", en: "the fellow student", beispiel: "Meine Kommilitonin hilft mir beim Lernen." },
        { de: "sich Sorgen machen (um + Akk.)", fr: "s'inquiéter (pour)", en: "to worry (about)", beispiel: "Mach dir keine Sorgen!" }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["angenehm", "agréable"], ["unangenehm", "désagréable"], ["günstig", "bon marché"], ["die Sorge", "le souci"]],
          regel: "un- macht oft das Gegenteil: angenehm ↔ unangenehm."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich erinnere mich gern ___ meine Schulzeit.",
          antworten: ["an"],
          regel: "sich erinnern an + Akkusativ."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich habe keine Erinnerung an ___ Anschlag.",
          optionen: ["den", "dem", "der"], richtig: 0,
          regel: "die Erinnerung an + Akkusativ: der Anschlag → an den Anschlag."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Das Schiff ist im Sturm ___.",
          optionen: ["untergegangen", "untergehen", "unterging"], richtig: 0,
          regel: "untergehen – ging unter – ist untergegangen (Perfekt mit sein)."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich ___ Briefmarken. (sammeln, Präsens)",
          antworten: ["sammle", "sammele"],
          regel: "Verben auf -eln: ich sammle (das e fällt meistens weg), du sammelst, er sammelt."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Mein Kater ___ jeden Morgen vor der Tür.",
          optionen: ["miaut", "miauet", "miaust"], richtig: 0,
          regel: "miauen: er/sie/es miaut. Perfekt: hat miaut."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Am Sonntag sind fast alle ___ geschlossen. (der Laden, Plural)",
          antworten: ["Läden"],
          regel: "der Laden → die Läden (mit Umlaut)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Dieses Hotel ist ___ als das andere.",
          optionen: ["günstiger", "günstig", "am günstigsten"], richtig: 0,
          regel: "Komparativ + als: günstig → günstiger als. billig und günstig bedeuten fast dasselbe, günstig klingt positiver."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Er studiert mit mir an der Uni. Er ist mein ___.",
          optionen: ["Kommilitone", "Kommilitonin", "Kommilitonen"], richtig: 0,
          regel: "der Kommilitone (Mann), die Kommilitonin (Frau), die Kommilitonen (Plural)."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Mach ___ keine Sorgen! Alles wird gut.",
          antworten: ["dir"],
          regel: "sich (Dativ) Sorgen machen: Mach dir keine Sorgen! = Ne t'inquiète pas !"
        },
        {
          typ: "mc", stufe: 3,
          frage: "Meine Eltern machen sich Sorgen ___ mich.",
          optionen: ["um", "für", "an"], richtig: 0,
          regel: "sich Sorgen machen um + Akkusativ."
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Es", "ist", "mir", "unangenehm,", "dass", "ich", "zu", "spät", "komme"],
          loesung: "Es ist mir unangenehm, dass ich zu spät komme",
          regel: "Es ist mir unangenehm, dass … – im Nebensatz steht das Verb am Ende."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich ___ gestern im Meer geschwommen.",
          optionen: ["bin", "bist", "sind"], richtig: 0,
          regel: "Wiederholung (16.11.): schwimmen – ich bin geschwommen (mit sein ist besser als mit haben)."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Beim Turnier trete ich ___ meinen Bruder an.",
          antworten: ["gegen"],
          regel: "Wiederholung (16.11.): gegen + Akkusativ antreten."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich verstehe dich und ich verzeihe ___.",
          optionen: ["dir", "dich", "du"], richtig: 0,
          regel: "Wiederholung (13.11.): verzeihen + Dativ: ich verzeihe dir."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die Feuerwehr hat das Feuer ___.",
          optionen: ["gelöscht", "gelöschen", "löschte"], richtig: 0,
          regel: "Wiederholung (13.11.): löschen – hat gelöscht."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Der ___ (l'arbitre) hat das Spiel abgepfiffen.",
          antworten: ["Schiedsrichter"],
          regel: "Wiederholung (11.11.): der Schiedsrichter = l'arbitre; der Richter = le juge."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Erzähle von einer schönen oder einer unangenehmen Erinnerung an deine Schul- oder Studienzeit. Sprich etwa 1 Minute. Nimm dich auf und höre dich an.",
          hinweis: "Ich habe eine schöne Erinnerung an … / Es war mir unangenehm, dass … / Meine Kommilitonen …"
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Ein Freund hat Angst vor einer Prüfung. Schreibe ihm eine kurze Nachricht (5 Sätze).",
          checkliste: [
            "Ich habe Mach dir keine Sorgen! oder sich Sorgen machen um benutzt.",
            "Ich habe angenehm oder unangenehm benutzt.",
            "Ich habe die Erinnerung an + Akkusativ benutzt.",
            "Im Nebensatz (dass, weil) steht das Verb am Ende."
          ],
          muster: "Hallo Paul, mach dir keine Sorgen wegen der Prüfung! Ich habe eine gute Erinnerung an meine eigene Prüfung: Am Anfang war es unangenehm, aber dann ging alles gut. Du hast viel gelernt, deshalb bin ich sicher, dass du es schaffst. Danach gehen wir in ein günstiges Lokal essen. Viel Glück!"
        }
      ]
    },
    {
      id: "2026-11-25",
      titel: "Impfung, sich erholen, Termine verschieben, einen Kater haben",
      vokabeln: [
        { de: "schwitzen / der Schweiß", fr: "transpirer / la sueur", en: "to sweat / the sweat", beispiel: "Beim Sport schwitze ich viel." },
        { de: "die Impfung, die Impfungen", fr: "la vaccination", en: "the vaccination", beispiel: "Die Impfung gegen die Grippe ist freiwillig." },
        { de: "sich impfen lassen", fr: "se faire vacciner", en: "to get vaccinated", beispiel: "Ich habe mich gegen die Grippe impfen lassen." },
        { de: "die Pflicht, die Pflichten", fr: "l'obligation, le devoir", en: "the duty, the obligation", beispiel: "In Österreich ist die Grippeimpfung keine Pflicht." },
        { de: "sich erholen", fr: "se reposer, se remettre", en: "to recover, to rest", beispiel: "Am Wochenende erhole ich mich." },
        { de: "vereinbaren", fr: "fixer, convenir de", en: "to arrange, to agree on", beispiel: "Wir haben einen Termin um 9 Uhr vereinbart." },
        { de: "verschieben auf (+ Akk.) (hat verschoben)", fr: "reporter à", en: "to postpone to", beispiel: "Wir verschieben die Stunde auf Freitag." },
        { de: "der Unterschied / unterscheiden", fr: "la différence / différencier", en: "the difference / to distinguish", beispiel: "Ich sehe keinen Unterschied." },
        { de: "gesprächig", fr: "bavard", en: "talkative", beispiel: "Heute bist du sehr gesprächig." },
        { de: "einen Kater haben", fr: "avoir la gueule de bois", en: "to have a hangover", beispiel: "Nach der Party hatte er einen Kater." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["schwitzen", "transpirer"], ["der Schweiß", "la sueur"], ["gesprächig", "bavard"], ["die Pflicht", "l'obligation"], ["der Unterschied", "la différence"]],
          regel: "Neue Wörter der Stunde."
        },
        {
          typ: "mc", stufe: 3,
          frage: "Ich habe mich vor zwei Wochen gegen die Grippe impfen ___.",
          optionen: ["lassen", "gelassen", "geimpft"], richtig: 0,
          regel: "sich impfen lassen = se faire vacciner. Im Perfekt mit zwei Infinitiven: Ich habe mich impfen lassen."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Die ___ gegen die Grippe ist in Österreich freiwillig.",
          optionen: ["Impfung", "Impfen", "Impf"], richtig: 0,
          regel: "impfen → die Impfung. Nomen auf -ung sind immer feminin."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Hausaufgaben sind keine ___, aber sie helfen. (l'obligation)",
          antworten: ["Pflicht"],
          regel: "die Pflicht = l'obligation, le devoir. „Obligation“ gibt es im Deutschen fast nur in der Finanzsprache."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Nach dem Turnier ___ ich mich am Wochenende. (sich erholen)",
          antworten: ["erhole"],
          regel: "sich erholen ist reflexiv: ich erhole mich, du erholst dich."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wir haben einen Termin um 9 Uhr ___.",
          optionen: ["vereinbart", "vereinbaren", "gevereinbart"], richtig: 0,
          regel: "Verben mit ver- haben kein ge- im Partizip: vereinbaren → vereinbart."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wir verschieben die Stunde ___ Freitag.",
          optionen: ["auf", "an", "zu"], richtig: 0,
          regel: "etwas verschieben auf + Akkusativ: auf Freitag, auf nächste Woche."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Das Spiel wurde wegen Regen ___. (verschieben, Partizip)",
          antworten: ["verschoben"],
          regel: "verschieben – verschob – hat verschoben (unregelmäßig, kein ge-)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich kann die Zwillinge nicht ___.",
          optionen: ["unterscheiden", "unterschieden", "Unterschied"], richtig: 0,
          regel: "unterscheiden (Verb) – der Unterschied (Nomen). Nach „kann“ steht der Infinitiv."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Heute bist du nicht so ___ wie sonst.",
          optionen: ["gesprächig", "gesprochen", "Gespräch"], richtig: 0,
          regel: "gesprächig = bavard (Adjektiv). Synonym: redselig."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Er hat zu viel Wein getrunken. Am nächsten Tag hat er einen ___.",
          optionen: ["Kater", "Schweiß", "Unterschied"], richtig: 0,
          regel: "einen Kater haben = avoir la gueule de bois. Achtung: der Kater ist auch le chat (mâle)."
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Ich", "glaube,", "dass", "du", "dich", "gut", "erholt", "hast."],
          loesung: "Ich glaube, dass du dich gut erholt hast.",
          regel: "Im dass-Satz steht das Verb am Ende (erholt hast), das Reflexivpronomen früh (dich)."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Es ist mir ___, dass ich zu spät komme.",
          optionen: ["unangenehm", "angenehm", "günstig"], richtig: 0,
          regel: "Wiederholung (20.11.): unangenehm = désagréable, angenehm = agréable."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Mach dir keine ___! (die Sorge, Plural)",
          antworten: ["Sorgen"],
          regel: "Wiederholung (20.11.): Mach dir keine Sorgen! = Ne t'inquiète pas !"
        },
        {
          typ: "mc", stufe: 2,
          frage: "Das Schiff schwankt, aber es geht nicht ___.",
          optionen: ["unter", "auf", "aus"], richtig: 0,
          regel: "Wiederholung (20.11.): untergehen = couler, sombrer (trennbar)."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Bei Ebbe ist der Wasserstand ___.",
          optionen: ["niedrig", "hoch", "warm"], richtig: 0,
          regel: "Wiederholung (16.11.): die Ebbe = la marée basse, die Flut = la marée haute."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wir haben im Gebirge Beeren ___. (sammeln, Partizip)",
          antworten: ["gesammelt"],
          regel: "Wiederholung (16.11.): sammeln – hat gesammelt."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Gesund durch den Winter: Was machst du, wenn du krank bist? Lässt du dich impfen? Wie erholst du dich? Sprich etwa 1 Minute. Nimm dich auf und höre dich an.",
          hinweis: "Wenn ich krank bin, trinke ich … / Ich lasse mich (nicht) impfen, weil … / Am Wochenende erhole ich mich …"
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Du bist krank und musst einen Termin verschieben. Schreibe eine kurze Nachricht (5 Sätze).",
          checkliste: [
            "Ich habe verschieben auf + Akkusativ benutzt.",
            "Ich habe vereinbart benutzt.",
            "Ich habe sich erholen benutzt.",
            "Im Nebensatz (dass, weil) steht das Verb am Ende."
          ],
          muster: "Hallo Anna, leider bin ich krank und muss mich ein paar Tage erholen. Wir haben einen Termin am Dienstag um 9 Uhr vereinbart. Können wir ihn auf Freitag verschieben? Ich hoffe, dass dir das passt. Viele Grüße"
        }
      ]
    },
    {
      id: "2026-11-26",
      titel: "Butter streichen, als + Beruf, Pflicht + zu, nachahmen",
      vokabeln: [
        { de: "streichen (strich, hat gestrichen)", fr: "tartiner", en: "to spread", beispiel: "Ich streiche Butter auf das Brot." },
        { de: "schmieren", fr: "tartiner (familier)", en: "to spread, to smear", beispiel: "Ich schmiere Butter auf das Brot." },
        { de: "als (+ Beruf)", fr: "en tant que", en: "as", beispiel: "Als Arzt muss ich viel arbeiten." },
        { de: "die Pflicht haben, … zu …", fr: "avoir l'obligation de …", en: "to have the duty to …", beispiel: "Ich habe die Pflicht, pünktlich zu sein." },
        { de: "nachahmen (+ Akk.)", fr: "imiter", en: "to imitate", beispiel: "Kinder ahmen ihre Eltern nach." },
        { de: "imitieren (+ Akk.)", fr: "imiter", en: "to imitate", beispiel: "Er imitiert seinen Lehrer." },
        { de: "wagen, … zu …", fr: "oser …", en: "to dare to …", beispiel: "Viele wagen nicht, Deutsch zu sprechen." },
        { de: "der Vorname", fr: "le prénom", en: "the first name", beispiel: "Mein Vorname ist Daniel." },
        { de: "der Nachname", fr: "le nom de famille", en: "the surname", beispiel: "Wie ist Ihr Nachname?" }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["streichen", "tartiner"], ["nachahmen", "imiter"], ["wagen", "oser"], ["der Vorname", "le prénom"], ["der Nachname", "le nom de famille"]],
          regel: "Neue Wörter der Stunde."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich streiche Butter auf ___ Brot.",
          optionen: ["das", "dem", "der"], richtig: 0,
          regel: "Wohin? → auf + Akkusativ: auf das Brot (kurz: aufs Brot)."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Kannst du mir Butter aufs Brot ___? (tartiner)",
          antworten: ["streichen", "schmieren"],
          regel: "Butter streichen = Butter schmieren (schmieren ist umgangssprachlicher)."
        },
        {
          typ: "mc", stufe: 1,
          frage: "___ Schiedsrichter muss ich die Regeln gut kennen.",
          optionen: ["Als", "Wie", "Wenn"], richtig: 0,
          regel: "als + Beruf/Rolle = en tant que: Als Arzt …, Als Schiedsrichter … (ohne Artikel)."
        },
        {
          typ: "luecke", stufe: 3,
          text: "Als ___ Arzt habe ich keine Pflicht, mich impfen zu lassen. (österreichisch)",
          antworten: ["österreichischer"],
          regel: "Adjektiv ohne Artikel, maskulin, Nominativ: -er (österreichischer Arzt, französischer Arzt)."
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "habe", "die", "Pflicht,", "pünktlich", "zu", "sein."],
          loesung: "Ich habe die Pflicht, pünktlich zu sein.",
          regel: "die Pflicht haben + zu + Infinitiv am Ende: …, pünktlich zu sein."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Mein Bruder ahmt mich immer ___. (nachahmen)",
          antworten: ["nach"],
          regel: "nachahmen ist trennbar: Er ahmt mich nach. Perfekt: hat nachgeahmt."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Er imitiert ___ sehr gut.",
          optionen: ["mich", "mir", "ich"], richtig: 0,
          regel: "imitieren und nachahmen + Akkusativ: Er imitiert mich."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Viele Touristen wagen nicht, auf Deutsch ___.",
          optionen: ["zu sprechen", "sprechen", "gesprochen"], richtig: 0,
          regel: "wagen + zu + Infinitiv: Ich wage nicht, … zu sprechen."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Daniel ist mein ___, nicht mein Nachname.",
          optionen: ["Vorname", "Name", "Spitzname"], richtig: 0,
          regel: "der Vorname = le prénom, der Nachname = le nom de famille. der Name kann beides sein."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Nach einer Grippe muss ich mich gut ___. (se remettre)",
          antworten: ["erholen"],
          regel: "Wiederholung (25.11.): sich erholen = se reposer, se remettre."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Was ist der ___ zwischen Ebbe und Flut?",
          optionen: ["Unterschied", "Grund", "Kater"], richtig: 0,
          regel: "Wiederholung (25.11.): der Unterschied zwischen … und … = la différence entre … et …"
        },
        {
          typ: "mc", stufe: 1,
          frage: "Der Kater ___ vor der Tür.",
          optionen: ["miaut", "bellt", "schwitzt"], richtig: 0,
          regel: "Wiederholung (20.11.): miauen: der Kater miaut (ein Hund bellt)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Beim Turnier treten wir ___ drei andere Mannschaften an.",
          optionen: ["gegen", "mit", "für"], richtig: 0,
          regel: "Wiederholung (16.11.): gegen + Akkusativ antreten."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Wähle eine Rolle (Schiedsrichter, Arzt, Student) und erzähle: Welche Pflichten hast du in dieser Rolle? Sprich etwa 1 Minute. Nimm dich auf und höre dich an.",
          hinweis: "Als Schiedsrichter habe ich die Pflicht, … zu … / Als Student muss ich … / Manche wagen nicht, … zu …"
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Deine Pflichten als Schiedsrichter oder Student: Schreibe 5 Sätze.",
          checkliste: [
            "Ich habe als + Beruf/Rolle benutzt.",
            "Ich habe die Pflicht haben + zu + Infinitiv benutzt.",
            "Ich habe wagen oder nachahmen benutzt.",
            "Im Nebensatz (dass, weil) steht das Verb am Ende."
          ],
          muster: "Als Schiedsrichter habe ich viele Pflichten. Ich habe die Pflicht, die Regeln gut zu kennen. Manche Spieler wagen nicht, mit mir zu diskutieren. Junge Spieler ahmen oft die Profis nach. Ich finde es wichtig, dass ich immer ruhig bleibe."
        }
      ]
    },
    {
      id: "2026-11-27",
      titel: "Ausweis & Führerschein, vorsichtig, üblicherweise, Schnee",
      vokabeln: [
        { de: "streicheln (+ Akk.)", fr: "caresser", en: "to stroke, to pet", beispiel: "Ich streichle meinen Kater." },
        { de: "der Pass", fr: "le passeport", en: "the passport", beispiel: "Für die Reise brauche ich meinen Pass." },
        { de: "der Ausweis", fr: "la carte d'identité", en: "the ID card", beispiel: "In meinem Ausweis stehen drei Vornamen." },
        { de: "der Führerschein", fr: "le permis de conduire", en: "the driving licence", beispiel: "Ohne Führerschein darf man nicht Auto fahren." },
        { de: "vorsichtig", fr: "prudent", en: "careful", beispiel: "Du fährst sehr vorsichtig." },
        { de: "die Vorsicht", fr: "la prudence", en: "caution", beispiel: "Vorsicht, die Straße ist glatt!" },
        { de: "zu Fuß", fr: "à pied", en: "on foot", beispiel: "Nach der Uni gehe ich zu Fuß nach Hause." },
        { de: "üblich / üblicherweise", fr: "habituel / d'habitude", en: "usual / usually", beispiel: "Üblicherweise schneit es im Januar viel." },
        { de: "schneien (es hat geschneit)", fr: "neiger", en: "to snow", beispiel: "Heute schneit es." },
        { de: "die Grenze", fr: "la frontière", en: "the border", beispiel: "An der Grenze zeige ich meinen Pass." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["der Pass", "le passeport"], ["der Ausweis", "la carte d'identité"], ["der Führerschein", "le permis de conduire"], ["zu Fuß", "à pied"], ["die Grenze", "la frontière"]],
          regel: "Neue Wörter der Stunde."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich ___ meinen Kater.",
          optionen: ["streichle", "streichelst", "streichelt"], richtig: 0,
          regel: "streicheln: ich streichle (auch: streichele), du streichelst, er streichelt."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Du ___ den Hund. (streicheln)",
          antworten: ["streichelst"],
          regel: "streicheln: du streichelst."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Bei der Kontrolle an der ___ zeige ich meinen Pass.",
          optionen: ["Grenze", "Vorsicht", "Straße"], richtig: 0,
          regel: "die Grenze = la frontière; an der Grenze (Dativ, wo?)."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ohne ___ darf man nicht Auto fahren.",
          optionen: ["Führerschein", "Pass", "Vornamen"], richtig: 0,
          regel: "der Führerschein = le permis de conduire."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Es gibt viel Schnee. Fahr bitte ___! (prudent)",
          antworten: ["vorsichtig"],
          regel: "vorsichtig = Adjektiv/Adverb: vorsichtig fahren."
        },
        {
          typ: "mc", stufe: 2,
          frage: "___, die Straße ist glatt!",
          optionen: ["Vorsicht", "Vorsichtig", "Vorsichtigkeit"], richtig: 0,
          regel: "die Vorsicht = Nomen. Als Warnung sagt man: Vorsicht!"
        },
        {
          typ: "mc", stufe: 1,
          frage: "Nach der Uni gehe ich ___ nach Hause.",
          optionen: ["zu Fuß", "mit Fuß", "auf Fuß"], richtig: 0,
          regel: "zu Fuß gehen = aller à pied."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Trinkgeld geben ist in Österreich ganz ___.",
          optionen: ["üblich", "üblicherweise", "vorsichtig"], richtig: 0,
          regel: "üblich = Adjektiv (das ist üblich); üblicherweise = Adverb (Üblicherweise gebe ich …)."
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Üblicherweise", "schneit", "es", "im", "Januar", "viel."],
          loesung: "Üblicherweise schneit es im Januar viel.",
          regel: "Adverb auf Position 1 → Verb auf Position 2, dann das Subjekt: Üblicherweise schneit es …"
        },
        {
          typ: "luecke", stufe: 1,
          text: "Im Winter ___ es in den Alpen oft. (schneien)",
          antworten: ["schneit"],
          regel: "schneien: es schneit = il neige. Es gibt Schnee = il y a de la neige."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Gestern hat es den ganzen Tag ___.",
          optionen: ["geschneit", "geschnien", "geschneien"], richtig: 0,
          regel: "schneien ist regelmäßig: es hat geschneit."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich streiche Butter ___ das Brot.",
          antworten: ["auf"],
          regel: "Wiederholung (26.11.): Butter auf das Brot streichen (Akkusativ). Achtung: streichen ≠ streicheln."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Als Schiedsrichter habe ich die Pflicht, ruhig ___.",
          optionen: ["zu bleiben", "bleiben", "geblieben"], richtig: 0,
          regel: "Wiederholung (26.11.): die Pflicht haben + zu + Infinitiv."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Können wir den Termin ___ Freitag verschieben?",
          optionen: ["auf", "an", "zu"], richtig: 0,
          regel: "Wiederholung (25.11.): etwas auf + Akkusativ verschieben."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Das Schiff ist im Sturm ___.",
          optionen: ["untergegangen", "untergeht", "geuntergangen"], richtig: 0,
          regel: "Wiederholung (20.11.): untergehen – ist untergegangen (Perfekt mit sein, trennbar)."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Winter: Was machst du üblicherweise, wenn es viel schneit? Fährst du Auto, nimmst du den Bus oder gehst du zu Fuß? Sprich etwa 1 Minute. Nimm dich auf und höre dich an.",
          hinweis: "Üblicherweise … / Wenn es schneit, fahre ich vorsichtig … / Ich gehe lieber zu Fuß, weil …"
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Du fährst im Winter mit dem Auto nach Österreich. Was brauchst du, worauf musst du achten? Schreibe 5 Sätze.",
          checkliste: [
            "Ich habe Pass, Ausweis oder Führerschein benutzt.",
            "Ich habe vorsichtig oder Vorsicht benutzt.",
            "Nach üblicherweise steht das Verb auf Position 2.",
            "Im Nebensatz (dass, weil, wenn) steht das Verb am Ende."
          ],
          muster: "Für die Reise brauche ich meinen Ausweis und meinen Führerschein. An der Grenze gibt es manchmal eine Kontrolle. Im Winter schneit es in den Alpen üblicherweise viel. Deshalb fahre ich sehr vorsichtig. Ich hoffe, dass die Straßen frei sind."
        }
      ]
    },
    {
      id: "2026-11-29",
      titel: "Bilder beschreiben, Partizipien, sich ausweisen, dabei sein",
      vokabeln: [
        { de: "im Vordergrund / im Hintergrund", fr: "au premier plan / à l'arrière-plan", en: "in the foreground / in the background", beispiel: "Im Vordergrund steht ein Mann, im Hintergrund sieht man Berge." },
        { de: "sich kleiden", fr: "s'habiller", en: "to dress", beispiel: "Ich habe mich wegen des Wetters warm gekleidet." },
        { de: "erkennen (hat erkannt)", fr: "reconnaître", en: "to recognise", beispiel: "Ich habe dich sofort erkannt." },
        { de: "der Bart", fr: "la barbe", en: "the beard", beispiel: "Mein Onkel hat einen langen Bart." },
        { de: "sich ausweisen (bei + Dat.)", fr: "justifier de son identité", en: "to show one's ID", beispiel: "Ich muss mich bei der Polizei ausweisen." },
        { de: "die Stiefel (Pl.)", fr: "les bottes", en: "the boots", beispiel: "Im Winter brauche ich Schneestiefel." },
        { de: "bekommen (hat bekommen)", fr: "recevoir", en: "to get, to receive", beispiel: "Ich habe einen Brief bekommen." },
        { de: "staatlich / privat", fr: "public, d'État / privé", en: "state, public / private", beispiel: "Das ist eine staatliche Schule." },
        { de: "die Haltestelle", fr: "l'arrêt", en: "the stop", beispiel: "Ich warte an der Bushaltestelle." },
        { de: "der Bleistift / der Kuli", fr: "le crayon / le stylo", en: "the pencil / the pen", beispiel: "Hast du einen Kuli für mich?" }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["im Vordergrund", "au premier plan"], ["im Hintergrund", "à l'arrière-plan"], ["der Bart", "la barbe"], ["die Haltestelle", "l'arrêt"], ["der Bleistift", "le crayon"]],
          regel: "Neue Wörter der Stunde."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Die Berge sind ganz hinten auf dem Foto, also im ___.",
          optionen: ["Hintergrund", "Vordergrund", "Untergrund"], richtig: 0,
          regel: "vorne = im Vordergrund, hinten = im Hintergrund (in + dem = im)."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich habe ___ wegen des Wetters warm gekleidet.",
          optionen: ["mich", "mir", "sich"], richtig: 0,
          regel: "sich kleiden ist reflexiv (Akkusativ): ich kleide mich, du kleidest dich. Perfekt mit haben."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich habe dich sofort ___.",
          optionen: ["erkannt", "erkennt", "geerkannt"], richtig: 0,
          regel: "Verben mit er-, be-, ver- bekommen im Partizip kein ge-: erkennen → erkannt."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Letztes Jahr hast du deinen Führerschein ___.",
          optionen: ["bekommen", "gebekommen", "bekommt"], richtig: 0,
          regel: "bekommen → hat bekommen (kein ge-, weil be-). Achtung: bekommen = recevoir, nicht « devenir » (= werden)."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Du hast mir die Altstadt ___. (zeigen)",
          antworten: ["gezeigt"],
          regel: "zeigen ist regelmäßig: ge- + zeig + -t → gezeigt."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Hast du ___ einen Pass als auch einen Ausweis?",
          optionen: ["sowohl", "weder", "entweder"], richtig: 0,
          regel: "sowohl … als auch = à la fois … et (beides). weder … noch = ni … ni. entweder … oder = soit … soit."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich muss mich ___ der Polizei ausweisen.",
          antworten: ["bei"],
          regel: "sich ausweisen bei + Dativ: bei der Polizei, beim Zoll."
        },
        {
          typ: "mc", stufe: 2,
          frage: "___ meiner Freunde wohnt in Deutschland.",
          optionen: ["Einer", "Ein", "Eines"], richtig: 0,
          regel: "einer meiner Freunde = un de mes amis (meiner = Genitiv Plural). Feminin: eine meiner Freundinnen."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich warte ___ der Bushaltestelle auf den Bus.",
          optionen: ["an", "auf", "in"], richtig: 0,
          regel: "an der Haltestelle (wo? → Dativ). warten auf + Akkusativ: auf den Bus."
        },
        {
          typ: "luecke", stufe: 3,
          text: "Ich bin gerade ___, Deutsch zu lernen. (en train de)",
          antworten: ["dabei"],
          regel: "dabei sein, etwas zu tun = être en train de faire quelque chose."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Eine Schule, die der Staat bezahlt, ist eine ___ Schule.",
          optionen: ["staatliche", "private", "staatlicher"], richtig: 0,
          regel: "staatlich ≠ privat. Nach eine + feminines Nomen (Nominativ): eine staatliche Schule."
        },
        {
          typ: "satz", stufe: 1,
          woerter: ["Üblicherweise", "gehe", "ich", "zu", "Fuß", "zur", "Uni."],
          loesung: "Üblicherweise gehe ich zu Fuß zur Uni.",
          regel: "Wiederholung (27.11.): Nach üblicherweise am Satzanfang steht das Verb auf Position 2 (Inversion)."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Im Winter fährt sie sehr ___.",
          optionen: ["vorsichtig", "Vorsicht", "vorsichtlich"], richtig: 0,
          regel: "Wiederholung (27.11.): vorsichtig (Adjektiv/Adverb), die Vorsicht (Nomen)."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Kinder ahmen ihre Eltern oft ___.",
          optionen: ["nach", "vor", "an"], richtig: 0,
          regel: "Wiederholung (26.11.): nachahmen ist trennbar: Kinder ahmen ihre Eltern nach."
        },
        {
          typ: "luecke", stufe: 2,
          text: "___ Schiedsrichter muss ich neutral bleiben.",
          antworten: ["Als"],
          regel: "Wiederholung (26.11.): als + Beruf/Rolle = en tant que: Als Schiedsrichter …"
        },
        {
          typ: "mc", stufe: 2,
          frage: "Nach dem Turnier muss ich mich gut ___.",
          optionen: ["erholen", "erholt", "erhole"], richtig: 0,
          regel: "Wiederholung (25.11.): sich erholen = se reposer. Mit müssen steht der Infinitiv am Ende."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Nimm ein Foto aus deinem Handy (z. B. Urlaub oder Winter) und beschreibe es: Was siehst du im Vordergrund und im Hintergrund, was rechts und links? Wie sind die Leute gekleidet? Sprich etwa 1 Minute. Nimm dich auf und höre dich an.",
          hinweis: "Im Vordergrund sieht man … / Im Hintergrund … / Auf der rechten Seite … / Die Leute haben sich warm gekleidet …"
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Ein Wintertag: Was ist gestern passiert? Schreibe 5–6 Sätze im Perfekt.",
          checkliste: [
            "Ich habe mindestens drei Partizipien benutzt (erkannt, bekommen, gezeigt, geschneit …).",
            "Ich habe sich kleiden benutzt.",
            "Ich habe sowohl … als auch benutzt.",
            "Ich habe einer meiner Freunde (oder einen meiner Freunde) benutzt."
          ],
          muster: "Gestern hat es den ganzen Abend geschneit. Ich habe mich warm gekleidet und meine Schneestiefel angezogen. An der Bushaltestelle habe ich einen meiner Freunde getroffen. Zuerst habe ich ihn nicht erkannt, weil er jetzt einen Bart hat. Er hat mir Fotos von seiner Reise gezeigt. Er hat sowohl Berge als auch Seen gesehen."
        }
      ]
    },
    {
      id: "2026-11-30",
      titel: "vertrauen + Dativ, bezüglich + Genitiv, einladen/aufladen",
      vokabeln: [
        { de: "der Lammbraten", fr: "le rôti d'agneau (gigot)", en: "roast lamb", beispiel: "Zu Ostern essen wir oft Lammbraten." },
        { de: "vertrauen (+ Dativ)", fr: "faire confiance (à)", en: "to trust", beispiel: "Ich vertraue dir." },
        { de: "nachahmen", fr: "imiter", en: "to imitate", beispiel: "Kinder ahmen ihre Eltern oft nach." },
        { de: "die Tastatur", fr: "le clavier", en: "the keyboard", beispiel: "Ich schreibe mit der Tastatur." },
        { de: "die Meinung", fr: "l'opinion", en: "the opinion", beispiel: "Wir haben dieselbe Meinung." },
        { de: "bezüglich (+ Genitiv)", fr: "concernant", en: "regarding", beispiel: "Bezüglich des Weihnachtsmarktes haben wir dieselbe Meinung." },
        { de: "der Gletscher", fr: "le glacier", en: "the glacier", beispiel: "In den Alpen gibt es viele Gletscher." },
        { de: "Sport treiben", fr: "faire du sport", en: "to do sport", beispiel: "Ich treibe gern Sport, zum Beispiel Fußball." },
        { de: "aufladen", fr: "recharger", en: "to charge", beispiel: "Ich muss meinen Akku aufladen." },
        { de: "einladen", fr: "inviter", en: "to invite", beispiel: "Ich lade dich zum Essen ein." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["die Tastatur", "le clavier"], ["der Gletscher", "le glacier"], ["der Glühwein", "le vin chaud"], ["die Meinung", "l'opinion"], ["das Lamm", "l'agneau"]],
          regel: "Neue Wörter der Stunde."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich vertraue ___. (du)",
          optionen: ["dir", "dich", "du"], richtig: 0,
          regel: "vertrauen + Dativ: ich vertraue dir, ihm, ihr (faire confiance à quelqu'un)."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Vertraust du ___ Bruder? (dein)",
          antworten: ["deinem"],
          regel: "vertrauen + Dativ, der Bruder ist maskulin: deinem Bruder."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die Franzosen versuchen, die Deutschen ___.",
          optionen: ["nachzuahmen", "zu nachahmen", "nachahmen zu"], richtig: 0,
          regel: "Trennbare Verben: zu steht zwischen Präfix und Verb: nach-zu-ahmen, auf-zu-laden."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich lade meinen Akku jeden Abend ___.",
          antworten: ["auf"],
          regel: "aufladen ist trennbar: Ich lade … auf."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Mein Handy ist leer. Ich muss es ___.",
          optionen: ["aufladen", "einladen", "ausladen"], richtig: 0,
          regel: "aufladen = recharger, einladen = inviter. Ein Präfix ändert die Bedeutung."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Nächstes Jahr ___ ich dich in Paris zum Essen einladen.",
          optionen: ["werde", "wird", "werden"], richtig: 0,
          regel: "Futur: werden + Infinitiv am Ende. ich werde, du wirst, er wird."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wir haben bezüglich ___ Weihnachtsmarktes dieselbe Meinung.",
          optionen: ["des", "dem", "den"], richtig: 0,
          regel: "bezüglich + Genitiv: der Markt → des Marktes, das Wort → des Wortes."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich schreibe in der Uni mit ___ Tastatur.",
          antworten: ["der"],
          regel: "mit + Dativ, die Tastatur ist feminin: mit der Tastatur."
        },
        {
          typ: "mc", stufe: 2,
          frage: "___ drei Jahren bin ich nach Deutschland geflogen.",
          optionen: ["Vor", "Seit", "In"], richtig: 0,
          regel: "vor + Zeitraum = il y a (Vergangenheit). seit = depuis, in = dans (Zukunft)."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich ___ gern Sport, zum Beispiel Fußball.",
          optionen: ["treibe", "fahre", "gehe"], richtig: 0,
          regel: "Sport treiben = faire du sport (umgangssprachlich auch: Sport machen). sportlich = sportif."
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Wenn", "es", "kalt", "ist,", "trinken", "wir", "Glühwein."],
          loesung: "Wenn es kalt ist, trinken wir Glühwein.",
          regel: "Im wenn-Satz steht das Verb am Ende. Danach kommt sofort das Verb des Hauptsatzes."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Hast du ___ einen Kuli als auch einen Bleistift?",
          optionen: ["sowohl", "weder", "entweder"], richtig: 0,
          regel: "Wiederholung (29.11.): sowohl … als auch = à la fois … et."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich habe dich auf dem Foto sofort ___. (erkennen)",
          antworten: ["erkannt"],
          regel: "Wiederholung (29.11.): erkennen → hat erkannt (kein ge-, weil er-)."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Im Winter kleide ich ___ warm.",
          optionen: ["mich", "mir", "sich"], richtig: 0,
          regel: "Wiederholung (29.11.): sich kleiden ist reflexiv (Akkusativ): ich kleide mich."
        },
        {
          typ: "mc", stufe: 2,
          frage: "___ meiner Freundinnen wohnt in Paris.",
          optionen: ["Eine", "Einer", "Ein"], richtig: 0,
          regel: "Wiederholung (29.11.): eine meiner Freundinnen (feminin), einer meiner Freunde (maskulin)."
        },
        {
          typ: "satz", stufe: 1,
          woerter: ["Üblicherweise", "trinke", "ich", "im", "Winter", "Tee."],
          loesung: "Üblicherweise trinke ich im Winter Tee.",
          regel: "Wiederholung (27.11.): Nach üblicherweise am Satzanfang steht das Verb auf Position 2."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Weihnachtsmärkte in Frankreich und in Deutschland oder Österreich: Was ist gleich, was ist anders? Was ist deine Meinung? Sprich etwa 1 Minute. Nimm dich auf und höre dich an.",
          hinweis: "Bezüglich des Weihnachtsmarktes … / Meiner Meinung nach … / Dort trinkt man Glühwein … / Die Franzosen versuchen, … nachzuahmen."
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Du lädst einen Freund nach Paris ein. Schreibe ihm eine kurze Nachricht (5 Sätze).",
          checkliste: [
            "Ich habe einladen richtig benutzt (ich lade dich … ein / ich werde dich … einladen).",
            "Ich habe einen Satz mit vor … Jahren geschrieben.",
            "Ich habe bezüglich + Genitiv benutzt.",
            "Ich habe vertrauen + Dativ benutzt."
          ],
          muster: "Hallo Paul, vor drei Jahren warst du zum letzten Mal in Paris. Deshalb lade ich dich im Dezember zu mir ein. Ich werde dich in ein gutes Restaurant einladen, dort gibt es einen tollen Lammbraten. Bezüglich des Hotels musst du dir keine Sorgen machen, du schläfst bei mir. Vertrau mir, es wird super!"
        }
      ]
    },
    {
      id: "2026-12-03",
      titel: "vor + Dativ, Interesse an / sich interessieren für, braten und backen",
      vokabeln: [
        { de: "vor (+ Dativ)", fr: "devant", en: "in front of", beispiel: "Vor dem Haus steht ein Baum." },
        { de: "das Ladegerät", fr: "le chargeur", en: "the charger", beispiel: "Hast du ein Ladegerät für mein Handy?" },
        { de: "klingeln", fr: "sonner", en: "to ring", beispiel: "Mein Handy hat geklingelt." },
        { de: "aufpassen", fr: "faire attention", en: "to be careful, to pay attention", beispiel: "Pass auf, die Straße ist glatt!" },
        { de: "der Wunschzettel", fr: "la liste de souhaits (de Noël)", en: "the wish list", beispiel: "Die Kinder schreiben einen Wunschzettel für Weihnachten." },
        { de: "das Sonderangebot", fr: "l'offre spéciale, la promotion", en: "the special offer", beispiel: "Im Supermarkt gibt es heute ein Sonderangebot." },
        { de: "die Besonderheit", fr: "la particularité", en: "the special feature", beispiel: "Die Besonderheit dieser Stadt ist ihr alter Markt." },
        { de: "Interesse haben an (+ Dativ)", fr: "s'intéresser à, avoir de l'intérêt pour", en: "to be interested in", beispiel: "Ich habe Interesse an der deutschen Geschichte." },
        { de: "ersetzen (+ Akkusativ)", fr: "remplacer", en: "to replace", beispiel: "Der Trainer ersetzt den Spieler durch einen Ersatzspieler." },
        { de: "braten", fr: "faire cuire (à la poêle), rôtir", en: "to fry, to roast", beispiel: "Ich brate das Fleisch in der Pfanne." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["das Ladegerät", "le chargeur"], ["der Wunschzettel", "la liste de souhaits"], ["das Sonderangebot", "l'offre spéciale"], ["die Metzgerei", "la boucherie"], ["der Ersatzspieler", "le remplaçant"]],
          regel: "Neue Wörter der Stunde."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Das Auto steht ___ dem Haus.",
          optionen: ["vor", "für", "seit"], richtig: 0,
          regel: "vor + Dativ (Frage: wo?): vor dem Haus = devant la maison."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Vor ___ habe ich mich nicht geschämt, Fehler zu machen. (du)",
          antworten: ["dir"],
          regel: "vor + Dativ: vor dir, vor ihm, vor ihr. Man schämt sich vor jemandem."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Mein Handy ist fast leer. Jetzt lädt es ___ auf.",
          optionen: ["sich", "es", "ihm"], richtig: 0,
          regel: "etwas aufladen = recharger quelque chose (Ich lade das Handy auf). sich aufladen = se charger (Das Handy lädt sich auf)."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Heute Morgen hat mein Wecker um sechs Uhr ___. (klingeln)",
          antworten: ["geklingelt"],
          regel: "Perfekt: klingeln → hat geklingelt."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Pass bitte ___, die Straße ist glatt!",
          optionen: ["auf", "an", "ein"], richtig: 0,
          regel: "aufpassen ist trennbar: Ich passe auf. Pass auf! Perfekt: Ich habe aufgepasst."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich habe großes Interesse ___ der deutschen Geschichte.",
          optionen: ["an", "für", "auf"], richtig: 0,
          regel: "Interesse haben an + Dativ. Aber: sich interessieren für + Akkusativ."
        },
        {
          typ: "mc", stufe: 3,
          frage: "Ich interessiere mich für ___ deutsche Geschichte.",
          optionen: ["die", "der", "den"], richtig: 0,
          regel: "für + Akkusativ, die Geschichte ist feminin → für die Geschichte. Vergleiche: Interesse an der Geschichte (Dativ)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Der Trainer ersetzt ___ müden Spieler durch einen Ersatzspieler.",
          optionen: ["den", "dem", "des"], richtig: 0,
          regel: "ersetzen + Akkusativ: jemanden/etwas durch jemanden/etwas ersetzen (remplacer par)."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Am Sonntag ___ ich Fleisch in der Pfanne.",
          optionen: ["brate", "backe", "trinke"], richtig: 0,
          regel: "braten = Fleisch in der Pfanne oder im Ofen. backen = Brot und Kuchen (in der Bäckerei)."
        },
        {
          typ: "luecke", stufe: 3,
          text: "Mein Vater ___ jeden Sonntag ein Hähnchen. (braten)",
          antworten: ["brät"],
          regel: "braten ist unregelmäßig: ich brate, du brätst, er/sie brät."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich schreibe einen ___ für Weihnachten. (Wunsch + Zettel)",
          antworten: ["Wunschzettel"],
          regel: "Zusammengesetzte Nomen: Das letzte Wort bestimmt den Artikel: der Zettel → der Wunschzettel."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich vertraue ___ Bruder.",
          optionen: ["meinem", "meinen", "mein"], richtig: 0,
          regel: "Wiederholung (30.11.): vertrauen + Dativ: meinem Bruder, meiner Schwester."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Bezüglich ___ Wetters haben wir dieselbe Meinung.",
          optionen: ["des", "dem", "das"], richtig: 0,
          regel: "Wiederholung (30.11.): bezüglich + Genitiv: das Wetter → des Wetters."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich werde dich in Paris zum Essen ___. (inviter)",
          antworten: ["einladen"],
          regel: "Wiederholung (30.11.): einladen = inviter, aufladen = recharger."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Gestern Abend hat es in Innsbruck ___. (schneien)",
          antworten: ["geschneit"],
          regel: "Wiederholung (29.11.): schneien → es hat geschneit."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich muss mich ___ der Polizei ausweisen.",
          optionen: ["bei", "mit", "an"], richtig: 0,
          regel: "Wiederholung (29.11.): sich ausweisen bei + Dativ: bei der Polizei."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Was steht auf deinem Wunschzettel für Weihnachten? Wofür interessierst du dich im Moment? Sprich etwa 1 Minute. Nimm dich auf und höre dich an.",
          hinweis: "Auf meinem Wunschzettel steht … / Ich interessiere mich für … / Ich habe Interesse an … / Ein neues Ladegerät wäre praktisch."
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Du bereitest ein Weihnachtsessen vor. Schreibe 5 Sätze: Was kaufst du in der Bäckerei, was in der Metzgerei? Was brätst du, was bäckst du?",
          checkliste: [
            "Ich habe braten und backen richtig benutzt (ich brate, er brät / ich backe).",
            "Ich habe das Wort Sonderangebot benutzt.",
            "Ich habe Interesse an + Dativ oder sich interessieren für + Akkusativ benutzt.",
            "Ich habe vor + Dativ benutzt."
          ],
          muster: "Am Samstag gehe ich zuerst in die Bäckerei und kaufe frisches Brot. Danach gehe ich in die Metzgerei, denn dort gibt es ein Sonderangebot für Lammfleisch. Am Abend brate ich das Fleisch im Ofen, und meine Schwester bäckt einen Kuchen. Vor dem Essen trinken wir einen Glühwein. Meine Gäste haben großes Interesse an der französischen Küche!"
        }
      ]
    },
    {
      id: "2026-12-04",
      titel: "nach oder zu, Reparatur, Glätte, erraten, sich verbessern",
      vokabeln: [
        { de: "die Reparatur / reparieren", fr: "la réparation / réparer", en: "the repair / to repair", beispiel: "Die Reparatur von meinem Handy war teuer." },
        { de: "die Klingel", fr: "la sonnette", en: "the doorbell", beispiel: "Die Klingel an der Tür ist kaputt." },
        { de: "die Glocke", fr: "la cloche", en: "the bell", beispiel: "Im Turm der Kirche hängt eine Glocke." },
        { de: "glatt", fr: "glissant (verglacé), lisse", en: "slippery, smooth", beispiel: "Pass auf, die Straße ist glatt!" },
        { de: "die Glätte", fr: "le verglas", en: "black ice", beispiel: "Bei Glätte fahre ich langsam." },
        { de: "raten / erraten", fr: "deviner / deviner (juste)", en: "to guess / to guess correctly", beispiel: "Rate mal, wer heute kommt! – Du hast es erraten!" },
        { de: "das Gebirge", fr: "la montagne, le massif", en: "the mountains", beispiel: "Im Winter fahre ich gern ins Gebirge." },
        { de: "der Berg, die Berge", fr: "la montagne, les montagnes", en: "the mountain", beispiel: "Am Wochenende fahren wir in die Berge." },
        { de: "die Verbesserung", fr: "l'amélioration", en: "the improvement", beispiel: "Das ist eine große Verbesserung." },
        { de: "sich verbessern", fr: "s'améliorer", en: "to improve", beispiel: "Mein Deutsch hat sich verbessert." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["die Reparatur", "la réparation"], ["die Glätte", "le verglas"], ["das Gebirge", "le massif, la montagne"], ["die Verbesserung", "l'amélioration"], ["die Klingel", "la sonnette"]],
          regel: "Neue Wörter der Stunde."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Mein Fahrrad ist kaputt. Ich muss es ___. (réparer)",
          antworten: ["reparieren"],
          regel: "reparieren = réparer. Verben auf -ieren: Perfekt ohne ge- (hat repariert)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Mein Handy ist kaputt. Die ___ kostet 80 Euro.",
          optionen: ["Reparatur", "Reparation", "Reparieren"], richtig: 0,
          regel: "die Reparatur = la réparation (Achtung: nicht „Reparation“)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Heute Abend fahre ich ___ Hause.",
          optionen: ["nach", "zu", "zum"], richtig: 0,
          regel: "nach Hause = Richtung (wohin?). zu Hause = Ort (wo?): Ich bin zu Hause."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Im Sommer fliege ich ___ Spanien.",
          optionen: ["nach", "zu", "in"], richtig: 0,
          regel: "nach + Länder und Städte ohne Artikel: nach Spanien, nach Wien."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Am Sonntag gehe ich ___ Kirche.",
          optionen: ["zur", "zum", "nach"], richtig: 0,
          regel: "zu + Dativ: die Kirche → zu der = zur. der Markt → zu dem = zum."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Heute Nachmittag gehe ich ___ Arzt. (zu + der)",
          antworten: ["zum"],
          regel: "zu + Dativ: der Arzt → zu dem Arzt = zum Arzt."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Im Winter fahre ich gern in ___ Berge.",
          optionen: ["die", "den", "der"], richtig: 0,
          regel: "in + Akkusativ (wohin?): die Berge (Plural) → in die Berge; das Gebirge → ins Gebirge."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Bei ___ fahre ich sehr langsam.",
          optionen: ["Glätte", "Glatt", "Glocke"], richtig: 0,
          regel: "glatt (Adjektiv) → die Glätte (Nomen) = le verglas."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Richtig! Du hast es ___. (erraten, Perfekt)",
          antworten: ["erraten"],
          regel: "erraten – erriet – hat erraten: kein ge-, weil er- (Partizip = Infinitiv)."
        },
        {
          typ: "mc", stufe: 3,
          frage: "Mein Deutsch hat ___ stark verbessert.",
          optionen: ["sich", "mich", "es"], richtig: 0,
          regel: "sich verbessern = s'améliorer: Mein Deutsch verbessert sich. Ich verbessere mich."
        },
        {
          typ: "mc", stufe: 1,
          frage: "An der Tür ist eine ___. Drück bitte darauf!",
          optionen: ["Klingel", "Glocke", "Glätte"], richtig: 0,
          regel: "die Klingel = la sonnette (an der Tür). die Glocke = la cloche (in der Kirche)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Im Turm der Kirche hängt eine große ___.",
          optionen: ["Glocke", "Klingel", "Reparatur"], richtig: 0,
          regel: "die Glocke = la cloche. Die Glocken läuten."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich interessiere mich ___ Fußball.",
          optionen: ["für", "an", "auf"], richtig: 0,
          regel: "Wiederholung (03.12.): sich interessieren für + Akkusativ, aber Interesse haben an + Dativ."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Meine Mutter ___ heute einen Kuchen. (backen, Präsens)",
          antworten: ["backt", "bäckt"],
          regel: "Wiederholung (03.12.): backen: sie backt (heute üblich) oder sie bäckt. braten: sie brät."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich vertraue ___ Schwester.",
          optionen: ["meiner", "meine", "meinen"], richtig: 0,
          regel: "Wiederholung (30.11.): vertrauen + Dativ: die Schwester → meiner Schwester."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Kinder ahmen ihre Eltern oft ___. (nachahmen)",
          antworten: ["nach"],
          regel: "Wiederholung (30.11.): nachahmen ist trennbar: Kinder ahmen … nach."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wir treffen uns ___ dem Kino.",
          optionen: ["vor", "für", "seit"], richtig: 0,
          regel: "Wiederholung (03.12.): vor + Dativ (wo?): vor dem Kino = devant le cinéma."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Was hast du schon einmal reparieren lassen? Und: Was hat sich in deinem Deutsch verbessert? Sprich etwa 1 Minute. Nimm dich auf und höre dich an.",
          hinweis: "Die Reparatur von … war teuer. / Ich bin zum … gegangen. / Mein Deutsch hat sich verbessert, weil … / Das ist eine große Verbesserung."
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Du planst einen Ausflug in die Berge im Winter. Schreibe 5 Sätze.",
          checkliste: [
            "Ich habe nach und zu richtig benutzt (nach Hause, zum Bahnhof …).",
            "Ich habe in die Berge oder ins Gebirge benutzt.",
            "Ich habe glatt oder die Glätte benutzt.",
            "Jeder Satz hat das Verb auf Position 2 (oder am Ende im Nebensatz)."
          ],
          muster: "Am Samstag fahre ich mit Freunden in die Berge. Zuerst gehen wir zum Bahnhof und fahren mit dem Zug ins Gebirge. Dort ist es sehr kalt, und auf den Wegen gibt es oft Glätte. Deshalb passen wir gut auf, weil die Straßen glatt sind. Am Abend fahren wir müde, aber glücklich nach Hause."
        }
      ]
    },
    {
      id: "2026-12-06",
      titel: "warum/weil, Perfekt mit sein, behalten, still/leise, Wortbildung",
      vokabeln: [
        { de: "behalten", fr: "garder", en: "to keep", beispiel: "Der Techniker muss meinen Computer zwei Tage behalten." },
        { de: "aus Spaß", fr: "pour rire, pour rigoler", en: "for fun", beispiel: "Das habe ich nur aus Spaß gesagt." },
        { de: "die Stille / still", fr: "le silence / silencieux, calme", en: "the silence / quiet, still", beispiel: "In der Nacht ist die Glocke still." },
        { de: "leise", fr: "doucement, à voix basse", en: "quiet, quietly", beispiel: "Sprich bitte leise, das Baby schläft." },
        { de: "der Knochenbruch", fr: "la fracture", en: "the bone fracture", beispiel: "Nach dem Unfall hatte er einen Knochenbruch." },
        { de: "der Fahrradfahrer / die Fahrradfahrerin", fr: "le cycliste / la cycliste", en: "the cyclist", beispiel: "Tadej Pogačar ist ein sehr bekannter Fahrradfahrer." },
        { de: "die Präsidentschaft", fr: "la présidence", en: "the presidency", beispiel: "Die Präsidentschaft dauert in Frankreich fünf Jahre." },
        { de: "die Präsidentschaftswahl", fr: "l'élection présidentielle", en: "the presidential election", beispiel: "Weißt du, wann die Präsidentschaftswahl stattfindet?" },
        { de: "stattfinden", fr: "avoir lieu", en: "to take place", beispiel: "Das Turnier findet im Mai statt." },
        { de: "die Kultur", fr: "la culture", en: "the culture", beispiel: "Ich interessiere mich für die französische Kultur." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["behalten", "garder"], ["stattfinden", "avoir lieu"], ["aus Spaß", "pour rire"], ["der Knochenbruch", "la fracture"], ["die Präsidentschaftswahl", "l'élection présidentielle"]],
          regel: "Neue Wörter der Stunde."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Welcher Artikel passt? ___ Kultur, ___ Reparatur, ___ Natur",
          optionen: ["die", "der", "das"], richtig: 0,
          regel: "Nomen auf -tur sind feminin: die Kultur, die Reparatur, die Natur, die Temperatur."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Der Techniker ist mit meinem Computer nach Hause ___. (kommen, Perfekt)",
          antworten: ["gekommen"],
          regel: "kommen ist ein Bewegungsverb: Perfekt mit sein → er ist gekommen."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Der Techniker sagt: „Ich muss deinen Computer ___.“",
          optionen: ["behalten", "behält", "behaltet"], richtig: 0,
          regel: "Modalverb (muss) + Infinitiv am Ende: … behalten. Präsens: ich behalte, du behältst, er behält."
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Die", "Straße", "ist", "glatt,", "weil", "es", "Eis", "gibt."],
          loesung: "Die Straße ist glatt, weil es Eis gibt.",
          regel: "weil = parce que: Im weil-Satz steht das konjugierte Verb am Ende: …, weil es Eis gibt."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Warum bleibst du heute zu Hause? – Weil ich ___.",
          optionen: ["krank bin", "bin krank", "krank sein"], richtig: 0,
          regel: "Auch eine kurze Antwort mit weil ist ein Nebensatz: Verb am Ende → Weil ich krank bin."
        },
        {
          typ: "mc", stufe: 2,
          frage: "In der Bibliothek muss man ___ sprechen.",
          optionen: ["leise", "still", "Stille"], richtig: 0,
          regel: "leise = nicht laut (beim Sprechen, bei Musik). still = ohne Geräusch oder ohne Bewegung: Die Glocke ist still. Sei still!"
        },
        {
          typ: "mc", stufe: 2,
          frage: "Von 22 Uhr bis 8 Uhr ist die Glocke der Kirche ___.",
          optionen: ["still", "leise", "Stille"], richtig: 0,
          regel: "still = man hört gar nichts. die Stille ist das Nomen: In der Nacht herrscht Stille."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Das war kein Ernst. Ich habe das nur aus ___ gesagt.",
          optionen: ["Spaß", "Spaßen", "spaßig"], richtig: 0,
          regel: "aus Spaß = pour rire. Gegenteil: im Ernst."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Die Präsidentschaftswahl ___ im Frühling statt. (stattfinden)",
          antworten: ["findet"],
          regel: "stattfinden ist trennbar: Die Wahl findet … statt."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wer Fahrrad fährt, ist ein ___.",
          optionen: ["Fahrradfahrer", "Fahrradfahrt", "Fahrradfahren"], richtig: 0,
          regel: "Wortbildung: fahren → der Fahrer (Person), die Fahrt (Reise). Fahrrad + Fahrer = der Fahrradfahrer."
        },
        {
          typ: "mc", stufe: 3,
          frage: "Der Präsident → die ___ (la présidence)",
          optionen: ["Präsidentschaft", "Präsidentheit", "Präsidentung"], richtig: 0,
          regel: "-schaft bildet feminine Nomen: die Präsidentschaft, die Freundschaft, die Mannschaft."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich bin gestern ___ Hause geblieben.",
          optionen: ["zu", "nach", "zum"], richtig: 0,
          regel: "Wiederholung (04.12.): zu Hause = wo? nach Hause = wohin?"
        },
        {
          typ: "mc", stufe: 1,
          frage: "An der Tür ist eine ___, in der Kirche ist eine Glocke.",
          optionen: ["Klingel", "Glätte", "Reparatur"], richtig: 0,
          regel: "Wiederholung (04.12.): die Klingel = la sonnette (an der Tür), die Glocke = la cloche."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Mein Deutsch hat ___ stark verbessert.",
          antworten: ["sich"],
          regel: "Wiederholung (04.12.): sich verbessern ist reflexiv."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich interessiere mich ___ Geschichte.",
          optionen: ["für", "an", "auf"], richtig: 0,
          regel: "Wiederholung (03.12.): sich interessieren für + Akkusativ."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich vertraue ___ Arzt.",
          optionen: ["meinem", "meinen", "mein"], richtig: 0,
          regel: "Wiederholung (30.11.): vertrauen + Dativ: der Arzt → meinem Arzt."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Hattest du schon einmal einen Unfall oder einen Knochenbruch (beim Sport, beim Skifahren …)? Erzähle etwa 1 Minute: Was ist passiert und warum?",
          hinweis: "Ich bin … gefahren/gelaufen. / Ich bin gefallen, weil … / Ich hatte einen Knochenbruch. / Seitdem passe ich besser auf."
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Ein Ereignis, das bald stattfindet (Turnier, Wahl, Konzert …): Schreibe 5 Sätze.",
          checkliste: [
            "Ich habe stattfinden richtig benutzt (findet … statt).",
            "Ich habe einen Satz mit warum/weil geschrieben (Verb am Ende).",
            "Ich habe einen Satz im Perfekt mit sein geschrieben (bin gekommen/gefahren …).",
            "Ich habe ein Nomen auf -tur oder -schaft benutzt."
          ],
          muster: "Im Mai findet in meiner Stadt ein Fußballturnier statt. Ich freue mich sehr darauf, weil ich als Schiedsrichter pfeifen darf. Letztes Jahr bin ich mit meinen Freunden zum Turnier gefahren. Die Mannschaften kamen aus ganz Frankreich. Warum ich das mag? Weil Fußball für mich ein Teil der Kultur ist."
        }
      ]
    },
    {
      id: "2026-12-07",
      titel: "behalten, n-Deklination (Kommilitone), Knochen und Fahrräder, Geschäfte",
      vokabeln: [
        { de: "behalten (hat behalten)", fr: "garder", en: "to keep", beispiel: "Der Techniker hat meinen Computer einen Tag behalten." },
        { de: "sich räuspern", fr: "se racler la gorge", en: "to clear one's throat", beispiel: "Du hast dich geräuspert." },
        { de: "der Kommilitone / die Kommilitonin", fr: "le / la camarade de faculté", en: "the fellow student", beispiel: "Gestern bin ich mit einem Kommilitonen gelaufen." },
        { de: "die Waffel, die Waffeln", fr: "la gaufre, les gaufres", en: "the waffle", beispiel: "In Brüssel habe ich Waffeln gegessen." },
        { de: "der Knochen / der Knochenbruch", fr: "l'os / la fracture", en: "the bone / the fracture", beispiel: "Das Schlüsselbein ist ein Knochen." },
        { de: "die Niere", fr: "le rein", en: "the kidney", beispiel: "Der Mensch hat zwei Nieren." },
        { de: "das Fahrrad, die Fahrräder", fr: "le vélo, les vélos", en: "the bicycle", beispiel: "Ich fahre mit dem Fahrrad zur Uni." },
        { de: "die Socke, die Socken", fr: "la chaussette", en: "the sock", beispiel: "Im Winter trage ich warme Socken." },
        { de: "der Gehstock", fr: "la canne", en: "the walking stick", beispiel: "Mein Großvater geht mit einem Gehstock." },
        { de: "schneien (es schneit)", fr: "neiger", en: "to snow", beispiel: "Es schneit nicht mehr." },
        { de: "der Buchladen / die Bäckerei / die Metzgerei", fr: "la librairie / la boulangerie / la boucherie", en: "the bookshop / the bakery / the butcher's", beispiel: "Brot kaufe ich in der Bäckerei." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["der Buchladen", "la librairie"], ["die Bäckerei", "la boulangerie"], ["die Metzgerei", "la boucherie"], ["die Niere", "le rein"]],
          regel: "Geschäfte auf -erei: die Bäckerei, die Metzgerei (immer feminin)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Der Techniker hat meinen Computer einen Tag ___.",
          optionen: ["behaltet", "behalten", "gebehalten"], richtig: 1,
          regel: "behalten hat die Vorsilbe be- → kein ge-: hat behalten."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Gestern Abend bin ich mit einem ___ gelaufen.",
          optionen: ["Kommilitone", "Kommilitonen", "Kommilitonem"], richtig: 1,
          regel: "n-Deklination: der Kommilitone → mit einem Kommilitonen (auch im Akkusativ und Genitiv -n)."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Gestern Abend ___ ich mit einem Kommilitonen gelaufen. (sein)",
          antworten: ["bin"],
          regel: "laufen = Bewegung → Perfekt mit sein: ich bin gelaufen."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Du hast ___ geräuspert. (Reflexivpronomen)",
          antworten: ["dich"],
          regel: "sich räuspern ist reflexiv: ich räuspere mich, du räusperst dich."
        },
        {
          typ: "mc", stufe: 1,
          frage: "In unserer Garage stehen drei ___.",
          optionen: ["Fahrrads", "Fahrräder", "Fahrrade"], richtig: 1,
          regel: "das Fahrrad → die Fahrräder (Umlaut + -er)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Er ist vom Fahrrad gefallen und hat sich das Schlüsselbein ___.",
          optionen: ["gebrochen", "gebrecht", "gebracht"], richtig: 0,
          regel: "brechen – brach – hat gebrochen. Achtung: gebracht kommt von bringen."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ein Bruch des Knochens heißt der ___.",
          antworten: ["Knochenbruch"],
          regel: "Zusammengesetztes Nomen: der Knochen + der Bruch = der Knochenbruch (Artikel vom letzten Wort)."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Draußen ist alles weiß. Es ___.",
          optionen: ["schneit", "schneien", "geschneit"], richtig: 0,
          regel: "schneien: es schneit (3. Person Singular)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Fleisch und Wurst kauft man in der ___.",
          optionen: ["Metzgerei", "Bäckerei", "Buchladen"], richtig: 0,
          regel: "die Metzgerei = la boucherie. In Österreich sagt man auch Fleischhauerei."
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Du", "kennst", "einen", "Kommilitonen,", "mit", "dem", "du", "läufst"],
          loesung: "Du kennst einen Kommilitonen, mit dem du läufst",
          regel: "Relativsatz: Präposition + Relativpronomen (mit dem), das Verb steht am Ende."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die Präsidentschaftswahl findet im April ___.",
          optionen: ["statt", "an", "ab"], richtig: 0,
          regel: "Wiederholung (06.12.): stattfinden ist trennbar: Die Wahl findet im April statt."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Morgen fahre ich ___ Bäckerei.",
          optionen: ["nach", "zur", "nach der"], richtig: 1,
          regel: "Wiederholung (04.12.): zu für Geschäfte und Personen (zur Bäckerei), nach für Städte, Länder und nach Hause."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Mein Deutsch hat ___ verbessert. (Reflexivpronomen)",
          antworten: ["sich"],
          regel: "Wiederholung (04.12.): sich verbessern: Mein Deutsch hat sich verbessert."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich habe großes Interesse ___ Medizin.",
          optionen: ["an", "für", "über"], richtig: 0,
          regel: "Wiederholung (03.12.): Interesse haben an + Dativ, aber sich interessieren für + Akkusativ."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Erzähle von deiner Woche: Was hast du mit Kommilitonen gemacht, wohin bist du gefahren, wie war das Wetter? Sprich etwa eine Minute.",
          hinweis: "Am Montag bin ich mit einem Kommilitonen … / Danach bin ich zur … gefahren / Es hat geschneit …"
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Beschreibe einen Unfall oder eine Verletzung (echt oder erfunden) in 5 Sätzen.",
          checkliste: [
            "Ich habe das Perfekt mit sein (gefallen, gefahren) und mit haben (gebrochen) benutzt.",
            "Ich habe ein Wort aus der Anatomie benutzt (der Knochen, das Schlüsselbein …).",
            "Ich habe einen Relativsatz geschrieben (…, mit dem …).",
            "Die Verben in Nebensätzen stehen am Ende."
          ],
          muster: "Letzten Winter bin ich mit dem Fahrrad gefahren, obwohl es geschneit hat. Die Straße war glatt und ich bin gefallen. Ich habe mir das Schlüsselbein gebrochen. Ein Kommilitone, mit dem ich unterwegs war, hat den Notarzt gerufen. Zum Glück war es nur ein kleiner Knochenbruch."
        }
      ]
    },
    {
      id: "2026-12-10",
      titel: "erleiden, n-Deklination (Kieferorthopäde), beraten, entweder … oder",
      vokabeln: [
        { de: "erleiden (hat erlitten)", fr: "subir", en: "to suffer", beispiel: "Du hast keinen Knochenbruch erlitten." },
        { de: "die Meinung ändern", fr: "changer d'avis", en: "to change one's mind", beispiel: "Du hast deine Meinung geändert." },
        { de: "der Kieferorthopäde / die Kieferorthopädin", fr: "l'orthodontiste", en: "the orthodontist", beispiel: "Ich gehe heute zum Kieferorthopäden." },
        { de: "der Kiefer", fr: "la mâchoire (maxillaire, mandibule)", en: "the jaw", beispiel: "Der Unterkiefer ist beweglich." },
        { de: "beraten (berät, hat beraten)", fr: "conseiller", en: "to advise", beispiel: "Viele Fußballspieler haben einen Berater, der sie berät." },
        { de: "der Berater / die Beraterin", fr: "le conseiller / la conseillère", en: "the adviser", beispiel: "Viele Fußballspieler haben einen Berater." },
        { de: "entweder … oder", fr: "ou … ou, soit … soit", en: "either … or", beispiel: "Die Wahl findet entweder am 11. oder am 18. April statt." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 2,
          frage: "Zum Glück hast du keinen Knochenbruch ___.",
          optionen: ["erleidet", "erlitten", "geerlitten"], richtig: 1,
          regel: "erleiden – erlitt – hat erlitten (unregelmäßig, kein ge- wegen er-)."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Du hast deine Meinung ___. (ändern, Perfekt)",
          antworten: ["geändert"],
          regel: "ändern ist regelmäßig: hat geändert."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Heute gehe ich zum ___.",
          optionen: ["Kieferorthopäde", "Kieferorthopäden", "Kieferorthopädem"], richtig: 1,
          regel: "n-Deklination: der Kieferorthopäde → zum (zu dem) Kieferorthopäden."
        },
        {
          typ: "mc", stufe: 2,
          frage: "___ Kiefer besteht aus Oberkiefer und Unterkiefer.",
          optionen: ["Der", "Das", "Die"], richtig: 0,
          regel: "der Kiefer (Knochen) – Achtung: die Kiefer ist ein Baum (le pin)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Nach dem Training gehe ich ___.",
          optionen: ["nach Hause", "zu Hause", "zum Hause"], richtig: 0,
          regel: "nach Hause = Richtung (wohin?), zu Hause = Ort (wo?)."
        },
        {
          typ: "luecke", stufe: 3,
          text: "Mein Berater ___ mich sehr gut. (beraten, Präsens)",
          antworten: ["berät"],
          regel: "beraten wie raten: ich berate, du berätst, er berät (a → ä)."
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "fahre", "entweder", "mit", "dem", "Bus", "oder", "mit", "dem", "Fahrrad"],
          loesung: "Ich fahre entweder mit dem Bus oder mit dem Fahrrad",
          regel: "entweder … oder verbindet zwei Möglichkeiten; das Verb steht normal auf Position 2."
        },
        {
          typ: "mc", stufe: 3,
          frage: "Die Wahl findet entweder am 11. ___ am 18. April statt.",
          optionen: ["oder", "noch", "als"], richtig: 0,
          regel: "entweder … oder (soit … soit). weder … noch = ni … ni."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Der Techniker hat meinen Computer einen Tag ___.",
          optionen: ["behalten", "behaltet", "gehalten"], richtig: 0,
          regel: "Wiederholung (07.12.): behalten → hat behalten."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich treffe mich mit einem ___.",
          optionen: ["Kommilitone", "Kommilitonen", "Kommilitons"], richtig: 1,
          regel: "Wiederholung (07.12.): n-Deklination wie beim Kieferorthopäden."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Im Winter trage ich warme ___. (les chaussettes)",
          antworten: ["Socken"],
          regel: "Wiederholung (07.12.): die Socke → die Socken."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Gestern ___ es den ganzen Tag geschneit.",
          optionen: ["hat", "ist", "wird"], richtig: 0,
          regel: "Wiederholung (07.12.): Wetterverben bilden das Perfekt mit haben: es hat geschneit."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Hast du schon einmal deine Meinung über etwas Wichtiges geändert? Erzähle, warum. Sprich etwa eine Minute.",
          hinweis: "Früher habe ich gedacht, dass … / Dann habe ich meine Meinung geändert, weil … / Jetzt …"
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Was machst du am Wochenende? Schreibe 4 Sätze mit Möglichkeiten.",
          checkliste: [
            "Ich habe entweder … oder benutzt.",
            "Ich habe nach Hause oder zu Hause richtig benutzt.",
            "Ich habe ein Wort mit n-Deklination benutzt (zum Kieferorthopäden, mit einem Kommilitonen).",
            "Ich habe einen Satz mit weil oder dass geschrieben (Verb am Ende)."
          ],
          muster: "Am Samstag fahre ich entweder in die Berge oder ich bleibe zu Hause. Wenn das Wetter gut ist, gehe ich mit einem Kommilitonen wandern. Am Abend fahre ich nach Hause, weil ich müde bin. Am Sonntag lerne ich entweder Anatomie oder Deutsch."
        }
      ]
    },
    {
      id: "2026-12-11",
      titel: "morgig/heutig/gestrig, geschehen, bestrafen + Akk., widersprechen + Dat., wider/wieder",
      vokabeln: [
        { de: "heilig", fr: "saint", en: "holy", beispiel: "Heiligabend ist am 24. Dezember." },
        { de: "schmieden / der Schmied", fr: "forger / le forgeron", en: "to forge / the blacksmith", beispiel: "Ich habe einen Plan geschmiedet." },
        { de: "morgig / heutig / gestrig", fr: "de demain / d'aujourd'hui / d'hier", en: "tomorrow's / today's / yesterday's", beispiel: "Am morgigen Samstag fahre ich zum Markt." },
        { de: "geschehen (geschieht, ist geschehen)", fr: "se passer, arriver", en: "to happen", beispiel: "Was ist gestern geschehen?" },
        { de: "tippen", fr: "taper (sur le clavier)", en: "to type", beispiel: "Du tippst sehr schnell." },
        { de: "bestrafen (+ Akk.) / die Strafe", fr: "punir / la punition, l'amende", en: "to punish / the punishment, the fine", beispiel: "Wer falsch parkt, bekommt eine Strafe." },
        { de: "widersprechen (+ Dat.) / der Widerspruch", fr: "contredire / la contradiction", en: "to contradict / the contradiction", beispiel: "Du widersprichst mir nicht." },
        { de: "der Widerstand", fr: "la résistance", en: "the resistance", beispiel: "Es gibt viel Widerstand gegen das neue Gesetz." },
        { de: "wiederkommen", fr: "revenir", en: "to come back", beispiel: "Ich komme nächste Woche wieder." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 2,
          frage: "Am ___ Samstag fahre ich zum Markt.",
          optionen: ["morgigen", "morgige", "morgigem"], richtig: 0,
          regel: "am (an dem) + Adjektiv → Endung -en: am morgigen Samstag, am heutigen Freitag, am gestrigen Donnerstag."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Am ___ Donnerstag bin ich ins Restaurant gegangen. (gestern → Adjektiv)",
          antworten: ["gestrigen"],
          regel: "gestern → gestrig, mit Endung: am gestrigen Donnerstag."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Morgen fahre ich ___ Markt.",
          optionen: ["nach dem", "zum", "zu"], richtig: 1,
          regel: "zu + dem = zum (Orte in der Stadt). nach nur für Städte, Länder und nach Hause."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich habe einen Plan ___.",
          optionen: ["geschmiedet", "geschmiedt", "schmiedet"], richtig: 0,
          regel: "schmieden ist regelmäßig; Stamm endet auf -d → geschmied-e-t."
        },
        {
          typ: "luecke", stufe: 3,
          text: "Du ___ mich gut. Du bist ein guter Berater. (beraten, Präsens)",
          antworten: ["berätst"],
          regel: "beraten: du berätst, er berät (nicht „du beratest“)."
        },
        {
          typ: "mc", stufe: 3,
          frage: "Die Präsidentschaftswahl ___ im April.",
          optionen: ["geschieht", "geschehet", "geschaht"], richtig: 0,
          regel: "geschehen: es geschieht (e → ie), Perfekt: es ist geschehen. Für Termine sagt man meist „findet statt“."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Was ___ gestern geschehen?",
          optionen: ["ist", "hat", "wird"], richtig: 0,
          regel: "geschehen bildet das Perfekt mit sein: Was ist geschehen?"
        },
        {
          typ: "mc", stufe: 2,
          frage: "Keine Polizei hat ___ bestraft.",
          optionen: ["dich", "dir", "du"], richtig: 0,
          regel: "bestrafen + Akkusativ: jemanden bestrafen → dich."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Du widersprichst ___ nicht.",
          optionen: ["mich", "mir", "ich"], richtig: 1,
          regel: "widersprechen + Dativ: jemandem widersprechen → mir."
        },
        {
          typ: "mc", stufe: 3,
          frage: "„Wider“ bedeutet „gegen“. Welches Wort passt? Der ___ gegen die Regierung war groß.",
          optionen: ["Widerstand", "Wiederstand", "Wiedersehen"], richtig: 0,
          regel: "wider = contre (Widerstand, Widerspruch), wieder = re- (wiederkommen, Wiedersehen)."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Auf Wieder___! (au revoir)",
          antworten: ["sehen"],
          regel: "wieder = noch einmal: Auf Wiedersehen!"
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Wenn", "du", "falsch", "parkst,", "bekommst", "du", "eine", "Strafe"],
          loesung: "Wenn du falsch parkst, bekommst du eine Strafe",
          regel: "Nach dem wenn-Satz kommt sofort das Verb: …, bekommst du …"
        },
        {
          typ: "luecke", stufe: 2,
          text: "Die Präsidentschaftswahl findet entweder im April ___ im Mai statt.",
          antworten: ["oder"],
          regel: "Wiederholung (10.12.): entweder … oder."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Du hast keinen Knochenbruch ___.",
          optionen: ["erlitten", "erleidet", "gelitten"], richtig: 0,
          regel: "Wiederholung (10.12.): erleiden → hat erlitten."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Er hat seine Meinung ___ des Schifahrens geändert.",
          optionen: ["bezüglich", "wegen dem", "über"], richtig: 0,
          regel: "Wiederholung (10.12.) + neu: bezüglich + Genitiv = concernant."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Am gestrigen Donnerstag warst du beim ___. (der Kieferorthopäde)",
          antworten: ["Kieferorthopäden"],
          regel: "Wiederholung (10.12.): n-Deklination: beim (bei dem) Kieferorthopäden."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Erzähle, was am gestrigen Tag geschehen ist und was du am morgigen Tag planst. Sprich etwa eine Minute.",
          hinweis: "Am gestrigen Donnerstag bin ich … / Am heutigen Freitag … / Am morgigen Samstag werde ich …"
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 5 Sätze über Regeln und Strafen (z. B. im Verkehr oder im Fußball).",
          checkliste: [
            "Ich habe bestrafen + Akkusativ oder die Strafe benutzt.",
            "Ich habe widersprechen + Dativ benutzt.",
            "Ich habe einen wenn-Satz geschrieben (danach Verb zuerst).",
            "Ich habe ein Wort mit wider- oder wieder- richtig geschrieben."
          ],
          muster: "Im Fußball bestraft der Schiedsrichter die Spieler, wenn sie foulen. Ein Spieler bekommt eine gelbe Karte als Strafe. Manchmal widerspricht der Spieler dem Schiedsrichter. Das ist keine gute Idee, denn dann bekommt er vielleicht noch eine Strafe. Nach dem Spiel kommen alle wieder zusammen."
        }
      ]
    },
    {
      id: "2026-12-15",
      titel: "Drucken, Eindruck, Druck – und widersprechen",
      vokabeln: [
        { de: "die Seife", en: "the soap", fr: "le savon", beispiel: "Die Seife riecht gut." },
        { de: "sich einseifen", en: "to soap oneself", fr: "se savonner", beispiel: "Ich habe mich eingeseift." },
        { de: "beten (für + Akk.)", en: "to pray (for)", fr: "prier (pour)", beispiel: "Ich habe für dich gebetet." },
        { de: "die Zahnspange", en: "the braces", fr: "l'appareil dentaire", beispiel: "Ich habe meine Zahnspange seit acht Jahren." },
        { de: "der Drucker / drucken", en: "the printer / to print", fr: "l'imprimante / imprimer", beispiel: "Der Techniker hat meinen Drucker einen Tag behalten." },
        { de: "der Ausdruck", en: "the expression", fr: "l'expression", beispiel: "„Fluctuat nec mergitur“ ist ein schöner Ausdruck." },
        { de: "der Eindruck", en: "the impression", fr: "l'impression", beispiel: "Mein erster Eindruck war sehr positiv." },
        { de: "der Druck", en: "the pressure", fr: "la pression", beispiel: "Am gestrigen Montag war der Druck sehr hoch." },
        { de: "kennenlernen", en: "to get to know", fr: "faire connaissance", beispiel: "Ich habe ihn an der Uni kennengelernt." },
        { de: "widerlegen", en: "to refute", fr: "réfuter", beispiel: "Ich widerlege deine These." },
        { de: "die Auswahl", en: "the choice, selection", fr: "le choix", beispiel: "Im Restaurant gab es zu viel Auswahl." },
        { de: "der Gefrierschrank", en: "the freezer", fr: "le congélateur", beispiel: "Viele Speisen kamen aus dem Gefrierschrank." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["der Drucker", "l'imprimante"], ["der Ausdruck", "l'expression"], ["der Eindruck", "l'impression"], ["der Druck", "la pression"], ["die Auswahl", "le choix"]],
          regel: "Eine Wortfamilie: drucken → der Drucker, der Ausdruck, der Eindruck, der Druck."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich habe ___ eingeseift.",
          optionen: ["mir", "mich", "sich"], richtig: 1,
          regel: "sich einseifen ist reflexiv mit Akkusativ: ich seife mich ein → ich habe mich eingeseift."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich habe für ___ gebetet. (toi)",
          antworten: ["dich"],
          regel: "für + Akkusativ: für dich, für ihn, für meine Familie."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich habe meine Zahnspange seit acht ___. (ans)",
          antworten: ["Jahren"],
          regel: "seit + Dativ; Dativ Plural bekommt -n: seit acht Jahren."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Mein erster ___ von Innsbruck war sehr positiv.",
          optionen: ["Ausdruck", "Druck", "Eindruck"], richtig: 2,
          regel: "der Eindruck = l'impression (was man fühlt/denkt). der Ausdruck = l'expression. der Druck = la pression."
        },
        {
          typ: "mc", stufe: 2,
          frage: "„Fluctuat nec mergitur“ ist ein schöner ___.",
          optionen: ["Ausdruck", "Eindruck", "Drucker"], richtig: 0,
          regel: "der Ausdruck = l'expression (eine feste Formulierung)."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Der Techniker hat meinen ___ einen Tag behalten. (imprimante)",
          antworten: ["Drucker"],
          regel: "drucken → der Drucker (Gerät, -er)."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Am heutigen Morgen hast du mir nicht ___. (widersprechen, Partizip)",
          antworten: ["widersprochen"],
          regel: "widersprechen ist nicht trennbar: Partizip ohne ge- → widersprochen."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Du widersprichst ___.",
          optionen: ["mich", "mir", "ich"], richtig: 1,
          regel: "widersprechen + Dativ: Du widersprichst mir. Ich widerspreche dir."
        },
        {
          typ: "mc", stufe: 3,
          frage: "Ich ___ dein Argument.",
          optionen: ["widerlege", "wiederlege", "widerspreche"], richtig: 0,
          regel: "widerlegen + Akkusativ (dein Argument). widersprechen braucht den Dativ (deinem Argument). wider = contre, ohne e."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Im Restaurant gab es zu viel ___. (choix)",
          antworten: ["Auswahl"],
          regel: "die Auswahl = le choix (Präteritum: es gab)."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Das Eis kommt aus dem ___. (congélateur)",
          antworten: ["Gefrierschrank"],
          regel: "gefrieren (geler) + der Schrank = der Gefrierschrank; aus + Dativ: aus dem Gefrierschrank."
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Bevor", "ich", "dich", "kennengelernt", "habe", ",", "habe", "ich", "anders", "gedacht", "."],
          loesung: "Bevor ich dich kennengelernt habe , habe ich anders gedacht .",
          regel: "Nebensatz mit bevor: Verb am Ende (kennengelernt habe). Danach beginnt der Hauptsatz mit dem Verb: habe ich …"
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wiederholung (11.12.): Am ___ Samstag fahre ich zum Markt. (demain)",
          optionen: ["morgen", "morgigen", "morgigem"], richtig: 1,
          regel: "Wiederholung (11.12.): am morgigen / heutigen / gestrigen + Tag (Dativ, Endung -en)."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wiederholung (11.12.): Ich habe einen Plan ___. (schmieden)",
          antworten: ["geschmiedet"],
          regel: "Wiederholung (11.12.): einen Plan schmieden → Partizip geschmiedet."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Wiederholung (11.12.): Wenn du in Innsbruck falsch parkst, bekommst du eine ___. (punition)",
          antworten: ["Strafe"],
          regel: "Wiederholung (11.12.): bestrafen → die Strafe."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wiederholung (10.12.): Im Sommer fahre ich ___ Frankreich.",
          optionen: ["zu", "nach", "in"], richtig: 1,
          regel: "Wiederholung (10.12.): nach + Städte, Länder ohne Artikel und nach Hause."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wiederholung (10.12.): Du hast keinen Knochenbruch ___. (erleiden)",
          antworten: ["erlitten"],
          regel: "Wiederholung (10.12.): erleiden → erlitten (ohne ge-, weil Vorsilbe er-)."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Erzähle von einem ersten Eindruck: von Innsbruck, von der Uni oder von einem Restaurant. Was hat dich überrascht? Nimm dich auf und höre dich an.",
          hinweis: "Mein erster Eindruck von … war … / Bevor ich … kennengelernt habe, …"
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe eine kurze Restaurantkritik (6–8 Sätze): Wie war die Auswahl? Wie war das Essen? Kam etwas aus dem Gefrierschrank? Wie war dein Eindruck?",
          checkliste: [
            "Ich habe das Präteritum benutzt (es gab, war, kamen).",
            "Ich habe Eindruck / Ausdruck / Druck richtig benutzt.",
            "Ich habe einen Nebensatz mit bevor oder weil (Verb am Ende).",
            "Ich habe am gestrigen / am heutigen + Tag benutzt."
          ],
          muster: "Am gestrigen Samstag war ich in einem Restaurant in der Altstadt. Es gab zu viel Auswahl: Die Speisekarte hatte vier Seiten. Leider kamen viele Speisen aus dem Gefrierschrank. Der Fisch war trocken, aber der Nachtisch war gut. Bevor ich bestellt habe, habe ich die Bewertungen gelesen. Mein Eindruck war trotzdem nicht sehr positiv."
        }
      ]
    },
    {
      id: "2026-12-17",
      titel: "damit, jemanden bitten … zu tun, deshalb – kennen, kennenlernen, vor, seit",
      vokabeln: [
        { de: "sich langweilen", en: "to be bored", fr: "s'ennuyer", beispiel: "Ohne Handy langweile ich mich im Zug." },
        { de: "damit", en: "so that", fr: "pour que", beispiel: "Ich erkläre es dir noch einmal, damit du es verstehst." },
        { de: "jemanden bitten, etwas zu tun", en: "to ask someone to do something", fr: "demander à qn de faire qc", beispiel: "Ich bitte dich, mir die Mitschrift zu schicken." },
        { de: "deshalb / deswegen", en: "that's why", fr: "c'est pourquoi", beispiel: "Der Druck war hoch, deshalb war ich nervös." },
        { de: "sich räuspern", en: "to clear one's throat", fr: "se racler la gorge", beispiel: "Vor der Rede räuspere ich mich." },
        { de: "kennenlernen", en: "to get to know, to meet", fr: "faire connaissance", beispiel: "Ich lerne jeden Tag neue Menschen kennen." },
        { de: "vor (+ Dativ)", en: "ago", fr: "il y a", beispiel: "Ich bin vor drei Jahren in Hamburg gewesen." },
        { de: "seit (+ Dativ)", en: "since, for", fr: "depuis", beispiel: "Ich kenne dich seit acht Monaten." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["sich langweilen", "s'ennuyer"], ["sich räuspern", "se racler la gorge"], ["kennenlernen", "faire connaissance"], ["damit", "pour que"], ["deswegen", "c'est pourquoi"]],
          regel: "Fünf Wörter aus der Stunde."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Im Zug ohne Handy langweile ich ___.",
          optionen: ["mir", "mich", "sich"], richtig: 1,
          regel: "sich langweilen ist reflexiv mit Akkusativ: ich langweile mich, du langweilst dich."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Bevor ich spreche, ___ ich mich. (se racler la gorge)",
          antworten: ["räuspere"],
          regel: "sich räuspern: ich räuspere mich, du räusperst dich."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich erkläre es dir noch einmal, ___ du es verstehst.",
          optionen: ["deshalb", "damit", "weil"], richtig: 1,
          regel: "damit = pour que (Ziel). Nebensatz: Das Verb steht am Ende (… damit du es verstehst)."
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "bete", "für", "dich", ",", "damit", "du", "beim", "Test", "erfolgreich", "bist", "."],
          loesung: "Ich bete für dich , damit du beim Test erfolgreich bist .",
          regel: "Nach damit steht das Verb am Ende: …, damit du erfolgreich bist."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich bitte dich, mir die Mitschrift ___.",
          optionen: ["schicken", "zu schicken", "zu geschickt"], richtig: 1,
          regel: "jemanden bitten, etwas zu tun: zu + Infinitiv steht am Ende."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich bitte ___, mir zu helfen. (toi)",
          antworten: ["dich"],
          regel: "bitten + Akkusativ: Ich bitte dich / ihn / meinen Freund."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Letzte Woche war der Druck sehr hoch, deshalb ___ am Mittwoch nervös.",
          optionen: ["du warst", "warst du", "warst"], richtig: 1,
          regel: "deshalb / deswegen steht auf Position 1 → das Verb kommt auf Position 2, danach das Subjekt: deshalb warst du …"
        },
        {
          typ: "mc", stufe: 3,
          frage: "Welcher Satz ist richtig?",
          optionen: ["Ich war müde, das ist warum ich geschlafen habe.", "Ich war müde, deswegen ich habe geschlafen.", "Ich war müde, deswegen habe ich geschlafen."], richtig: 2,
          regel: "„das ist warum“ ist eine wörtliche Übersetzung von „c'est pourquoi“. Auf Deutsch sagt man deshalb / deswegen + Verb auf Position 2."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich habe dich ___ acht Monaten kennengelernt.",
          optionen: ["seit", "vor", "für"], richtig: 1,
          regel: "vor + Dativ = il y a: ein Moment in der Vergangenheit, der vorbei ist (Perfekt)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich kenne dich ___ acht Monaten.",
          optionen: ["vor", "seit", "von"], richtig: 1,
          regel: "seit + Dativ = depuis: Es dauert bis heute, deshalb steht das Verb im Präsens (ich kenne)."
        },
        {
          typ: "luecke", stufe: 2,
          text: "An der Uni lerne ich jeden Tag neue Menschen ___. (faire connaissance)",
          antworten: ["kennen"],
          regel: "kennenlernen ist trennbar: ich lerne … kennen."
        },
        {
          typ: "luecke", stufe: 3,
          text: "Wir haben uns vor drei Jahren ___. (kennenlernen, Partizip)",
          antworten: ["kennengelernt"],
          regel: "kennenlernen → Partizip kennengelernt (ge- steht vor „lernt“)."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Wiederholung (15.12.): Am Montag war der ___ sehr hoch. (pression)",
          antworten: ["Druck"],
          regel: "Wiederholung (15.12.): der Druck = la pression (drucken → der Druck, der Eindruck, der Ausdruck)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wiederholung (15.12.): Ich widerspreche ___ Chef nie.",
          optionen: ["meinen", "meinem", "mein"], richtig: 1,
          regel: "Wiederholung (15.12.): widersprechen + Dativ: meinem Chef."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wiederholung (11.12.): Am ___ Montag war ich in der Bibliothek. (hier)",
          antworten: ["gestrigen"],
          regel: "Wiederholung (11.12.): am gestrigen / heutigen / morgigen + Tag (Dativ, Endung -en)."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wiederholung (10.12.): Im Winter fahre ich ___ Österreich.",
          optionen: ["nach", "zu", "in"], richtig: 0,
          regel: "Wiederholung (10.12.): nach + Länder und Städte ohne Artikel."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Erzähle: Wann und wo hast du einen guten Freund oder eine gute Freundin kennengelernt? Seit wann kennt ihr euch? Nimm dich auf und höre dich an.",
          hinweis: "Ich habe … vor … kennengelernt. / Ich kenne … seit … / Deshalb …"
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe einem Freund vor seiner Prüfung eine kurze Nachricht (5–7 Sätze). Mach ihm Mut und bitte ihn um etwas.",
          checkliste: [
            "Ich habe einen Satz mit damit geschrieben (Verb am Ende).",
            "Ich habe jemanden bitten, etwas zu tun benutzt.",
            "Ich habe deshalb oder deswegen benutzt (Verb auf Position 2).",
            "Ich habe vor oder seit richtig benutzt."
          ],
          muster: "Hallo Paul, morgen hast du deine Prüfung. Ich kenne dich seit vielen Jahren, deshalb weiß ich: Du schaffst das! Vor zwei Jahren hatte ich auch viel Druck, aber am Ende war alles gut. Schlaf heute gut, damit du morgen fit bist. Ich bitte dich, mir nach der Prüfung eine Nachricht zu schicken. Viel Erfolg!"
        }
      ]
    },
    {
      id: "2026-12-20",
      titel: "Quittung, bummeln, unterbrechen, lieb haben, am meisten, entwerfen – du arbeitest/redest/badest",
      vokabeln: [
        { de: "die Quittung", en: "receipt", fr: "le reçu", beispiel: "Nach dem Einkauf habe ich eine Quittung bekommen." },
        { de: "bummeln", en: "to stroll", fr: "flâner", beispiel: "Nachdem ich zum Goethe-Institut gegangen war, habe ich gebummelt." },
        { de: "sich übergeben / erbrechen", en: "to vomit", fr: "vomir", beispiel: "Mein Kater hat sich übergeben." },
        { de: "jemanden unterbrechen", en: "to interrupt someone", fr: "interrompre qn", beispiel: "Entschuldigung, ich wollte dich nicht unterbrechen." },
        { de: "jemanden lieb haben", en: "to love, to be fond of someone", fr: "aimer qn", beispiel: "Ich habe meine Familie lieb." },
        { de: "etwas am meisten mögen", en: "to like something the most", fr: "aimer qc le plus", beispiel: "Ich mag die deutsche Sprache am meisten." },
        { de: "etwas entwerfen", en: "to design, to draft", fr: "concevoir, élaborer", beispiel: "Am gestrigen Samstag habe ich ein Plakat entworfen." },
        { de: "sich kennenlernen", en: "to get to know each other", fr: "apprendre à se connaître", beispiel: "Wir haben uns vor acht Monaten kennengelernt." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["die Quittung", "le reçu"], ["bummeln", "flâner"], ["sich übergeben", "vomir"], ["unterbrechen", "interrompre"], ["entwerfen", "concevoir"]],
          regel: "Fünf Wörter aus der Stunde."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wie spricht man „Quittung“ aus?",
          optionen: ["Kittung", "Kwittung", "Kuittung"], richtig: 1,
          regel: "qu spricht man im Deutschen wie „kw“: Quittung, Qualität, Quatsch."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Nach dem Kurs habe ich in der Altstadt ___. (bummeln, Partizip)",
          antworten: ["gebummelt"],
          regel: "bummeln ist regelmäßig: ich habe gebummelt."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Mein Kater hat ___ heute zweimal übergeben.",
          optionen: ["sich", "ihn", "ihm"], richtig: 0,
          regel: "sich übergeben ist reflexiv (= vomir). erbrechen ist nicht reflexiv: Mein Kater hat erbrochen."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ivan, du hast mich schon wieder ___! (unterbrechen, Partizip)",
          antworten: ["unterbrochen"],
          regel: "unterbrechen ist untrennbar: kein ge-, Partizip unterbrochen."
        },
        {
          typ: "mc", stufe: 3,
          frage: "Welcher Satz ist richtig?",
          optionen: ["Er bricht mich immer unter.", "Er unterbricht mich immer.", "Er hat mich immer ununterbrochen."], richtig: 1,
          regel: "unter- ist hier untrennbar: Er unterbricht mich (+ Akkusativ)."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich habe ___ Familie lieb.",
          optionen: ["meiner", "meine", "meinem"], richtig: 1,
          regel: "jemanden lieb haben + Akkusativ: meine Familie, dich, meinen Bruder."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Von allen Sprachen mag ich Deutsch am ___. (le plus)",
          antworten: ["meisten"],
          regel: "viel – mehr – am meisten: Ich mag Deutsch am meisten."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Am gestrigen Samstag habe ich ein neues Plakat ___. (entwerfen, Partizip)",
          antworten: ["entworfen"],
          regel: "entwerfen ist untrennbar und unregelmäßig: entwerfen – entwarf – hat entworfen."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Du ___ heute sehr viel. (arbeiten)",
          antworten: ["arbeitest"],
          regel: "Endet der Stamm auf -t oder -d, kommt ein -e- dazu: du arbeitest, er arbeitet."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Warum ___ du so schnell? (reden)",
          antworten: ["redest"],
          regel: "Stamm auf -d: du redest, er redet."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Er ___ jeden Abend in der Badewanne. (baden)",
          antworten: ["badet"],
          regel: "Stamm auf -d: du badest, er badet, ihr badet."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wir ___ uns vor acht Monaten ___.",
          optionen: ["haben … kennengelernt", "sind … kennengelernt", "haben … gekennenlernt"], richtig: 0,
          regel: "sich kennenlernen bildet das Perfekt mit haben: Wir haben uns kennengelernt."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wiederholung (17.12.): Ich lerne viel, ___ ich die Prüfung schaffe.",
          optionen: ["deshalb", "damit", "weil"], richtig: 1,
          regel: "Wiederholung (17.12.): damit = pour que, das Verb steht am Ende."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wiederholung (17.12.): Ich war müde, ___ bin ich früh ins Bett gegangen. (c'est pourquoi)",
          antworten: ["deshalb", "deswegen"],
          regel: "Wiederholung (17.12.): deshalb / deswegen + Verb auf Position 2."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wiederholung (17.12.): Ich kenne dich ___ acht Monaten.",
          optionen: ["vor", "seit", "für"], richtig: 1,
          regel: "Wiederholung (17.12.): seit = depuis (bis heute, Präsens), vor = il y a (Perfekt)."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Wiederholung (15.12.): Vor der Prüfung hatte ich viel ___. (pression)",
          antworten: ["Druck"],
          regel: "Wiederholung (15.12.): der Druck = la pression."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Erzähle: Was hast du am Wochenende gemacht? Bist du gebummelt? Was magst du in deiner Freizeit am meisten? Nimm dich auf und höre dich an.",
          hinweis: "Am gestrigen … habe ich … / Ich bin … gebummelt. / Am meisten mag ich …"
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe einen kurzen Text (5–7 Sätze) über einen Tag in der Stadt: Wohin bist du gegangen, was hast du gekauft, wer hat dich unterbrochen?",
          checkliste: [
            "Ich habe bummeln im Perfekt benutzt.",
            "Ich habe das Wort Quittung benutzt.",
            "Ich habe unterbrechen richtig benutzt (Partizip unterbrochen).",
            "Ich habe am meisten benutzt."
          ],
          muster: "Am gestrigen Samstag war ich in der Stadt. Zuerst bin ich in der Altstadt gebummelt. Dann habe ich in einer Buchhandlung ein Buch gekauft und eine Quittung bekommen. Im Café hat mich ein Freund angerufen und mein Lesen unterbrochen. Wir haben lange geredet. Am meisten mag ich solche ruhigen Tage."
        }
      ]
    },
    {
      id: "2026-12-22",
      titel: "trotz + Genitiv, gefallen, eine Rede halten, adelig – Wenn ich … wäre, Unterbrich mich nicht!",
      vokabeln: [
        { de: "gefallen (+ Dativ)", en: "to please, to like", fr: "plaire", beispiel: "Der Film hat mir gut gefallen." },
        { de: "der Ausdruck", en: "the expression", fr: "l'expression", beispiel: "Diesen Ausdruck kenne ich nicht." },
        { de: "der Eindruck", en: "the impression", fr: "l'impression", beispiel: "Mein erster Eindruck war sehr gut." },
        { de: "erraten", en: "to guess (correctly)", fr: "deviner", beispiel: "Du hast die Antwort sofort erraten." },
        { de: "trotz (+ Genitiv)", en: "despite", fr: "malgré", beispiel: "Trotz des Regens gehen wir spazieren." },
        { de: "die Straßenbahn", en: "the tram", fr: "le tram", beispiel: "Ich fahre mit der Straßenbahn zur Uni." },
        { de: "die U-Bahn", en: "the underground, the subway", fr: "le métro", beispiel: "In Paris nehme ich oft die U-Bahn." },
        { de: "eine Rede halten", en: "to give a speech", fr: "faire, prononcer un discours", beispiel: "Sie hält heute eine Rede." },
        { de: "adelig", en: "noble, aristocratic", fr: "noble", beispiel: "Seine Familie ist adelig." },
        { de: "der Adel", en: "the nobility", fr: "la noblesse", beispiel: "Der Adel hatte früher viel Macht." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["die Straßenbahn", "le tram"], ["die U-Bahn", "le métro"], ["der Adel", "la noblesse"], ["der Ausdruck", "l'expression"], ["der Eindruck", "l'impression"]],
          regel: "Fünf Nomen aus der Stunde."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Der Abend hat ___ gut gefallen.",
          optionen: ["mich", "mein", "mir"], richtig: 2,
          regel: "gefallen + Dativ (wie „plaire à qn“): Der Abend gefällt mir / hat mir gefallen."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Hat ___ das Konzert gefallen? (à toi)",
          antworten: ["dir"],
          regel: "gefallen + Dativ: mir, dir, ihm, ihr, uns, euch, ihnen."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich freue mich trotz ___ mit meinem Computer.",
          optionen: ["des Problems", "dem Problem", "das Problem"], richtig: 0,
          regel: "trotz + Genitiv: das Problem → trotz des Problems."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Trotz ___ Regens spielen wir Fußball. (Artikel)",
          antworten: ["des"],
          regel: "trotz + Genitiv: der Regen → trotz des Regens."
        },
        {
          typ: "luecke", stufe: 3,
          text: "Trotz ___ Kälte gehen sie Ski fahren. (die Kälte)",
          antworten: ["der"],
          regel: "Genitiv feminin: die Kälte → trotz der Kälte."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Der Präsident ___ heute Abend eine Rede.",
          optionen: ["macht", "hält", "nimmt"], richtig: 1,
          regel: "Man sagt „eine Rede halten“: ich halte, du hältst, er hält."
        },
        {
          typ: "luecke", stufe: 2,
          text: "___ mich nicht! (unterbrechen, du)",
          antworten: ["Unterbrich"],
          regel: "Imperativ mit du: du unterbrichst → Unterbrich! (e wird i, ohne -st)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Du sprichst mit deinem Professor. Was ist richtig?",
          optionen: ["Unterbrich Sie mich bitte nicht!", "Unterbrecht mich bitte nicht!", "Unterbrechen Sie mich bitte nicht!"], richtig: 2,
          regel: "Imperativ mit Sie: Infinitiv + Sie: Unterbrechen Sie mich nicht!"
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wenn ich adelig ___, hätte ich ein Schloss. (sein, Konjunktiv II)",
          antworten: ["wäre"],
          regel: "Irreale Bedingung: Wenn ich … wäre, hätte ich … Beide Teile stehen im Konjunktiv II."
        },
        {
          typ: "mc", stufe: 3,
          frage: "Wenn du adelig wärst, …",
          optionen: ["dein Name wäre anders.", "wäre dein Name anders.", "ist dein Name anders."], richtig: 1,
          regel: "Nach dem wenn-Satz kommt sofort das Verb: Wenn du …, wäre dein Name anders."
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Eine", "Schwalbe", "macht", "noch", "keinen", "Sommer", "."],
          loesung: "Eine Schwalbe macht noch keinen Sommer .",
          regel: "Sprichwort (= Une hirondelle ne fait pas le printemps). Auf Deutsch sagt man „Sommer“, nicht „Frühling“."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich habe ___, dass du am Samstag Ski fahren gehst. (erraten, Partizip)",
          antworten: ["erraten"],
          regel: "erraten ist untrennbar: kein ge-, das Partizip ist auch „erraten“."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Wiederholung (20.12.): Nach dem Kauf bekommst du eine ___. (reçu)",
          antworten: ["Quittung"],
          regel: "Wiederholung (20.12.): die Quittung = le reçu."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wiederholung (20.12.): Du ___ zu viel!",
          optionen: ["arbeitst", "arbeitest", "arbeitet"], richtig: 1,
          regel: "Wiederholung (20.12.): Stamm auf -t oder -d → -e- einfügen: du arbeitest, du redest."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wiederholung (17.12.): Der Druck war hoch, deshalb ___ nervös.",
          optionen: ["war ich", "ich war", "ich bin gewesen"], richtig: 0,
          regel: "Wiederholung (17.12.): deshalb steht auf Position 1, das Verb auf Position 2."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wiederholung (15.12.): Der Politiker hat mir ___. (widersprechen, Partizip)",
          antworten: ["widersprochen"],
          regel: "Wiederholung (15.12.): widersprechen + Dativ, Partizip widersprochen (ohne ge-)."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Stell dir vor, du wärst adelig: Wo würdest du wohnen? Was wäre anders? Was würde dir gefallen, was nicht? Nimm dich auf und höre dich an.",
          hinweis: "Wenn ich adelig wäre, … / Mir würde … gefallen. / Trotz des Geldes …"
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Du warst auf einer Veranstaltung und jemand hat eine Rede gehalten. Schreibe 5–7 Sätze: Was hat dir gefallen? Was war dein Eindruck?",
          checkliste: [
            "Ich habe gefallen + Dativ benutzt.",
            "Ich habe eine Rede halten im Perfekt benutzt (hat … gehalten).",
            "Ich habe trotz + Genitiv benutzt.",
            "Ich habe das Wort Eindruck benutzt."
          ],
          muster: "Am Freitag war ich auf einem Fest an der Uni. Trotz des Regens sind viele Menschen gekommen. Eine Studentin hat eine kurze Rede gehalten. Ein Mann hat sie zweimal unterbrochen, aber sie ist ruhig geblieben. Die Rede hat mir sehr gut gefallen. Mein erster Eindruck war sehr positiv. Danach bin ich mit der Straßenbahn nach Hause gefahren."
        }
      ]
    },
    {
      id: "2026-12-25",
      titel: "Weihnachten, Tierarzt und Pflege – aufwachen oder wecken? trotz, ablenken, der Bürger",
      vokabeln: [
        { de: "der Tierarzt", en: "the vet", fr: "le vétérinaire", beispiel: "Ich bin mit meiner Katze zum Tierarzt gefahren." },
        { de: "die Kathedrale", en: "the cathedral", fr: "la cathédrale", beispiel: "Wir haben die Kathedrale besichtigt." },
        { de: "pflegen (+ Akkusativ)", en: "to care for, to nurse", fr: "soigner, s'occuper de", beispiel: "Sie pflegt ihren kranken Vater." },
        { de: "der Pfleger", en: "the (male) nurse, the carer", fr: "l'infirmier, le soignant", beispiel: "Der Pfleger hilft dem Patienten." },
        { de: "tröpfeln", en: "to drizzle, to spit (rain)", fr: "pleuvoir quelques gouttes", beispiel: "Es tröpfelt nur, wir brauchen keinen Schirm." },
        { de: "aufwachen", en: "to wake up", fr: "se réveiller", beispiel: "Am Sonntag wache ich spät auf." },
        { de: "wecken (+ Akkusativ)", en: "to wake (somebody)", fr: "réveiller", beispiel: "Weck mich bitte um sieben Uhr!" },
        { de: "sofort", en: "immediately", fr: "immédiatement", beispiel: "Ich komme sofort." },
        { de: "ablenken", en: "to distract", fr: "distraire", beispiel: "Das Handy lenkt mich beim Lernen ab." },
        { de: "der Bürgermeister", en: "the mayor", fr: "le maire", beispiel: "Der Bürgermeister hält eine Rede." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["der Tierarzt", "le vétérinaire"], ["der Bürger", "le citoyen"], ["der Bürgermeister", "le maire"], ["die Krankenschwester", "l'infirmière"], ["die Abkürzung", "l'abréviation"]],
          regel: "Fünf Nomen aus der Stunde."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Meine Katze ist krank. Ich fahre mit ihr ___ Tierarzt.",
          optionen: ["zur", "zum", "nach"], richtig: 1,
          regel: "zu + Dativ: der Tierarzt → zum Tierarzt (zu dem)."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wir sind mit der U-Bahn ___ Kathedrale gefahren. (zu + Artikel)",
          antworten: ["zur"],
          regel: "zu + Dativ: die Kathedrale → zur Kathedrale (zu der)."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Der Wecker hat mich heute nicht ___.",
          optionen: ["aufgewacht", "gewacht", "geweckt"], richtig: 2,
          regel: "jemanden wecken = réveiller qn: Der Wecker weckt mich. aufwachen = se réveiller: Ich wache auf."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich ___ jeden Tag um 6:30 Uhr auf. (aufwachen)",
          antworten: ["wache"],
          regel: "aufwachen ist trennbar: ich wache … auf. Kein „mich“, anders als im Französischen (se réveiller)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Heute ___ ich erst um neun Uhr aufgewacht.",
          optionen: ["bin", "habe", "werde"], richtig: 0,
          regel: "aufwachen ist ein Zustandswechsel → Perfekt mit sein: Ich bin aufgewacht. Aber: Er hat mich geweckt."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Mein Kater war krank, deshalb habe ich ihn ___. (pflegen, Partizip)",
          antworten: ["gepflegt"],
          regel: "pflegen + Akkusativ, regelmäßig: pflegen → hat gepflegt."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Es regnet sehr stark. Man sagt auch: Es ___.",
          optionen: ["tröpfelt", "schüttet", "schneit"], richtig: 1,
          regel: "Es schüttet = es regnet sehr stark. Es tröpfelt = es regnet nur ein wenig."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Trotz des ___ Wetters gehst du Ski fahren. (schlecht)",
          antworten: ["schlechten"],
          regel: "trotz + Genitiv: das schlechte Wetter → trotz des schlechten Wetters."
        },
        {
          typ: "luecke", stufe: 3,
          text: "Trotz ___ Probleme haben wir heute Unterricht. (die Probleme, Plural)",
          antworten: ["der"],
          regel: "Genitiv Plural: die Probleme → trotz der Probleme."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Entschuldigung, ich habe nicht zugehört. Ich war ___. (distrait)",
          antworten: ["abgelenkt"],
          regel: "ablenken ist trennbar, das ge- steht in der Mitte: ab-ge-lenkt."
        },
        {
          typ: "mc", stufe: 2,
          frage: "„Ich bin ganz Ohr.“ Was bedeutet das?",
          optionen: ["Ich höre dir genau zu.", "Ich habe Ohrenschmerzen.", "Ich habe dich nicht verstanden."], richtig: 0,
          regel: "Ich bin ganz Ohr = Ich höre dir aufmerksam zu (= Je suis tout ouïe)."
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Wenn", "du", "adelig", "wärst,", "wäre", "dein", "Name", "länger", "."],
          loesung: "Wenn du adelig wärst, wäre dein Name länger .",
          regel: "Nach dem wenn-Satz kommt sofort das Verb: …, wäre dein Name länger."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wiederholung (22.12.): Die Musik hat ___ sehr gut gefallen. (à moi)",
          antworten: ["mir"],
          regel: "Wiederholung (22.12.): gefallen + Dativ: Die Musik gefällt mir."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wiederholung (20.12.): Du hast mich schon wieder ___! (unterbrechen, Partizip)",
          antworten: ["unterbrochen"],
          regel: "Wiederholung (20.12.): unterbrechen ist untrennbar, also ohne ge-: unterbrochen."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wiederholung (17.12.): Ich kenne dich ___ acht Monaten.",
          optionen: ["vor", "seit", "für"], richtig: 1,
          regel: "Wiederholung (17.12.): seit = depuis (es dauert noch an), vor = il y a (Zeitpunkt in der Vergangenheit)."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wiederholung (17.12.): Ich lerne viel, ___ ich beim Test erfolgreich bin. (pour que)",
          antworten: ["damit"],
          regel: "Wiederholung (17.12.): damit = pour que. Das Verb steht am Ende."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Erzähl von deinen Weihnachtstagen: Wann bist du aufgewacht? Wie war das Wetter? Was hast du gemacht? Nimm dich auf und höre dich an.",
          hinweis: "Ich bin um … aufgewacht. / Es hat getröpfelt … / Trotz des Wetters … / Wir sind zur/zum … gefahren."
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Ein Tier oder ein Mensch war krank und jemand hat geholfen. Schreibe 5–7 Sätze. Die Geschichte darf erfunden sein.",
          checkliste: [
            "Ich habe pflegen + Akkusativ benutzt.",
            "Ich habe zum oder zur benutzt.",
            "Ich habe trotz + Genitiv benutzt.",
            "Ich habe aufwachen oder wecken im Perfekt benutzt."
          ],
          muster: "Am Mittwoch hat mich mein Hund sehr früh geweckt. Er war krank und wollte nichts fressen. Trotz des schlechten Wetters bin ich sofort mit ihm zum Tierarzt gefahren. Die Tierärztin hat ihm ein Medikament gegeben. Zu Hause habe ich ihn den ganzen Tag gepflegt. Am nächsten Morgen bin ich aufgewacht und es ging ihm viel besser."
        }
      ]
    },
    {
      id: "2026-12-27",
      titel: "auffallen, klingeln, zeigen – im Jahr …, die Kleidung, um dir die Wahrheit zu sagen",
      vokabeln: [
        { de: "im Jahr 1998", en: "in 1998", fr: "en 1998", beispiel: "Im Jahr 1998 hat Frankreich die Weltmeisterschaft gewonnen." },
        { de: "auffallen (+ Dativ)", en: "to catch somebody's eye, to be noticeable", fr: "se faire remarquer, attirer l'attention", beispiel: "Dein neuer Mantel fällt mir auf." },
        { de: "die Dekoration", en: "the decoration", fr: "la décoration", beispiel: "Die Dekoration im Fenster ist sehr schön." },
        { de: "die Kleidung (nur Singular)", en: "the clothes, the clothing", fr: "les vêtements", beispiel: "Seine Kleidung ist immer elegant." },
        { de: "klingeln", en: "to ring (the bell)", fr: "sonner", beispiel: "Jemand klingelt an der Tür." },
        { de: "(sich) zeigen", en: "to show (oneself)", fr: "(se) montrer", beispiel: "Die Katze zeigt sich heute nicht." },
        { de: "schwimmen", en: "to swim", fr: "nager", beispiel: "Im Sommer schwimme ich oft im See." },
        { de: "das Schwimmbad", en: "the swimming pool", fr: "la piscine", beispiel: "Am Samstag gehen wir ins Schwimmbad." },
        { de: "um dir die Wahrheit zu sagen", en: "to tell you the truth", fr: "pour te dire la vérité", beispiel: "Um dir die Wahrheit zu sagen, bin ich sehr müde." },
        { de: "üblicherweise", en: "usually", fr: "d'habitude", beispiel: "Üblicherweise frühstücke ich um acht Uhr." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["die Kleidung", "les vêtements"], ["das Schwimmbad", "la piscine"], ["die Wahrheit", "la vérité"], ["klingeln", "sonner"], ["zeigen", "montrer"]],
          regel: "Fünf Wörter aus der Stunde."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Mein Bruder ist ___ 1998 geboren.",
          optionen: ["in", "im Jahr", "am"], richtig: 1,
          regel: "en 1998 = im Jahr 1998 oder nur 1998: Er ist (im Jahr) 1998 geboren. Nicht „in 1998“."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Diese Dekoration fällt ___ sofort auf.",
          optionen: ["mich", "ich", "mir"], richtig: 2,
          regel: "auffallen + Dativ: Etwas fällt mir auf (= je remarque quelque chose)."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Der rote Mantel fällt mir ___. (auffallen)",
          antworten: ["auf"],
          regel: "auffallen ist trennbar: auf steht am Satzende."
        },
        {
          typ: "luecke", stufe: 3,
          text: "Dein Fehler ist mir gar nicht ___. (auffallen, Partizip)",
          antworten: ["aufgefallen"],
          regel: "auffallen → ist aufgefallen: Perfekt mit sein, das ge- steht in der Mitte (auf-ge-fallen)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die Kleidung ___ ihm nicht gut.",
          optionen: ["gefallen", "gefällst", "gefällt"], richtig: 2,
          regel: "die Kleidung steht immer im Singular (anders als les vêtements): Die Kleidung gefällt ihm."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Es klingelt an ___ Tür. (Artikel)",
          antworten: ["der"],
          regel: "an + Dativ (wo?): die Tür → an der Tür."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Der Kater hat Angst. Er will ___ nicht zeigen.",
          optionen: ["sich", "ihm", "er"], richtig: 0,
          regel: "sich zeigen = se montrer: Er will sich nicht zeigen."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wir gehen heute ins ___. Ich möchte schwimmen. (la piscine)",
          antworten: ["Schwimmbad"],
          regel: "schwimmen + das Bad → das Schwimmbad. ins = in das (wohin? → Akkusativ)."
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Um", "dir", "die", "Wahrheit", "zu", "sagen,", "habe", "ich", "nur", "zwei", "Stunden", "geschlafen", "."],
          loesung: "Um dir die Wahrheit zu sagen, habe ich nur zwei Stunden geschlafen .",
          regel: "um … zu + Infinitiv steht auf Position 1, danach kommt sofort das Verb: …, habe ich …"
        },
        {
          typ: "mc", stufe: 1,
          frage: "Jeden Morgen um sechs Uhr ___ mich mein Kater. Er hat Hunger.",
          optionen: ["wacht", "weckt", "schläft"], richtig: 1,
          regel: "jemanden wecken (+ Akkusativ) = réveiller qn: Der Kater weckt mich."
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Üblicherweise", "wache", "ich", "um", "7", "Uhr", "auf", "."],
          loesung: "Üblicherweise wache ich um 7 Uhr auf .",
          regel: "Nach Üblicherweise kommt sofort das Verb. aufwachen ist trennbar: auf steht am Ende."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ein Politiker leitet die Stadt. Er ist der ___.",
          optionen: ["Bürgermeister", "Tierarzt", "Pfleger"], richtig: 0,
          regel: "Wiederholung (25.12.): der Bürgermeister = le maire."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wir gehen trotz ___ Regens spazieren. (der Regen)",
          antworten: ["des"],
          regel: "Wiederholung (25.12.): trotz + Genitiv: der Regen → trotz des Regens."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Der Direktor hat eine lange Rede ___. (halten, Partizip)",
          antworten: ["gehalten"],
          regel: "Wiederholung (22.12.): eine Rede halten → hat eine Rede gehalten."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wir haben ___ vor acht Monaten kennengelernt.",
          optionen: ["sich", "uns", "wir"], richtig: 1,
          regel: "Wiederholung (20.12.): sich kennenlernen: wir lernen uns kennen, wir haben uns kennengelernt."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Beschreibe eine Straße, ein Geschäft oder eine Wohnung in der Weihnachtszeit: Was fällt dir auf? Was gefällt dir, was nicht? Nimm dich auf und höre dich an.",
          hinweis: "Mir fällt … auf. / Mir ist … aufgefallen. / Die Dekoration gefällt mir … / Um dir die Wahrheit zu sagen, …"
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Es klingelt früh am Morgen an der Tür. Was passiert? Schreibe 5–7 Sätze. Die Geschichte darf erfunden sein.",
          checkliste: [
            "Ich habe klingeln und an der Tür benutzt.",
            "Ich habe wecken oder aufwachen benutzt.",
            "Ich habe auffallen + Dativ benutzt.",
            "Ich habe einen Satz mit „Um … die Wahrheit zu sagen, …“ geschrieben."
          ],
          muster: "Am Sonntag hat es um sechs Uhr an der Tür geklingelt. Das Geräusch hat mich geweckt. Üblicherweise wache ich erst um neun Uhr auf. Vor der Tür stand mein Nachbar. Mir ist sofort seine Kleidung aufgefallen: Er trug einen Pyjama und einen Hut. Er hatte seinen Schlüssel verloren. Um dir die Wahrheit zu sagen, war ich ein bisschen böse, aber ich habe ihm geholfen."
        }
      ]
    },
    {
      id: "2026-12-31",
      titel: "Filme, Kleidung und Wohnen – zweieinhalb, gehören + Dativ, sich anziehen / sich umziehen, fragen oder antworten?",
      vokabeln: [
        { de: "zweieinhalb", en: "two and a half", fr: "deux et demi", beispiel: "Der Film hat zweieinhalb Stunden gedauert." },
        { de: "gehören (+ Dativ)", en: "to belong (to)", fr: "appartenir (à)", beispiel: "Der Schlüssel gehört meiner Nachbarin." },
        { de: "die Geldtasche, das Portemonnaie", en: "the wallet, the purse", fr: "le porte-monnaie", beispiel: "Sie hat eine Geldtasche gefunden." },
        { de: "sich anziehen", en: "to get dressed", fr: "s'habiller", beispiel: "Ich ziehe mich schnell an." },
        { de: "sich umziehen", en: "to change (clothes)", fr: "se changer", beispiel: "Nach dem Sport ziehe ich mich um." },
        { de: "das Erdgeschoss (in Österreich: das Erdgeschoß)", en: "the ground floor", fr: "le rez-de-chaussée", beispiel: "Das Geschäft ist im Erdgeschoss." },
        { de: "der Stock, das Stockwerk, die Etage", en: "the floor, the storey", fr: "l'étage", beispiel: "Wir wohnen im dritten Stock." },
        { de: "die Niederlage", en: "the defeat", fr: "la défaite", beispiel: "Nach der Niederlage waren die Spieler traurig." },
        { de: "der Rabatt, der Nachlass", en: "the discount", fr: "la réduction, la remise", beispiel: "Auf diese Jacke gibt es 20 Prozent Rabatt." },
        { de: "der Morgenmuffel", en: "somebody who is grumpy in the morning", fr: "une personne de mauvaise humeur le matin", beispiel: "Mein Bruder ist ein Morgenmuffel. Vor neun Uhr spricht er nicht." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["der Sieg", "la victoire"], ["die Niederlage", "la défaite"], ["der Rabatt", "la réduction"], ["der Postbote", "le facteur"], ["die Geldtasche", "le porte-monnaie"]],
          regel: "Fünf Nomen aus der Stunde."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Zwei Stunden und eine halbe Stunde sind zusammen ___ Stunden.",
          optionen: ["zweihalb", "halb zwei", "zweieinhalb"], richtig: 2,
          regel: "2,5 = zweieinhalb (ein Wort). „Halb zwei“ ist eine Uhrzeit: 1:30 Uhr."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die Geldtasche gehört ___ Sohn der Frau.",
          optionen: ["dem", "den", "der"], richtig: 0,
          regel: "gehören + Dativ: der Sohn → Sie gehört dem Sohn."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Dieses Fahrrad ist mein Fahrrad. Es gehört ___. (à moi)",
          antworten: ["mir"],
          regel: "gehören + Dativ: ich → mir."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich stehe auf, dusche und ziehe ___ an. (sich anziehen)",
          antworten: ["mich"],
          regel: "sich anziehen = s'habiller: ich ziehe mich an, du ziehst dich an."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Meine Hose ist nass geworden. Ich habe eine andere Hose genommen: Ich habe mich ___.",
          optionen: ["umgezogen", "umgeziehen", "geumzogen"], richtig: 0,
          regel: "sich umziehen = se changer. Partizip: um-ge-zogen."
        },
        {
          typ: "luecke", stufe: 3,
          text: "Es war kalt, deshalb habe ich mich warm ___. (anziehen, Partizip)",
          antworten: ["angezogen"],
          regel: "anziehen ist trennbar: an-ge-zogen. Ich habe mich angezogen."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Unsere Wohnung ist ganz unten, ohne Treppe. Wir wohnen im ___.",
          optionen: ["dritten Stock", "Erdgeschoss", "letzten Stockwerk"], richtig: 1,
          regel: "das Erdgeschoss (Österreich: Erdgeschoß) = le rez-de-chaussée. Man sagt auch: das Parterre."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich frage ___, und du antwortest mir.",
          optionen: ["dir", "dich", "du"], richtig: 1,
          regel: "fragen + Akkusativ: Ich frage dich. (Anders als im Französischen: demander à qn.)"
        },
        {
          typ: "luecke", stufe: 2,
          text: "Du hast mich gefragt, und jetzt antworte ich ___. (à toi)",
          antworten: ["dir"],
          regel: "antworten + Dativ: Ich antworte dir."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wie geht es ___ Kater? (dein)",
          antworten: ["deinem"],
          regel: "Wie geht es + Dativ: dein Kater → Wie geht es deinem Kater?"
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Der", "Film", "hat", "zweieinhalb", "Stunden", "gedauert", "."],
          loesung: "Der Film hat zweieinhalb Stunden gedauert .",
          regel: "Perfekt: hat steht auf Platz 2, das Partizip gedauert am Ende."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Mir ___ seine neue Kleidung sofort aufgefallen.",
          optionen: ["hat", "ist", "wird"], richtig: 1,
          regel: "Wiederholung (27.12.): auffallen bildet das Perfekt mit sein: Sie ist mir aufgefallen."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Der Hund ist krank. Wir fahren mit ihm ___ Tierarzt. (zu + Artikel)",
          antworten: ["zum"],
          regel: "Wiederholung (25.12.): zu + dem = zum: der Tierarzt → zum Tierarzt."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wenn ich eine Rede halte, ___ du mich nicht!",
          optionen: ["unterbrichst", "unterbrechst", "brichst"], richtig: 0,
          regel: "Wiederholung (22.12.): unterbrechen: ich unterbreche, du unterbrichst, er unterbricht."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Im Restaurant habe ich eine ___ bekommen. (le reçu)",
          antworten: ["Quittung"],
          regel: "Wiederholung (20.12.): die Quittung = le reçu."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Erzähl von einem Film, den du gesehen hast: Wie heißt er? Wie lange hat er gedauert? Worum geht es? Wie hat er dir gefallen? Nimm dich auf und höre dich an.",
          hinweis: "Der Film heißt … / Er hat … Stunden gedauert. / Es geht um … / Der Film hat mir … gefallen, weil …"
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Jemand findet auf der Straße eine Geldtasche. Was passiert? Schreibe 5–7 Sätze. Die Geschichte darf erfunden sein.",
          checkliste: [
            "Ich habe gehören + Dativ benutzt.",
            "Ich habe fragen + Akkusativ oder antworten + Dativ benutzt.",
            "Ich habe Erdgeschoss oder Stock benutzt.",
            "Ich habe mindestens drei Sätze im Perfekt geschrieben."
          ],
          muster: "Am Montag hat eine Frau vor unserem Haus eine Geldtasche gefunden. Sie hat bei mir geklingelt und mich gefragt: „Gehört die Geldtasche dir?“ Ich habe ihr geantwortet: „Nein, sie gehört mir nicht.“ Dann sind wir zusammen in den zweiten Stock gegangen. Dort wohnt der Postbote. Die Geldtasche hat ihm gehört, und er hat sich sehr gefreut."
        }
      ]
    },
    {
      id: "2027-01-01",
      titel: "Neujahr und Vorsätze – erleiden, kaufen/verkaufen, auffallen im Perfekt",
      vokabeln: [
        { de: "das Neujahr", en: "New Year's Day", fr: "le jour de l'an, le Nouvel An", beispiel: "An Neujahr schlafen viele Leute lange." },
        { de: "der Vorsatz (die Vorsätze)", en: "the resolution", fr: "la (bonne) résolution", beispiel: "Mein Vorsatz für dieses Jahr: Ich lese jeden Tag." },
        { de: "selbstständig", en: "independent", fr: "autonome, indépendant", beispiel: "Meine Tochter ist schon sehr selbstständig." },
        { de: "die Witwe / der Witwer", en: "the widow / the widower", fr: "la veuve / le veuf", beispiel: "Die Witwe wohnt allein in dem großen Haus." },
        { de: "die Waise (auch: das Waisenkind)", en: "the orphan", fr: "l'orphelin, l'orpheline", beispiel: "Der Junge im Roman ist eine Waise." },
        { de: "erleiden (hat erlitten)", en: "to suffer", fr: "subir", beispiel: "Die Mannschaft hat eine Niederlage erlitten." },
        { de: "die Bohne (die Kaffeebohne)", en: "the bean (the coffee bean)", fr: "le haricot (le grain de café)", beispiel: "Diese Kaffeebohnen riechen sehr gut." },
        { de: "verkaufen (hat verkauft)", en: "to sell", fr: "vendre", beispiel: "Er hat sein altes Fahrrad verkauft." },
        { de: "die Umgangssprache", en: "colloquial language", fr: "le langage familier, la langue parlée", beispiel: "In der Umgangssprache sagt man oft „Wie geht's?“." },
        { de: "auffallen (ist aufgefallen, + Dativ)", en: "to catch somebody's eye, to be noticeable", fr: "se faire remarquer, attirer l'attention", beispiel: "Mir ist dein neuer Pullover aufgefallen." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["der Vorsatz", "la résolution"], ["die Witwe", "la veuve"], ["der Witwer", "le veuf"], ["die Waise", "l'orphelin"], ["die Bohne", "le haricot"]],
          regel: "Fünf Nomen aus der Stunde."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Am 1. Januar feiern wir ___.",
          optionen: ["Ostern", "Weihnachten", "Neujahr"], richtig: 2,
          regel: "das Neujahr = le jour de l'an. Ohne Artikel: Wir feiern Neujahr."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich möchte mehr Sport machen und früher aufstehen. Das sind meine ___ für das neue Jahr. (der Vorsatz, Plural)",
          antworten: ["Vorsätze", "Neujahrsvorsätze"],
          regel: "der Vorsatz → die Vorsätze. Zusammengesetzt: die Neujahrsvorsätze."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Der Junge hat keine Eltern mehr. Er ist ___.",
          optionen: ["ein Waise", "eine Waise", "einen Waisen"], richtig: 1,
          regel: "die Waise ist immer feminin, auch bei einem Jungen: Er ist eine Waise. Man kann auch sagen: das Waisenkind."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ihr Mann ist vor zwei Jahren gestorben. Sie ist ___.",
          optionen: ["Witwe", "Waise", "Witwer"], richtig: 0,
          regel: "die Witwe = la veuve, der Witwer = le veuf."
        },
        {
          typ: "luecke", stufe: 3,
          text: "Unsere Mannschaft hat gestern eine Niederlage ___. (erleiden, Partizip)",
          antworten: ["erlitten"],
          regel: "erleiden → hat erlitten. Verben mit er- bilden das Partizip ohne ge-."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Gestern habe ich mein altes Handy ___.",
          optionen: ["geverkauft", "verkauft", "vergekauft"], richtig: 1,
          regel: "verkaufen → verkauft: Verben mit ver- haben im Partizip kein ge-."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Im Supermarkt habe ich Kaffeebohnen ___. (kaufen, Partizip)",
          antworten: ["gekauft"],
          regel: "kaufen → hat gekauft (regelmäßig: ge- + kauf + -t)."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Mir ___ deine neue Brille sofort aufgefallen. (Hilfsverb)",
          antworten: ["ist"],
          regel: "auffallen bildet das Perfekt mit sein: Deine Brille ist mir aufgefallen."
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Mir", "ist", "dein", "Pullover", "aufgefallen", "."],
          loesung: "Mir ist dein Pullover aufgefallen .",
          regel: "Mir steht am Anfang, ist auf Platz 2, das Partizip am Ende. Das Subjekt ist dein Pullover."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Kinder können noch nicht alles allein machen, weil sie noch nicht selbstständig ___.",
          optionen: ["sind", "haben", "ist"], richtig: 0,
          regel: "Nach weil steht das konjugierte Verb am Ende: …, weil sie noch nicht selbstständig sind."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Mit Freunden spricht man nicht wie in einem offiziellen Brief. Man benutzt oft die ___.",
          optionen: ["Fremdsprache", "Umgangssprache", "Muttersprache"], richtig: 1,
          regel: "die Umgangssprache = le langage familier: So spricht man im Alltag."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wir haben das Spiel gewonnen. Das war ein großer ___!",
          optionen: ["Nachlass", "Rabatt", "Sieg"], richtig: 2,
          regel: "Wiederholung (31.12.): der Sieg = la victoire, das Gegenteil ist die Niederlage = la défaite."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Das ist nicht meine Tasche. Sie gehört ___ Frau dort. (die)",
          antworten: ["der"],
          regel: "Wiederholung (31.12.): gehören + Dativ: die Frau → Sie gehört der Frau."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Mein Wecker ___ mich jeden Morgen um sieben Uhr.",
          optionen: ["wacht", "wacht auf", "weckt"], richtig: 2,
          regel: "Wiederholung (27.12.): wecken + Akkusativ = réveiller qn. aufwachen = se réveiller (ohne Objekt)."
        },
        {
          typ: "luecke", stufe: 3,
          text: "Trotz ___ schlechten Wetters gehen wir spazieren. (das)",
          antworten: ["des"],
          regel: "Wiederholung (25.12.): trotz + Genitiv: das schlechte Wetter → trotz des schlechten Wetters."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Welche Vorsätze hast du für das neue Jahr? Nenne zwei oder drei und erkläre, warum sie dir wichtig sind. Nimm dich auf und höre dich an.",
          hinweis: "Mein erster Vorsatz ist, … zu … / Ich möchte dieses Jahr … / Das ist mir wichtig, weil …"
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Ab welchem Alter sollen junge Menschen wählen dürfen? Schreibe deine Meinung in 5–7 Sätzen.",
          checkliste: [
            "Ich habe meine Meinung klar gesagt (Ich finde, dass …).",
            "Ich habe mindestens einen Satz mit weil geschrieben (Verb am Ende).",
            "Ich habe das Wort selbstständig benutzt.",
            "Ich habe ein Argument dafür und ein Argument dagegen genannt."
          ],
          muster: "Ich finde, dass man ab 18 Jahren wählen soll. Viele Jugendliche sind mit 16 noch nicht ganz selbstständig, weil sie noch bei ihren Eltern wohnen. Vielleicht wählen sie dann einfach so wie ihre Eltern. Andere Leute sagen, dass junge Menschen früher wählen sollen, weil es um ihre Zukunft geht. Dieses Argument verstehe ich gut. Trotzdem finde ich 18 Jahre besser. In der Schule soll man aber mehr über Politik sprechen."
        }
      ]
    }
  ]
};
