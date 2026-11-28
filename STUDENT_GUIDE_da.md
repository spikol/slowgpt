# slowGPT: en guide til studerende

## Hvad er slowGPT?

slowGPT er et søgeværktøj til kursusmaterialet i PPDS. Du skriver et spørgsmål, og det viser dig de tekststykker fra vores forelæsninger, opgaveark, konceptmoduler, læseliste, kursusplan, kursusbeskrivelse og Absalon-sider (eksamensinformation, lokation, installationsguide og AI-regler), der passer bedst. Hvert resultat har et link til hele siden.

Det er ikke en chatbot. Det skriver hverken svar eller kode.

## Sådan bruger du det

1. Åbn <https://spikol.github.io/slowgpt/>. Første gang henter siden en søgemodel (ca. 120 MB), så brug wi-fi, og vent, til statuslinjen er færdig. Derefter gemmer din browser en kopi.
2. Skriv et spørgsmål, og tryk på **Search**. Du kan begrænse søgningen til Admin, Lectures, Concepts eller Readings.
3. Læs resultatkortene. Hvert kort viser et kort tekststykke og en match-score.
4. Klik på titlen eller på **Open source** for at læse hele den side, tekststykket kommer fra.

Spørgsmål, der virker godt:

- "How do I read a CSV file?"
- "What is a list comprehension?"
- "How do I install Python on a Mac?"
- "Hvordan foregår eksamen?"

Et spørgsmål, der ikke virker: "Løs aflevering 3 for mig." slowGPT kan kun vise dig tekst, der allerede står i kursusmaterialet.

Hvis du ser **No good match - ask a TA**, så prøv med andre ord. Det meste af materialet er på engelsk, så engelske spørgsmål virker ofte bedre end danske.

## Sådan virker slowGPT

slowGPT er en søgemaskine, ikke en chatbot. Det har ingen sprogmodel, der skriver tekst. Det finder kun tekststykker, der allerede står i kursusmaterialet, og viser dem til dig.

### 1. Før du besøger siden: kursusmaterialet bliver til et indeks

Underviserne vælger de kursusfiler, der kommer med i slowGPT: forelæsninger, opgaveark, konceptmoduler, læselisten, kursusplanen og Absalon-siderne. Løsninger, eksamensopgaver, svar på MCQ'er og afleveringer er ikke med.

Et program deler hver fil ved overskrifter og slideskift i korte tekststykker på ca. 200-400 ord. Kodeeksempler bliver holdt samlet. Det giver nogle få hundrede tekststykker.

Hvert tekststykke bliver derefter givet til en lille *embedding-model*. Modellen laver teksten om til en liste med 384 tal, der beskriver, hvad tekststykket handler om. Alle listerne bliver gemt i én fil: indekset.

### 2. Når du åbner siden

Din browser henter tre ting:

- tekststykkerne og indekset (ca. 1 MB)
- embedding-modellen (ca. 120 MB, kun første gang; derefter gemmer din browser en kopi)
- koden, der kører modellen

Derefter kører alt på din egen computer eller telefon. Der er ingen slowGPT-server.

### 3. Når du søger

1. Den samme embedding-model laver dit spørgsmål om til 384 tal.
2. slowGPT sammenligner dit spørgsmål med alle tekststykker og giver hvert af dem en match-score. En højere score betyder, at betydningen ligger tættere på.
3. Du ser de seks tekststykker med de højeste scorer, hvert med et link til hele siden.
4. Hvis selv den bedste score er under 0,82, viser slowGPT "No good match - ask a TA" i stedet for at gætte.

Scorerne ligger tæt på hinanden: selv tekst, der ikke har noget med spørgsmålet at gøre, får ca. 0,80, og et godt match får ca. 0,84-0,90. Så 0,80 er ikke et godt match.

Hvis du vælger Admin, Lectures, Concepts eller Readings, bliver kun tekststykker fra den del af kurset sammenlignet.

### Hvad er en embedding?

En embedding er en liste med tal, der står for betydningen af et stykke tekst. slowGPT bruger 384 tal til hvert tekststykke.

