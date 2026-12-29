window.HEFT = {
  vorname: "Eugenie",
  niveau: "B1",
  modus: "ruhig",
  hilfe: "fr",
  stunden: [
    {
      id: "2026-09-18",
      titel: "Vergleiche und Wortschatz: Stärken, Wirtschaft",
      vokabeln: [
        { de: "weitermachen", en: "to continue", fr: "continuer", beispiel: "Wir machen morgen weiter." },
        { de: "begabt", en: "gifted, talented", fr: "doué", beispiel: "Sie ist begabt in Mathe." },
        { de: "der Bildschirm", en: "the screen", fr: "l'écran", beispiel: "Ich teile meinen Bildschirm." },
        { de: "die Stärke", en: "the strength", fr: "la force, le point fort", beispiel: "Meine Stärke ist Mathe." },
        { de: "ähnlich", en: "similar", fr: "semblable", beispiel: "Die beiden Flaggen sind ähnlich." },
        { de: "sich ähneln", en: "to resemble each other", fr: "se ressembler", beispiel: "Die zwei Brüder ähneln sich." },
        { de: "die Flagge", en: "the flag", fr: "le drapeau", beispiel: "Die Flagge ist rot und weiß." },
        { de: "der Streit", en: "the argument", fr: "la dispute", beispiel: "Es gab einen Streit." },
        { de: "die Wirtschaft", en: "the economy", fr: "l'économie", beispiel: "Die Wirtschaft wächst langsam." }
      ],
      aufgaben: []
    },
    {
      id: "2026-09-23",
      titel: "Wortschatz: Erfahrung, Alltag, Erfolg",
      vokabeln: [
        { de: "die Erfahrung", en: "the experience", fr: "l'expérience", beispiel: "Ich habe gute Erfahrungen mit diesem Kurs gemacht." },
        { de: "der Unterschied", en: "the difference", fr: "la différence", beispiel: "Was ist der Unterschied zwischen den zwei Wörtern?" },
        { de: "effizient", en: "efficient", fr: "efficace", beispiel: "Der Prozess ist nicht effizient." },
        { de: "das Gegenteil", en: "the opposite", fr: "le contraire", beispiel: "Das Gegenteil von groß ist klein." },
        { de: "die Mehrheit", en: "the majority", fr: "la majorité", beispiel: "Die Mehrheit hat zugestimmt." },
        { de: "die Minderheit", en: "the minority", fr: "la minorité", beispiel: "Nur eine Minderheit war dagegen." },
        { de: "unabhängig", en: "independent", fr: "indépendant", beispiel: "Mit achtzehn möchten viele unabhängig sein." },
        { de: "der Alltag", en: "everyday life", fr: "le quotidien", beispiel: "Im Alltag habe ich wenig Zeit." },
        { de: "der Erfolg", en: "the success", fr: "le succès", beispiel: "Viel Erfolg bei der Prüfung!" },
        { de: "häufig", en: "often, frequent", fr: "fréquent, souvent", beispiel: "Er ist häufig müde." }
      ],
      aufgaben: []
    },
    {
      id: "2026-09-29",
      titel: "um ... zu, wollen, Wetter und Verkehr",
      vokabeln: [
        { de: "der Vorort", en: "the suburb", fr: "la banlieue", beispiel: "Sie wohnt in einem ruhigen Vorort." },
        { de: "schrittweise", en: "step by step", fr: "pas à pas, progressivement", beispiel: "Er macht schrittweise Fortschritte." },
        { de: "der Stau", en: "the traffic jam", fr: "l'embouteillage", beispiel: "Am Morgen gibt es oft Stau." },
        { de: "die Straßenbahn", en: "the tram", fr: "le tramway", beispiel: "Die Straßenbahn kommt gleich." },
        { de: "gefährlich", en: "dangerous", fr: "dangereux", beispiel: "Der Weg ist bei Regen gefährlich." },
        { de: "der Sturm", en: "the storm", fr: "la tempête", beispiel: "Der Sturm bricht viele Äste ab." },
        { de: "der Blitz", en: "the lightning", fr: "l'éclair", beispiel: "Der Blitz schlägt in den Baum ein." },
        { de: "der Donner", en: "the thunder", fr: "le tonnerre", beispiel: "Nach dem Blitz kommt der Donner." },
        { de: "tröpfeln", en: "to drizzle (lightly)", fr: "pleuvoter", beispiel: "Es tröpfelt nur ein bisschen." },
        { de: "schütten", en: "to pour (rain)", fr: "pleuvoir à verse", beispiel: "Heute schüttet es den ganzen Tag." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Ich mache viele Übungen, ___ mein Deutsch zu verbessern.",
          optionen: ["um", "damit", "weil"], richtig: 0,
          regel: "um ... zu + Infinitiv nennt das Ziel (pour + infinitif). Das Verb im Infinitiv steht am Ende."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich gehe früh ins Bett, um morgen früh ___. (aufstehen)",
          antworten: ["aufzustehen"],
          regel: "Bei trennbaren Verben steht „zu“ in der Mitte: auf + zu + stehen = aufzustehen."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Du ___ morgen früh aufstehen.",
          optionen: ["willst", "will", "wollt"], richtig: 0,
          regel: "wollen: ich will, du willst, er/sie will, wir wollen, ihr wollt, sie wollen."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ihr ___ heute Pizza essen.",
          antworten: ["wollt"],
          regel: "ihr wollt (nicht: ihr wollen)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich bin gleich groß ___ mein Bruder.",
          optionen: ["wie", "als"], richtig: 0,
          regel: "gleich + Adjektiv + wie (Gleichheit). Beim Komparativ steht „als“: Ich bin größer als meine Schwester."
        },
        {
          typ: "zuordnen", stufe: 2,
          paare: [["tröpfeln", "Es regnet ein bisschen."], ["schütten", "Es regnet sehr stark."], ["der Blitz", "Man sieht ihn am Himmel."], ["der Donner", "Man hört ihn nach dem Blitz."]],
          regel: "Das sind Erklärungen auf Deutsch. So kannst du neue Wörter auch selbst erklären."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Das Gegenteil von „abhängig“ ist ...",
          optionen: ["unabhängig", "Unabhängigkeit", "Abhängigkeit"], richtig: 0,
          regel: "un- + Adjektiv = Gegenteil: abhängig → unabhängig. Das Nomen: die Unabhängigkeit."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Der Sturm ist gefährlich. Es gibt eine große ___.",
          antworten: ["Gefahr"],
          regel: "Adjektiv → Nomen: gefährlich → die Gefahr."
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Wir", "stehen", "im", "Stau,", "weil", "es", "stark", "schüttet"],
          loesung: "Wir stehen im Stau, weil es stark schüttet",
          regel: "Nach „weil“ steht das Verb am Ende des Satzes."
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Ich", "übe", "jeden", "Tag,", "um", "mein", "Deutsch", "zu", "verbessern"],
          loesung: "Ich übe jeden Tag, um mein Deutsch zu verbessern",
          regel: "Vor „um“ steht ein Komma. Am Ende des Satzes stehen „zu“ und der Infinitiv."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Was machst du, um dein Deutsch zu verbessern? Sprich 4 Sätze mit „um ... zu“. Nimm dich auf und höre dich an.",
          hinweis: "Zum Beispiel: Ich lese viel, um ... zu ... / Ich höre Podcasts, um ... zu ..."
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 5 Sätze über das Wetter und den Verkehr an einem Regentag. Benutze mindestens drei neue Wörter (zum Beispiel Stau, Sturm, Straßenbahn, gefährlich) und einen Satz mit „um ... zu“.",
          checkliste: [
            "Ich habe mindestens drei neue Wörter aus der Stunde benutzt.",
            "Ich habe einen Satz mit „um ... zu“ geschrieben.",
            "Vor „um“ steht ein Komma.",
            "Jeder Satz beginnt groß und endet mit einem Punkt."
          ],
          muster: "An einem Regentag nehme ich die Straßenbahn, um nicht im Stau zu stehen. Bei Sturm ist es draußen gefährlich. Manchmal schüttet es sehr stark. Dann bleibe ich lieber zu Hause. Am Abend tröpfelt es nur noch ein bisschen."
        }
      ]
    },
    {
      id: "2026-10-06",
      titel: "Futur mit werden, wenn-Satz, Angst haben vor",
      vokabeln: [
        { de: "nacheinander", en: "one after the other", fr: "l'un après l'autre", beispiel: "Sie kommen nacheinander." },
        { de: "an etwas teilnehmen", en: "to take part in sth", fr: "participer à qc", beispiel: "Ich habe an vier Meetings teilgenommen." },
        { de: "der Bildschirm", en: "the screen", fr: "l'écran", beispiel: "Der Bildschirm ist zu klein." },
        { de: "der Stau", en: "the traffic jam", fr: "l'embouteillage", beispiel: "In der Stadt gibt es oft einen Stau." },
        { de: "die Rettungsgasse", en: "the emergency corridor", fr: "le couloir de secours", beispiel: "Im Stau bildet man eine Rettungsgasse." },
        { de: "schützen", en: "to protect", fr: "protéger", beispiel: "Die Eltern schützen ihre Kinder." },
        { de: "Angst haben vor (+ Dativ)", en: "to be afraid of", fr: "avoir peur de", beispiel: "Er hat vor nichts Angst." },
        { de: "der Forscher, die Forscherin", en: "the researcher", fr: "le chercheur, la chercheuse", beispiel: "Die Forscherin arbeitet an einem neuen Projekt." },
        { de: "jemanden auszeichnen", en: "to award sb", fr: "récompenser qn", beispiel: "Sie wird für ihre Forschung ausgezeichnet." },
        { de: "die Luftverschmutzung", en: "air pollution", fr: "la pollution de l'air", beispiel: "Die Luftverschmutzung ist in großen Städten hoch." }
      ],
      aufgaben: [
        {
          typ: "luecke", stufe: 1,
          text: "Ich habe an vier Meetings ___. (teilnehmen)",
          antworten: ["teilgenommen"],
          regel: "teilnehmen – nahm teil – hat teilgenommen (trennbar: teil + genommen)."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wenn du zu schnell fährst, ___ eine Strafe bekommen.",
          optionen: ["wirst du", "du wirst"], richtig: 0,
          regel: "Nach dem wenn-Satz kommt im Hauptsatz zuerst das Verb: ..., wirst du ..."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Morgen ___ es in Paris regnen. (werden)",
          antworten: ["wird"],
          regel: "Futur: werden + Infinitiv. es wird regnen."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Er hat Angst vor ___ Hund.",
          optionen: ["dem", "den", "der"], richtig: 0,
          regel: "Angst haben vor + Dativ: der Hund → vor dem Hund."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Es regnet. Ich brauche einen ___.",
          optionen: ["Regenschirm", "Bildschirm"], richtig: 0,
          regel: "der Regenschirm = le parapluie; der Bildschirm = l'écran."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Die Forscherin wird für ihre Arbeit ___. (auszeichnen)",
          antworten: ["ausgezeichnet"],
          regel: "Passiv: wird + Partizip II. auszeichnen → ausgezeichnet."
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["In", "der", "Stadt", "gibt", "es", "oft", "einen", "Stau"],
          loesung: "In der Stadt gibt es oft einen Stau",
          regel: "Ort am Anfang → Verb auf Position 2. es gibt + Akkusativ."
        },
        {
          typ: "zuordnen", stufe: 2,
          paare: [["die Luftverschmutzung", "la pollution de l'air"], ["die Lebenserwartung", "l'espérance de vie"], ["das Gehirn", "le cerveau"], ["der Stau", "l'embouteillage"]],
          regel: "Zusammengesetzte Nomen: der Artikel kommt vom letzten Wort (die Luft + die Verschmutzung)."
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["die Mehrheit", "die Minderheit"], ["abhängig", "unabhängig"], ["der Erfolg", "der Misserfolg"], ["ähnlich", "verschieden"]],
          regel: "Wiederholung (18.09., 23.09.): Gegenteile lernt man gut zusammen."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich stehe früh auf, um pünktlich ___ sein.",
          antworten: ["zu"],
          regel: "Wiederholung (29.09.): um … zu + Infinitiv nennt das Ziel (pour + infinitif)."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich habe keine Lust, so früh ___. (aufstehen)",
          antworten: ["aufzustehen"],
          regel: "Wiederholung (29.09.): Bei trennbaren Verben steht zu in der Mitte: aufzustehen."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ihr ___ heute ins Kino gehen, oder?",
          optionen: ["wollt", "wollen", "willst"],
          richtig: 0,
          regel: "Wiederholung (29.09.): wollen: ich will, du willst, ihr wollt."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Meine Schwester ist größer ___ ich.",
          optionen: ["als", "wie", "dann"],
          richtig: 0,
          regel: "Wiederholung (29.09.): Komparativ + als. Gleichheit: so groß wie."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Bei Gewitter ist es ___, unter einem Baum zu stehen.",
          optionen: ["gefährlich", "häufig", "effizient"],
          richtig: 0,
          regel: "Wiederholung (29.09.): gefährlich → die Gefahr."
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 5 Sätze: Was wird in deiner Stadt in 20 Jahren anders sein?",
          checkliste: [
            "Ich habe werden + Infinitiv benutzt (… wird … sein).",
            "Ich habe mindestens einen wenn-Satz geschrieben.",
            "Nach dem wenn-Satz steht das Verb zuerst.",
            "Ich habe mindestens zwei neue Wörter benutzt."
          ],
          muster: "In 20 Jahren wird es weniger Autos geben. Die Luftverschmutzung wird kleiner sein. Wenn es weniger Staus gibt, werden die Menschen schneller ankommen. Viele Forscher werden neue Medikamente finden. Die Lebenserwartung wird weiter steigen."
        }
      ]
    },
    {
      id: "2026-11-20",
      titel: "sich etwas vorstellen, Futur mit werden, enttäuscht von, schütten/schütteln",
      vokabeln: [
        { de: "sich (Dat.) etwas vorstellen", fr: "imaginer qc", en: "to imagine sth", beispiel: "Ich kann mir ein Leben ohne Kunst nicht vorstellen." },
        { de: "der Künstler / die Künstlerin", fr: "l'artiste", en: "the artist", beispiel: "Die Künstlerin malt große Bilder." },
        { de: "ausverkauft", fr: "complet, épuisé", en: "sold out", beispiel: "Alle Karten waren ausverkauft." },
        { de: "überall", fr: "partout", en: "everywhere", beispiel: "In der Stadt gibt es überall Baustellen." },
        { de: "schmutzig / sauber", fr: "sale / propre", en: "dirty / clean", beispiel: "Die Straße ist sehr schmutzig." },
        { de: "bevorzugen", fr: "préférer", en: "to prefer", beispiel: "Ich bevorzuge Tee, weil Kaffee zu stark ist." },
        { de: "die Regierung", fr: "le gouvernement", en: "the government", beispiel: "Die Regierung hat ein neues Gesetz beschlossen." },
        { de: "enttäuscht von (+ Dat.)", fr: "déçu de / par", en: "disappointed with", beispiel: "Viele Leute sind vom Präsidenten enttäuscht." },
        { de: "die Wahl / wählen", fr: "l'élection / voter", en: "the election / to vote", beispiel: "Nächstes Jahr werde ich wählen." },
        { de: "schütten / schütteln", fr: "pleuvoir à verse / secouer", en: "to pour (rain) / to shake", beispiel: "Es schüttet! Wir schütteln den Regenschirm." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["überall", "partout"], ["schmutzig", "sale"], ["sauber", "propre"], ["bevorzugen", "préférer"]],
          regel: "schmutzig (oder dreckig) ↔ sauber; davon kommt die Sauberkeit."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich kann ___ ein Leben ohne Musik nicht vorstellen.",
          antworten: ["mir"],
          regel: "sich (Dativ) etwas vorstellen = imaginer: ich stelle mir etwas vor."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Stell ___ vor: Morgen hast du frei!",
          optionen: ["dir", "dich", "du"], richtig: 0,
          regel: "sich (Dativ) etwas vorstellen: Stell dir vor! = Imagine !"
        },
        {
          typ: "mc", stufe: 3,
          frage: "Darf ich ___ vorstellen? Ich heiße Eugenie.",
          optionen: ["mich", "mir", "sich"], richtig: 0,
          regel: "sich (Akk.) vorstellen = se présenter. sich (Dat.) etwas vorstellen = imaginer qc."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Für das Konzert gibt es keine Karten mehr. Sie sind ___.",
          optionen: ["ausverkauft", "verkaufen", "eingekauft"], richtig: 0,
          regel: "ausverkauft = complet (es gibt keine Karten mehr)."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich ___ morgen wählen. (werden)",
          antworten: ["werde"],
          regel: "Futur: werden + Infinitiv am Ende: ich werde wählen."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wir ___ nächstes Jahr nach Wien fahren. (werden)",
          antworten: ["werden"],
          regel: "ich werde, du wirst, er/sie/es wird, wir werden, ihr werdet, sie werden."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Du ___ sicher eine gute Künstlerin.",
          optionen: ["wirst", "wird", "werdest"], richtig: 0,
          regel: "werden: du wirst, er/sie wird. Hier bedeutet werden = devenir."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Viele Leute sind ___ Präsidenten enttäuscht.",
          optionen: ["vom", "von", "von der"], richtig: 0,
          regel: "enttäuscht von + Dativ: der Präsident → vom Präsidenten (der Präsident bekommt -en)."
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "bevorzuge", "Tee,", "weil", "Kaffee", "zu", "stark", "ist"],
          loesung: "Ich bevorzuge Tee, weil Kaffee zu stark ist",
          regel: "bevorzugen + Akkusativ; nach weil steht das Verb am Ende."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Es regnet sehr, sehr stark. Es ___.",
          optionen: ["schüttet", "schüttelt", "tröpfelt"], richtig: 0,
          regel: "es schüttet = es regnet sehr stark; es tröpfelt = nur ein bisschen; schütteln = secouer."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Zur Begrüßung schütteln wir uns die ___.",
          antworten: ["Hände", "Hand"],
          regel: "sich die Hände schütteln = se serrer la main."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Die ___ regiert das Land.",
          optionen: ["Regierung", "Wahl", "Wählerschaft"], richtig: 0,
          regel: "regieren → die Regierung; wählen → die Wahl, die Wählerschaft."
        },
        {
          typ: "zuordnen", stufe: 2,
          paare: [["die Wahl", "l'élection"], ["die Wählerschaft", "l'électorat"], ["die Enttäuschung", "la déception"], ["die Neuigkeit", "la nouvelle"]],
          regel: "Viele Nomen auf -ung, -schaft und -keit sind feminin: die."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich habe Angst ___ Hund.",
          optionen: ["vor dem", "vor den", "für den"], richtig: 0,
          regel: "Wiederholung (06.10.): Angst haben vor + Dativ: der Hund → vor dem Hund."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich habe gestern an einem Kurs ___. (teilnehmen, Perfekt)",
          antworten: ["teilgenommen"],
          regel: "Wiederholung (06.10.): teilnehmen an + Dativ – hat teilgenommen."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Auf der Autobahn gibt es einen langen ___.",
          optionen: ["Stau", "Sturm", "Vorort"], richtig: 0,
          regel: "Wiederholung (29.09.): der Stau = l'embouteillage."
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Wenn", "es", "schneit,", "bleibe", "ich", "zu", "Hause"],
          loesung: "Wenn es schneit, bleibe ich zu Hause",
          regel: "Wiederholung (06.10.): Nach dem wenn-Satz kommt zuerst das Verb: …, bleibe ich …"
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Welche Stadt bevorzugst du und warum? Sprich etwa 1 Minute. Nimm dich auf und höre dich an.",
          hinweis: "Ich bevorzuge …, weil … / Überall gibt es … / Ich kann mir vorstellen, dort zu wohnen."
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Wie wird deine Stadt in 20 Jahren aussehen? Schreibe 5 Sätze im Futur.",
          checkliste: [
            "Ich habe werden + Infinitiv benutzt (Infinitiv am Ende).",
            "Ich habe sich etwas vorstellen benutzt.",
            "Ich habe überall, sauber oder schmutzig benutzt.",
            "Ich habe die Regierung oder die Wahl benutzt."
          ],
          muster: "In 20 Jahren wird meine Stadt sauberer sein. Es wird überall Bäume und Fahrradwege geben. Ich kann mir vorstellen, dass es weniger Autos geben wird. Die Regierung wird mehr Geld für Kunst ausgeben. Viele Künstler werden in der Stadt wohnen."
        }
      ]
    },
    {
      id: "2026-12-04",
      titel: "ankündigen und bestätigen, sich vorstellen, KI und Fortschritt",
      vokabeln: [
        { de: "offenbar", fr: "apparemment", en: "apparently", beispiel: "Das Projekt ist offenbar fertig." },
        { de: "der / die Vorsitzende", fr: "le président / la présidente (d'une organisation)", en: "the chairperson", beispiel: "Die Vorsitzende eröffnet die Sitzung." },
        { de: "bestätigen / die Bestätigung", fr: "confirmer / la confirmation", en: "to confirm / the confirmation", beispiel: "Die Firma hat den Termin bestätigt." },
        { de: "ankündigen / die Ankündigung", fr: "annoncer / l'annonce", en: "to announce / the announcement", beispiel: "Der Kandidat hat einen Reformplan angekündigt." },
        { de: "sich (Akk.) vorstellen", fr: "se présenter", en: "to introduce oneself", beispiel: "Darf ich mich vorstellen?" },
        { de: "sich (Dat.) etwas vorstellen", fr: "imaginer qc", en: "to imagine sth", beispiel: "Ich kann mir das gut vorstellen." },
        { de: "die künstliche Intelligenz (KI)", fr: "l'intelligence artificielle (IA)", en: "artificial intelligence (AI)", beispiel: "Die KI verändert viele Berufe." },
        { de: "schwach – schwächer", fr: "faible – plus faible", en: "weak – weaker", beispiel: "Die Wirtschaft ist im Moment schwach." },
        { de: "ersetzen", fr: "remplacer", en: "to replace", beispiel: "Die KI ersetzt viele Berufe." },
        { de: "der Fortschritt / fortschreiten", fr: "le progrès / progresser", en: "the progress / to progress", beispiel: "Die Medizin macht große Fortschritte." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["offenbar", "apparemment"], ["ersetzen", "remplacer"], ["ankündigen", "annoncer"], ["bestätigen", "confirmer"]],
          regel: "Neue Verben und Wörter der Stunde."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Der Kandidat hat einen Reformplan ___. (ankündigen, Perfekt)",
          antworten: ["angekündigt"],
          regel: "ankündigen ist trennbar: an + ge + kündigt = angekündigt."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Die Firma hat den Termin ___. (bestätigen, Perfekt)",
          antworten: ["bestätigt"],
          regel: "Verben mit be- bekommen kein ge-: bestätigen → hat bestätigt."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich habe eine ___ per E-Mail bekommen. (bestätigen → Nomen)",
          antworten: ["Bestätigung"],
          regel: "Verb → Nomen mit -ung: bestätigen → die Bestätigung, ankündigen → die Ankündigung. Nomen auf -ung sind feminin."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die Regierung hat eine wichtige ___ gemacht.",
          optionen: ["Ankündigung", "Ankündigen", "Ankunft"], richtig: 0,
          regel: "die Ankündigung = l'annonce. die Ankunft = l'arrivée."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich kann ___ eine Welt ohne Internet nicht vorstellen.",
          optionen: ["mir", "mich", "sich"], richtig: 0,
          regel: "sich (Dativ) etwas vorstellen = imaginer qc: ich stelle mir etwas vor."
        },
        {
          typ: "mc", stufe: 3,
          frage: "Der neue Vorsitzende stellt ___ den Gästen vor.",
          optionen: ["sich", "ihm", "ihn"], richtig: 0,
          regel: "sich (Akkusativ) vorstellen = se présenter: er stellt sich vor."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Frau Weber ist die neue ___ des Vereins.",
          optionen: ["Vorsitzende", "Vorsitzender", "Vorsitzenden"], richtig: 0,
          regel: "Vorsitzende ist ein Adjektiv als Nomen: der/die Vorsitzende, aber ein Vorsitzender."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die Wirtschaft ist heute ___ als letztes Jahr.",
          optionen: ["schwächer", "schwacher", "mehr schwach"], richtig: 0,
          regel: "Komparativ mit Umlaut: schwach → schwächer, stark → stärker."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Die KI ___ viele Berufe. (ersetzen, Präsens)",
          antworten: ["ersetzt"],
          regel: "ersetzen = remplacer: ich ersetze, du ersetzt, er/sie/es ersetzt."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Alle sind schon nach Hause gegangen. Das Meeting ist ___ vorbei.",
          optionen: ["offenbar", "offen", "überall"], richtig: 0,
          regel: "offenbar = apparemment (man sieht es). offen = ouvert."
        },
        {
          typ: "mc", stufe: 2,
          frage: "In der Medizin gibt es große ___.",
          optionen: ["Fortschritte", "Fortschritten", "Fortschritts"], richtig: 0,
          regel: "der Fortschritt → die Fortschritte (Plural). Fortschritte machen = faire des progrès."
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Die", "KI", "ersetzt", "viele", "Berufe"],
          loesung: "Die KI ersetzt viele Berufe",
          regel: "Hauptsatz: Das Verb steht auf Position 2."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Viele Leute sind ___ der Regierung enttäuscht.",
          optionen: ["von", "vom", "mit"], richtig: 0,
          regel: "Wiederholung (20.11.): enttäuscht von + Dativ: die Regierung → von der Regierung."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Morgen ___ es den ganzen Tag schütten. (werden)",
          antworten: ["wird"],
          regel: "Wiederholung (20.11.): Futur: werden + Infinitiv am Ende: es wird schütten."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich ___ Kaffee, weil Tee zu schwach ist.",
          optionen: ["bevorzuge", "bevorzugt", "bevorzugen"], richtig: 0,
          regel: "Wiederholung (20.11.): bevorzugen = préférer: ich bevorzuge."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Für die Ausstellung gibt es keine Karten mehr. Sie ist ___.",
          optionen: ["ausverkauft", "überall", "sauber"], richtig: 0,
          regel: "Wiederholung (20.11.): ausverkauft = complet."
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Wenn", "es", "regnet,", "gehe", "ich", "ins", "Museum"],
          loesung: "Wenn es regnet, gehe ich ins Museum",
          regel: "Wiederholung (06.10.): Nach dem wenn-Satz kommt zuerst das Verb: …, gehe ich …"
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Stell dir vor: Die KI ersetzt viele Berufe. Welche Berufe? Was ist gut, was ist schlecht? Sprich etwa 1 Minute. Nimm dich auf und höre dich an.",
          hinweis: "Ich kann mir vorstellen, dass … / Offenbar … / Die KI ersetzt … / Das ist ein Fortschritt, aber …"
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 5 Sätze über eine politische Nachricht: Wer hat was angekündigt? Was denkst du darüber?",
          checkliste: [
            "Ich habe ankündigen oder bestätigen im Perfekt benutzt (hat angekündigt / hat bestätigt).",
            "Ich habe sich (Dativ) etwas vorstellen benutzt (Ich kann mir … vorstellen).",
            "Ich habe offenbar oder der/die Vorsitzende benutzt.",
            "Ich habe einen Komparativ benutzt (schwächer, stärker …)."
          ],
          muster: "Der Präsident hat gestern eine neue Reform angekündigt. Offenbar will die Regierung die Wirtschaft stärken, denn sie ist schwächer als letztes Jahr. Die Vorsitzende der Partei hat die Pläne bestätigt. Ich kann mir aber nicht vorstellen, dass die Reform schnell Fortschritte bringt. Viele Menschen sind enttäuscht."
        }
      ]
    },
    {
      id: "2026-12-08",
      titel: "sich etwas vorstellen, sich lohnen, sich zurechtfinden, um … zu, selten und Geduld",
      vokabeln: [
        { de: "offenbar", fr: "apparemment", en: "apparently", beispiel: "Er hat offenbar nicht genug geschlafen." },
        { de: "bestätigen", fr: "confirmer", en: "to confirm", beispiel: "Meine Buchung ist bestätigt." },
        { de: "ankündigen", fr: "annoncer", en: "to announce", beispiel: "Die Ausstellung ist schon angekündigt." },
        { de: "sich (Dat.) etwas vorstellen", fr: "s'imaginer qc", en: "to imagine sth", beispiel: "Ich kann mir das gut vorstellen." },
        { de: "die Strahlung", fr: "le rayonnement, la radiation", en: "the radiation", beispiel: "Die Sonne sendet Strahlung aus." },
        { de: "selten / die Seltenheit", fr: "rare / la rareté", en: "rare / rarity", beispiel: "Dieser Vogel ist sehr selten." },
        { de: "sich zurechtfinden", fr: "s'orienter, se débrouiller", en: "to find one's way", beispiel: "Das Kind findet sich immer gut zurecht." },
        { de: "sich lohnen", fr: "valoir la peine", en: "to be worth it", beispiel: "Die Arbeit lohnt sich." },
        { de: "ansiedeln / wiederansiedeln", fr: "introduire / réintroduire (des animaux)", en: "to introduce / reintroduce (animals)", beispiel: "Man will den Vogel auf der Insel wiederansiedeln." },
        { de: "die Geduld / geduldig / ungeduldig", fr: "la patience / patient / impatient", en: "patience / patient / impatient", beispiel: "Mit Kindern muss man geduldig sein." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 2,
          frage: "Ich kann ___ gut vorstellen, in Paris zu leben.",
          optionen: ["mich", "mir", "mein"], richtig: 1,
          regel: "sich (Dativ) etwas vorstellen = s'imaginer: ich kann mir etwas vorstellen. Akkusativ (mich) nur bei „sich vorstellen“ = se présenter."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Darf ich ___ vorstellen? Ich heiße Eugenie.",
          optionen: ["mich", "mir", "sich"], richtig: 0,
          regel: "sich (Akkusativ) vorstellen = se présenter: Darf ich mich vorstellen?"
        },
        {
          typ: "luecke", stufe: 2,
          text: "Seine Nominierung ist schon ___. (ankündigen, Partizip II)",
          antworten: ["angekündigt"],
          regel: "ankündigen ist trennbar: an + ge + kündigt → angekündigt."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Meine Buchung ist ___. (bestätigen, Partizip II)",
          antworten: ["bestätigt"],
          regel: "bestätigen hat die Vorsilbe be- → kein ge-: bestätigt."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Der Museumsbesuch war teuer, aber er hat ___ gelohnt.",
          optionen: ["sich", "ihn", "es"], richtig: 0,
          regel: "sich lohnen ist reflexiv: Es lohnt sich. Es hat sich gelohnt."
        },
        {
          typ: "mc", stufe: 2,
          frage: "In einer neuen Stadt findet sie sich schnell ___.",
          optionen: ["zurecht", "zurück", "zusammen"], richtig: 0,
          regel: "sich zurechtfinden ist trennbar: Sie findet sich zurecht."
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Sie", "suchen", "neue", "Orte,", "um", "den", "Vogel", "anzusiedeln"],
          loesung: "Sie suchen neue Orte, um den Vogel anzusiedeln",
          regel: "um … zu + Infinitiv am Ende. Bei trennbaren Verben steht zu in der Mitte: anzusiedeln."
        },
        {
          typ: "luecke", stufe: 3,
          text: "Ich lerne Deutsch, um in Österreich besser ___. (zurechtkommen)",
          antworten: ["zurechtzukommen"],
          regel: "um … zu mit trennbarem Verb: zurecht + zu + kommen = zurechtzukommen."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Dieser Vogel ist sehr ___. Es gibt nur noch wenige.",
          optionen: ["selten", "oft", "geduldig"], richtig: 0,
          regel: "selten = rare. Das Nomen: die Seltenheit (-heit macht aus Adjektiven Nomen)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Er wartet nicht gern. Er ist sehr ___.",
          optionen: ["ungeduldig", "geduldig", "selten"], richtig: 0,
          regel: "die Geduld → geduldig (patient), mit un- das Gegenteil: ungeduldig."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Der Kurs dauert zwei ___ (= Zeitdauer).",
          optionen: ["Stunden", "Uhren", "Uhr"], richtig: 0,
          regel: "die Stunde = Dauer (une heure de cours), die Uhr = Uhrzeit (à 10 heures = um 10 Uhr)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Er hat ___ nicht genug geschlafen. Er gähnt die ganze Zeit.",
          optionen: ["offenbar", "selten", "ungeduldig"], richtig: 0,
          regel: "offenbar = apparemment."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich ___ nächstes Jahr nach Wien fahren.",
          optionen: ["werde", "wird", "würde"], richtig: 0,
          regel: "Wiederholung (20.11.): Futur = werden + Infinitiv am Ende: ich werde fahren."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich war von der Ausstellung ___.",
          optionen: ["enttäuscht", "enttäuschen", "Enttäuschung"], richtig: 0,
          regel: "Wiederholung (20.11.): enttäuscht von + Dativ = déçu par."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Kann die KI den Menschen ___? (remplacer)",
          antworten: ["ersetzen"],
          regel: "Wiederholung (04.12.): ersetzen = remplacer."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Mein Computer ist alt. Er ist ___ als dein Computer.",
          optionen: ["schwächer", "schwacher", "schwach"], richtig: 0,
          regel: "Wiederholung (04.12.): schwach – schwächer – am schwächsten (Umlaut)."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Was lohnt sich für dich? Ein Museum, eine Reise, eine Sprache lernen? Erkläre, warum. Sprich etwa eine Minute.",
          hinweis: "Für mich lohnt es sich, … zu … / Ich kann mir gut vorstellen, … / Man braucht Geduld, um …"
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Stell dir vor, du ziehst in eine neue Stadt. Schreibe 5 Sätze.",
          checkliste: [
            "Ich habe „Ich kann mir vorstellen, …“ benutzt (Dativ mir).",
            "Ich habe sich zurechtfinden oder sich lohnen benutzt.",
            "Ich habe einen um … zu-Satz geschrieben.",
            "Ich habe ein Futur mit werden geschrieben."
          ],
          muster: "Ich kann mir gut vorstellen, in Wien zu leben. Am Anfang werde ich mich vielleicht nicht gut zurechtfinden. Ich werde viel zu Fuß gehen, um die Stadt kennenzulernen. Man braucht Geduld, aber es lohnt sich. Die Museen sind offenbar wunderbar."
        }
      ]
    },
    {
      id: "2026-12-29",
      titel: "sich verstehen, Verantwortung und Freiheit, Angst vor, bewundern, heutzutage",
      vokabeln: [
        { de: "sich (gut) verstehen", fr: "bien s'entendre", en: "to get along (well)", beispiel: "Mein Bruder und meine Schwester verstehen sich gut." },
        { de: "die Verantwortung / verantwortlich", fr: "la responsabilité / responsable", en: "the responsibility / responsible", beispiel: "Sie trägt viel Verantwortung." },
        { de: "heutzutage", fr: "de nos jours", en: "nowadays", beispiel: "Heutzutage hat fast jeder ein Handy." },
        { de: "die Freiheit / frei", fr: "la liberté / libre", en: "the freedom / free", beispiel: "Freiheit ist mir wichtig." },
        { de: "der Wille", fr: "la volonté", en: "the will", beispiel: "Sie hat einen starken Willen." },
        { de: "die Angst vor (+ Dat.) / ängstlich", fr: "la peur de / anxieux, craintif", en: "the fear of / anxious", beispiel: "Viele Menschen haben Angst vor der Verantwortung." },
        { de: "hassen", fr: "détester", en: "to hate", beispiel: "Ich hasse laute Werbung." },
        { de: "jemanden anziehen", fr: "attirer qn", en: "to attract sb", beispiel: "Das Museum zieht viele Besucher an." },
        { de: "bewundern / die Bewunderung", fr: "admirer / l'admiration", en: "to admire / the admiration", beispiel: "Ich bewundere diese Künstlerin." },
        { de: "zeitgenössisch", fr: "contemporain", en: "contemporary", beispiel: "Ich mag zeitgenössische Kunst." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["die Verantwortung", "la responsabilité"], ["die Freiheit", "la liberté"], ["der Wille", "la volonté"], ["die Bewunderung", "l'admiration"], ["die Angst", "la peur"]],
          regel: "Nomen auf -ung und -heit sind immer feminin: die Verantwortung, die Bewunderung, die Freiheit."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Mein Bruder und meine Schwester verstehen ___ gut.",
          optionen: ["ihnen", "sich", "uns"], richtig: 1,
          regel: "sich verstehen ist reflexiv: wir verstehen uns, sie verstehen sich."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Meine Kollegin und ich verstehen ___ sehr gut. (sich)",
          antworten: ["uns"],
          regel: "Meine Kollegin und ich = wir: Wir verstehen uns."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Viele Menschen haben Angst ___ der Verantwortung.",
          optionen: ["von", "für", "vor"], richtig: 2,
          regel: "Angst haben vor + Dativ = avoir peur de: vor der Verantwortung."
        },
        {
          typ: "luecke", stufe: 3,
          text: "Das Kind hat Angst vor ___ Hund. (der)",
          antworten: ["dem"],
          regel: "Angst vor + Dativ: der Hund → vor dem Hund."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Wer ist für das Projekt ___? (die Verantwortung → Adjektiv)",
          antworten: ["verantwortlich"],
          regel: "die Verantwortung → verantwortlich. Man ist verantwortlich für + Akkusativ."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Früher schrieb man Briefe. ___ schreibt man E-Mails.",
          optionen: ["Heutzutage", "Gestern", "Selten"], richtig: 0,
          regel: "heutzutage = de nos jours. heute = aujourd'hui (auch: de nos jours)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die Ausstellung ___ viele Touristen an.",
          optionen: ["ziehen", "gezogen", "zieht"], richtig: 2,
          regel: "anziehen ist trennbar: Die Ausstellung zieht viele Touristen an."
        },
        {
          typ: "luecke", stufe: 3,
          text: "Negative Nachrichten haben schon immer viele Leser ___. (anziehen, Partizip II)",
          antworten: ["angezogen"],
          regel: "anziehen: an + ge + zogen = angezogen."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich ___ diese Künstlerin. Ihre Bilder sind fantastisch. (admirer)",
          antworten: ["bewundere"],
          regel: "bewundern + Akkusativ: ich bewundere, du bewunderst, er/sie bewundert."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Im Museum sehen wir ___ Kunst.",
          optionen: ["zeitgenössischen", "zeitgenössische", "zeitgenössisches"], richtig: 1,
          regel: "die Kunst (feminin, Akkusativ, ohne Artikel): zeitgenössische Kunst."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Es ist der 30. Dezember. Was wünschst du deinen Freunden?",
          optionen: ["Gute Besserung!", "Guten Rutsch!", "Guten Appetit!"], richtig: 1,
          regel: "„Guten Rutsch ins neue Jahr!“ sagt man vor Silvester. Ab dem 1. Januar: „Frohes neues Jahr!“"
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wiederholung (08.12.): Die Reise war teuer, aber sie hat ___ gelohnt.",
          antworten: ["sich"],
          regel: "Wiederholung (08.12.): sich lohnen = valoir la peine: Es hat sich gelohnt."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wer ruhig warten kann, ist ___.",
          optionen: ["ängstlich", "selten", "geduldig"], richtig: 2,
          regel: "Wiederholung (08.12.): die Geduld → geduldig = patient."
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Die", "Regierung", "hat", "eine", "Reform", "angekündigt"],
          loesung: "Die Regierung hat eine Reform angekündigt",
          regel: "Wiederholung (04.12.): Im Perfekt steht das Partizip am Ende: hat … angekündigt."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Viele Wähler sind ___ der Regierung enttäuscht.",
          optionen: ["von", "an", "auf"], richtig: 0,
          regel: "Wiederholung (20.11.): enttäuscht von + Dativ = déçu par."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Warum ziehen negative Nachrichten viele Menschen an? Was denkst du? Sprich etwa eine Minute. Nimm dich auf und höre dich an.",
          hinweis: "Heutzutage … / Negative Nachrichten ziehen viele Leute an, weil … / Viele haben Angst vor … / Ich hasse …"
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Freiheit und Verantwortung: Was ist dir wichtig? Schreibe 5 Sätze.",
          checkliste: [
            "Ich habe Freiheit und Verantwortung benutzt.",
            "Ich habe Angst vor + Dativ benutzt.",
            "Ich habe heutzutage benutzt (danach kommt das Verb).",
            "Ich habe bewundern oder sich verstehen benutzt."
          ],
          muster: "Freiheit ist mir sehr wichtig. Heutzutage können viele Menschen frei wählen, wie sie leben. Aber Freiheit bedeutet auch Verantwortung. Manche Leute haben Angst vor der Verantwortung. Ich bewundere Menschen, die mutig sind und anderen helfen."
        }
      ]
    }
  ]
};
