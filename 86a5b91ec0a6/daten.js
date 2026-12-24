window.HEFT = {
  vorname: "Theo",
  niveau: "A2",
  modus: "ruhig",
  hilfe: "fr",
  stunden: [
    {
      id: "2026-10-25",
      titel: "Wissenschaft, Arbeit, Leben",
      vokabeln: [
        { de: "die Wissenschaft", en: "the science", fr: "la science", beispiel: "Ich liebe wissenschaftliche Kurse." },
        { de: "der Durchschnitt", en: "the average", fr: "la moyenne", beispiel: "Der Durchschnitt von meiner Klasse ist gut." },
        { de: "das Gehalt", en: "the salary", fr: "le salaire", beispiel: "Mein Gehalt ist nicht so schlecht." },
        { de: "gründen", en: "to found, to start", fr: "fonder", beispiel: "Ich will eine Familie gründen." },
        { de: "übersetzen", en: "to translate", fr: "traduire", beispiel: "Ich übersetze mit DeepL." },
        { de: "ruhig", en: "calm, quiet", fr: "calme", beispiel: "Es ist ruhig im Dorf." },
        { de: "das Dorf", en: "the village", fr: "le village", beispiel: "Ich lebe nicht in einer Stadt, sondern in einem Dorf." },
        { de: "mögen", en: "to like", fr: "aimer (bien)", beispiel: "Ich mag Autos." }
      ],
      aufgaben: []
    },
    {
      id: "2026-10-27",
      titel: "Tiere, Verkehr, Gesundheit",
      vokabeln: [
        { de: "füttern", en: "to feed", fr: "nourrir", beispiel: "Wir haben die Tiere gefüttert." },
        { de: "die Süßigkeiten", en: "the sweets", fr: "les bonbons, les sucreries", beispiel: "Kinder lieben Süßigkeiten." },
        { de: "gefährlich", en: "dangerous", fr: "dangereux", beispiel: "Es ist gefährlich, im Dorf schnell zu fahren." },
        { de: "auf etwas aufpassen", en: "to watch out for something", fr: "faire attention à qc", beispiel: "Ich passe auf meine Gesundheit auf." },
        { de: "die Nerven verlieren", en: "to lose one's nerve", fr: "perdre ses nerfs", beispiel: "Im Stau verliere ich meine Nerven." },
        { de: "schmutzig", en: "dirty", fr: "sale", beispiel: "Meine Schuhe sind schmutzig." },
        { de: "die Freiheit", en: "the freedom", fr: "la liberté", beispiel: "Freiheit ist sehr wichtig." },
        { de: "die Gewalt", en: "the violence", fr: "la violence", beispiel: "Ich hasse Gewalt." },
        { de: "deswegen", en: "that's why", fr: "c'est pourquoi", beispiel: "Es gibt Stau, deswegen komme ich zu spät." }
      ],
      aufgaben: []
    },
    {
      id: "2026-11-01",
      titel: "wann/wenn, je … desto, allerdings",
      vokabeln: [
        { de: "trocken", en: "dry", fr: "sec", beispiel: "Der Sommer war sehr trocken." },
        { de: "sich entspannen", en: "to relax", fr: "se détendre", beispiel: "Am Wochenende entspanne ich mich." },
        { de: "der Schnee", en: "the snow", fr: "la neige", beispiel: "Ich mag den Schnee im Winter." },
        { de: "kündigen", en: "to quit (a job)", fr: "démissionner", beispiel: "Mein Kollege hat gekündigt." },
        { de: "die Wohngemeinschaft (WG)", en: "the shared flat", fr: "la colocation", beispiel: "Ich hatte eine WG mit anderen Studenten." },
        { de: "die Entscheidung", en: "the decision", fr: "la décision", beispiel: "Das war eine gute Entscheidung." },
        { de: "zufrieden", en: "satisfied, content", fr: "content, satisfait", beispiel: "Ich bin zufrieden, wenn es schneit." },
        { de: "einschätzen", en: "to assess", fr: "estimer, évaluer", beispiel: "Ich schätze die Bilanzen gut ein." },
        { de: "zunehmen", en: "to increase", fr: "augmenter", beispiel: "Die Benzinkosten nehmen zu." },
        { de: "mieten", en: "to rent", fr: "louer", beispiel: "Ich miete ein Zimmer in einer WG." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "___ es schneit, bin ich zufrieden.",
          optionen: ["Wenn", "Wann", "Als"], richtig: 0,
          regel: "wenn = quand/si in einem Nebensatz (Verb am Ende). wann = Fragewort.",
          uebers: { fr: "Choisis le bon mot." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "___ fährst du in die Schweiz?",
          optionen: ["Wann", "Wenn", "Ob"], richtig: 0,
          regel: "Eine Frage nach der Zeit beginnt mit wann: Wann fährst du …?",
          uebers: { fr: "Choisis le bon mot pour poser la question « quand ? »." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Welcher Artikel? ___ Organisation",
          optionen: ["die", "der", "das"], richtig: 0,
          regel: "Wörter auf -tion sind immer feminin: die Organisation, die Information.",
          uebers: { fr: "Choisis le bon article." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Mein Kollege hat letzte Woche ___. (kündigen)",
          antworten: ["gekündigt"],
          regel: "Perfekt: haben + Partizip II. kündigen → hat gekündigt.",
          uebers: { fr: "Complète avec le participe passé de « kündigen »." }
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["die WG", "Man wohnt mit anderen Leuten zusammen."], ["kündigen", "Man beendet selbst seine Arbeit."], ["mieten", "Man zahlt jeden Monat für eine Wohnung."], ["der Schnee", "Er ist weiß und kommt im Winter."]],
          regel: "So kannst du neue Wörter auf Deutsch erklären.",
          uebers: { fr: "Associe chaque mot à son explication en allemand." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Je jünger du bist, ___ glücklicher bist du.",
          antworten: ["desto"],
          regel: "je + Komparativ …, desto + Komparativ … = plus …, plus …",
          uebers: { fr: "Complète : « plus … plus … »." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Die Benzinkosten ___ jedes Jahr zu. (zunehmen)",
          antworten: ["nehmen"],
          regel: "zunehmen ist trennbar: Die Kosten nehmen zu. „zu“ steht am Ende.",
          uebers: { fr: "Conjugue « zunehmen » (verbe séparable)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Gestern ___ viel Stau auf der Autobahn.",
          optionen: ["gab es", "gibt es", "es gab"], richtig: 0,
          regel: "Vergangenheit von es gibt = es gab. Gestern steht vorne, also Verb auf Position 2: Gestern gab es …",
          uebers: { fr: "Choisis la bonne forme (« il y avait »)." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Allerdings", "mag", "ich", "auch", "die", "Sonne"],
          loesung: "Allerdings mag ich auch die Sonne",
          regel: "Steht allerdings vorne, kommt das Verb direkt danach (Inversion): Allerdings mag ich …",
          uebers: { fr: "Mets les mots dans le bon ordre. Après « allerdings », le verbe vient tout de suite." }
        },
        {
          typ: "luecke", stufe: 3,
          text: "Wenn es Schnee gibt, ___ ich beim Fahren gut auf. (aufpassen)",
          antworten: ["passe"],
          regel: "Nach dem wenn-Satz kommt sofort das Verb. aufpassen ist trennbar: ich passe … auf.",
          uebers: { fr: "Conjugue « aufpassen ». Après la phrase avec « wenn », le verbe vient en premier." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich lebe nicht in einer Stadt, ___ in einem Dorf.",
          optionen: ["sondern", "aber", "oder"], richtig: 0,
          regel: "Wiederholung (25.10.): nicht …, sondern … = pas …, mais … (Korrektur). aber passt hier nicht.",
          uebers: { fr: "Choisis le bon mot (« pas …, mais … »)." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Du ___ Autos, oder? (mögen)",
          antworten: ["magst"],
          regel: "Wiederholung (25.10.): ich mag, du magst, er/sie mag, wir mögen, ihr mögt, sie mögen.",
          uebers: { fr: "Conjugue « mögen » (du)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Es ist ___, im Dorf zu schnell zu fahren.",
          optionen: ["gefährlich", "schmutzig", "trocken"], richtig: 0,
          regel: "Wiederholung (27.10.): gefährlich = dangereux, die Gefahr = le danger.",
          uebers: { fr: "Choisis l'adjectif qui convient." }
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["das Gehalt", "Geld, das man für die Arbeit bekommt"], ["füttern", "Tieren Essen geben"], ["die Nichte", "die Tochter von meinem Bruder"], ["übersetzen", "einen Text in eine andere Sprache bringen"]],
          regel: "Wiederholung (22.10., 25.10., 27.10.): Wörter auf Deutsch erklären.",
          uebers: { fr: "Associe chaque mot à son explication en allemand." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Deswegen", "komme", "ich", "zu", "spät"],
          loesung: "Deswegen komme ich zu spät",
          regel: "Wiederholung (27.10.): Nach deswegen kommt sofort das Verb, wie bei allerdings.",
          uebers: { fr: "Mets les mots dans le bon ordre. Après « deswegen », le verbe vient tout de suite." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Er ___ mich zu seiner Party ein. (einladen)",
          antworten: ["lädt"],
          regel: "Wiederholung (20.10.): einladen ist trennbar und hat einen Umlaut: du lädst ein, er lädt ein.",
          uebers: { fr: "Conjugue « einladen » (er). Attention à l'umlaut !" }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Lebst du lieber in der Stadt oder auf dem Land? Sprich 4 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Auf dem Land ist es ruhig. / In der Stadt gibt es … / Allerdings … / Für mich war das eine gute Entscheidung.",
          uebers: { fr: "Tu préfères vivre en ville ou à la campagne ? Dis 4 phrases. Enregistre-toi et écoute-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Winter oder Sommer? Schreibe 4–5 Sätze. Benutze „wenn“, „je … desto“ und „allerdings“.",
          checkliste: [
            "Ich habe einen Satz mit wenn geschrieben (Verb am Ende).",
            "Ich habe je … desto benutzt.",
            "Nach allerdings steht das Verb direkt danach.",
            "Jeder Satz beginnt groß und endet mit einem Punkt."
          ],
          uebers: { fr: "Hiver ou été ? Écris 4–5 phrases avec « wenn », « je … desto » et « allerdings »." }
        }
      ]
    },
    {
      id: "2026-11-05",
      titel: "um … zu, wollen, sauber und schmutzig",
      vokabeln: [
        { de: "der Kühlschrank", en: "the fridge", fr: "le réfrigérateur, le frigo", beispiel: "Die Milch steht im Kühlschrank." },
        { de: "der Gefrierschrank", en: "the freezer", fr: "le congélateur", beispiel: "Ich lege den Fisch in den Gefrierschrank." },
        { de: "hinaufgehen", en: "to go up", fr: "monter", beispiel: "Ich gehe hinauf, um zu arbeiten." },
        { de: "hinuntergehen", en: "to go down", fr: "descendre", beispiel: "Wir gehen in den Keller hinunter." },
        { de: "sauber", en: "clean", fr: "propre", beispiel: "Dörfer sind oft sauberer als Städte." },
        { de: "der Schmutz", en: "the dirt", fr: "la saleté", beispiel: "Nach dem Fußball sind die Schuhe voller Schmutz." },
        { de: "der Körper", en: "the body", fr: "le corps", beispiel: "Sport ist gut für den Körper." },
        { de: "körperlich", en: "physical", fr: "physique", beispiel: "Ich mag körperliche Aktivität ein- oder zweimal pro Woche." },
        { de: "lösen", en: "to solve", fr: "résoudre", beispiel: "Wir können das Problem zusammen lösen." },
        { de: "die Lösung", en: "the solution", fr: "la solution", beispiel: "Wir wollen eine Lösung finden." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["der Kühlschrank", "Dort bleibt die Milch kalt."], ["der Gefrierschrank", "Dort ist es unter null Grad, zum Beispiel für Eis."], ["der Körper", "Kopf, Arme, Beine …"], ["die Lösung", "die Antwort auf ein Problem"]],
          regel: "So kannst du neue Wörter auf Deutsch erklären.",
          uebers: { fr: "Associe chaque mot à son explication en allemand." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Du ___ heute ins Kino gehen, oder? (wollen)",
          antworten: ["willst"],
          regel: "wollen: ich will, du willst, er/sie will, wir wollen, ihr wollt, sie wollen.",
          uebers: { fr: "Conjugue « wollen » (du)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ihr ___ Pizza essen, richtig?",
          optionen: ["wollt", "willst", "wollen"], richtig: 0,
          regel: "ihr wollt – wie ihr könnt, ihr müsst.",
          uebers: { fr: "Choisis la bonne forme de « wollen » (ihr)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich kaufe ein, ___ heute Abend Fleisch zu essen.",
          optionen: ["um", "für", "weil"], richtig: 0,
          regel: "um … zu + Infinitiv = pour (+ infinitif). Der Infinitiv mit zu steht am Ende.",
          uebers: { fr: "Choisis le bon mot (« pour » + infinitif)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich gehe in die Küche, um etwas ___ trinken.",
          antworten: ["zu"],
          regel: "um … zu: Vor dem Infinitiv am Ende steht zu.",
          uebers: { fr: "Complète : « pour boire quelque chose »." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "gehe", "hinauf,", "um", "zu", "arbeiten"],
          loesung: "Ich gehe hinauf, um zu arbeiten",
          regel: "Erst der Hauptsatz, dann Komma, dann um … zu + Infinitiv.",
          uebers: { fr: "Mets les mots dans le bon ordre." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Dörfer sind oft ___ als Städte.",
          optionen: ["sauberer", "sauber", "am saubersten"], richtig: 0,
          regel: "Vergleich mit als: Komparativ mit -er (sauber → sauberer als).",
          uebers: { fr: "Choisis le comparatif (« plus propre que »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "lösen → das Nomen heißt ___",
          optionen: ["die Lösung", "der Lös", "das Lösen"], richtig: 0,
          regel: "Verb → Nomen mit -ung, immer feminin: lösen → die Lösung, wohnen → die Wohnung.",
          uebers: { fr: "Quel est le nom qui vient du verbe « lösen » ?" }
        },
        {
          typ: "luecke", stufe: 2,
          text: "sauber → die ___",
          antworten: ["Sauberkeit"],
          regel: "Adjektiv + -keit → Nomen, immer feminin: sauber → die Sauberkeit, möglich → die Möglichkeit.",
          uebers: { fr: "Forme le nom (« la propreté »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich lege den Fisch in ___ Gefrierschrank.",
          optionen: ["den", "dem", "der"], richtig: 0,
          regel: "Wohin? → in + Akkusativ: in den Gefrierschrank. Wo? → in + Dativ: im Gefrierschrank.",
          uebers: { fr: "Choisis le bon article (« où ? » avec mouvement → accusatif)." }
        },
        {
          typ: "mc", stufe: 3,
          frage: "Ich mache gern ___ Arbeit, zum Beispiel im Garten.",
          optionen: ["körperliche", "körperlich", "körperlichen"], richtig: 0,
          regel: "Adjektiv vor einem Nomen bekommt eine Endung: die Arbeit → körperliche Arbeit (ohne Artikel).",
          uebers: { fr: "Choisis la bonne terminaison de l'adjectif." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "___ es regnet, bleibe ich zu Hause.",
          optionen: ["Wenn", "Wann", "Als"], richtig: 0,
          regel: "Wiederholung (01.11.): wenn = quand/si (Nebensatz, Verb am Ende). wann = Fragewort.",
          uebers: { fr: "Choisis le bon mot." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Je mehr ich lerne, ___ besser spreche ich.",
          antworten: ["desto"],
          regel: "Wiederholung (01.11.): je + Komparativ …, desto + Komparativ … = plus …, plus …",
          uebers: { fr: "Complète : « plus …, plus … »." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich ___ ein Zimmer in einer WG. (mieten)",
          antworten: ["miete"],
          regel: "Wiederholung (01.11.): mieten = louer. ich miete, du mietest, er mietet.",
          uebers: { fr: "Conjugue « mieten » (ich)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Meine Schuhe sind ___. Ich muss sie putzen.",
          optionen: ["schmutzig", "trocken", "ruhig"], richtig: 0,
          regel: "Wiederholung (27.10.): schmutzig = sale, das Gegenteil ist sauber.",
          uebers: { fr: "Choisis l'adjectif qui convient." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich wohne in einem kleinen ___. Dort ist es sehr ruhig.",
          antworten: ["Dorf"],
          regel: "Wiederholung (25.10.): das Dorf = le village, in einem Dorf (Dativ).",
          uebers: { fr: "Complète avec le mot « village »." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Was machst du, um gesund zu bleiben? Sprich 4 Sätze mit um … zu. Nimm dich auf und höre dich an.",
          hinweis: "Ich spiele Fußball, um … / Ich esse Gemüse, um … / Ich will …",
          uebers: { fr: "Que fais-tu pour rester en bonne santé ? Dis 4 phrases avec « um … zu ». Enregistre-toi et écoute-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Deine Küche: Ist sie sauber oder schmutzig? Was willst du machen? Schreibe 4–5 Sätze.",
          checkliste: [
            "Ich habe wollen richtig konjugiert (ich will, wir wollen …).",
            "Ich habe einen Satz mit um … zu geschrieben.",
            "Ich habe einen Vergleich mit als geschrieben (sauberer als …).",
            "Jeder Satz beginnt groß und endet mit einem Punkt."
          ],
          muster: "Meine Küche ist meistens sauber. Aber der Kühlschrank ist ein bisschen schmutzig. Ich will ihn am Samstag putzen, um Platz für Gemüse zu haben. Mein Zimmer ist sauberer als die Küche. Am Sonntag wollen wir zusammen kochen.",
          uebers: { fr: "Ta cuisine : propre ou sale ? Que veux-tu faire ? Écris 4–5 phrases." }
        }
      ]
    },
    {
      id: "2026-11-10",
      titel: "Morgen und Alltag, Körper, sich kümmern um",
      vokabeln: [
        { de: "der Fluss", en: "the river", fr: "la rivière, le fleuve", beispiel: "Wir gehen am Fluss spazieren." },
        { de: "spazieren gehen", en: "to go for a walk", fr: "se promener", beispiel: "Am Sonntag gehen wir im Park spazieren." },
        { de: "der Spaziergang", en: "the walk", fr: "la promenade", beispiel: "Wir machen einen Spaziergang am Fluss." },
        { de: "aufstehen (ist aufgestanden)", en: "to get up", fr: "se lever", beispiel: "Am Sonntag bin ich um 10 Uhr aufgestanden." },
        { de: "der Wecker", en: "the alarm clock", fr: "le réveil", beispiel: "Mein Wecker klingelt um 6:20 Uhr." },
        { de: "frühstücken", en: "to have breakfast", fr: "prendre le petit déjeuner", beispiel: "Ich frühstücke ein Toastbrot mit Butter." },
        { de: "waschen (du wäschst)", en: "to wash", fr: "laver", beispiel: "Er wäscht sein Auto." },
        { de: "der Rücken", en: "the back", fr: "le dos", beispiel: "Mein Rücken tut weh." },
        { de: "sich kümmern um (+ Akk.)", en: "to take care of", fr: "s'occuper de", beispiel: "Ich kümmere mich um meine Katze." },
        { de: "die Unterstützung", en: "the support", fr: "le soutien", beispiel: "Danke für deine Unterstützung!" }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Am Sonntag ___ ich um 12 Uhr aufgestanden.",
          optionen: ["bin", "habe", "war"], richtig: 0,
          regel: "aufstehen ist eine Bewegung → Perfekt mit sein: ich bin aufgestanden.",
          uebers: { fr: "Choisis le bon auxiliaire (sein ou haben)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wann bist du heute ___? (aufstehen, Perfekt)",
          antworten: ["aufgestanden"],
          regel: "Trennbares Verb im Perfekt: auf + ge + standen → aufgestanden.",
          uebers: { fr: "Complète avec le participe passé de « aufstehen »." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Mein Wecker ___ um 6:20 Uhr. (klingeln)",
          antworten: ["klingelt"],
          regel: "klingeln: er/sie/es klingelt.",
          uebers: { fr: "Conjugue « klingeln » (sonner)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Du ___ dein Auto. (waschen)",
          optionen: ["wäschst", "waschst", "wäscht"], richtig: 0,
          regel: "waschen: a → ä bei du und er/sie/es: du wäschst, er wäscht.",
          uebers: { fr: "Choisis la bonne forme de « waschen » (du)." }
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["der Kopf", "la tête"], ["der Rücken", "le dos"], ["das Knie", "le genou"], ["die Brust", "la poitrine"]],
          regel: "Körperteile immer mit Artikel lernen: der Kopf, das Knie, die Hand.",
          uebers: { fr: "Relie les parties du corps." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Welcher Artikel? ___ Nase",
          optionen: ["die", "der", "das"], richtig: 0,
          regel: "Viele Nomen mit -e am Ende sind feminin: die Nase, die Gurke. Aber nicht alle: der Käse, das Auge.",
          uebers: { fr: "Choisis le bon article." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Was isst du zum ___? – Ein Toastbrot mit Butter.",
          optionen: ["Frühstück", "Wecker", "Rücken"], richtig: 0,
          regel: "das Frühstück (Nomen), frühstücken (Verb): Ich frühstücke um 7 Uhr.",
          uebers: { fr: "Choisis le bon mot (« le petit déjeuner »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wir machen am Sonntag einen ___ am Fluss.",
          optionen: ["Spaziergang", "Wecker", "Bach"], richtig: 0,
          regel: "spazieren gehen (Verb) → der Spaziergang (Nomen): einen Spaziergang machen.",
          uebers: { fr: "Choisis le bon mot (« une promenade »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Letztes Jahr ___ ich eine Wohnung in der Stadt.",
          optionen: ["mietete", "mietet", "miete"], richtig: 0,
          regel: "Präteritum (Mitvergangenheit): ich mietete, du mietetest, er mietete. Beim Sprechen sagt man meistens Perfekt: ich habe gemietet.",
          uebers: { fr: "Choisis la forme du prétérit de « mieten » (louer)." }
        },
        {
          typ: "luecke", stufe: 3,
          text: "Wir ___ letztes Jahr ein Haus am Fluss. (mieten, Präteritum)",
          antworten: ["mieteten"],
          regel: "Präteritum von mieten: wir mieteten, ihr mietetet, sie mieteten.",
          uebers: { fr: "Conjugue « mieten » au prétérit (wir)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich kümmere mich ___ meine Katze.",
          optionen: ["um", "für", "an"], richtig: 0,
          regel: "sich kümmern um + Akkusativ = s'occuper de.",
          uebers: { fr: "Choisis la bonne préposition." }
        },
        {
          typ: "luecke", stufe: 3,
          text: "Kümmerst du ___ um den Garten?",
          antworten: ["dich"],
          regel: "sich kümmern: ich kümmere mich, du kümmerst dich, er kümmert sich.",
          uebers: { fr: "Complète avec le pronom réfléchi (du)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Der Keller ist unten. Ich gehe in den Keller ___.",
          optionen: ["hinunter", "hinauf", "herein"], richtig: 0,
          regel: "Wiederholung (05.11.): hinaufgehen = monter, hinuntergehen = descendre.",
          uebers: { fr: "Choisis le bon mot (descendre)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich spare Geld, um ein Auto ___ kaufen.",
          antworten: ["zu"],
          regel: "Wiederholung (05.11.): um … zu + Infinitiv = pour + infinitif.",
          uebers: { fr: "Complète : « pour acheter une voiture »." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wir ___ heute zusammen kochen.",
          optionen: ["wollen", "wollt", "will"], richtig: 0,
          regel: "Wiederholung (05.11.): ich will, du willst, wir wollen, ihr wollt.",
          uebers: { fr: "Choisis la bonne forme de « wollen » (wir)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Je öfter ich spreche, ___ sicherer werde ich.",
          antworten: ["desto"],
          regel: "Wiederholung (01.11.): je + Komparativ …, desto + Komparativ … = plus …, plus …",
          uebers: { fr: "Complète : « plus …, plus … »." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Mein Kollege hat ___. Er arbeitet nicht mehr hier.",
          optionen: ["gekündigt", "gemietet", "gelöst"], richtig: 0,
          regel: "Wiederholung (01.11.): kündigen = démissionner. Perfekt: er hat gekündigt.",
          uebers: { fr: "Choisis le bon participe passé." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Was hast du am Sonntag gemacht? Sprich 4 Sätze im Perfekt. Nimm dich auf und höre dich an.",
          hinweis: "Ich bin um … aufgestanden. / Ich habe … gefrühstückt. / Wir sind am Fluss spazieren gegangen. / Am Abend habe ich …",
          uebers: { fr: "Qu'as-tu fait dimanche ? Dis 4 phrases au passé composé (Perfekt). Enregistre-toi et écoute-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Dein Morgen: Was machst du vom Wecker bis zur Arbeit? Schreibe 4–5 Sätze.",
          checkliste: [
            "Ich habe aufstehen richtig benutzt (ich stehe … auf).",
            "Ich habe einen Satz mit dem Wecker geschrieben.",
            "Ich habe frühstücken benutzt.",
            "Jeder Satz beginnt groß und endet mit einem Punkt."
          ],
          muster: "Mein Wecker klingelt um 6:20 Uhr. Ich stehe sofort auf und wasche mir das Gesicht. Dann frühstücke ich ein Toastbrot mit Butter. Um 7:30 Uhr gehe ich hinunter und fahre zur Arbeit. Am Wochenende stehe ich später auf.",
          uebers: { fr: "Ton matin : que fais-tu du réveil jusqu'au travail ? Écris 4–5 phrases." }
        }
      ]
    },
    {
      id: "2026-11-12",
      titel: "Reisen, teurer und billiger, lernen oder studieren",
      vokabeln: [
        { de: "das Gewürz", en: "the spice", fr: "l'épice (f)", beispiel: "Indisches Essen hat viele Gewürze." },
        { de: "bestellen", en: "to order", fr: "commander", beispiel: "Ich bestelle die Schuhe online." },
        { de: "das Licht", en: "the light", fr: "la lumière", beispiel: "Unter Wasser gibt es nicht so viel Licht." },
        { de: "das Meer", en: "the sea", fr: "la mer", beispiel: "Im Sommer schwimme ich gern im Meer." },
        { de: "der See", en: "the lake", fr: "le lac", beispiel: "Der See ist ruhig und klar." },
        { de: "teuer / billig", en: "expensive / cheap", fr: "cher / bon marché", beispiel: "Belgien ist teurer als Ägypten." },
        { de: "der Flughafen", en: "the airport", fr: "l'aéroport", beispiel: "Wir fahren um 5 Uhr zum Flughafen." },
        { de: "die Verspätung", en: "the delay", fr: "le retard", beispiel: "Der Zug hat 20 Minuten Verspätung." },
        { de: "der Beruf", en: "the job, the profession", fr: "le métier, la profession", beispiel: "Was ist dein Beruf?" },
        { de: "der Erfolg", en: "the success", fr: "le succès", beispiel: "Ich wünsche dir viel Erfolg!" }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["das Flugzeug", "l'avion"], ["der Flug", "le vol"], ["der Flughafen", "l'aéroport"], ["die Verspätung", "le retard"]],
          regel: "fliegen (Verb) → der Flug, das Flugzeug, der Flughafen.",
          uebers: { fr: "Relie les mots à leur traduction." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Belgien ist ___ als Ägypten.",
          optionen: ["teurer", "teuerer", "teuer"], richtig: 0,
          regel: "Vergleich mit als: teuer → teurer (das zweite e fällt weg).",
          uebers: { fr: "Choisis le comparatif de « teuer » (cher)." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ägypten ist ___ als Belgien. (billig)",
          antworten: ["billiger"],
          regel: "Komparativ: Adjektiv + -er + als: billig → billiger als.",
          uebers: { fr: "Complète avec le comparatif de « billig » (bon marché)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Es ist sehr dunkel hier. Ich brauche mehr ___.",
          optionen: ["Licht", "Luft", "Gewürze"], richtig: 0,
          regel: "das Licht = la lumière, die Luft = l'air, das Gewürz = l'épice.",
          uebers: { fr: "Choisis le bon mot." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Welcher Artikel? ___ See (= le lac)",
          optionen: ["der", "die", "das"], richtig: 0,
          regel: "der See = le lac, das Meer = la mer. (die See = la mer, aber selten.)",
          uebers: { fr: "Choisis le bon article pour « le lac »." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Welcher Satz ist richtig?",
          optionen: ["Vielleicht fliege ich nach Ägypten.", "Vielleicht ich fliege nach Ägypten.", "Vielleicht ich nach Ägypten fliege."], richtig: 0,
          regel: "Das Verb steht auf Position 2: Vielleicht (1) fliege (2) ich … Für Reisen sagt man meistens fliegen oder fahren.",
          uebers: { fr: "Quelle phrase est correcte ?" }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Mein Bruder ___ Medizin an der Universität.",
          optionen: ["studiert", "lernt", "lehrt"], richtig: 0,
          regel: "studieren = étudier à l'université, lernen = apprendre, lehren = enseigner.",
          uebers: { fr: "Choisis le bon verbe." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich ___ jeden Tag zehn neue Wörter. (lernen)",
          antworten: ["lerne"],
          regel: "lernen = apprendre (Wörter, für eine Prüfung …). An der Uni: studieren.",
          uebers: { fr: "Conjugue « lernen » (ich)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich gehe gern mit ___ Freund spazieren.",
          optionen: ["meinem", "meinen", "mein"], richtig: 0,
          regel: "mit + Dativ: mit meinem Freund, mit meiner Schwester, mit meinen Eltern.",
          uebers: { fr: "Choisis la bonne forme (« mit » + datif)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Sie hat viel Erfolg. Sie ist sehr ___.",
          antworten: ["erfolgreich"],
          regel: "der Erfolg → erfolgreich (= qui a du succès).",
          uebers: { fr: "Forme l'adjectif à partir de « der Erfolg »." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "___ Menschen essen gern sehr scharf.",
          optionen: ["Manche", "Manchmal", "Man"], richtig: 0,
          regel: "manche = certains (+ Plural). manchmal = parfois. man = on.",
          uebers: { fr: "Choisis le bon mot (« certains »)." }
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Ich", "kaufe", "lieber", "im", "Geschäft,", "weil", "ich", "das", "Material", "fühlen", "möchte"],
          loesung: "Ich kaufe lieber im Geschäft, weil ich das Material fühlen möchte",
          regel: "Nach weil steht das Verb am Ende: …, weil ich das Material fühlen möchte.",
          uebers: { fr: "Mets les mots dans le bon ordre." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Am Sonntag ___ ich um 10 Uhr aufgestanden.",
          antworten: ["bin"],
          regel: "Wiederholung (10.11.): aufstehen → Perfekt mit sein: ich bin aufgestanden.",
          uebers: { fr: "Complète avec le bon auxiliaire." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Er ___ jeden Samstag sein Auto. (waschen)",
          antworten: ["wäscht"],
          regel: "Wiederholung (10.11.): waschen: du wäschst, er wäscht (a → ä).",
          uebers: { fr: "Conjugue « waschen » (er)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Mein ___ tut weh. Ich kann nicht lange sitzen.",
          optionen: ["Rücken", "Wecker", "Fluss"], richtig: 0,
          regel: "Wiederholung (10.11.): der Rücken = le dos.",
          uebers: { fr: "Choisis le bon mot." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich fahre zum Flughafen, ___ meine Schwester abzuholen.",
          optionen: ["um", "für", "weil"], richtig: 0,
          regel: "Wiederholung (05.11.): um … zu + Infinitiv = pour + infinitif. Trennbare Verben: ab-zu-holen.",
          uebers: { fr: "Choisis le bon mot (« pour »)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich stelle die Milch in ___ Kühlschrank.",
          optionen: ["den", "dem", "der"], richtig: 0,
          regel: "Wiederholung (05.11.): Wohin? → in + Akkusativ: in den Kühlschrank.",
          uebers: { fr: "Choisis le bon article (mouvement → accusatif)." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Reisen: Wohin fliegst du gern? Was ist dort teurer oder billiger als bei dir? Sprich 4 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Ich fliege gern nach … / Das Essen ist dort billiger als … / Vielleicht fliege ich … / Am Flughafen …",
          uebers: { fr: "Voyages : où aimes-tu aller en avion ? Qu'est-ce qui est plus cher ou moins cher que chez toi ? Dis 4 phrases. Enregistre-toi et écoute-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Deine letzte Reise: Schreibe 4–5 Sätze.",
          checkliste: [
            "Ich habe ein Wort mit Flug benutzt (der Flug, der Flughafen, das Flugzeug).",
            "Ich habe einen Vergleich mit als geschrieben (teurer als, billiger als).",
            "Ich habe einen Satz mit vielleicht geschrieben (Verb auf Position 2).",
            "Ich habe mit + Dativ benutzt (mit meinem …, mit meiner …)."
          ],
          muster: "Letztes Jahr bin ich mit meinem Bruder nach Spanien geflogen. Der Flug war billiger als der Zug. Am Flughafen hatten wir eine Stunde Verspätung. In Spanien war das Essen sehr gut, mit vielen Gewürzen. Vielleicht fliegen wir nächstes Jahr nach Ägypten.",
          uebers: { fr: "Ton dernier voyage : écris 4–5 phrases." }
        }
      ]
    },
    {
      id: "2026-11-15",
      titel: "verlieren, tief, gefallen, jeden Tag",
      vokabeln: [
        { de: "das Glas", en: "the glass, the jar", fr: "le verre, le bocal", beispiel: "Die Gewürze sind in einem Glas." },
        { de: "mischen", en: "to mix", fr: "mélanger", beispiel: "Ich mische die Gewürze." },
        { de: "verlieren (hat verloren)", en: "to lose", fr: "perdre", beispiel: "Ich habe meinen Schlüssel verloren." },
        { de: "der Verlust", en: "the loss", fr: "la perte", beispiel: "Der Verlust war groß." },
        { de: "tief / die Tiefe", en: "deep / the depth", fr: "profond / la profondeur", beispiel: "In 15 Metern Tiefe gibt es wenig Licht." },
        { de: "gefallen (es gefällt mir, hat gefallen)", en: "to please (I like it)", fr: "plaire (ça me plaît)", beispiel: "Der Film hat mir sehr gut gefallen." },
        { de: "witzig", en: "funny", fr: "drôle, rigolo", beispiel: "Der Film ist sehr witzig." },
        { de: "der Spaß", en: "the fun", fr: "le plaisir, l'amusement", beispiel: "Schwimmen macht mir Spaß." },
        { de: "spät / später", en: "late / later", fr: "tard / plus tard", beispiel: "Bis später!" },
        { de: "jeden Tag", en: "every day", fr: "chaque jour", beispiel: "Ich lerne jeden Tag Deutsch." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["verlieren", "perdre"], ["der Verlust", "la perte"], ["die Tiefe", "la profondeur"], ["mischen", "mélanger"]],
          regel: "Neue Wörter der Stunde.",
          uebers: { fr: "Relie les mots à leur traduction." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Gestern habe ich meinen Schlüssel ___. (verlieren)",
          antworten: ["verloren"],
          regel: "verlieren – hat verloren. Verben mit ver- bekommen kein ge-.",
          uebers: { fr: "Complète avec le participe passé de « verlieren »." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "verlieren → der ___",
          optionen: ["Verlust", "Verlierung", "Verlor"], richtig: 0,
          regel: "verlieren → der Verlust (= la perte).",
          uebers: { fr: "Choisis le nom qui vient de « verlieren »." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Das Meer ist hier sehr ___.",
          optionen: ["tief", "Tiefe", "Verlust"], richtig: 0,
          regel: "tief = Adjektiv (profond), die Tiefe = Nomen (la profondeur).",
          uebers: { fr: "Choisis le bon mot." }
        },
        {
          typ: "mc", stufe: 3,
          frage: "Ich mag ___ Filme. Sie bringen mich zum Nachdenken.",
          optionen: ["tiefgründige", "tiefgreifende", "tiefe"], richtig: 0,
          regel: "Ein Film, eine Idee: tiefgründig (= profond). tiefgreifend sagt man für große Veränderungen: tiefgreifende Reformen.",
          uebers: { fr: "Choisis le bon adjectif pour un film « profond »." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Der Film hat ___ sehr gut gefallen.",
          optionen: ["mir", "mich", "ich"], richtig: 0,
          regel: "gefallen + Dativ: Es gefällt mir (= ça me plaît).",
          uebers: { fr: "Choisis le bon pronom (datif)." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Die Musik ___ mir. (gefallen)",
          antworten: ["gefällt"],
          regel: "gefallen: es gefällt (a → ä).",
          uebers: { fr: "Conjugue « gefallen » (es / sie)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Hat dir der Film ___? (gefallen)",
          antworten: ["gefallen"],
          regel: "Das Partizip von gefallen ist gefallen (gleich wie der Infinitiv).",
          uebers: { fr: "Complète avec le participe passé de « gefallen »." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Der Film ist sehr ___. Ich habe viel gelacht.",
          optionen: ["witzig", "tief", "spät"], richtig: 0,
          regel: "witzig = drôle. der Spaß = le plaisir: Das macht Spaß.",
          uebers: { fr: "Choisis le bon mot." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Tschüss, bis ___! (à plus tard)",
          antworten: ["später"],
          regel: "spät = tard, später = plus tard.",
          uebers: { fr: "Complète (« à plus tard »)." }
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Ich", "versuche,", "meinen", "Rücken", "nicht", "zu", "krümmen"],
          loesung: "Ich versuche, meinen Rücken nicht zu krümmen",
          regel: "versuchen + zu + Infinitiv: zu krümmen steht am Ende.",
          uebers: { fr: "Mets les mots dans le bon ordre." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich lerne ___ Tag Deutsch.",
          optionen: ["jeden", "jede", "jedes"], richtig: 0,
          regel: "der Tag → jeden Tag. Aber: jede Woche, jedes Jahr.",
          uebers: { fr: "Choisis la bonne forme (« chaque jour »)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Spanien ist ___ als die Schweiz. (billig)",
          antworten: ["billiger"],
          regel: "Wiederholung (12.11.): Vergleich: billig → billiger als.",
          uebers: { fr: "Complète avec le comparatif de « billig »." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Der Zug hat 20 Minuten ___.",
          optionen: ["Verspätung", "spät", "später"], richtig: 0,
          regel: "Wiederholung (12.11.): die Verspätung = le retard.",
          uebers: { fr: "Choisis le bon mot." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich kümmere mich ___ meine Katze.",
          optionen: ["um", "für", "an"], richtig: 0,
          regel: "Wiederholung (10.11.): sich kümmern um + Akkusativ = s'occuper de.",
          uebers: { fr: "Choisis la bonne préposition." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Am Sonntag machen wir einen ___ am Fluss. (spazieren gehen → Nomen)",
          antworten: ["Spaziergang"],
          regel: "Wiederholung (10.11.): spazieren gehen → der Spaziergang.",
          uebers: { fr: "Forme le nom (« la promenade »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich lerne Deutsch, ___ in Österreich zu studieren.",
          optionen: ["um", "für", "weil"], richtig: 0,
          regel: "Wiederholung (05.11.): um … zu + Infinitiv = pour + infinitif.",
          uebers: { fr: "Choisis le bon mot (« pour »)." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Dein Lieblingsfilm: Was hat dir gefallen? Ist er witzig oder tiefgründig? Sprich 4 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Mein Lieblingsfilm ist … / Der Film hat mir gefallen, weil … / Er ist witzig / tiefgründig. / Ich sehe jede Woche …",
          uebers: { fr: "Ton film préféré : qu'est-ce qui t'a plu ? Il est drôle ou profond ? Dis 4 phrases. Enregistre-toi et écoute-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Ein Tag am Meer oder am See: Schreibe 4–5 Sätze.",
          checkliste: [
            "Ich habe gefallen + Dativ benutzt (Es hat mir gefallen).",
            "Ich habe tief oder die Tiefe benutzt.",
            "Ich habe verloren oder Spaß gemacht im Perfekt benutzt.",
            "Ich habe jeden, jede oder jedes benutzt."
          ],
          muster: "Letzten Sommer war ich jeden Tag am See. Das Wasser war sehr tief und klar. Einmal habe ich dort meine Sonnenbrille verloren. Das Schwimmen hat mir viel Spaß gemacht. Der Urlaub hat mir sehr gut gefallen.",
          uebers: { fr: "Une journée à la mer ou au lac : écris 4–5 phrases." }
        }
      ]
    },
    {
      id: "2026-11-22",
      titel: "Aufmerksamkeit, Genitiv, den ganzen Tag",
      vokabeln: [
        { de: "die Aufmerksamkeit", en: "the attention", fr: "l'attention", beispiel: "Kinder brauchen viel Aufmerksamkeit." },
        { de: "aufmerksam", en: "attentive", fr: "attentif", beispiel: "Er hört aufmerksam zu." },
        { de: "im Zentrum der Aufmerksamkeit stehen", en: "to be the centre of attention", fr: "être au centre de l'attention", beispiel: "Ich stehe nicht gern im Zentrum der Aufmerksamkeit." },
        { de: "den ganzen Tag", en: "all day", fr: "toute la journée", beispiel: "Ich war den ganzen Tag zu Hause." },
        { de: "der Fehler (die Fehler)", en: "the mistake", fr: "la faute, l'erreur", beispiel: "Das ist nicht der Fehler der Kinder." },
        { de: "gereizt sein", en: "to be irritable", fr: "être à cran, être irrité", beispiel: "Nach der Arbeit bin ich oft gereizt." },
        { de: "erziehen (+ Akk.)", en: "to raise, to bring up", fr: "éduquer, élever", beispiel: "Ich will meine Kinder gut erziehen." },
        { de: "das Kind (die Kinder)", en: "the child", fr: "l'enfant", beispiel: "Die Kinder spielen im Garten." },
        { de: "der Handykonsum", en: "phone use", fr: "l'utilisation du portable", beispiel: "Der Handykonsum von Kindern ist oft zu hoch." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["die Aufmerksamkeit", "l'attention"], ["aufmerksam", "attentif"], ["der Fehler", "la faute"], ["erziehen", "éduquer"]],
          regel: "Neue Wörter der Stunde.",
          uebers: { fr: "Relie les mots à leur traduction." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Heute ist der ___ November.",
          optionen: ["zweiundzwanzigste", "zweiundzwanzigsten", "zweiundzwanzig"], richtig: 0,
          regel: "Datum: Es ist der …ste (Nominativ). Bis 19 mit -te (der vierte), ab 20 mit -ste (der zwanzigste).",
          uebers: { fr: "Choisis la bonne forme de la date." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wir haben den ___ November.",
          optionen: ["zweiundzwanzigsten", "zweiundzwanzigste", "zweiundzwanzig"], richtig: 0,
          regel: "Wir haben + Akkusativ: den …sten (den zweiundzwanzigsten).",
          uebers: { fr: "Choisis la bonne forme de la date (accusatif)." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich stehe nicht gern im Zentrum der ___.",
          antworten: ["Aufmerksamkeit"],
          regel: "im Zentrum der Aufmerksamkeit stehen = être au centre de l'attention.",
          uebers: { fr: "Complète (« l'attention »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich war ___ Tag zu Hause.",
          optionen: ["den ganzen", "der ganze", "dem ganzen"], richtig: 0,
          regel: "Zeitangaben ohne Präposition stehen im Akkusativ: den ganzen Tag, den ganzen Monat.",
          uebers: { fr: "Choisis la bonne forme (« toute la journée »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Das ist das Auto ___ Lehrers.",
          optionen: ["des", "der", "dem"], richtig: 0,
          regel: "Genitiv maskulin: des (und -s am Nomen): des Lehrers.",
          uebers: { fr: "Choisis l'article au génitif (masculin)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Das ist das Handy ___ Mutter.",
          optionen: ["der", "des", "die"], richtig: 0,
          regel: "Genitiv feminin: der (die Mutter → der Mutter).",
          uebers: { fr: "Choisis l'article au génitif (féminin)." }
        },
        {
          typ: "mc", stufe: 3,
          frage: "Das ist nicht der Fehler ___ Kinder.",
          optionen: ["der", "des", "den"], richtig: 0,
          regel: "Genitiv Plural: der. Genitiv: des (m), der (f), des (n), der (Pl.).",
          uebers: { fr: "Choisis l'article au génitif (pluriel)." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich habe schlecht geschlafen. Deshalb bin ich heute ___. (être à cran)",
          antworten: ["gereizt"],
          regel: "gereizt sein = être à cran.",
          uebers: { fr: "Complète (« à cran »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich will ___ gut erziehen.",
          optionen: ["meine Kinder", "meinen Kindern", "meiner Kinder"], richtig: 0,
          regel: "erziehen + Akkusativ: meine Kinder, sie.",
          uebers: { fr: "Choisis la bonne forme (accusatif)." }
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Welche", "Konsequenzen", "kann", "der", "Handykonsum", "haben?"],
          loesung: "Welche Konsequenzen kann der Handykonsum haben?",
          regel: "Modalverb (kann) auf Position 2, Infinitiv (haben) am Ende.",
          uebers: { fr: "Mets les mots dans le bon ordre." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ein Kind, zwei ___.",
          antworten: ["Kinder"],
          regel: "das Kind → die Kinder.",
          uebers: { fr: "Écris le pluriel." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Die Kinder haben den Ball ___. (verlieren)",
          antworten: ["verloren"],
          regel: "Wiederholung (15.11.): verlieren – hat verloren (ohne ge-).",
          uebers: { fr: "Complète avec le participe passé de « verlieren »." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Das Buch hat ___ gut gefallen.",
          optionen: ["ihm", "ihn", "er"], richtig: 0,
          regel: "Wiederholung (15.11.): gefallen + Dativ: Es gefällt ihm.",
          uebers: { fr: "Choisis le bon pronom (datif)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich gehe ___ Woche schwimmen.",
          optionen: ["jede", "jeden", "jedes"], richtig: 0,
          regel: "Wiederholung (15.11.): die Woche → jede Woche. Aber: jeden Tag, jedes Jahr.",
          uebers: { fr: "Choisis la bonne forme (« chaque semaine »)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Das Handy ist ___ als der Computer. (teuer)",
          antworten: ["teurer"],
          regel: "Wiederholung (12.11.): teuer → teurer als (das e fällt weg).",
          uebers: { fr: "Complète avec le comparatif de « teuer »." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich spaziere gern mit ___ Freundin.",
          optionen: ["meiner", "meine", "meinen"], richtig: 0,
          regel: "Wiederholung (12.11.): mit + Dativ: mit meiner Freundin.",
          uebers: { fr: "Choisis la bonne forme (datif)." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Handy und Kinder: Welche Konsequenzen hat zu viel Handy? Sprich 4 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Kinder haben weniger Aufmerksamkeit. / Sie haben mehr Stress. / Sie sind oft gereizt. / Eltern sollen …",
          uebers: { fr: "Le portable et les enfants : quelles conséquences ? Dis 4 phrases. Enregistre-toi et écoute-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Ein Tag mit zu viel Handy: Schreibe 4–5 Sätze.",
          checkliste: [
            "Ich habe den ganzen Tag oder den ganzen Monat benutzt.",
            "Ich habe die Aufmerksamkeit oder aufmerksam benutzt.",
            "Ich habe gereizt benutzt.",
            "Ich habe einen Genitiv geschrieben (des …, der …)."
          ],
          muster: "Letzten Sonntag war ich den ganzen Tag am Handy. Am Abend war ich müde und gereizt. Ich hatte keine Aufmerksamkeit mehr für meine Freundin. Das war nicht der Fehler des Handys, sondern mein Fehler. Heute lasse ich das Handy öfter in der Tasche.",
          uebers: { fr: "Une journée avec trop de portable : écris 4–5 phrases." }
        }
      ]
    },
    {
      id: "2026-11-24",
      titel: "Auto, Richtung, Präpositionen",
      vokabeln: [
        { de: "die Drehung", en: "the turn, the rotation", fr: "la rotation, le tour", beispiel: "Das Rad macht eine Drehung." },
        { de: "sich drehen", en: "to turn (around)", fr: "se tourner", beispiel: "Ich habe mich gedreht." },
        { de: "das Lenkrad", en: "the steering wheel", fr: "le volant", beispiel: "Wir drehen das Lenkrad in die andere Richtung." },
        { de: "die Richtung", en: "the direction", fr: "la direction, le sens", beispiel: "Wir fahren in die falsche Richtung." },
        { de: "der Bildschirm", en: "the screen", fr: "l'écran", beispiel: "Im Auto gibt es einen Bildschirm." },
        { de: "auswählen", en: "to choose, to select", fr: "choisir, sélectionner", beispiel: "Wir können Musik auswählen." },
        { de: "die Klimaerwärmung", en: "global warming", fr: "le réchauffement climatique", beispiel: "Die Klimaerwärmung ist ein großes Problem." },
        { de: "der Knopf (die Knöpfe)", en: "the button", fr: "le bouton", beispiel: "Drück auf den Knopf!" },
        { de: "das Jahrhundert", en: "the century", fr: "le siècle", beispiel: "Wir leben im 21. Jahrhundert." },
        { de: "eineinhalb", en: "one and a half", fr: "un et demi", beispiel: "Nach eineinhalb Stunden war ich zu Hause." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["das Lenkrad", "le volant"], ["der Bildschirm", "l'écran"], ["der Knopf", "le bouton"], ["das Jahrhundert", "le siècle"], ["das Jahrzehnt", "la décennie"]],
          regel: "Neue Wörter der Stunde.",
          uebers: { fr: "Relie les mots à leur traduction." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich habe mich ___. (sich drehen)",
          antworten: ["gedreht"],
          regel: "sich drehen – hat sich gedreht (Perfekt mit haben).",
          uebers: { fr: "Complète avec le participe passé de « drehen »." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Wir", "drehen", "das", "Lenkrad", "in", "die", "andere", "Richtung."],
          loesung: "Wir drehen das Lenkrad in die andere Richtung.",
          regel: "Das Verb steht auf Position 2.",
          uebers: { fr: "Mets les mots dans le bon ordre." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich gehe ___ Arbeit.",
          optionen: ["zur", "zum", "im"], richtig: 0,
          regel: "zu + Dativ. zu + der = zur (die Arbeit), zu + dem = zum (der Arzt, das Kino).",
          uebers: { fr: "Choisis la bonne forme (zu + der = zur)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "___ 18. Jahrhundert gab es noch keine Autos.",
          optionen: ["Im", "In", "Am"], richtig: 0,
          regel: "in + dem = im: im 18. Jahrhundert, im Sommer, im Auto.",
          uebers: { fr: "Choisis la bonne forme (in + dem = im)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich spaziere mit ___ Bruder.",
          optionen: ["meinem", "meinen", "mein"], richtig: 0,
          regel: "mit + Dativ: mit meinem Bruder, mit meiner Schwester.",
          uebers: { fr: "Choisis la bonne forme (datif)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich mache das für ___.",
          optionen: ["dich", "dir", "du"], richtig: 0,
          regel: "für + Akkusativ: für dich, für mich, für meinen Bruder.",
          uebers: { fr: "Choisis le bon pronom (accusatif)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich danke ___ für die Hilfe.",
          optionen: ["dir", "dich", "du"], richtig: 0,
          regel: "jemandem danken: danken + Dativ (dir, ihm, ihr).",
          uebers: { fr: "Choisis le bon pronom (datif)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "___ gehst du heute Abend? – Ins Kino.",
          optionen: ["Wohin", "Wo", "Woher"], richtig: 0,
          regel: "Wohin? = Bewegung zu einem Ziel (où, avec mouvement). Wo? = ohne Bewegung.",
          uebers: { fr: "Choisis le bon mot interrogatif." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "___ kommst du? – Aus Belgien.",
          optionen: ["Woher", "Wohin", "Wo"], richtig: 0,
          regel: "Woher? = d'où. Antwort mit aus: aus Belgien.",
          uebers: { fr: "Choisis le bon mot interrogatif." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Der Flug dauert ___ Stunden. (1,5)",
          antworten: ["eineinhalb", "anderthalb"],
          regel: "1,5 = eineinhalb (oder anderthalb), danach Plural: eineinhalb Stunden, eineinhalb Jahre.",
          uebers: { fr: "Écris « 1,5 » en lettres." }
        },
        {
          typ: "mc", stufe: 3,
          frage: "Ich ___ ihr eine Frage.",
          optionen: ["stelle", "frage", "mache"], richtig: 0,
          regel: "eine Frage stellen (+ Dativ): Ich stelle ihr eine Frage. Oder kurz: Ich frage sie (+ Akkusativ).",
          uebers: { fr: "Choisis le bon verbe (« poser une question »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich war ___ Monat in Belgien.",
          optionen: ["den ganzen", "der ganze", "dem ganzen"], richtig: 0,
          regel: "Wiederholung (22.11.): Zeitangaben ohne Präposition im Akkusativ: den ganzen Monat.",
          uebers: { fr: "Choisis la bonne forme (« tout le mois »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Das ist der Bildschirm ___ Computers.",
          optionen: ["des", "der", "dem"], richtig: 0,
          regel: "Wiederholung (22.11.): Genitiv maskulin/neutral: des Computers.",
          uebers: { fr: "Choisis l'article au génitif." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich kümmere ___ um meine Katze.",
          antworten: ["mich"],
          regel: "Wiederholung (15.11.): sich kümmern um ist reflexiv: ich kümmere mich, du kümmerst dich.",
          uebers: { fr: "Complète avec le pronom réfléchi." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Elon Musk ist sehr ___.",
          optionen: ["erfolgreich", "Erfolg", "erfolgen"], richtig: 0,
          regel: "Wiederholung (15.11.): der Erfolg (Nomen) → erfolgreich (Adjektiv).",
          uebers: { fr: "Choisis le bon mot (« couronné de succès »)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich ___ meine Freundin bei ihrem Studium. (unterstützen)",
          antworten: ["unterstütze"],
          regel: "Wiederholung (12.11.): jemanden unterstützen (+ Akkusativ): Ich unterstütze sie.",
          uebers: { fr: "Conjugue « unterstützen » (ich)." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Auto und Klima: Wie oft fährst du Auto? Was machst du im Auto? Was denkst du über die Klimaerwärmung? Sprich 4 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Ich fahre jeden Tag … / Am Bildschirm wähle ich Musik aus. / Die Klimaerwärmung ist … / Ich fahre lieber mit …",
          uebers: { fr: "La voiture et le climat : dis 4 phrases. Enregistre-toi et écoute-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Dein Weg zur Arbeit oder zum Sport: Schreibe 4–5 Sätze.",
          checkliste: [
            "Ich habe zur oder zum benutzt.",
            "Ich habe mit + Dativ benutzt (mit dem Auto, mit meiner Freundin).",
            "Ich habe eineinhalb oder eine halbe Stunde benutzt.",
            "Ich habe ein neues Wort benutzt (Lenkrad, Bildschirm, auswählen, Richtung)."
          ],
          muster: "Ich fahre jeden Tag mit dem Auto zur Arbeit. Die Fahrt dauert eine halbe Stunde. Im Auto wähle ich am Bildschirm Musik aus. Am Wochenende fahre ich mit meiner Freundin zum Meer. Die Fahrt dauert eineinhalb Stunden.",
          uebers: { fr: "Ton trajet pour aller au travail ou au sport : écris 4–5 phrases." }
        }
      ]
    },
    {
      id: "2026-11-26",
      titel: "Präpositionen und Nomen-Endungen",
      vokabeln: [
        { de: "gegenüber (+ Dativ)", en: "opposite", fr: "en face de", beispiel: "Ich wohne meinem Nachbarn gegenüber." },
        { de: "höflich", en: "polite", fr: "poli", beispiel: "Ich bin höflich, wenn ich Kunden treffe." },
        { de: "die Höflichkeit", en: "politeness", fr: "la politesse", beispiel: "Höflichkeit ist im Beruf wichtig." },
        { de: "die Hilfe", en: "the help", fr: "l'aide", beispiel: "Danke für deine Hilfe!" },
        { de: "der Grund", en: "the reason", fr: "la raison", beispiel: "Was ist der Grund?" },
        { de: "begründen", en: "to justify, to give reasons", fr: "justifier", beispiel: "Ich begründe meine Antwort." },
        { de: "der Gründer", en: "the founder", fr: "le fondateur", beispiel: "Er ist der Gründer der Firma." },
        { de: "der Bagger", en: "the excavator", fr: "la pelleteuse", beispiel: "Der Bagger arbeitet auf der Baustelle." },
        { de: "die Steuer", en: "the tax", fr: "l'impôt, la taxe", beispiel: "In Belgien zahlt man hohe Steuern." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["höflich", "poli"], ["der Grund", "la raison"], ["begründen", "justifier"], ["die Hilfe", "l'aide"], ["der Bagger", "la pelleteuse"]],
          regel: "Neue Wörter der Stunde.",
          uebers: { fr: "Relie les mots à leur traduction." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die Bäckerei liegt ___ Bahnhof gegenüber.",
          optionen: ["dem", "den", "der"], richtig: 0,
          regel: "gegenüber + Dativ, oft nach dem Nomen: dem Bahnhof gegenüber (der Bahnhof → dem).",
          uebers: { fr: "Choisis le bon article (datif)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich lerne ___ zwei Jahren Deutsch.",
          optionen: ["seit", "vor", "für"], richtig: 0,
          regel: "seit + Dativ = depuis. Wie im Französischen steht das Verb im Präsens: Ich lerne seit zwei Jahren.",
          uebers: { fr: "Choisis la bonne préposition (« depuis »)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Das ist der Rucksack von ___ Freundin.",
          optionen: ["meiner", "meine", "meinen"], richtig: 0,
          regel: "von + Dativ: von meiner Freundin, von meinem Bruder.",
          uebers: { fr: "Choisis la bonne forme (datif)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich laufe durch ___ Wald.",
          optionen: ["den", "dem", "der"], richtig: 0,
          regel: "durch + Akkusativ = à travers: durch den Wald, durch die Stadt.",
          uebers: { fr: "Choisis le bon article (accusatif)." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Wir sitzen ___ den Tisch.",
          antworten: ["um"],
          regel: "um + Akkusativ = autour de: um den Tisch. Bei der Uhrzeit: um 10 Uhr.",
          uebers: { fr: "Complète avec la préposition (« autour de »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich helfe ___ Schwester.",
          optionen: ["meiner", "meine", "mich"], richtig: 0,
          regel: "helfen + Dativ: Ich helfe meiner Schwester, ich helfe dir.",
          uebers: { fr: "Choisis la bonne forme (« helfen » + datif)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich fliege ___ Spanien.",
          optionen: ["nach", "zu", "in"], richtig: 0,
          regel: "nach + Städte und Länder ohne Artikel: nach Spanien, nach Frankfurt. Auch: nach Hause.",
          uebers: { fr: "Choisis la bonne préposition." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "___ Mädchen spielt im Park.",
          optionen: ["Das", "Die", "Der"], richtig: 0,
          regel: "Nomen auf -chen sind immer neutral: das Mädchen, das Brötchen.",
          uebers: { fr: "Choisis le bon article (mots en -chen)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "___ Höflichkeit ist im Beruf wichtig.",
          optionen: ["Die", "Der", "Das"], richtig: 0,
          regel: "Nomen auf -heit, -keit und -ung sind immer feminin: die Höflichkeit, die Freiheit, die Wohnung.",
          uebers: { fr: "Choisis le bon article (mots en -keit)." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "danke", "meinen", "Eltern", "für", "die", "Hilfe."],
          loesung: "Ich danke meinen Eltern für die Hilfe.",
          regel: "jemandem danken + Dativ (meinen Eltern), für + Akkusativ (die Hilfe).",
          uebers: { fr: "Mets les mots dans le bon ordre." }
        },
        {
          typ: "mc", stufe: 3,
          frage: "Im Auto halte ich ___ Steuer mit beiden Händen.",
          optionen: ["das", "die", "der"], richtig: 0,
          regel: "das Steuer = le volant (wie das Lenkrad). die Steuer = l'impôt. Der Artikel ändert die Bedeutung!",
          uebers: { fr: "Choisis le bon article (« le volant »)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich gehe ___ Arzt.",
          optionen: ["zum", "zur", "im"], richtig: 0,
          regel: "Wiederholung (24.11.): zu + dem = zum (der Arzt), zu + der = zur (die Arbeit).",
          uebers: { fr: "Choisis la bonne forme (zu + dem = zum)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wir leben ___ 21. Jahrhundert.",
          optionen: ["im", "am", "um"], richtig: 0,
          regel: "Wiederholung (24.11.): in + dem = im: im 21. Jahrhundert.",
          uebers: { fr: "Choisis la bonne forme." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Das ist nicht der Fehler ___ Kinder.",
          optionen: ["der", "des", "den"], richtig: 0,
          regel: "Wiederholung (22.11.): Genitiv Plural = der: der Fehler der Kinder.",
          uebers: { fr: "Choisis l'article au génitif pluriel." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich will meine Kinder gut ___. (éduquer)",
          antworten: ["erziehen"],
          regel: "Wiederholung (22.11.): erziehen + Akkusativ: Ich will sie gut erziehen. Mit „wollen“ steht der Infinitiv am Ende.",
          uebers: { fr: "Complète avec le verbe « éduquer »." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Nach zu viel Handy bin ich oft ___.",
          optionen: ["gereizt", "gereist", "reizen"], richtig: 0,
          regel: "Wiederholung (22.11.): gereizt sein = être à cran. (gereist = voyagé, von „reisen“.)",
          uebers: { fr: "Choisis le bon mot (« à cran »)." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Hilfe und Höflichkeit: Wem hilfst du oft? Wem dankst du? Wann bist du besonders höflich? Sprich 4 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Ich helfe oft meiner … / Ich danke meinen … für … / Ich bin höflich, wenn … / Höflichkeit ist wichtig, weil …",
          uebers: { fr: "L'aide et la politesse : dis 4 phrases. Enregistre-toi et écoute-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Dein Tag mit Präpositionen: Schreibe 4–5 Sätze.",
          checkliste: [
            "Ich habe gegenüber + Dativ benutzt.",
            "Ich habe durch oder um benutzt.",
            "Ich habe seit + Dativ benutzt (seit zwei Jahren).",
            "Ich habe nach + Stadt oder Land benutzt."
          ],
          muster: "Ich wohne einem kleinen Park gegenüber. Jeden Morgen laufe ich durch den Park. Um 8 Uhr fahre ich zur Arbeit. Seit zwei Jahren lerne ich Deutsch. Im Sommer fliege ich nach Spanien.",
          uebers: { fr: "Ta journée avec des prépositions : écris 4–5 phrases." }
        }
      ]
    },
    {
      id: "2026-11-29",
      titel: "Sport, Futur mit „werden“ und neue Wörter",
      vokabeln: [
        { de: "die Bewegung", en: "movement, exercise", fr: "le mouvement", beispiel: "Bewegung ist gut für die Gesundheit." },
        { de: "sich bewegen", en: "to move", fr: "bouger", beispiel: "Ich bewege mich jeden Tag." },
        { de: "die Ausdauer", en: "endurance, stamina", fr: "l'endurance", beispiel: "Laufen ist gut für die Ausdauer." },
        { de: "sich dehnen", en: "to stretch", fr: "s'étirer", beispiel: "Ich dehne mich nach dem Lauf." },
        { de: "die Bäckerei", en: "the bakery", fr: "la boulangerie", beispiel: "Ich kaufe Brot in der Bäckerei." },
        { de: "der See", en: "the lake", fr: "le lac", beispiel: "Im Sommer schwimmen wir im See." },
        { de: "die Veranstaltung", en: "the event", fr: "l'événement, la manifestation", beispiel: "Die Veranstaltung beginnt um 19 Uhr." },
        { de: "erwarten", en: "to expect", fr: "s'attendre à, attendre", beispiel: "Ich erwarte, dass es Schnee geben wird." },
        { de: "der Zufall", en: "the coincidence, chance", fr: "le hasard, la coïncidence", beispiel: "Das ist ein Zufall!" },
        { de: "die Heimat", en: "home, homeland", fr: "la patrie, le pays d'origine", beispiel: "Meine Heimat ist Belgien." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["die Bewegung", "le mouvement"], ["die Ausdauer", "l'endurance"], ["sich dehnen", "s'étirer"], ["die Bäckerei", "la boulangerie"], ["der Zufall", "le hasard"]],
          regel: "Neue Wörter der Stunde.",
          uebers: { fr: "Relie les mots à leur traduction." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Gestern ___ ich fünf Kilometer gelaufen.",
          optionen: ["bin", "habe", "war"], richtig: 0,
          regel: "laufen = Bewegung von A nach B → Perfekt mit sein: Ich bin gelaufen.",
          uebers: { fr: "Choisis le bon auxiliaire (passé composé)." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Nach dem Lauf ___ ich mich. (s'étirer)",
          antworten: ["dehne"],
          regel: "sich dehnen ist reflexiv: ich dehne mich, du dehnst dich.",
          uebers: { fr: "Complète avec le verbe « sich dehnen »." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Meine Tante arbeitet als ___. (boulangère)",
          optionen: ["Bäckerin", "Bäcker", "Bäckerei"], richtig: 0,
          regel: "der Bäcker (Mann), die Bäckerin (Frau, Endung -in), die Bäckerei (das Geschäft).",
          uebers: { fr: "Choisis le bon mot (« boulangère »)." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Du ___ morgen Fußball spielen.",
          antworten: ["wirst"],
          regel: "werden: ich werde, du wirst, er/sie/es wird, wir werden, ihr werdet, sie werden.",
          uebers: { fr: "Complète avec « werden » (futur)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Im Sommer ___ wir ans Meer fahren.",
          optionen: ["werden", "wird", "werdet"], richtig: 0,
          regel: "Futur: werden (konjugiert) + Infinitiv am Ende. wir werden … fahren.",
          uebers: { fr: "Choisis la bonne forme de « werden »." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Morgen", "wird", "es", "Schnee", "geben."],
          loesung: "Morgen wird es Schnee geben.",
          regel: "Zeitangabe am Anfang → werden auf Position 2, der Infinitiv (geben) steht am Ende.",
          uebers: { fr: "Mets les mots dans le bon ordre." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich schaue auf ___ Uhr.",
          optionen: ["die", "der", "dem"], richtig: 0,
          regel: "schauen auf + Akkusativ: auf die Uhr, auf das Handy (= aufs Handy).",
          uebers: { fr: "Choisis le bon article (accusatif)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Der Mann ___ ein Festival.",
          optionen: ["veranstaltet", "Veranstaltung", "veranstalten"], richtig: 0,
          regel: "veranstalten = organiser (Verb). der Veranstalter = l'organisateur, die Veranstaltung = l'événement.",
          uebers: { fr: "Choisis la bonne forme (verbe)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich ___, dass es morgen kalt wird. (s'attendre à)",
          antworten: ["erwarte"],
          regel: "erwarten = s'attendre à. Achtung: espérer = hoffen.",
          uebers: { fr: "Complète avec le verbe « erwarten »." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wir haben uns ___ im Supermarkt getroffen. (par hasard)",
          optionen: ["zufällig", "Zufall", "zufällige"], richtig: 0,
          regel: "zufällig = par hasard (Adverb). der Zufall = le hasard (Nomen): Das ist ein Zufall!",
          uebers: { fr: "Choisis le bon mot (« par hasard »)." }
        },
        {
          typ: "mc", stufe: 3,
          frage: "Belgien ist mein ___. (pays natal)",
          optionen: ["Heimatland", "Heimatsland", "Heimat Land"], richtig: 0,
          regel: "die Heimat + das Land = das Heimatland (zusammen, ohne s). Das letzte Wort bestimmt den Artikel.",
          uebers: { fr: "Choisis la bonne forme (mot composé)." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich wohne dem Park ___. (en face)",
          antworten: ["gegenüber"],
          regel: "Wiederholung (26.11.): gegenüber + Dativ, oft nach dem Nomen: dem Park gegenüber.",
          uebers: { fr: "Complète avec la préposition (« en face »)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich helfe ___ Bruder.",
          optionen: ["meinem", "meinen", "mein"], richtig: 0,
          regel: "Wiederholung (26.11.): helfen + Dativ: meinem Bruder, meiner Schwester.",
          uebers: { fr: "Choisis la bonne forme (datif)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Das Lied ___ mir sehr.",
          optionen: ["gefällt", "gefalle", "gefallen"], richtig: 0,
          regel: "Wiederholung (24.11.): gefallen + Dativ. Das Lied (es) gefällt mir. Die Person steht im Dativ (mir).",
          uebers: { fr: "Choisis la bonne forme de « gefallen »." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich spaziere mit ___ Schwester.",
          optionen: ["meiner", "meine", "meinen"], richtig: 0,
          regel: "Wiederholung (24.11.): mit + Dativ: mit meiner Schwester, mit meinem Bruder.",
          uebers: { fr: "Choisis la bonne forme (datif)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich habe ___ gedreht. (je me suis tourné)",
          antworten: ["mich"],
          regel: "Wiederholung (24.11.): sich drehen ist reflexiv, Perfekt mit haben: Ich habe mich gedreht.",
          uebers: { fr: "Complète avec le pronom réfléchi." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Sport und Bewegung: Wie bewegst du dich im Alltag? Läufst du oder schwimmst du? Was wirst du am Wochenende machen? Sprich 4 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Ich bewege mich … / Ich bin letzte Woche … gelaufen. / Nach dem Sport dehne ich mich. / Am Wochenende werde ich …",
          uebers: { fr: "Sport et mouvement : dis 4 phrases. Enregistre-toi et écoute-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Dein nächstes Wochenende: Schreibe 4–5 Sätze mit „werden“.",
          checkliste: [
            "Ich habe werden richtig konjugiert (ich werde, wir werden …).",
            "Der Infinitiv steht am Satzende.",
            "Ein Satz beginnt mit einer Zeitangabe (Am Samstag werde ich …).",
            "Ich habe ein neues Wort benutzt (Bäckerei, See, sich dehnen, erwarten …)."
          ],
          muster: "Am Samstag werde ich früh aufstehen. Zuerst werde ich im Park laufen, danach dehne ich mich. Dann werde ich zur Bäckerei gehen und Brötchen kaufen. Am Nachmittag werden wir an einen See fahren. Ich erwarte, dass es kalt wird.",
          uebers: { fr: "Ton week-end prochain : écris 4–5 phrases avec « werden »." }
        }
      ]
    },
    {
      id: "2026-12-01",
      titel: "aufhören, bereuen, Wer/Wen und Wörter zu Sport und Musik",
      vokabeln: [
        { de: "aufhören (mit + Dativ)", en: "to stop, to quit", fr: "arrêter", beispiel: "Ich habe vor sechs Jahren mit dem Laufen aufgehört." },
        { de: "bereuen", en: "to regret", fr: "regretter", beispiel: "Ich bereue meine Entscheidung nicht." },
        { de: "die Verletzung", en: "the injury", fr: "la blessure", beispiel: "Nach der Verletzung konnte ich nicht laufen." },
        { de: "die Rennstrecke", en: "the race track", fr: "le circuit (de course)", beispiel: "Die Rennstrecke ist sehr lang." },
        { de: "beeindruckend", en: "impressive", fr: "impressionnant", beispiel: "Das Konzert war beeindruckend." },
        { de: "witzig", en: "funny", fr: "drôle, rigolo", beispiel: "Mein Freund ist sehr witzig." },
        { de: "der Witz", en: "the joke", fr: "la blague", beispiel: "Kennst du einen guten Witz?" },
        { de: "die Jahreszeit", en: "the season", fr: "la saison", beispiel: "Meine Lieblingsjahreszeit ist der Sommer." },
        { de: "das Lied", en: "the song", fr: "la chanson", beispiel: "Was ist dein Lieblingslied?" },
        { de: "die Verwandten", en: "the relatives", fr: "les membres de la famille, les parents", beispiel: "An Weihnachten besuchen wir unsere Verwandten." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["die Verletzung", "la blessure"], ["die Rennstrecke", "le circuit"], ["das Lied", "la chanson"], ["der Krieg", "la guerre"], ["der Witz", "la blague"]],
          regel: "Neue Wörter der Stunde.",
          uebers: { fr: "Relie les mots à leur traduction." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich habe vor sechs Jahren mit dem Fußball ___. (arrêter)",
          antworten: ["aufgehört"],
          regel: "aufhören ist trennbar: Perfekt hat aufgehört (ge- steht in der Mitte). aufhören mit + Dativ.",
          uebers: { fr: "Complète avec le participe passé de « aufhören »." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich bereue ___ Entscheidung nicht.",
          optionen: ["meine", "meiner", "meinem"], richtig: 0,
          regel: "bereuen + Akkusativ: die Entscheidung → meine Entscheidung.",
          uebers: { fr: "Choisis la bonne forme (accusatif)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Nach meiner ___ konnte ich drei Monate nicht laufen.",
          optionen: ["Verletzung", "verletzt", "verletzen"], richtig: 0,
          regel: "verletzen (Verb) → die Verletzung (Nomen). Nomen auf -ung sind immer feminin: nach meiner Verletzung.",
          uebers: { fr: "Choisis le bon mot (nom)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich war beeindruckt ___ der Rennstrecke.",
          optionen: ["von", "mit", "für"], richtig: 0,
          regel: "beeindruckt sein von + Dativ = être impressionné par.",
          uebers: { fr: "Choisis la bonne préposition." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Der Grand Prix war wirklich ___!",
          optionen: ["beeindruckend", "beeindruckt", "Eindruck"], richtig: 0,
          regel: "beeindruckend = impressionnant (die Sache). beeindruckt = impressionné (die Person): Ich war beeindruckt.",
          uebers: { fr: "Choisis le bon mot (« impressionnant »)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Die Stadt ___ jedes Jahr ein großes Festival. (veranstalten)",
          antworten: ["veranstaltet"],
          regel: "veranstalten = organiser: er/sie/es veranstaltet (nach -t kommt -et).",
          uebers: { fr: "Conjugue le verbe « veranstalten »." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Im ___ ist es kalt und es schneit.",
          optionen: ["Winter", "Sommer", "Frühling"], richtig: 0,
          regel: "Die vier Jahreszeiten sind maskulin: der Winter, der Frühling, der Sommer, der Herbst → im Winter.",
          uebers: { fr: "Choisis la bonne saison." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "___ hörst du gern? – Ich höre gern französische Rapper.",
          optionen: ["Wen", "Wer", "Wem"], richtig: 0,
          regel: "Wer? = Nominativ (qui est-ce qui, sujet). Wen? = Akkusativ (qui est-ce que, objet).",
          uebers: { fr: "Choisis le bon mot interrogatif." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "___ singt dieses Lied?",
          optionen: ["Wer", "Wen", "Wem"], richtig: 0,
          regel: "Die Person singt selbst (Subjekt) → Wer?",
          uebers: { fr: "Choisis le bon mot interrogatif." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "bereue", "nicht,", "dass", "ich", "aufgehört", "habe."],
          loesung: "Ich bereue nicht, dass ich aufgehört habe.",
          regel: "Im dass-Satz steht das Verb am Ende: …, dass ich aufgehört habe.",
          uebers: { fr: "Mets les mots dans le bon ordre." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Dein Witz ist sehr ___!",
          optionen: ["witzig", "Witz", "witzigen"], richtig: 0,
          regel: "der Witz (Nomen) → witzig (Adjektiv mit -ig). lustig bedeutet fast dasselbe.",
          uebers: { fr: "Choisis le bon mot (adjectif)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Morgen ___ es Schnee geben.",
          optionen: ["wird", "werde", "werden"], richtig: 0,
          regel: "Wiederholung (29.11.): werden + Infinitiv: es wird … geben.",
          uebers: { fr: "Choisis la bonne forme de « werden »." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Nach dem Lauf dehne ich ___.",
          antworten: ["mich"],
          regel: "Wiederholung (29.11.): sich dehnen ist reflexiv: ich dehne mich.",
          uebers: { fr: "Complète avec le pronom réfléchi." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Was bedeutet „erwarten“?",
          optionen: ["s'attendre à", "espérer", "regretter"], richtig: 0,
          regel: "Wiederholung (29.11.): erwarten = s'attendre à. espérer = hoffen, regretter = bereuen.",
          uebers: { fr: "Que signifie « erwarten » ?" }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich bin gestern im Park ___.",
          optionen: ["gelaufen", "gelauft", "laufen"], richtig: 0,
          regel: "Wiederholung (29.11.): laufen → ist gelaufen.",
          uebers: { fr: "Choisis le bon participe passé." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich helfe ___ Mutter.",
          optionen: ["meiner", "meine", "meinen"], richtig: 0,
          regel: "Wiederholung (26.11.): helfen + Dativ: meiner Mutter, meinem Vater.",
          uebers: { fr: "Choisis la bonne forme (datif)." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Welchen Sport hast du früher gemacht? Wann hast du aufgehört und warum? Bereust du es? Sprich 4 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Früher habe ich … gemacht. / Vor … Jahren habe ich aufgehört. / Ich hatte eine Verletzung. / Ich bereue (nicht), dass …",
          uebers: { fr: "Quel sport faisais-tu avant ? Dis 4 phrases. Enregistre-toi et écoute-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Ein beeindruckendes Erlebnis: Schreibe 4–5 Sätze über ein Event (Konzert, Grand Prix, Festival …).",
          checkliste: [
            "Ich habe beeindruckend oder beeindruckt von + Dativ benutzt.",
            "Ich habe Sätze im Perfekt geschrieben.",
            "Ich habe eine Jahreszeit genannt (im Sommer, im Winter …).",
            "Ich habe ein neues Wort benutzt (Lied, witzig, Rennstrecke, Veranstaltung …)."
          ],
          muster: "Letzten Sommer war ich bei einem Grand Prix. Die Veranstaltung war sehr gut organisiert. Die Rennstrecke war beeindruckend, und ich war besonders von den schnellen Autos beeindruckt. Am Abend haben wir Musik gehört, und mein Lieblingslied war auch dabei. Es war ein witziger Tag!",
          uebers: { fr: "Un événement impressionnant : écris 4–5 phrases." }
        }
      ]
    },
    {
      id: "2026-12-06",
      titel: "Wortstellung (Dativ/Akkusativ, temporal vor lokal), KI und Arbeit",
      vokabeln: [
        { de: "die Farbe", en: "the colour", fr: "la couleur", beispiel: "Im Herbst finde ich die Farben im Wald sehr schön." },
        { de: "humorvoll", en: "humorous, witty", fr: "plein d'humour", beispiel: "Mein Kollege ist sehr humorvoll." },
        { de: "das Theaterstück", en: "the play", fr: "la pièce de théâtre", beispiel: "Ich habe ein Theaterstück gesehen, und es war lustig." },
        { de: "der Unterschied", en: "the difference", fr: "la différence", beispiel: "Siehst du den Unterschied?" },
        { de: "unterschiedlich", en: "different", fr: "différent", beispiel: "Die Meinungen sind sehr unterschiedlich." },
        { de: "die künstliche Intelligenz (KI)", en: "artificial intelligence (AI)", fr: "l'intelligence artificielle (IA)", beispiel: "Viele Firmen benutzen KI." },
        { de: "ersetzen", en: "to replace", fr: "remplacer", beispiel: "Kann KI Menschen bei der Arbeit ersetzen?" },
        { de: "wechseln", en: "to change, to switch", fr: "changer (de)", beispiel: "Viele Menschen wechseln die Arbeit." },
        { de: "urteilen", en: "to judge", fr: "juger", beispiel: "Man soll nicht zu schnell urteilen." },
        { de: "verrückt", en: "crazy", fr: "fou", beispiel: "Er ist ein bisschen verrückt." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["die Farbe", "la couleur"], ["der Unterschied", "la différence"], ["ersetzen", "remplacer"], ["urteilen", "juger"], ["verrückt", "fou"]],
          regel: "Neue Wörter der Stunde.",
          uebers: { fr: "Relie les mots à leur traduction." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "gebe", "meiner", "Katze", "den", "Käse."],
          loesung: "Ich gebe meiner Katze den Käse.",
          regel: "Zwei Nomen: Dativ (Person/Tier) vor Akkusativ (Sache): meiner Katze den Käse.",
          uebers: { fr: "Mets les mots dans le bon ordre." }
        },
        {
          typ: "mc", stufe: 3,
          frage: "Ich gebe meiner Katze den Käse. → Ich gebe ___.",
          optionen: ["ihn ihr", "ihr ihn", "ihm sie"], richtig: 0,
          regel: "Zwei Pronomen: Akkusativ vor Dativ! den Käse → ihn, meiner Katze → ihr: Ich gebe ihn ihr.",
          uebers: { fr: "Remplace les deux noms par des pronoms." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Welcher Satz ist richtig?",
          optionen: ["Ich studiere jeden Tag in meinem Büro.", "Ich studiere in meinem Büro jeden Tag.", "Jeden Tag ich studiere in meinem Büro."], richtig: 0,
          regel: "Temporal (wann?) vor lokal (wo?): jeden Tag in meinem Büro.",
          uebers: { fr: "Quelle phrase est correcte ?" }
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Ich", "gehe", "nächste", "Woche", "mit", "meiner", "Mutter", "ins", "Kino."],
          loesung: "Ich gehe nächste Woche mit meiner Mutter ins Kino.",
          regel: "Reihenfolge im Mittelfeld: wann? (nächste Woche) – mit wem? (mit meiner Mutter) – wohin? (ins Kino).",
          uebers: { fr: "Mets les mots dans le bon ordre." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich höre im Januar mit meinem Abo ___. (arrêter)",
          antworten: ["auf"],
          regel: "aufhören ist trennbar: Ich höre … auf. aufhören mit + Dativ: mit meinem Abo.",
          uebers: { fr: "Complète avec la particule du verbe « aufhören »." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich bereue nicht, dass ich mit meinem Abo ___.",
          optionen: ["aufhöre", "höre auf", "aufhören"], richtig: 0,
          regel: "Im dass-Satz steht das Verb am Ende, und trennbare Verben bleiben zusammen: …, dass ich aufhöre.",
          uebers: { fr: "Choisis la bonne forme." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Siehst du den ___ zwischen den zwei Bildern?",
          optionen: ["Unterschied", "unterschiedlich", "Unterschiede"], richtig: 0,
          regel: "der Unterschied (Nomen, Akkusativ: den Unterschied). unterschiedlich ist das Adjektiv.",
          uebers: { fr: "Choisis le bon mot." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die Meinungen über KI sind sehr ___.",
          optionen: ["unterschiedlich", "Unterschied", "unterschieden"], richtig: 0,
          regel: "Nach „sein“ steht das Adjektiv: Die Meinungen sind unterschiedlich.",
          uebers: { fr: "Choisis le bon mot (adjectif)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Viele Menschen ___ die Arbeit. (wechseln)",
          antworten: ["wechseln"],
          regel: "wechseln = changer de: die Arbeit wechseln (Akkusativ, ohne Präposition).",
          uebers: { fr: "Conjugue le verbe « wechseln »." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Kann KI Menschen bei der Arbeit ___?",
          optionen: ["ersetzen", "ersetzt", "Ersatz"], richtig: 0,
          regel: "Modalverb (kann) + Infinitiv am Ende: … ersetzen. der Ersatz ist das Nomen.",
          uebers: { fr: "Choisis la bonne forme." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wie sagt man „c'est pourquoi …“?",
          optionen: ["Deshalb wechseln viele Menschen die Arbeit.", "Das ist, warum viele Menschen die Arbeit wechseln.", "Weil wechseln viele Menschen die Arbeit."], richtig: 0,
          regel: "„Das ist, warum …“ ist Französisch auf Deutsch. Besser: Deshalb / Darum + Verb an Position 2: Deshalb wechseln viele …",
          uebers: { fr: "Comment dit-on « c'est pourquoi … » ?" }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich ___ meine Entscheidung nicht.",
          optionen: ["bereue", "bereuen", "bereut"], richtig: 0,
          regel: "Wiederholung (01.12.): bereuen + Akkusativ: ich bereue, du bereust, er bereut.",
          uebers: { fr: "Choisis la bonne forme du verbe." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "___ hörst du gern?",
          optionen: ["Wen", "Wer", "Wem"], richtig: 0,
          regel: "Wiederholung (01.12.): Wen? fragt nach dem Akkusativ (Objekt): Ich höre den Rapper gern.",
          uebers: { fr: "Choisis le bon mot interrogatif." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Morgen ___ es kalt. (werden, es)",
          antworten: ["wird"],
          regel: "Wiederholung (29.11.): werden: ich werde, du wirst, es wird.",
          uebers: { fr: "Conjugue « werden »." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich war beeindruckt ___ dem Theaterstück.",
          optionen: ["von", "mit", "über"], richtig: 0,
          regel: "Wiederholung (01.12.): beeindruckt sein von + Dativ.",
          uebers: { fr: "Choisis la bonne préposition." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Nach dem Laufen dehne ich ___.",
          optionen: ["mich", "mir", "sich"], richtig: 0,
          regel: "Wiederholung (29.11.): sich dehnen ist reflexiv: ich dehne mich.",
          uebers: { fr: "Choisis le pronom réfléchi." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Kann KI Menschen bei der Arbeit ersetzen? Was denkst du? Sprich 4 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Ich denke, dass … / KI kann … , aber … / Deshalb … / Der Unterschied ist …",
          uebers: { fr: "L'IA peut-elle remplacer les humains au travail ? Dis 4 phrases. Enregistre-toi et écoute-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Deine nächste Woche: Schreibe 4–5 Sätze. Achte auf die Reihenfolge: wann? – mit wem? – wo/wohin?",
          checkliste: [
            "Ich habe die Reihenfolge temporal vor lokal benutzt (z. B. am Montag ins Kino).",
            "Ich habe einen Satz mit Dativ und Akkusativ geschrieben (Ich gebe meiner … den …).",
            "Ich habe einen Satz mit „deshalb“ geschrieben (Verb an Position 2).",
            "Ich habe ein neues Wort benutzt (Theaterstück, humorvoll, wechseln …)."
          ],
          muster: "Am Montag gehe ich mit meiner Mutter ins Theater. Wir sehen ein humorvolles Theaterstück. Am Mittwoch arbeite ich den ganzen Tag im Büro. Am Freitag gebe ich meinem Freund sein Buch zurück. Am Wochenende ist das Wetter schlecht, deshalb bleibe ich zu Hause.",
          uebers: { fr: "Ta semaine prochaine : écris 4–5 phrases." }
        }
      ]
    },
    {
      id: "2026-12-08",
      titel: "Genitiv, sich etwas leisten können, gefallen + Dativ, Wichteln und Neujahrsvorsätze",
      vokabeln: [
        { de: "das Wichteln", fr: "le Secret Santa", en: "Secret Santa", beispiel: "In Österreich machen wir auch Wichteln." },
        { de: "ziehen (hat gezogen)", fr: "tirer, piocher", en: "to draw (a name)", beispiel: "Ich habe die Großmutter meiner Freundin gezogen." },
        { de: "der Neujahrsvorsatz, die Neujahrsvorsätze", fr: "la résolution du nouvel an", en: "the New Year's resolution", beispiel: "Mein Neujahrsvorsatz ist: mehr Sport." },
        { de: "sich (Dat.) etwas leisten können", fr: "pouvoir se permettre qc", en: "to be able to afford sth", beispiel: "Ich kann mir kein Haus leisten." },
        { de: "gefallen (+ Dat.)", fr: "plaire", en: "to please, to like", beispiel: "Das Auto gefällt mir." },
        { de: "prägen", fr: "marquer, caractériser", en: "to shape, to characterise", beispiel: "Der Eiffelturm prägt Paris." },
        { de: "die Wirtschaft", fr: "l'économie", en: "the economy", beispiel: "Ich habe Wirtschaft studiert." },
        { de: "wachsen (wächst, ist gewachsen)", fr: "grandir, pousser", en: "to grow", beispiel: "Mein Sohn wächst sehr schnell." },
        { de: "der Unterschied / unterschiedlich", fr: "la différence / différent", en: "the difference / different", beispiel: "Die Länder sind sehr unterschiedlich." },
        { de: "sich verbessern / die Verbesserung", fr: "s'améliorer / l'amélioration", en: "to improve / the improvement", beispiel: "Die Verkehrsmittel haben sich sehr verbessert." },
        { de: "die Zukunft", fr: "l'avenir, le futur", en: "the future", beispiel: "In der Zukunft fahren die Autos vielleicht allein." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["die Kutsche", "le carrosse"], ["die Eisenbahn", "le chemin de fer"], ["das Dampfschiff", "le bateau à vapeur"], ["die Zukunft", "l'avenir"]],
          regel: "Verkehrsmittel von früher und die Zukunft.",
          uebers: { fr: "Associe les mots allemands aux mots français." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich habe die Großmutter ___ Freundin gezogen.",
          optionen: ["meiner", "meine", "meinem"], richtig: 0,
          regel: "Genitiv feminin: die Freundin → der/meiner Freundin.",
          uebers: { fr: "Choisis le bon génitif (« la grand-mère de mon amie »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Das ist das Auto ___ Vaters.",
          optionen: ["des", "der", "dem"], richtig: 0,
          regel: "Genitiv maskulin: der Vater → des Vaters (+ -s am Nomen).",
          uebers: { fr: "Choisis le bon génitif (« la voiture du père »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die Farbe ___ Hauses ist weiß.",
          optionen: ["des", "der", "das"], richtig: 0,
          regel: "Genitiv neutral: das Haus → des Hauses.",
          uebers: { fr: "Choisis le bon génitif (« la couleur de la maison »)." }
        },
        {
          typ: "luecke", stufe: 3,
          text: "Die Spielsachen ___ Kinder liegen überall. (die Kinder, Genitiv)",
          antworten: ["der"],
          regel: "Genitiv Plural: die Kinder → der Kinder.",
          uebers: { fr: "Complète au génitif pluriel (« les jouets des enfants »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich kann ___ kein Haus leisten.",
          optionen: ["mir", "mich", "ich"], richtig: 0,
          regel: "sich (Dativ) etwas leisten: Ich kann mir etwas leisten.",
          uebers: { fr: "Choisis le bon pronom (« je ne peux pas me permettre »)." }
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Ich", "kann", "es", "mir", "leisten,", "ein", "Handy", "zu", "kaufen"],
          loesung: "Ich kann es mir leisten, ein Handy zu kaufen",
          regel: "sich etwas leisten können + zu-Infinitiv: Ich kann es mir leisten, … zu kaufen.",
          uebers: { fr: "Mets les mots dans le bon ordre." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Das neue Auto gefällt ___.",
          optionen: ["mir", "mich", "ich"], richtig: 0,
          regel: "gefallen + Dativ: Das Auto gefällt mir (= il me plaît).",
          uebers: { fr: "Choisis le bon pronom (« la voiture me plaît »)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Gefällt ___ der Film „Der Pate“? (toi → Dativ)",
          antworten: ["dir"],
          regel: "gefallen + Dativ: du → dir.",
          uebers: { fr: "Complète : « est-ce que le film te plaît ? »" }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Mein Sohn ___ sehr schnell.",
          optionen: ["wächst", "wachst", "wachsen"], richtig: 0,
          regel: "wachsen: du wächst, er wächst (a → ä).",
          uebers: { fr: "Choisis la bonne forme (« il grandit »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die Züge haben ___ sehr verbessert.",
          optionen: ["sich", "ihnen", "uns"], richtig: 0,
          regel: "sich verbessern: Die Züge haben sich verbessert.",
          uebers: { fr: "Choisis le bon pronom (« se sont améliorés »)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Mein ___ für 2027: mehr Sport machen. (Neujahr + Vorsatz)",
          antworten: ["Neujahrsvorsatz"],
          regel: "das Neujahr + s + der Vorsatz = der Neujahrsvorsatz (Plural: die Neujahrsvorsätze).",
          uebers: { fr: "Complète : « ma résolution du nouvel an »." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich gehe ___ ins Fitnessstudio.",
          optionen: ["am Montag", "ins Montag", "Montag am"], richtig: 0,
          regel: "Wiederholung (06.12.): Zeit (wann?) vor Ort (wohin?): Ich gehe am Montag ins Fitnessstudio.",
          uebers: { fr: "Choisis la bonne expression (« lundi »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich habe ___ Rauchen aufgehört.",
          optionen: ["mit dem", "mit das", "von dem"], richtig: 0,
          regel: "Wiederholung (01.12.): aufhören mit + Dativ: mit dem Rauchen.",
          uebers: { fr: "Choisis la bonne forme (« arrêter de fumer »)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Was ist der ___ zwischen Belgien und Österreich? (la différence)",
          antworten: ["Unterschied"],
          regel: "Wiederholung (06.12.): der Unterschied, Adjektiv: unterschiedlich.",
          uebers: { fr: "Complète : « la différence »." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich ___ nichts. Ich bin glücklich mit meinem Leben.",
          optionen: ["bereue", "bereust", "bereuen"], richtig: 0,
          regel: "Wiederholung (01.12.): bereuen = regretter: ich bereue.",
          uebers: { fr: "Choisis la bonne forme (« je ne regrette rien »)." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Was sind deine Neujahrsvorsätze? Was kannst du dir leisten, was nicht? Sprich 4–5 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Mein Neujahrsvorsatz ist … / Ich kann es mir (nicht) leisten, … zu … / … gefällt mir.",
          uebers: { fr: "Quelles sont tes résolutions du nouvel an ? Que peux-tu te permettre ou pas ? Dis 4–5 phrases." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Was prägt eine Stadt, die du magst? Schreibe 4–5 Sätze.",
          checkliste: [
            "Ich habe prägen benutzt.",
            "Ich habe mindestens einen Genitiv geschrieben (des …, der …).",
            "Ich habe gefallen + Dativ benutzt (… gefällt mir).",
            "Jeder Satz beginnt groß und endet mit einem Punkt."
          ],
          muster: "Der Eiffelturm prägt Paris. Das Zentrum der Stadt ist sehr schön. Die Brücken des Flusses sind berühmt. Das Essen gefällt mir sehr, besonders die Croissants. In der Zukunft möchte ich wieder nach Paris fahren.",
          uebers: { fr: "Qu'est-ce qui caractérise une ville que tu aimes ? Écris 4–5 phrases." }
        }
      ]
    },
    {
      id: "2026-12-10",
      titel: "noch nicht, noch nie, nie – ablenken, beschließen, widersprechen",
      vokabeln: [
        { de: "eine Klasse wiederholen", fr: "redoubler une classe", en: "to repeat a year (school)", beispiel: "Viele Schüler haben eine Klasse wiederholt." },
        { de: "schwierig / kompliziert", fr: "difficile / compliqué", en: "difficult / complicated", beispiel: "Die Prüfung war schwierig." },
        { de: "anstrengend", fr: "fatigant, épuisant", en: "exhausting", beispiel: "Der Tag mit den Kindern war anstrengend." },
        { de: "ablenken / abgelenkt", fr: "distraire / distrait", en: "to distract / distracted", beispiel: "In der Bibliothek bin ich oft abgelenkt." },
        { de: "die Ablenkung", fr: "la distraction", en: "the distraction", beispiel: "Das Handy ist eine große Ablenkung." },
        { de: "beschließen (hat beschlossen)", fr: "décider", en: "to decide", beispiel: "Ich habe noch nicht beschlossen, wohin ich fahre." },
        { de: "noch nicht / noch nie / nie", fr: "pas encore / jamais (jusqu'ici) / jamais", en: "not yet / never (so far) / never", beispiel: "Ich bin noch nie nach Japan geflogen." },
        { de: "widersprechen (+ Dat.)", fr: "contredire", en: "to contradict", beispiel: "Die Politiker widersprechen sich." },
        { de: "vergraben", fr: "enterrer", en: "to bury", beispiel: "Der Hund vergräbt einen Knochen." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 2,
          frage: "Was bedeutet: „Ich bin noch nie nach Japan geflogen.“?",
          optionen: ["Je n'ai jamais pris l'avion pour le Japon.", "Je ne prends pas encore l'avion pour le Japon.", "Je prends souvent l'avion pour le Japon."], richtig: 0,
          regel: "noch nie = jamais jusqu'ici (bis heute kein einziges Mal). noch nicht = pas encore.",
          uebers: { fr: "Que veut dire cette phrase ?" }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich habe den Film ___ gesehen. Heute Abend schaue ich ihn zum ersten Mal.",
          optionen: ["noch nicht", "schon", "gestern"], richtig: 0,
          regel: "noch nicht = pas encore (es kommt bald).",
          uebers: { fr: "Choisis la bonne expression (« pas encore »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich bin noch nie nach Japan ___.",
          optionen: ["geflogen", "gefliegt", "geflogt"], richtig: 0,
          regel: "fliegen – ist geflogen (Bewegung → sein).",
          uebers: { fr: "Choisis le bon participe (« je n'ai jamais pris l'avion pour le Japon »)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "In der Bibliothek bin ich oft ___. (ablenken, Partizip II)",
          antworten: ["abgelenkt"],
          regel: "ablenken ist trennbar: ab + ge + lenkt → abgelenkt.",
          uebers: { fr: "Complète : « distrait »." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Das Handy ___ mich beim Lernen ab.",
          optionen: ["lenkt", "ablenkt", "gelenkt"], richtig: 0,
          regel: "Trennbares Verb im Hauptsatz: Das Handy lenkt mich ab.",
          uebers: { fr: "Choisis la bonne forme (« le portable me distrait »)." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Das Handy ist eine große ___. (la distraction)",
          antworten: ["Ablenkung"],
          regel: "ablenken → die Ablenkung (-ung macht aus Verben Nomen, immer feminin).",
          uebers: { fr: "Complète : « une grande distraction »." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich habe noch nicht ___, wohin ich in den Urlaub fahre.",
          optionen: ["beschlossen", "beschließt", "gebeschlossen"], richtig: 0,
          regel: "beschließen – hat beschlossen (be- → kein ge-).",
          uebers: { fr: "Choisis le bon participe (« je n'ai pas encore décidé »)." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Nach dem Umzug war ich sehr müde. Der Tag war ___.",
          optionen: ["anstrengend", "abgelenkt", "selten"], richtig: 0,
          regel: "anstrengend = fatigant (man braucht viel Kraft).",
          uebers: { fr: "Choisis le bon mot (« fatigant »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich widerspreche ___ nicht.",
          optionen: ["dir", "dich", "du"], richtig: 0,
          regel: "widersprechen + Dativ: jemandem widersprechen → dir.",
          uebers: { fr: "Choisis le bon pronom (« je ne te contredis pas »)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Der Hund ___ einen Knochen im Garten. (vergraben, er)",
          antworten: ["vergräbt"],
          regel: "vergraben wie graben: er vergräbt (a → ä).",
          uebers: { fr: "Complète : « le chien enterre »." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Mein Bruder war schlecht in der Schule. Er hat eine Klasse ___. (wiederholen)",
          antworten: ["wiederholt"],
          regel: "wiederholen ist nicht trennbar: hat wiederholt (kein ge-).",
          uebers: { fr: "Complète : « il a redoublé »." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich habe die Mutter ___ Freundin gezogen.",
          optionen: ["meiner", "meinen", "meine"], richtig: 0,
          regel: "Wiederholung (08.12.): Genitiv feminin: meiner Freundin.",
          uebers: { fr: "Choisis le bon génitif (« la mère de mon amie »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die Pizza gefällt ___ nicht.",
          optionen: ["ihm", "ihn", "er"], richtig: 0,
          regel: "Wiederholung (08.12.): gefallen + Dativ: er → ihm.",
          uebers: { fr: "Choisis le bon pronom (« la pizza ne lui plaît pas »)." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Kannst du ___ ein neues Auto leisten?",
          optionen: ["dir", "dich", "du"], richtig: 0,
          regel: "Wiederholung (08.12.): sich (Dativ) etwas leisten: du → dir.",
          uebers: { fr: "Choisis le bon pronom (« peux-tu te permettre »)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Kann die KI den Menschen ___? (remplacer)",
          antworten: ["ersetzen"],
          regel: "Wiederholung (06.12.): ersetzen = remplacer.",
          uebers: { fr: "Complète : « remplacer »." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Was hast du noch nie gemacht, aber möchtest du machen? Was hast du noch nicht beschlossen? Sprich 4–5 Sätze. Nimm dich auf und höre dich an.",
          hinweis: "Ich bin noch nie … / Ich habe noch nie … / Ich habe noch nicht beschlossen, ob …",
          uebers: { fr: "Qu'est-ce que tu n'as jamais fait mais aimerais faire ? Qu'est-ce que tu n'as pas encore décidé ? Dis 4–5 phrases." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Wie lernst du am besten? Was lenkt dich ab? Schreibe 4–5 Sätze.",
          checkliste: [
            "Ich habe ablenken, abgelenkt oder die Ablenkung benutzt.",
            "Ich habe noch nie, noch nicht oder nie benutzt.",
            "Ich habe schwierig, kompliziert oder anstrengend benutzt.",
            "Jeder Satz beginnt groß und endet mit einem Punkt."
          ],
          muster: "Ich lerne am besten am Morgen zu Hause. In der Bibliothek bin ich oft abgelenkt. Das Handy ist die größte Ablenkung. Ich habe noch nie ohne Handy gelernt, aber ich möchte es probieren. Deutsch ist manchmal schwierig, aber es macht Spaß.",
          uebers: { fr: "Comment apprends-tu le mieux ? Qu'est-ce qui te distrait ? Écris 4–5 phrases." }
        }
      ]
    },
    {
      id: "2026-12-13",
      titel: "Wetter, Wahlen, Verantwortung und Wohnen",
      vokabeln: [
        { de: "trocken", en: "dry", fr: "sec", beispiel: "Im Sommer ist die Luft oft trocken." },
        { de: "feucht", en: "humid, damp", fr: "humide", beispiel: "Das Wetter ist feucht." },
        { de: "öffentlich", en: "public", fr: "public", beispiel: "Es gibt öffentliche Bibliotheken in Lüttich." },
        { de: "die Sucht", en: "the addiction", fr: "l'addiction", beispiel: "Glücksspiel kann süchtig machen." },
        { de: "wählen / die Wahl", en: "to vote / the election", fr: "voter / l'élection", beispiel: "Am Sonntag ist die Wahl." },
        { de: "der/die Erwachsene", en: "the adult", fr: "l'adulte", beispiel: "Die Erwachsenen tragen die Verantwortung." },
        { de: "die Verantwortung", en: "the responsibility", fr: "la responsabilité", beispiel: "Eltern tragen die Verantwortung für ihre Kinder." },
        { de: "(von zu Hause) ausziehen", en: "to move out", fr: "quitter la maison des parents", beispiel: "Ich ziehe bald aus." },
        { de: "die Wohngemeinschaft (WG)", en: "the shared flat", fr: "la colocation", beispiel: "Viele Studenten wohnen in einer WG." },
        { de: "fernsehen", en: "to watch TV", fr: "regarder la télévision", beispiel: "Ich sehe eine Stunde pro Tag fern." },
        { de: "überraschen / die Überraschung", en: "to surprise / the surprise", fr: "surprendre / la surprise", beispiel: "Das Ende des Krieges überrascht mich." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["trocken", "sec"], ["feucht", "humide"], ["öffentlich", "public"], ["die Sucht", "l'addiction"], ["die Wahl", "l'élection"]],
          regel: "Neue Wörter vom 13.12.",
          uebers: { fr: "Associe les mots." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Das Gegenteil von „trocken“ ist …",
          optionen: ["warm", "feucht", "privat"], richtig: 1,
          regel: "trocken (sec) ↔ feucht (humide).",
          uebers: { fr: "Le contraire de « sec » est …" }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Das Gegenteil von „öffentlich“ ist …",
          optionen: ["gemeinsam", "fern", "privat"], richtig: 2,
          regel: "öffentlich (public) ↔ privat (privé).",
          uebers: { fr: "Le contraire de « public » est …" }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Glücksspiel kann süchtig ___.",
          optionen: ["machen", "sein", "haben"], richtig: 0,
          regel: "süchtig machen = rendre accro. Kasinos machen süchtig. (süchtig sein = être accro)",
          uebers: { fr: "Les jeux d'argent peuvent rendre accro." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die Eltern tragen die ___ für die Kinder.",
          optionen: ["verantwortungsvoll", "Verantwortung", "unverantwortlich"], richtig: 1,
          regel: "die Verantwortung (Nomen) tragen; verantwortungsvoll = responsable (Adjektiv); unverantwortlich = irresponsable.",
          uebers: { fr: "Les parents portent la responsabilité des enfants." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ab 18 Jahren ist man ___. (adulte)",
          antworten: ["erwachsen"],
          regel: "erwachsen (Adjektiv) = adulte; der/die Erwachsene = l'adulte (Person).",
          uebers: { fr: "Complète : adulte." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Mit 20 bin ich von zu Hause ___.",
          optionen: ["angezogen", "ausgezogen", "eingezogen"], richtig: 1,
          regel: "von zu Hause ausziehen = quitter la maison des parents. Perfekt mit sein: ich bin ausgezogen.",
          uebers: { fr: "À 20 ans, j'ai quitté la maison de mes parents." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich sehe jeden Abend eine Stunde ___. (regarder la télé)",
          antworten: ["fern"],
          regel: "fernsehen ist trennbar: Ich sehe … fern.",
          uebers: { fr: "Complète : regarder la télévision." }
        },
        {
          typ: "mc", stufe: 3,
          frage: "Das Ende des Films ___ mich.",
          optionen: ["überraschend", "Überraschung", "überrascht"], richtig: 2,
          regel: "überraschen (Verb): Das Ende überrascht mich. Genitiv: der Film → das Ende des Films.",
          uebers: { fr: "La fin du film me surprend." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Das war eine große ___! (une surprise)",
          antworten: ["Überraschung"],
          regel: "überraschen → die Überraschung (Nomen auf -ung sind feminin).",
          uebers: { fr: "Complète : une surprise." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["In", "einer", "WG", "wohnen", "Studenten", "gemeinsam", "."],
          loesung: "In einer WG wohnen Studenten gemeinsam .",
          regel: "In einer WG steht am Anfang → das Verb wohnen kommt auf Platz 2.",
          uebers: { fr: "Forme la phrase : Dans une colocation, des étudiants habitent ensemble." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wer macht heute das ___? Ich spüle ab! (la vaisselle)",
          antworten: ["Geschirr"],
          regel: "das Geschirr = la vaisselle. Geschirr spülen / abwaschen = faire la vaisselle.",
          uebers: { fr: "Complète : la vaisselle." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Wiederholung (10.12.): In der Bibliothek bin ich oft ___. (distrait)",
          antworten: ["abgelenkt"],
          regel: "Wiederholung (10.12.): ablenken → abgelenkt = distrait; die Ablenkung = la distraction.",
          uebers: { fr: "Complète : distrait." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wiederholung (10.12.): Die Politiker ___ sich.",
          optionen: ["wiedersprechen", "widersprechen", "widerspricht"], richtig: 1,
          regel: "Wiederholung (10.12.): wider = contre → widersprechen (ohne e!). wieder = re- (wiederholen).",
          uebers: { fr: "Les politiciens se contredisent." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wiederholung (08.12.): Das Auto gefällt ___.",
          optionen: ["mich", "ich", "mir"], richtig: 2,
          regel: "Wiederholung (08.12.): gefallen + Dativ: Das Auto gefällt mir.",
          uebers: { fr: "La voiture me plaît." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wiederholung (08.12.): Das ist das Auto ___ Lehrers.",
          optionen: ["des", "der", "dem"], richtig: 0,
          regel: "Wiederholung (08.12.): Genitiv maskulin: der Lehrer → des Lehrers.",
          uebers: { fr: "C'est la voiture du professeur." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Erzähle: Wann bist du von zu Hause ausgezogen? Hast du einmal in einer WG gewohnt? Wie viel siehst du fern? Nimm dich auf und höre dich an.",
          hinweis: "Mit … Jahren bin ich ausgezogen. Ich sehe … fern. (Verb auf Platz 2!)",
          uebers: { fr: "Raconte : quitter la maison, la colocation, la télé. Enregistre-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 5–6 Sätze: Macht das Handy Kinder süchtig? Ab wann sollen Kinder ein Handy haben? Wer trägt die Verantwortung?",
          checkliste: [
            "Ich habe süchtig machen und die Verantwortung tragen benutzt.",
            "Ich habe mindestens einen Satz mit weil (Verb am Ende).",
            "Nach Ab … Jahren / Für Kinder steht das Verb auf Platz 2.",
            "Ich habe jeden Satz mit Großbuchstabe und Punkt geschrieben."
          ],
          muster: "Ich finde, Handys machen süchtig. Viele Kinder spielen jeden Tag stundenlang am Handy. Die Eltern tragen die Verantwortung. Ab 14 Jahren kann ein Kind vielleicht ein Handy haben, weil es dann vernünftiger ist. Das ist meine Meinung.",
          uebers: { fr: "Écris 5–6 phrases sur les enfants et le téléphone." }
        }
      ]
    },
    {
      id: "2026-12-15",
      titel: "Einigkeit, Aussprache, Geld und Ratschläge",
      vokabeln: [
        { de: "sich einig sein", en: "to agree", fr: "être d'accord", beispiel: "Ich bin mir mit dir einig." },
        { de: "unterschiedlich", en: "different", fr: "différent", beispiel: "Flamen und Wallonen sind unterschiedlich." },
        { de: "wachsen", en: "to grow", fr: "grandir, pousser", beispiel: "Das Kind wächst schnell." },
        { de: "das Bargeld", en: "cash", fr: "l'argent liquide", beispiel: "Ich bezahle mit Bargeld." },
        { de: "das Trinkgeld", en: "the tip", fr: "le pourboire", beispiel: "Im Restaurant gebe ich Trinkgeld." },
        { de: "gläubig", en: "religious, believing", fr: "croyant", beispiel: "Ich bin gläubig, ich glaube an Gott." },
        { de: "der Reichtum", en: "wealth", fr: "la richesse", beispiel: "Der Reichtum eines Landes ist ungleich verteilt." },
        { de: "das Mitglied", en: "the member", fr: "le membre", beispiel: "Belgien ist ein Mitglied der EU." },
        { de: "etwa", en: "about, approximately", fr: "environ", beispiel: "Ich habe mein Diplom seit etwa zwei Jahren." },
        { de: "der Ratschlag", en: "the advice", fr: "le conseil", beispiel: "Mein Ratschlag ist, nicht gestresst zu sein." },
        { de: "das Praktikum", en: "the internship", fr: "le stage", beispiel: "Ich habe ein Praktikum in der IT gemacht." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["das Trinkgeld", "le pourboire"], ["das Bargeld", "l'argent liquide"], ["der Ratschlag", "le conseil"], ["das Praktikum", "le stage"], ["das Mitglied", "le membre"]],
          regel: "Neue Wörter vom 15.12.",
          uebers: { fr: "Associe les mots." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich bin ___ mit dir einig. (me – Dativ)",
          antworten: ["mir"],
          regel: "sich einig sein mit Dativ-Reflexiv: ich bin mir einig, du bist dir einig.",
          uebers: { fr: "Complète : Je suis d'accord avec toi." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wir sind ___ einig.",
          optionen: ["wir", "uns", "mir"], richtig: 1,
          regel: "wir → uns: Wir sind uns einig.",
          uebers: { fr: "Nous sommes d'accord." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Das Kind ___ schnell. (wachsen)",
          antworten: ["wächst"],
          regel: "wachsen: ich wachse, du wächst, er/sie/es wächst (a → ä).",
          uebers: { fr: "Complète : L'enfant grandit vite." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Flamen und Wallonen sind sehr ___.",
          optionen: ["unterschiedlich", "Unterschied", "unterscheiden"], richtig: 0,
          regel: "der Unterschied (Nomen) → unterschiedlich (Adjektiv).",
          uebers: { fr: "Les Flamands et les Wallons sont très différents." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wie spricht man „eu“ in „heute“ und „neu“?",
          optionen: ["wie „é“", "wie „oi“", "wie „eu“ im Französischen"], richtig: 1,
          regel: "eu und äu klingen wie „oi“: heute, neu, Europa, Häuser.",
          uebers: { fr: "Comment prononce-t-on « eu » dans « heute » ?" }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wie spricht man „v“ in „der Vogel“ und „verlieren“?",
          optionen: ["wie „v“ im Französischen", "wie „w“", "wie „f“"], richtig: 2,
          regel: "v klingt meistens wie f: Vogel, verlieren, viel. Ausnahmen kommen oft aus anderen Sprachen (die Vase).",
          uebers: { fr: "Comment prononce-t-on « v » dans « Vogel » ?" }
        },
        {
          typ: "mc", stufe: 2,
          frage: "___ Altertum",
          optionen: ["der", "das", "die"], richtig: 1,
          regel: "Wörter auf -tum sind meistens neutral: das Altertum, das Eigentum, das Christentum.",
          uebers: { fr: "Choisis l'article : l'Antiquité." }
        },
        {
          typ: "mc", stufe: 3,
          frage: "___ Reichtum (Achtung, Ausnahme!)",
          optionen: ["das", "die", "der"], richtig: 2,
          regel: "-tum ist meistens neutral, aber zwei wichtige Ausnahmen sind maskulin: der Reichtum, der Irrtum.",
          uebers: { fr: "Choisis l'article : la richesse (exception !)." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich habe mein Diplom seit ___ zwei Jahren. (environ)",
          antworten: ["etwa", "circa", "ca."],
          regel: "etwa / circa = environ. seit + Dativ: seit zwei Jahren.",
          uebers: { fr: "Complète : environ." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Sie sprechen ___ die Geschichte des Euro.",
          optionen: ["auf", "an", "über"], richtig: 2,
          regel: "sprechen über + Akkusativ (über die Geschichte) oder sprechen von + Dativ (von der Geschichte).",
          uebers: { fr: "Ils parlent de l'histoire de l'euro." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich bin ___, ich glaube an Gott. (croyant)",
          antworten: ["gläubig"],
          regel: "glauben an + Akkusativ → gläubig = croyant.",
          uebers: { fr: "Complète : croyant." }
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Mein", "Ratschlag", "ist", ",", "nicht", "gestresst", "zu", "sein", "."],
          loesung: "Mein Ratschlag ist , nicht gestresst zu sein .",
          regel: "Mein Ratschlag ist, … zu + Infinitiv am Ende: nicht gestresst zu sein.",
          uebers: { fr: "Forme la phrase : Mon conseil est de ne pas être stressé." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Wiederholung (13.12.): Paris ist ___, Lüttich ist nah. (loin)",
          antworten: ["weit", "fern", "weit weg"],
          regel: "Wiederholung (13.12.): weit / fern = loin ↔ nah = proche.",
          uebers: { fr: "Complète : loin." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wiederholung (10.12.): Ich habe meinen Urlaub noch nicht ___. (décidé)",
          antworten: ["beschlossen"],
          regel: "Wiederholung (10.12.): beschließen → beschlossen (Partizip ohne ge-).",
          uebers: { fr: "Complète : décidé." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wiederholung (08.12.): Ich kann ___ kein Haus leisten.",
          optionen: ["mich", "mir", "ich"], richtig: 1,
          regel: "Wiederholung (08.12.): sich (Dativ) etwas leisten: Ich kann mir ein Handy leisten.",
          uebers: { fr: "Je ne peux pas me permettre une maison." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wiederholung (08.12.): Kaum ___ Belgier isst keine Pommes.",
          optionen: ["ein", "einen", "kein"], richtig: 0,
          regel: "Wiederholung (08.12.): kaum ein = pratiquement aucun: Kaum ein Belgier …",
          uebers: { fr: "Pratiquement aucun Belge ne mange pas de frites." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Erzähle: Welche Unterschiede gibt es zwischen Flamen und Wallonen? Hast du ein Praktikum gemacht? Welchen Ratschlag gibst du einem jungen Menschen? Nimm dich auf und höre dich an.",
          hinweis: "Achte auf die Aussprache: eu = oi (heute), v = f (viel), z = ts (das Zentrum).",
          uebers: { fr: "Parle des différences, de ton stage et de tes conseils. Enregistre-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Gib einem Freund oder einer Freundin Ratschläge für das erste Praktikum (5–6 Sätze).",
          checkliste: [
            "Ich habe mindestens einen Satz mit zu + Infinitiv (Mein Ratschlag ist, … zu …).",
            "Ich habe das Perfekt richtig benutzt (Ich habe ein Praktikum gemacht).",
            "Nach Zuerst / Dann / Im Praktikum steht das Verb auf Platz 2.",
            "Ich habe jeden Satz mit Großbuchstabe und Punkt geschrieben."
          ],
          muster: "Ich habe vor etwa zwei Jahren ein Praktikum in der IT gemacht. Mein erster Ratschlag ist, pünktlich zu sein. Dann ist es wichtig, viele Fragen zu stellen. Im Praktikum lernst du sehr viel. Mein letzter Ratschlag ist, nicht gestresst zu sein.",
          uebers: { fr: "Donne des conseils pour un premier stage (5–6 phrases)." }
        }
      ]
    },
    {
      id: "2026-12-20",
      titel: "Abenteuer, Erfolg, Verantwortung und Mut",
      vokabeln: [
        { de: "trauern um (+ Akk.)", en: "to mourn", fr: "pleurer qn, être en deuil de qn", beispiel: "Viele Menschen trauern um den Künstler." },
        { de: "das Abenteuer", en: "the adventure", fr: "l'aventure", beispiel: "Die Reise war ein Abenteuer." },
        { de: "erleben", en: "to experience", fr: "vivre (une expérience)", beispiel: "Ich habe im Urlaub viel erlebt." },
        { de: "erfinden", en: "to invent", fr: "inventer", beispiel: "Wer hat das Telefon erfunden?" },
        { de: "der Erfolg", en: "the success", fr: "le succès", beispiel: "Der Film war ein großer Erfolg." },
        { de: "bildlich", en: "figurative", fr: "imagé, figuré", beispiel: "Das ist ein bildlicher Ausdruck." },
        { de: "verantwortlich", en: "responsible", fr: "responsable", beispiel: "Die Eltern sind für das Kind verantwortlich." },
        { de: "unabhängig", en: "independent", fr: "indépendant", beispiel: "Ich möchte unabhängig sein." },
        { de: "abhängig", en: "dependent", fr: "dépendant", beispiel: "Er ist von seinen Eltern abhängig." },
        { de: "mutig", en: "brave", fr: "courageux", beispiel: "Die Taucherin ist sehr mutig." },
        { de: "der Mut", en: "the courage", fr: "le courage", beispiel: "Für diesen Sprung braucht man Mut." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["das Abenteuer", "l'aventure"], ["der Erfolg", "le succès"], ["der Mut", "le courage"], ["die Verantwortung", "la responsabilité"], ["unabhängig", "indépendant"]],
          regel: "Neue Wörter der Stunde.",
          uebers: { fr: "Associe les mots." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Ich ___ in Belgien.",
          optionen: ["erlebe", "lebe", "erfinde"], richtig: 1,
          regel: "leben = vivre (être en vie, habiter). erleben = vivre une expérience.",
          uebers: { fr: "Je vis en Belgique." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Im Urlaub habe ich viele Abenteuer ___. (erleben, Partizip)",
          antworten: ["erlebt"],
          regel: "erleben → erlebt (kein ge-, weil er- untrennbar ist).",
          uebers: { fr: "Complète : En vacances, j'ai vécu beaucoup d'aventures." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Viele Menschen trauern ___ den Künstler.",
          optionen: ["für", "von", "um"], richtig: 2,
          regel: "trauern um + Akkusativ: um den Künstler.",
          uebers: { fr: "Beaucoup de gens pleurent l'artiste." }
        },
        {
          typ: "mc", stufe: 3,
          frage: "Steve Jobs hat die Firma Apple ___.",
          optionen: ["gegründet", "erfunden", "erlebt"], richtig: 0,
          regel: "eine Firma gründen = fonder. etwas Neues erfinden = inventer (ein Gerät, eine Maschine).",
          uebers: { fr: "Steve Jobs a fondé l'entreprise Apple." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wer hat das Telefon ___? (erfinden, Partizip)",
          antworten: ["erfunden"],
          regel: "erfinden → erfunden (wie finden → gefunden, aber ohne ge-).",
          uebers: { fr: "Complète : Qui a inventé le téléphone ?" }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Was bedeutet „Man muss das Rad nicht neu erfinden“?",
          optionen: ["Man muss ein Fahrrad kaufen.", "Man kann etwas benutzen, was es schon gibt.", "Man muss schneller fahren."], richtig: 1,
          regel: "Das ist ein bildlicher Ausdruck: réinventer la roue.",
          uebers: { fr: "Que veut dire « Il ne faut pas réinventer la roue » ?" }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Der Film hatte viel Erfolg. Er war sehr ___. (Adjektiv)",
          antworten: ["erfolgreich"],
          regel: "der Erfolg + reich → erfolgreich = qui a du succès.",
          uebers: { fr: "Complète avec l'adjectif de « Erfolg »." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die Eltern sind ___ ihre Kinder verantwortlich.",
          optionen: ["für", "von", "über"], richtig: 0,
          regel: "verantwortlich für + Akkusativ = responsable de.",
          uebers: { fr: "Les parents sont responsables de leurs enfants." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Er ist ___ seinen Eltern abhängig.",
          optionen: ["an", "für", "von"], richtig: 2,
          regel: "abhängig von + Dativ = dépendant de.",
          uebers: { fr: "Il est dépendant de ses parents." }
        },
        {
          typ: "luecke", stufe: 3,
          text: "unabhängig → die ___ (Nomen mit -keit)",
          antworten: ["Unabhängigkeit"],
          regel: "Adjektiv auf -ig + -keit = feminines Nomen: die Unabhängigkeit, die Abhängigkeit.",
          uebers: { fr: "Forme le nom : l'indépendance." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Sie hat keine Angst. Sie ist sehr ___. (courageuse)",
          antworten: ["mutig"],
          regel: "der Mut (Nomen) → mutig (Adjektiv).",
          uebers: { fr: "Complète : Elle est très courageuse." }
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "habe", "im", "Urlaub", "viel", "erlebt", "."],
          loesung: "Ich habe im Urlaub viel erlebt .",
          regel: "Perfekt: habe auf Platz 2, Partizip am Ende.",
          uebers: { fr: "Forme la phrase : J'ai vécu beaucoup de choses en vacances." }
        },
        {
          typ: "luecke", stufe: 1,
          text: "Wiederholung (15.12.): Mein ___ ist, mutig zu sein. (conseil)",
          antworten: ["Ratschlag"],
          regel: "Wiederholung (15.12.): der Ratschlag = le conseil.",
          uebers: { fr: "Complète : Mon conseil est d'être courageux." }
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wiederholung (13.12.): Kasinos machen ___.",
          optionen: ["feucht", "süchtig", "öffentlich"], richtig: 1,
          regel: "Wiederholung (13.12.): süchtig machen = rendre dépendant. die Sucht = l'addiction.",
          uebers: { fr: "Les casinos rendent dépendant." }
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wiederholung (13.12.): Ich ___ jeden Tag eine Stunde fern. (fernsehen)",
          antworten: ["sehe"],
          regel: "Wiederholung (13.12.): fernsehen ist trennbar: ich sehe … fern.",
          uebers: { fr: "Complète : Je regarde la télévision une heure par jour." }
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wiederholung (10.12.): Ich bin ___ nach Japan geflogen. (jamais jusqu'ici)",
          optionen: ["noch nicht ein", "nicht nie", "noch nie"], richtig: 2,
          regel: "Wiederholung (10.12.): noch nie = jamais jusqu'ici.",
          uebers: { fr: "Je ne suis encore jamais allé au Japon." }
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Erzähle von einem Abenteuer: Wo warst du? Was hast du erlebt? Warst du mutig? Nimm dich auf und höre dich an.",
          hinweis: "Ich habe … erlebt. / Ich war mutig, weil … / Das war ein Abenteuer.",
          uebers: { fr: "Raconte une aventure et enregistre-toi." }
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Was ist für dich Erfolg? Schreibe 5–6 Sätze.",
          checkliste: [
            "Ich habe Erfolg oder erfolgreich benutzt.",
            "Ich habe verantwortlich für oder abhängig von benutzt.",
            "Ich habe einen Satz mit weil (Verb am Ende).",
            "Ich habe jeden Satz mit Großbuchstabe und Punkt geschrieben."
          ],
          muster: "Für mich ist Erfolg nicht nur Geld. Ein erfolgreicher Mensch ist zufrieden. Ich möchte unabhängig sein, weil ich gern selbst entscheide. Ich bin für mein Leben verantwortlich. Manchmal braucht man auch Mut. Mein größter Erfolg ist mein Diplom.",
          uebers: { fr: "Qu'est-ce que le succès pour toi ? Écris 5–6 phrases." }
        }
      ]
    }
  ]
};
