window.HEFT = {
  vorname: "Faiz",
  niveau: "B2",
  modus: "ruhig",
  hilfe: "en",
  stunden: [
    {
      id: "2026-08-16",
      titel: "Wortschatz: Verhalten, Vorlieben, Gesundheit",
      vokabeln: [
        { de: "diagnostizieren", en: "to diagnose", fr: "diagnostiquer", beispiel: "Der Arzt diagnostiziert eine Erkältung." },
        { de: "ausarten", en: "to get out of hand", fr: "dégénérer", beispiel: "Die Party ist gestern ausgeartet." },
        { de: "gezwungenermaßen", en: "out of necessity, because one has to", fr: "par la force des choses", beispiel: "Ich musste gezwungenermaßen zu Hause bleiben." },
        { de: "schweigen", en: "to be silent", fr: "se taire", beispiel: "Der Lehrer sagt, wir sollen schweigen." },
        { de: "rege", en: "lively, active", fr: "animé, vif", beispiel: "Am Morgen ist die Stadt sehr rege." },
        { de: "die Zuneigung", en: "affection", fr: "l'affection", beispiel: "Sie hat große Zuneigung zu Katzen." },
        { de: "nachlassen", en: "to ease off, to subside", fr: "diminuer", beispiel: "Meine Erkältung lässt nach." },
        { de: "sich benehmen", en: "to behave", fr: "se comporter", beispiel: "Ich benehme mich im Unterricht immer ruhig." }
      ],
      aufgaben: []
    },
    {
      id: "2026-09-05",
      titel: "Wortschatz: Nützlich, verlockend, verdächtig",
      vokabeln: [
        { de: "der Adel", en: "the nobility", fr: "la noblesse", beispiel: "Der Adel lebte früher in Schlössern." },
        { de: "taugen", en: "to be of use, to be suited", fr: "être bon à, convenir", beispiel: "Die Kamera taugt für Fotos." },
        { de: "ankurbeln", en: "to boost, to get going", fr: "relancer, stimuler", beispiel: "Die Regierung will die Wirtschaft ankurbeln." },
        { de: "verlockend", en: "tempting", fr: "tentant", beispiel: "Das Angebot ist sehr verlockend." },
        { de: "geschwollen", en: "pompous, bombastic", fr: "pompeux", beispiel: "Seine Rede klingt sehr geschwollen." },
        { de: "suspekt", en: "suspicious, dubious", fr: "suspect, douteux", beispiel: "Der Mann kam mir suspekt vor." },
        { de: "verdächtig", en: "suspicious", fr: "suspect", beispiel: "Er verhält sich verdächtig." },
        { de: "etwas ansprechen", en: "to bring something up", fr: "aborder quelque chose", beispiel: "Er hat das Problem beim Treffen angesprochen." },
        { de: "schnorcheln", en: "to snorkel", fr: "faire de la plongée avec tuba", beispiel: "Im Urlaub möchte ich schnorcheln." }
      ],
      aufgaben: []
    },
    {
      id: "2026-09-26",
      titel: "Wortschatz: Fähigkeiten, Anlass, Genitiv-Präpositionen",
      vokabeln: [
        { de: "gesprächig", en: "talkative", fr: "bavard", beispiel: "Mein Mitbewohner ist sehr gesprächig." },
        { de: "die Fertigkeit", en: "the skill", fr: "la compétence", beispiel: "Kochen ist eine nützliche Fertigkeit." },
        { de: "aufgebracht", en: "upset, furious", fr: "furieux, hors de soi", beispiel: "Ich bin sehr aufgebracht." },
        { de: "zögern", en: "to hesitate", fr: "hésiter", beispiel: "Er zögert und antwortet nicht sofort." },
        { de: "jemanden anheuern", en: "to hire someone", fr: "engager quelqu'un", beispiel: "Wir haben einen Architekten angeheuert." },
        { de: "jemanden durchschauen", en: "to see through someone", fr: "percer quelqu'un à jour", beispiel: "Er hat seine Konkurrenz durchschaut." },
        { de: "anlässlich (+ Genitiv)", en: "on the occasion of", fr: "à l'occasion de", beispiel: "Anlässlich meines Geburtstags kam meine Familie zu Besuch." },
        { de: "außerhalb (+ Genitiv)", en: "outside of, beyond", fr: "en dehors de", beispiel: "Das liegt außerhalb meines Budgets." },
        { de: "in jemandes Haut stecken", en: "to be in someone's shoes", fr: "être dans la peau de quelqu'un", beispiel: "Ich möchte nicht in deiner Haut stecken." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Das liegt außerhalb ___ Budgets.",
          optionen: ["meines", "meinem", "mein"], richtig: 0,
          regel: "außerhalb steht mit dem Genitiv. Das Budget (neutral) → des Budgets, meines Budgets."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Er redet gern und viel. Er ist sehr ___.",
          antworten: ["gesprächig"],
          regel: "gesprächig = redet gern und viel. Das Wort kommt von das Gespräch."
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["gesprächig", "redet gern und viel"], ["die Fertigkeit", "etwas gut können, eine Fähigkeit"], ["aufgebracht", "sehr wütend und aufgeregt"], ["zögern", "nicht sofort handeln, weil man unsicher ist"]],
          regel: "Neue Wörter kannst du auf Deutsch erklären. So lernst du sie besser."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Anlässlich ___ Jubiläums gab es eine große Feier.",
          optionen: ["des", "dem", "das"], richtig: 0,
          regel: "anlässlich + Genitiv: das Jubiläum (neutral) → des Jubiläums. Merke: der Anlass = the occasion."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wir haben einen Architekten ___.",
          antworten: ["angeheuert"],
          regel: "anheuern ist trennbar: Partizip II = an + ge + heuert → angeheuert."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Er hat seine Konkurrenz ___.",
          optionen: ["durchschaut", "durchgeschaut", "gedurchschaut"], richtig: 0,
          regel: "In der Bedeutung „etwas erkennen“ ist durchschauen untrennbar: er durchschaut, er hat durchschaut (ohne ge-)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Der Lehrer hat gesagt, wir sollen schweigen. Dann haben alle ___.",
          optionen: ["geschwiegen", "geschweigt", "geschwiegt"], richtig: 0,
          regel: "schweigen ist ein unregelmäßiges Verb: schweigen – schwieg – hat geschwiegen. (Wiederholung)"
        },
        {
          typ: "zuordnen", stufe: 2,
          paare: [["taugen", "nützlich sein"], ["ankurbeln", "beschleunigen, steigern"], ["verlockend", "attraktiv, anziehend"], ["suspekt", "verdächtig"]],
          regel: "Wiederholung aus den letzten Stunden: Das sind Synonyme bzw. Erklärungen auf Deutsch."
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Meine", "Eltern", "besuchen", "mich", "anlässlich", "meines", "Geburtstags"],
          loesung: "Meine Eltern besuchen mich anlässlich meines Geburtstags",
          regel: "Verb auf Position 2. Nach anlässlich steht der Genitiv: meines Geburtstags."
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["An", "deiner", "Stelle", "hätte", "ich", "das", "anders", "gemacht"],
          loesung: "An deiner Stelle hätte ich das anders gemacht",
          regel: "„An deiner Stelle“ + Konjunktiv II der Vergangenheit (hätte + Partizip II) drückt einen Rat oder eine andere Entscheidung aus."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Wen würdest du gern anheuern, und wofür? Sprich 4 Sätze. Benutze „anheuern“, „Fertigkeit“ und „außerhalb“. Nimm dich auf und höre dich an.",
          hinweis: "Zum Beispiel: Ich würde einen ... anheuern, weil ... / Er verfügt über ... Fertigkeiten. / Das Büro liegt außerhalb ..."
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe 5 Sätze über ein Fest, das du planst. Benutze „anlässlich“ und „außerhalb“ (beide mit Genitiv) und mindestens zwei weitere Wörter aus dieser Stunde.",
          checkliste: [
            "Ich habe „anlässlich“ mit dem Genitiv benutzt.",
            "Ich habe „außerhalb“ mit dem Genitiv benutzt.",
            "Ich habe mindestens zwei neue Wörter benutzt (z. B. gesprächig, anheuern, Fertigkeit, zögern).",
            "Jeder Satz beginnt groß und endet mit einem Punkt."
          ],
          muster: "Anlässlich des Geburtstags meiner Schwester planen wir ein Fest. Das Lokal liegt außerhalb der Stadt. Wir haben einen Koch angeheuert, weil er viele Fertigkeiten hat. Meine Schwester ist sehr gesprächig und lacht gern. Ich habe nicht gezögert und ein schönes Geschenk gekauft."
        }
      ]
    },
    {
      id: "2026-10-18",
      titel: "Wiederholung",
      vokabeln: [
        { de: "das Mäppchen (österr. das Federpennal)", en: "the pencil case", fr: "la trousse", beispiel: "Was hast du in deinem Mäppchen?" }
      ],
      aufgaben: [
        {
          typ: "luecke", stufe: 1,
          text: "Anlässlich ___ Geburtstags gab es eine große Feier.",
          antworten: ["seines"],
          regel: "anlässlich + Genitiv: der Geburtstag → seines Geburtstags."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Jemand redet sehr viel und gern. Er ist ___.",
          optionen: ["gesprächig", "verdächtig", "geschwollen"], richtig: 0,
          regel: "gesprächig = talkative."
        },
        {
          typ: "luecke", stufe: 2,
          text: "In deiner Situation möchte ich nicht in deiner Haut ___.",
          antworten: ["stecken"],
          regel: "in jemandes Haut stecken = in jemandes Situation sein."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich zögere, ins kalte Wasser ___.",
          optionen: ["zu springen", "springen", "springe"], richtig: 0,
          regel: "zögern + zu + Infinitiv."
        },
        {
          typ: "zuordnen", stufe: 2,
          paare: [["das Mäppchen", "the pencil case"], ["verdächtig", "suspicious"], ["verlockend", "tempting"], ["ankurbeln", "to boost"]],
          regel: "Wortschatz der letzten Stunden."
        }
      ]
    },
    {
      id: "2026-10-23",
      titel: "außerhalb + Genitiv, zögern, einstufen als",
      vokabeln: [
        { de: "unentschlossen", en: "undecided", fr: "indécis", beispiel: "Ich bin noch unentschlossen." },
        { de: "außerhalb (+ Genitiv)", en: "outside (of)", fr: "en dehors de", beispiel: "Die Wohnung liegt außerhalb der Stadt." },
        { de: "die Bildung", en: "education", fr: "l'éducation, la formation", beispiel: "Bildung ist sehr wichtig." },
        { de: "gebildet", en: "educated", fr: "cultivé, instruit", beispiel: "Sie ist eine gebildete Person." },
        { de: "jemanden zu etwas anstiften", en: "to instigate sb to do sth", fr: "inciter qn à qc", beispiel: "Er hat seinen Freund zu einem Streich angestiftet." },
        { de: "jemanden als etwas einstufen", en: "to classify sb as sth", fr: "classer qn comme", beispiel: "Ich stufe dich als Filmfan ein." }
      ],
      aufgaben: [
        {
          typ: "luecke", stufe: 1,
          text: "Die Wohnung liegt außerhalb ___ Stadt.",
          antworten: ["der"],
          regel: "außerhalb + Genitiv: die Stadt → der Stadt."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Der Haarschnitt ist außerhalb ___ Budgets.",
          optionen: ["meines", "meinem", "mein"], richtig: 0,
          regel: "außerhalb + Genitiv: das Budget → meines Budgets."
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "zögere,", "einen", "Anzug", "zu", "kaufen"],
          loesung: "Ich zögere, einen Anzug zu kaufen",
          regel: "zögern + zu + Infinitiv (mit Komma)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Welcher Satz ist korrekt?",
          optionen: ["Ich bin unentschlossen, ob ich den Anzug kaufen soll.", "Ich bin unentschlossen den Anzug zu kaufen.", "Ich bin unentschlossen, ob ich soll den Anzug kaufen."], richtig: 0,
          regel: "unentschlossen, ob ... – im Nebensatz steht das Verb am Ende."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich stufe dich ___ Lehrer ein.",
          antworten: ["als"],
          regel: "jemanden als etwas einstufen; einstufen ist trennbar."
        },
        {
          typ: "luecke", stufe: 3,
          text: "Er hat seinen Freund ___ einem Streich angestiftet.",
          antworten: ["zu"],
          regel: "jemanden zu etwas (Dativ) anstiften."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Eine Person mit viel Wissen ist ___.",
          optionen: ["gebildet", "unentschlossen", "verdächtig"], richtig: 0,
          regel: "die Bildung → gebildet."
        },
        {
          typ: "zuordnen", stufe: 2,
          paare: [["zögern", "to hesitate"], ["anstiften", "to instigate"], ["einstufen", "to classify"], ["die Bildung", "education"]],
          regel: "Neue Wörter der Stunde."
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["verlockend", "sehr attraktiv, man will es haben"], ["verdächtig", "man glaubt, dass jemand etwas Böses getan hat"], ["gesprächig", "redet gern und viel"], ["aufgebracht", "sehr verärgert"]],
          regel: "Wiederholung (05.09., 26.09.): Wörter auf Deutsch erklären."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Anlässlich ___ Jubiläums gab es eine große Feier.",
          antworten: ["des"],
          regel: "Wiederholung (26.09.): anlässlich + Genitiv: das Jubiläum → des Jubiläums."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die Firma hat einen neuen Programmierer ___.",
          optionen: ["angeheuert", "anheuert", "geanheuert"],
          richtig: 0,
          regel: "Wiederholung (26.09.): anheuern ist trennbar → an + ge + heuert = angeheuert."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Sie hat seine Lüge sofort ___.",
          optionen: ["durchschaut", "durchgeschaut", "gedurchschaut"],
          richtig: 0,
          regel: "Wiederholung (26.09.): durchschauen (= erkennen) ist untrennbar → hat durchschaut."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Er hat lange geschwiegen. Im Präteritum: Er ___ lange.",
          antworten: ["schwieg"],
          regel: "Wiederholung (26.09.): schweigen – schwieg – hat geschwiegen."
        },
        {
          typ: "sprechen", stufe: 3,
          auftrag: "Warum ist Bildung wichtig? Sprich etwa eine Minute. Nimm dich auf und höre dich an.",
          hinweis: "Benutze mindestens zwei neue Wörter: die Bildung, gebildet, unentschlossen, zögern, einstufen als."
        }
      ]
    },
    {
      id: "2026-11-07",
      titel: "säkular, auf etwas zugreifen + Wiederholung",
      vokabeln: [
        { de: "säkular", en: "secular", fr: "laïque, séculier", beispiel: "Frankreich ist ein säkularer Staat." },
        { de: "der Säkularismus", en: "secularism", fr: "la laïcité, le sécularisme", beispiel: "Der Säkularismus trennt Staat und Religion." },
        { de: "weltlich", en: "secular, worldly", fr: "séculier, profane", beispiel: "Die Schule ist weltlich, nicht kirchlich." },
        { de: "auf etwas zugreifen", en: "to access something", fr: "accéder à quelque chose", beispiel: "Alle sollten auf das Gesundheitssystem zugreifen können." },
        { de: "Zugriff haben auf (+ Akk.)", en: "to have access to", fr: "avoir accès à", beispiel: "Ich habe keinen Zugriff auf meine E-Mails." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 1,
          frage: "Ein Staat, in dem Staat und Religion getrennt sind, ist ___.",
          optionen: ["säkular", "gebildet", "verlockend"], richtig: 0,
          regel: "säkular = Staat und Religion sind getrennt. Ähnlich: weltlich, nicht kirchlich."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Frankreich ist ein ___ Staat. (säkular)",
          antworten: ["säkularer"],
          regel: "Adjektiv nach „ein“ bei maskulinen Nomen im Nominativ: ein säkularer Staat."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Viele Menschen können nicht auf ___ Gesundheitssystem zugreifen.",
          optionen: ["das", "dem", "des"], richtig: 0,
          regel: "auf etwas zugreifen: auf + Akkusativ → auf das Gesundheitssystem."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich habe keinen Zugriff ___ meine E-Mails.",
          antworten: ["auf"],
          regel: "Zugriff haben auf + Akkusativ."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Jemand hat auf meine Daten ___.",
          optionen: ["zugegriffen", "zugegreift", "gezugriffen"], richtig: 0,
          regel: "zugreifen ist trennbar und unregelmäßig: greifen – griff – gegriffen → zugegriffen."
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Seit", "gestern", "kann", "ich", "auf", "meine", "Daten", "zugreifen"],
          loesung: "Seit gestern kann ich auf meine Daten zugreifen",
          regel: "Modalverb auf Position 2, der Infinitiv (zugreifen) steht am Ende."
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["säkular", "secular"], ["der Säkularismus", "secularism"], ["auf etwas zugreifen", "to access something"], ["Zugriff haben auf", "to have access to"]],
          regel: "Neue Wörter der Stunde."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Das Hotel liegt außerhalb ___ Zentrums.",
          antworten: ["des"],
          regel: "Wiederholung (23.10.): außerhalb + Genitiv: das Zentrum → des Zentrums."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Er hat seinen Bruder zu einem Streich ___.",
          optionen: ["angestiftet", "anstiftet", "geanstiftet"], richtig: 0,
          regel: "Wiederholung (23.10.): anstiften ist trennbar → an + ge + stiftet = angestiftet."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich bin noch unentschlossen, ___ ich mitkomme.",
          optionen: ["ob", "dass", "weil"], richtig: 0,
          regel: "Wiederholung (23.10.): unentschlossen, ob … – das Verb steht am Ende."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Er zögert, die Wohnung ___ mieten.",
          antworten: ["zu"],
          regel: "Wiederholung (18.10., 23.10.): zögern + zu + Infinitiv."
        },
        {
          typ: "sprechen", stufe: 3,
          auftrag: "Worauf sollten alle Menschen Zugriff haben (z. B. Gesundheitssystem, Bildung, Internet)? Sprich etwa eine Minute. Nimm dich auf und höre dich an.",
          hinweis: "Benutze: Zugriff haben auf, auf etwas zugreifen, die Bildung."
        }
      ]
    },
    {
      id: "2026-11-14",
      titel: "sich einschleichen, suggerieren oder vorschlagen, Fürsorge, gegenüber",
      vokabeln: [
        { de: "verwandt (mit + Dat.) / der, die Verwandte", en: "related / the relative", fr: "apparenté / le parent, la parente", beispiel: "Wir sind nicht miteinander verwandt." },
        { de: "sich einschleichen (schlich sich ein, hat sich eingeschlichen)", en: "to sneak in", fr: "se faufiler, s'introduire", beispiel: "Er hat sich ohne Ticket ins Konzert eingeschlichen." },
        { de: "abartig (ugs.)", en: "perverse; (colloq.) insanely", fr: "pervers ; (fam.) terriblement", beispiel: "Dieser Sommer war abartig heiß." },
        { de: "Auskunft geben über (+ Akk.)", en: "to give information about", fr: "renseigner sur", beispiel: "Die Ärztin gibt Auskunft über die Therapie." },
        { de: "jemandem etwas suggerieren", en: "to insinuate, to make sb believe sth", fr: "suggérer (insinuer), faire croire", beispiel: "Die Werbung suggeriert, dass das Produkt gesund ist." },
        { de: "vorschlagen (schlug vor, hat vorgeschlagen)", en: "to suggest, to propose", fr: "proposer", beispiel: "Sie hat vorgeschlagen, mehr spazieren zu gehen." },
        { de: "die Fürsorge / fürsorglich", en: "care / caring", fr: "la sollicitude / attentionné", beispiel: "Sie ist eine sehr fürsorgliche Mutter." },
        { de: "jemandem am Herzen liegen", en: "to be close to sb's heart", fr: "tenir à cœur à qn", beispiel: "Die Umwelt liegt mir am Herzen." },
        { de: "gegenüber (+ Dat.)", en: "towards; opposite", fr: "envers ; en face de", beispiel: "Er ist mir gegenüber immer ehrlich." }
      ],
      aufgaben: [
        {
          typ: "mc", stufe: 2,
          frage: "Er hat seinen Bruder ___ einem dummen Streich angestiftet.",
          optionen: ["zu", "für", "an"], richtig: 0,
          regel: "jemanden zu etwas (Dativ) anstiften."
        },
        {
          typ: "luecke", stufe: 3,
          text: "Er stiftet mich an, eine Bank ___. (ausrauben, zu-Infinitiv)",
          antworten: ["auszurauben"],
          regel: "Bei trennbaren Verben steht zu zwischen Präfix und Verb: aus-zu-rauben, an-zu-stiften."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Wir haben denselben Großvater. Wir sind ___.",
          optionen: ["verwandt", "verwandelt", "verwendet"], richtig: 0,
          regel: "verwandt = related. Nicht verwechseln: verwandeln = to transform, verwenden = to use."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Bei der Hochzeit waren alle meine ___ da. (der/die Verwandte)",
          antworten: ["Verwandten"],
          regel: "der/die Verwandte wird wie ein Adjektiv dekliniert: ein Verwandter, meine Verwandten."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Gestern hat er sich ohne Ticket ins Konzert ___. (einschleichen)",
          antworten: ["eingeschlichen"],
          regel: "schleichen – schlich – geschlichen; trennbar: Er hat sich eingeschlichen."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Welches Wort ist umgangssprachlich und stark abwertend?",
          optionen: ["abartig", "außergewöhnlich", "ungewöhnlich"], richtig: 0,
          regel: "abartig = nicht normal, sehr negativ. Umgangssprachlich auch als Verstärker: abartig heiß. In formellen Texten vermeiden."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Die Ärztin hat mir Auskunft ___ meine Blutwerte gegeben.",
          antworten: ["über"],
          regel: "Auskunft geben über + Akkusativ."
        },
        {
          typ: "mc", stufe: 3,
          frage: "Die Therapeutin hat ihm ___, mehr nach draußen zu gehen.",
          optionen: ["vorgeschlagen", "suggeriert", "angestiftet"], richtig: 0,
          regel: "Falscher Freund: to suggest = vorschlagen (oder raten). suggerieren = jemandem etwas einreden, einen (oft falschen) Eindruck erzeugen."
        },
        {
          typ: "mc", stufe: 3,
          frage: "Die Werbung ___, dass Schokolade gesund ist.",
          optionen: ["suggeriert", "schlägt vor", "stiftet an"], richtig: 0,
          regel: "suggerieren = einen Eindruck erzeugen, der oft nicht stimmt."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Sie kümmert sich liebevoll um alle. Sie ist sehr ___.",
          antworten: ["fürsorglich"],
          regel: "die Fürsorge → fürsorglich (caring)."
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Wem", "die", "Umwelt", "am", "Herzen", "liegt,", "der", "fährt", "mehr", "Fahrrad"],
          loesung: "Wem die Umwelt am Herzen liegt, der fährt mehr Fahrrad",
          regel: "Wem …, der …: Im ersten Teil steht das Verb am Ende (liegt), im zweiten Teil direkt nach der (fährt)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Er ist ___ immer ehrlich.",
          optionen: ["mir gegenüber", "gegenüber mich", "gegen mir"], richtig: 0,
          regel: "gegenüber + Dativ. Nach Personalpronomen steht gegenüber immer hinten: mir gegenüber, ihr gegenüber."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Der Bürgermeister ist ___ Bürgern gegenüber sehr fürsorglich. (sein)",
          antworten: ["seinen"],
          regel: "gegenüber + Dativ Plural: seinen Bürgern. Bei Nomen geht auch: gegenüber seinen Bürgern."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Die Wohnung liegt außerhalb ___ Stadt.",
          antworten: ["der"],
          regel: "Wiederholung (23.10.): außerhalb + Genitiv: die Stadt → außerhalb der Stadt."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich stufe ihn ___ sehr zuverlässig ein.",
          optionen: ["als", "wie", "für"], richtig: 0,
          regel: "Wiederholung (23.10.): jemanden als etwas einstufen."
        },
        {
          typ: "luecke", stufe: 3,
          text: "Sie zögert, den Vertrag ___. (unterschreiben)",
          antworten: ["zu unterschreiben"],
          regel: "Wiederholung (23.10.): zögern + zu + Infinitiv. unterschreiben ist nicht trennbar: zu unterschreiben."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Frankreich ist ein ___ Staat.",
          optionen: ["säkularer", "säkulares", "säkularen"], richtig: 0,
          regel: "Wiederholung (07.11.): ein + Adjektiv + maskulines Nomen (Nominativ): ein säkularer Staat."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Ich habe keinen Zugriff ___ meine E-Mails.",
          antworten: ["auf"],
          regel: "Wiederholung (07.11.): Zugriff haben auf + Akkusativ."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Was liegt dir am Herzen? Wem gegenüber bist du besonders fürsorglich, und warum? Sprich 1–2 Minuten. Nimm dich auf und höre dich an.",
          hinweis: "Mir liegt … am Herzen. / Wem … am Herzen liegt, der … / Meiner Familie gegenüber bin ich … / Ich habe einmal vorgeschlagen, …"
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Ein Freund wollte dich zu etwas Dummem anstiften. Was ist passiert? Schreibe 6–8 Sätze.",
          checkliste: [
            "Ich habe jemanden zu etwas anstiften benutzt.",
            "Ich habe vorschlagen und suggerieren richtig benutzt.",
            "Ich habe gegenüber + Dativ benutzt.",
            "Ich habe einen Satz mit Wem …, der … geschrieben."
          ],
          muster: "Letztes Jahr wollte mich ein Freund zu einer dummen Idee anstiften: Wir sollten uns ohne Ticket in ein Konzert einschleichen. Er hat mir suggeriert, dass das alle machen, aber das stimmte nicht. Ich habe vorgeschlagen, lieber günstige Tickets zu suchen. Meinen Freunden gegenüber bin ich loyal, aber auch ehrlich. Wem seine Freunde am Herzen liegen, der sagt auch einmal Nein. Am Ende haben wir Tickets gekauft und hatten einen tollen Abend."
        }
      ]
    },
    {
      id: "2026-11-29",
      titel: "Raub, Lüge und suggerieren",
      vokabeln: [
        { de: "der Räuber / die Räuberin", en: "the robber", fr: "le voleur / la voleuse (avec violence)", beispiel: "Die Räuberin hat einen Raub begangen." },
        { de: "der Raub", en: "the robbery", fr: "le vol avec violence, le braquage", beispiel: "Der Raub war am Abend." },
        { de: "eine Straftat begehen", en: "to commit a crime", fr: "commettre un délit", beispiel: "Er hat eine Straftat begangen." },
        { de: "die Lüge", en: "the lie", fr: "le mensonge", beispiel: "Das ist eine Lüge!" },
        { de: "lügen", en: "to lie", fr: "mentir", beispiel: "Er hat gelogen." },
        { de: "der Lügner / die Lügnerin", en: "the liar", fr: "le menteur / la menteuse", beispiel: "Niemand mag Lügner." },
        { de: "suggerieren", en: "to make sb believe sth, to imply", fr: "suggérer, faire croire", beispiel: "Influencer suggerieren, dass Sport unwichtig ist." },
        { de: "gegenüber (+ Dativ)", en: "opposite; towards", fr: "en face de ; envers", beispiel: "Der Laden liegt dem Bahnhof gegenüber." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["der Raub", "the robbery"], ["begehen", "to commit"], ["die Lüge", "the lie"], ["lügen", "to lie"], ["suggerieren", "to make sb believe sth"]],
          regel: "Neue Wörter der Stunde."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die Räuberin hat einen Raub ___.",
          optionen: ["begangen", "begeht", "begehen"], richtig: 0,
          regel: "begehen – beging – hat begangen (unregelmäßig)."
        },
        {
          typ: "mc", stufe: 3,
          frage: "Was passt NICHT zu „begehen“?",
          optionen: ["eine Lüge", "eine Straftat", "einen Mord"], richtig: 0,
          regel: "begehen passt zu Taten: eine Straftat, einen Mord, einen Fehler (gehoben). Eine Lüge erzählt man: Er lügt / Er erzählt eine Lüge."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Er hat gestern schon wieder ___. (lügen)",
          antworten: ["gelogen"],
          regel: "lügen – log – hat gelogen (unregelmäßig)."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Eine Frau, die oft lügt, ist eine ___.",
          optionen: ["Lügnerin", "Lügerin", "Lügenin"], richtig: 0,
          regel: "lügen → der Lügner → die Lügnerin (feminine Form mit -in)."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Wer einen Raub begeht, ist ein ___.",
          optionen: ["Räuber", "Raub", "Rauber"], richtig: 0,
          regel: "der Raub (die Tat) → der Räuber / die Räuberin (die Person), mit Umlaut."
        },
        {
          typ: "satz", stufe: 1,
          woerter: ["Influencer", "suggerieren,", "dass", "Sport", "unwichtig", "ist."],
          loesung: "Influencer suggerieren, dass Sport unwichtig ist.",
          regel: "dass-Satz: Das konjugierte Verb (ist) steht am Ende."
        },
        {
          typ: "mc", stufe: 2,
          frage: "„Die Werbung suggeriert, dass man mit diesem Auto glücklich wird.“ – suggerieren bedeutet hier:",
          optionen: ["etwas indirekt glauben lassen", "etwas offen als Idee vorschlagen", "etwas verbieten"], richtig: 0,
          regel: "suggerieren = jemanden (oft unbemerkt) etwas glauben lassen. Eine Idee offen vorschlagen = vorschlagen."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Der Laden liegt ___ Bahnhof gegenüber.",
          antworten: ["dem"],
          regel: "gegenüber + Dativ: der Bahnhof → dem Bahnhof. Bei Pronomen steht gegenüber immer hinten (mir gegenüber)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ein Freund hat ihn zu einem dummen Streich ___.",
          optionen: ["angestiftet", "gestiftet an", "anstiften"], richtig: 0,
          regel: "Wiederholung (14.11.): jemanden zu etwas anstiften, trennbar: hat … angestiftet."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wir haben uns ohne Ticket ins Konzert ___. (sich einschleichen, Perfekt)",
          antworten: ["eingeschlichen"],
          regel: "Wiederholung (14.11.): sich einschleichen – schlich sich ein – hat sich eingeschlichen."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Der Arzt hat mir Auskunft ___ meine Gesundheit gegeben.",
          optionen: ["über", "von", "an"], richtig: 0,
          regel: "Wiederholung (14.11.): Auskunft geben über + Akkusativ."
        },
        {
          typ: "luecke", stufe: 2,
          text: "___ seine Mutter am Herzen liegt, der passt gut auf sie auf.",
          antworten: ["Wem"],
          regel: "Wiederholung (14.11.): etwas liegt jemandem (Dativ) am Herzen → Wem …, der …"
        },
        {
          typ: "mc", stufe: 1,
          frage: "Nur Ärzte dürfen ___ die Patientendaten zugreifen.",
          optionen: ["auf", "an", "zu"], richtig: 0,
          regel: "Wiederholung (07.11.): auf etwas zugreifen / Zugriff haben auf + Akkusativ."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Lügen im Alltag: Ist eine kleine Lüge manchmal in Ordnung? Was suggerieren uns Werbung und Social Media? Sprich 1–2 Minuten. Nimm dich auf und höre dich an.",
          hinweis: "Ich finde, eine kleine Lüge ist … / Wer oft lügt, … / Werbung suggeriert uns, dass … / Ehrlichkeit ist mir wichtig, weil …"
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Ein kurzer Zeitungsbericht: ein Raub in einer Stadt. Schreibe 6–8 Sätze.",
          checkliste: [
            "Ich habe der Räuber / die Räuberin und der Raub benutzt.",
            "Ich habe eine Straftat begehen im Perfekt benutzt (hat … begangen).",
            "Ich habe lügen oder die Lüge benutzt.",
            "Ich habe gegenüber + Dativ benutzt."
          ],
          muster: "Gestern Abend hat ein Räuber in der Innenstadt eine Straftat begangen. Er hat eine kleine Bäckerei überfallen und Geld gestohlen. Nach dem Raub ist er zu Fuß geflohen. Die Polizei hat ihn eine Stunde später gefunden. Zuerst hat er gelogen und gesagt, er sei den ganzen Abend zu Hause gewesen. Aber eine Kamera hatte ihn gefilmt, und die Lüge war schnell klar. Der Polizei gegenüber war er am Ende ehrlich."
        }
      ]
    },
    {
      id: "2026-12-05",
      titel: "Gesetz, Beschwerde und Sorgen",
      vokabeln: [
        { de: "angsteinflößend", en: "scary, frightening", fr: "effrayant", beispiel: "Die erste Woche an der Uni war nicht so angsteinflößend, wie ich gedacht habe." },
        { de: "sich mit jemandem anfreunden", en: "to make friends with sb", fr: "se lier d'amitié avec qn", beispiel: "Ich habe mich in der Mensa mit einem Studenten angefreundet." },
        { de: "das Gesetz", en: "the law", fr: "la loi", beispiel: "Das Gesetz gilt für alle." },
        { de: "gesetzlich", en: "legal, by law, statutory", fr: "légal", beispiel: "Der 1. Mai ist ein gesetzlicher Feiertag." },
        { de: "sich beschweren (über + Akk.)", en: "to complain (about)", fr: "se plaindre (de)", beispiel: "Die Nachbarn beschweren sich über den Lärm." },
        { de: "die Beschwerde", en: "the complaint", fr: "la plainte, la réclamation", beispiel: "Die Nachbarn haben viele Beschwerden." },
        { de: "lügen (log, hat gelogen)", en: "to lie", fr: "mentir", beispiel: "Ich habe nicht gelogen." },
        { de: "sich Sorgen um jemanden machen / sich um jemanden sorgen", en: "to worry about sb", fr: "s'inquiéter pour qn", beispiel: "Ich sorge mich um meine Schüler." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["angsteinflößend", "scary"], ["sich anfreunden", "to make friends"], ["das Gesetz", "the law"], ["sich beschweren", "to complain"], ["die Beschwerde", "the complaint"]],
          regel: "Neue Wörter der Stunde."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Der Film war nicht so ___, wie ich gedacht habe.",
          optionen: ["angsteinflößend", "angsteinflößt", "angstgeflößt"], richtig: 0,
          regel: "jemandem Angst einflößen → angsteinflößend (Partizip I als Adjektiv) = scary."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Ich habe mich in der Mensa mit einem Studenten ___. (sich anfreunden, Perfekt)",
          antworten: ["angefreundet"],
          regel: "sich anfreunden ist trennbar: Ich freunde mich an → Ich habe mich angefreundet."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Sie hat sich schnell mit ___ neuen Kollegin angefreundet.",
          optionen: ["der", "die", "den"], richtig: 0,
          regel: "sich mit jemandem anfreunden: mit + Dativ → die Kollegin → mit der Kollegin."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die Nachbarn beschweren sich ___ den Lärm.",
          optionen: ["über", "an", "von"], richtig: 0,
          regel: "sich (bei jemandem) über etwas (Akkusativ) beschweren."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Wir haben uns beim Vermieter ___. (sich beschweren, Perfekt)",
          antworten: ["beschwert"],
          regel: "beschweren ist nicht trennbar (Vorsilbe be-), deshalb ohne ge-: hat sich beschwert."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Die Nachbarn haben viele ___.",
          optionen: ["Beschwerden", "Beschwerde", "Beschwerds"], richtig: 0,
          regel: "die Beschwerde → die Beschwerden (Plural mit -n)."
        },
        {
          typ: "mc", stufe: 3,
          frage: "Was bedeutet „gesetzlich“ in „ein gesetzlicher Feiertag“?",
          optionen: ["durch das Gesetz festgelegt", "sehr streng", "nur für Beamte"], richtig: 0,
          regel: "gesetzlich = durch das Gesetz geregelt (z. B. gesetzlicher Feiertag, gesetzliche Krankenversicherung)."
        },
        {
          typ: "mc", stufe: 3,
          frage: "Mein Freund hat mich ___.",
          optionen: ["angelogen", "gelogen", "gelügt"], richtig: 0,
          regel: "lügen hat kein Akkusativobjekt (Er hat gelogen). Mit Person: jemanden anlügen → Er hat mich angelogen."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich mache mir Sorgen ___ meine Schüler.",
          optionen: ["um", "für", "über"], richtig: 0,
          regel: "sich Sorgen um jemanden (Akkusativ) machen = sich um jemanden sorgen. Das Reflexivpronomen (mir/mich) nicht vergessen."
        },
        {
          typ: "satz", stufe: 2,
          woerter: ["Ich", "sorge", "mich", "um", "meine", "Schüler."],
          loesung: "Ich sorge mich um meine Schüler.",
          regel: "sich um jemanden sorgen: Reflexivpronomen (mich) direkt nach dem Verb."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Er hat eine Straftat ___.",
          optionen: ["begangen", "begeht", "gebegangen"], richtig: 0,
          regel: "Wiederholung (29.11.): eine Straftat begehen – beging – hat begangen."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Die Werbung ___ uns, dass wir das Produkt unbedingt brauchen.",
          optionen: ["suggeriert", "suggestiert", "schlägt vor"], richtig: 0,
          regel: "Wiederholung (29.11.): suggerieren = jemanden (indirekt) etwas glauben lassen."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Er ist immer freundlich ___ Mutter gegenüber. (seine)",
          antworten: ["seiner"],
          regel: "Wiederholung (14.11.): gegenüber + Dativ, oft nachgestellt: die Mutter → seiner Mutter gegenüber."
        },
        {
          typ: "zuordnen", stufe: 1,
          paare: [["verwandt", "related (family)"], ["sich einschleichen", "to sneak in"], ["Auskunft geben über", "to give information about"], ["jemanden anstiften", "to incite sb"]],
          regel: "Wiederholung (14.11.): Wörter von damals."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Neu in einer Stadt oder an der Uni: Was war am Anfang angsteinflößend? Mit wem hast du dich angefreundet? Worüber beschweren sich Leute bei dir im Haus oder an der Uni? Sprich 1–2 Minuten. Nimm dich auf und höre dich an.",
          hinweis: "Am Anfang fand ich … angsteinflößend. / Ich habe mich mit … angefreundet. / Viele beschweren sich über … / Ich mache mir manchmal Sorgen um …"
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe eine kurze Beschwerde-E-Mail an die Hausverwaltung wegen Lärm (6–8 Sätze).",
          checkliste: [
            "Ich habe sich beschweren über + Akkusativ benutzt.",
            "Ich habe das Wort die Beschwerde benutzt.",
            "Ich habe sich Sorgen machen um oder sich sorgen um benutzt.",
            "Ich habe das Gesetz oder gesetzlich benutzt."
          ],
          muster: "Sehr geehrte Damen und Herren, ich möchte mich über den Lärm in unserem Haus beschweren. Seit zwei Wochen gibt es im zweiten Stock fast jede Nacht laute Partys. Ich habe schon zweimal mit den Nachbarn gesprochen, aber leider hat sich nichts geändert. Ich weiß nicht genau, was das Gesetz dazu sagt, aber laut Hausordnung ist ab 22 Uhr Nachtruhe. Ich mache mir Sorgen um meine Prüfungen, weil ich kaum schlafen kann. Bitte kümmern Sie sich um meine Beschwerde. Mit freundlichen Grüßen"
        }
      ]
    },
    {
      id: "2026-12-20",
      titel: "In Kauf nehmen, pi mal Daumen und für die Tonne",
      vokabeln: [
        { de: "etwas in Kauf nehmen", en: "to accept sth (a disadvantage or risk)", fr: "accepter (un inconvénient, un risque)", beispiel: "Für die günstige Miete nehme ich den langen Weg in Kauf." },
        { de: "der Kater", en: "the hangover (also: tomcat)", fr: "la gueule de bois (aussi : le matou)", beispiel: "Nach der Feier hatte er einen Kater." },
        { de: "vorglühen (ugs.)", en: "to pre-drink, to pregame", fr: "boire un verre avant de sortir", beispiel: "Vor dem Konzert haben sie zu Hause vorgeglüht." },
        { de: "pi mal Daumen (ugs.)", en: "roughly, as a rule of thumb", fr: "à vue de nez, grosso modo", beispiel: "Das kostet pi mal Daumen 50 Euro." },
        { de: "die Tonne", en: "the ton; the bin", fr: "la tonne ; la poubelle", beispiel: "Der Müll kommt in die Tonne." },
        { de: "etwas in die Tonne treten können (ugs.)", en: "to be able to forget about sth (it is useless)", fr: "pouvoir mettre qc à la poubelle (c'est inutile)", beispiel: "Den Plan kannst du in die Tonne treten." },
        { de: "für die Tonne sein (ugs.)", en: "to be useless, rubbish", fr: "être bon pour la poubelle", beispiel: "Die ganze Arbeit war für die Tonne." }
      ],
      aufgaben: [
        {
          typ: "zuordnen", stufe: 1,
          paare: [["in Kauf nehmen", "to accept (a disadvantage)"], ["pi mal Daumen", "roughly"], ["für die Tonne sein", "to be useless"], ["vorglühen", "to pre-drink"], ["der Kater", "the hangover"]],
          regel: "Neue Ausdrücke der Stunde."
        },
        {
          typ: "mc", stufe: 1,
          frage: "Für die günstige Wohnung nimmt sie den langen Weg zur Uni ___.",
          optionen: ["im Kauf", "in Kauf", "zum Kauf"], richtig: 1,
          regel: "Feste Verbindung: etwas (Akkusativ) in Kauf nehmen, immer ohne Artikel."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Was kann man in Kauf nehmen?",
          optionen: ["einen Nachteil oder ein Risiko", "ein schönes Geschenk", "nur Dinge aus dem Supermarkt"], richtig: 0,
          regel: "in Kauf nehmen = etwas Negatives akzeptieren, weil man etwas anderes erreichen will. Mit „kaufen“ hat es heute nichts mehr zu tun."
        },
        {
          typ: "satz", stufe: 3,
          woerter: ["Ich", "nehme", "in", "Kauf,", "krank", "zu", "werden."],
          loesung: "Ich nehme in Kauf, krank zu werden.",
          regel: "in Kauf nehmen + zu + Infinitiv: Das „zu“ steht direkt vor dem Infinitiv am Ende."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Er hat das Risiko bewusst in Kauf ___. (nehmen, Perfekt)",
          antworten: ["genommen"],
          regel: "nehmen – nahm – hat genommen."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Vor der Party haben sie bei einem Freund ___. (vorglühen, Perfekt)",
          antworten: ["vorgeglüht"],
          regel: "vorglühen ist trennbar: Sie glühen vor → Sie haben vorgeglüht. Umgangssprache!"
        },
        {
          typ: "mc", stufe: 1,
          frage: "„Es waren pi mal Daumen 100 Leute da.“ Wie viele waren es?",
          optionen: ["genau 100", "ungefähr 100", "weniger als 10"], richtig: 1,
          regel: "pi mal Daumen = ungefähr, circa, etwa (umgangssprachlich)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Welcher Ausdruck passt in eine formelle E-Mail?",
          optionen: ["pi mal Daumen 20 Personen", "20 Personen oder so", "ungefähr 20 Personen"], richtig: 2,
          regel: "ungefähr, circa und etwa sind neutral. pi mal Daumen ist Umgangssprache."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Der Bus wiegt pi mal Daumen zwölf ___. (die Tonne, Plural)",
          antworten: ["Tonnen"],
          regel: "die Tonne → die Tonnen. Eine Tonne = 1000 Kilogramm. Die (Müll-)Tonne ist auch der Behälter für den Müll."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Mein Drucker ist kaputt und die Reparatur ist zu teuer. Den kann ich ___.",
          optionen: ["in die Tonne treten", "in der Tonne treten", "für die Tonne treten"], richtig: 0,
          regel: "in + Akkusativ (Richtung): etwas in die Tonne treten = es ist nutzlos, man kann es vergessen."
        },
        {
          typ: "mc", stufe: 3,
          frage: "„Meine Englischkenntnisse sind für die Tonne.“ Was meint die Person?",
          optionen: ["Sie spricht sehr gut Englisch.", "Sie spricht sehr schlecht Englisch.", "Sie lernt gerade Englisch."], richtig: 1,
          regel: "für die Tonne sein = sehr schlecht oder nutzlos sein. „Englischkenntnisse“ schreibt man zusammen."
        },
        {
          typ: "luecke", stufe: 1,
          text: "Die Nachbarn beschweren sich ___ den Lärm. (Präposition)",
          antworten: ["über"],
          regel: "Wiederholung (05.12.): sich über etwas (Akkusativ) beschweren."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Ich habe mich in der Mensa mit ___ angefreundet.",
          optionen: ["einen Studenten", "ein Student", "einem Studenten"], richtig: 2,
          regel: "Wiederholung (05.12.): sich mit jemandem (Dativ) anfreunden → mit einem Studenten."
        },
        {
          typ: "luecke", stufe: 2,
          text: "Die Räuberin hat eine Straftat ___. (begehen, Perfekt)",
          antworten: ["begangen"],
          regel: "Wiederholung (29.11.): begehen – beging – hat begangen (ohne ge-, weil be- untrennbar ist)."
        },
        {
          typ: "mc", stufe: 2,
          frage: "Der Arzt hat mir Auskunft ___ meine Gesundheit gegeben.",
          optionen: ["über", "von", "an"], richtig: 0,
          regel: "Wiederholung (14.11.): jemandem Auskunft über etwas (Akkusativ) geben."
        },
        {
          typ: "sprechen", stufe: 2,
          auftrag: "Studium, Arbeit, Wohnen: Welche Nachteile nimmst du in Kauf, um ein Ziel zu erreichen? Was würdest du nie in Kauf nehmen? Sprich 1–2 Minuten. Nimm dich auf und höre dich an.",
          hinweis: "Ich nehme in Kauf, … zu … / Dafür habe ich … / Pi mal Daumen brauche ich … / Nie in Kauf nehmen würde ich …"
        },
        {
          typ: "schreiben", stufe: 3,
          auftrag: "Schreibe einem Freund eine lockere Nachricht über eine Sache, die nicht geklappt hat (6–8 Sätze). Umgangssprache ist hier erlaubt.",
          checkliste: [
            "Ich habe in Kauf nehmen richtig benutzt.",
            "Ich habe pi mal Daumen benutzt.",
            "Ich habe für die Tonne oder in die Tonne treten benutzt.",
            "Ich habe mindestens einen Satz mit zu + Infinitiv."
          ],
          muster: "Hey Tom, mein Umzug war leider ein Chaos. Ich hatte pi mal Daumen drei Stunden geplant, aber am Ende waren es neun. Der Plan war also für die Tonne. Den alten Schrank kann ich auch in die Tonne treten, denn eine Tür ist gebrochen. Aber die neue Wohnung ist hell und günstig. Dafür nehme ich gern in Kauf, jeden Tag länger mit dem Bus zu fahren. Komm mich bald besuchen!"
        }
      ]
    }
  ]
};