Du kan tænke på tallene som koordinater på et kort. Tekster, der betyder noget lignende, lander tæt på hinanden, også selvom de bruger forskellige ord. "How do I read a CSV file?" lander tæt på et slide om `csv.reader` og langt fra eksamensreglerne. Når du søger, sætter slowGPT dit spørgsmål på det samme kort og viser de tekststykker, der ligger tættest på.

### Er det en LLM?

Delvist. Embedding-modellen er en *sprogmodel*, og den er bygget med den samme teknologi som ChatGPT og Claude: et neuralt netværk, der kaldes en transformer, og som er trænet på en meget stor mængde tekst. Gennem den træning har den lært, at "deadline" og "due date" betyder næsten det samme, både på engelsk og dansk.

Der er to vigtige forskelle:

- **Den læser, men den skriver ikke.** En chatbot-LLM forudsiger det næste ord, igen og igen, for at lave et svar. Embedding-modellen læser kun din tekst og giver de 384 tal tilbage. Den kan ikke lave en sætning, så den kan ikke finde på et svar.
- **Den er lille.** Den har ca. 118 millioner parametre. Chatbot-LLM'er har mange milliarder. Derfor kan den køre i din browser, og derfor behøver dit spørgsmål aldrig at forlade din computer.

slowGPT bruger altså den halvdel af teknologien bag chatbots, der "forstår", uden den halvdel, der "skriver". Alt det, du læser i resultaterne, er skrevet af dine undervisere.

## Fordele

- **Find ud af, hvor et begreb blev forklaret.** Du får det slide eller konceptmodul, hvor det står, og hvilken uge det hører til.
- **Slå fakta om kurset op.** Kursusplanen viser, hvad hver uge handler om, og Absalon-siderne forklarer eksamensformen og kravene, hvor og hvornår vi mødes, hvordan du installerer Python, og reglerne for brug af AI.
- **Se kilden hver gang.** Alle resultater har et link til hele siden, så du kan læse sammenhængen.
- **Privat.** Søgningen kører i din browser. Dine spørgsmål bliver ikke sendt nogen steder hen, og intet af det, du skriver, bliver gemt eller set af undervisere eller TA'er.
- **Gratis og altid tilgængeligt.**
- **Langsomt med vilje.** Det sender dig hen til materialet i stedet for at give dig et færdigt svar. Du lærer at programmere ved selv at læse og prøve ting af.

## Risici og begrænsninger

- **Resultaterne kan være forkerte eller forældede.** Det øverste resultat er ikke altid det bedste, så kig på flere kort.
- **Det kender kun det, der står i kursusfilerne.** Det kender ikke ændringer, der bliver meldt ud på Absalon eller til undervisningen.
- **Noget er ikke med:** navne på TA'er, de fleste afleveringsfrister, opgaveteksterne til afleveringerne, eksamensopgaver, løsninger til afleveringer og svar på MCQ'er.
- **Det matcher betydning, ikke fakta.** Det søger efter betydning og ikke efter præcise ord, så det kan finde "due date", når du spørger om en "deadline". Det kan også vise et tekststykke, der kun lyder som dit spørgsmål.
- **Det kan ikke tjekke din kode** eller fortælle dig, om din løsning er rigtig.
- **Et godt match er ikke det samme som at forstå stoffet.** Læs kilden, og kør koden selv.
- **Intet værktøj erstatter øvelse.** Hvis du bruger et værktøj til at slippe for at kæmpe med en opgave, lærer du langsommere.

## Tommelfingerregler

- De officielle kursussider (Absalon) og beskeder fra underviserne gælder altid først.
- Åbn altid kildelinket, før du handler på et resultat.
- Dobbelttjek spørgsmål om frister, bedømmelse og eksamen med en TA eller på kursussiden.
- Sidder du fast i mere end ca. 20 minutter? Spørg en TA, eller brug øvelsestimerne.

## Feedback

Fik du et dårligt eller forvirrende resultat? Send os dit spørgsmål, og fortæl, hvad du forventede at finde: <ds@di.ku.dk>.
