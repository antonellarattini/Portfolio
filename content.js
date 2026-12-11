/*
  CONTENUTI DEL PORTFOLIO (testi in inglese)
  ------------------------------------------------------------
  Questo è l'unico file da modificare per aggiornare i testi.
  - Per aggiungere un progetto: copia un blocco { ... } dentro "projects",
    cambia id (solo lettere minuscole e trattini), testi e immagini.
  - L'ordine dei progetti nel sito è l'ordine in cui compaiono qui.
  - "cover" è l'immagine della copertina (cartella img/covers).
    "focus" sposta l'inquadratura della copertina: "50% 50%" = centro.
  - "pages" sono le tavole del PDF (cartella img/pages, p-01.jpg ... p-51.jpg).
    Per sostituirle basta mettere nuove immagini e aggiornare i nomi.
  - "sections" sono i blocchi di testo tra le tavole. "before" indica la tavola
    davanti a cui compare il blocco. Campi: label, title, text, e facoltativi
    quote + source per una citazione. Cancella un blocco per toglierlo.
  - "photo" è la foto in bianco e nero (effetto pellicola) in homepage; la
    versione a colori ha "-c" nel nome (es. actl-c.jpg) e appare al passaggio.
  - "words" sono le parole a cui la foto si collega in homepage: le parole
    in comune fra più progetti creano i collegamenti della rete.
  - "journey" è la fascia scura con la linea ondulata: domanda e due estremi.
    Le tappe sulla linea sono le "label" dei blocchi in "sections".
*/
window.PORTFOLIO = {
  name: "Antonella Rattini",
  role: "Product & Service Designer",
  // pagina CV: frase grande in alto e testo in grigio sotto
  cvLead: "I work at the intersection of design, management, arts and music. I love exploring ever-different ways and methods to storytell ideas to clients, using different languages to evoke emotions.",
  cvBio: "", // vuoto: in About me solo il testo del portfolio PDF (cvLead)
  statement:
    "Product designer with a background in communication, UI and UX. I turn industrial complexity and needs into impactful visual storytelling, from the first sketch to the final pitch.",
  based: "Milan · Trento",
  studies: "MSc Product-Service System Design, Politecnico di Milano",
  bio: "I’m pursuing the MSc in Product-Service System Design at Politecnico di Milano. I work at the intersection of design, analytical thinking, arts and music, and I love telling ideas through words, art and music, with a diplomatic spirit. My goal is to apply my experience in product management and innovation. Outside design: choir singing and twisty puzzles.",
  // Contatti: compaiono nella pagina Contact. Incolla qui il link completo di LinkedIn.
  email: "antonella.rattini@gmail.com",
  phone: "+39 331 2021 648",
  instagram: "",
  linkedin: "https://www.linkedin.com/in/antonella-rattini/",
  year: "2026",
  showAbout: false, // metti true quando la pagina "Design philosophy" (About) è pronta

  values: [
    { t: "Manifold", d: "Showing the object through many facets: developing it across a multitude of imaginaries and systems." },
    { t: "Intimate", d: "Giving form to an inner, intimate and emotional need; empathising with form, recognising ourselves in human-scale geometries and shapes." },
    { t: "Sacred", d: "Evoking sacredness and solemnity through narrative, drawing on gestures and scenes of ritual, creating a totemic object with symbolic forms." },
    { t: "Alive", d: "Awakening inert matter with a disruptive spirit, through a dynamic, changing form that responds to interaction and is told emotionally." }
  ],

  // HOMEPAGE: costellazione di foto e parole.
  // Posizioni: x = % della larghezza, y e w in "vw" (percentuale della larghezza dello schermo).
  // Le parole si collegano alle foto dei progetti che le citano in "words".
  home: {
    // apertura del sito: la frase che si scrive sopra lo schizzo
    hero: {
      // righe della citazione: [testo, rientro da sinistra in %]. Il rientro crea l'effetto "sparpagliato".
      // le parole tra [parentesi quadre] si scrivono con l'effetto matrix
      lines: [
        ["Ogni vita è un’[enciclopedia],", 4],
        ["una [biblioteca],", 46],
        ["un [inventario] d’oggetti,", 14],
        ["un [campionario] di stili,", 48],
        ["dove tutto può essere continuamente", 2],
        ["rimescolato e riordinato", 30],
        ["in tutti i modi possibili.", 50]
      ],
      cite: "Italo Calvino, Lezioni americane"
    },
    // frase di presentazione fra i progetti (accanto a Luno), con il link "About me" verso la pagina CV
    // introPos: [x in %, y in vw, larghezza in vw]
    introPos: [4, 41, 29],
    intro: "I work at the intersection of design, management, arts and music. I love exploring ever-different ways and methods to storytell ideas to clients, using different languages to evoke emotions.",
    // Posizione delle foto: [x in %, y in vw, larghezza in vw]
    photos: {
      "the-daily-crash": [4, 4, 39],
      "luno": [62.5, 68, 34.5],
      "a-city-that-listens": [59, 10.9, 37.7],
      "stringhetto": [46, 124, 24],
      "cisitalia-era": [36, 42, 32],
      "meridiana": [73, 114, 23.9],
      "ferrari": [5, 78, 26]
    },
    // home: posizioni delle foto fluttuanti [x in %, y in vw, larghezza in vw]; la larghezza segue l'importanza del progetto
    float: {
      "the-daily-crash": [3, 4, 39],
      "a-city-that-listens": [55, 12, 37.7],
      "luno": [14, 38, 34.5],
      "cisitalia-era": [58, 44, 32],
      "ferrari": [6, 62, 26],
      "meridiana": [44, 70, 23.9],
      "stringhetto": [58, 88, 24]
    },
    // Gallery: seconda foto di ogni progetto [immagine, x in %, y in vw, larghezza in vw] (già alla scala della Gallery)
    photos2: {
      "the-daily-crash": ["img/shots/dc-look1.jpg", 68.75, 72.9, 9.7],
      "a-city-that-listens": ["img/sky/actl-team.jpg", 2.8, 29.2, 11.8],
      "cisitalia-era": ["img/cis/cis-interior.jpg", 80.6, 20.8, 12.8],
      "luno": ["img/proto/luno-proto-06.jpg", 4.2, 67.7, 8.3],
      "ferrari": ["img/fer/fer-stone.jpg", 39.6, 4.2, 13.2],
      "meridiana": ["img/film/mer.jpg", 27.8, 45.8, 11.8],
      "stringhetto": ["img/bts/strg-bars.jpg", 58.3, 41.7, 11.1]
    },
    // Gallery: loghi con una pagina, piccoli [x in %, y in vw, larghezza in vw]
    galLogos: {
      "lumen": [17.4, 70.1, 7],
      "raffaello-arreda": [2.5, 3, 8]
    },
    // Le quattro categorie (in grande)
    themes: ["molteplicità", "intimità", "sacralità", "vitalità"],
    // posizione delle categorie: [x in %, y in vw]
    themePos: { "molteplicità": [30, 70], "intimità": [44, 90], "sacralità": [6, 114], "vitalità": [30, 134] },
    // In homepage compaiono solo le 4 parole principali e le parole che hanno almeno DUE progetti in comune
    // (le trovi in "words" di ogni progetto). Questa è la tua lista completa, come dizionario da cui pescare:
    // metti showAllWords: true per farle fluttuare tutte.
    showAllWords: false,
    extraWords: ["sacro", "simbolo", "segreto", "silenzio", "silente", "divino", "esoterico", "antico", "primitivo", "primordiale", "infinito", "imprescindibile", "genesi", "irrequieto", "quiete", "mistero", "corpo", "intimo", "anima", "tempo", "solenne", "unità", "dialogo", "ancestrale", "misura", "eterno", "labile", "grandezza", "diagramma", "geometria", "algebra", "cristallo", "incastro", "forma", "deforma", "rompicapo", "enigma", "chiave", "spazio", "fervore", "bene", "legge", "etere", "abisso", "vivo", "ombra", "luce", "muto", "mutevolezza", "formula", "evoluzione", "ricerca", "tempio", "interiore", "edificare", "sintassi", "struttura", "architettura", "rito", "rituale", "edificante", "catarsi", "essenza", "sostanza", "immobile", "confine", "molteplice", "frammento"],
    // Le quattro parole chiave: cliccandole si apre la loro pagina.
    // "def" è la tua definizione (dal portfolio stampato), "excerpts" gli estratti di letteratura:
    // aggiungi { t: "testo", a: "Autore, Opera" } dentro excerpts.
    themePages: {
      "molteplicità": {
        slug: "molteplicita",
        def: "Mostrare l’oggetto sotto più sfaccettature: sviluppare l’oggetto in una moltitudine di immaginari e sistemi.",
        excerpts: [
          { t: "La pensée archipélique est une pensée du tremblement […] elle éclate sur tous les horizons, dans tous les sens.", a: "Édouard Glissant, Traité du Tout-Monde" },
          { t: "La lista può essere presente anche in opere non verbali: anche opere figurative o persino musicali possono essere tali da suggerire una continuazione del quadro o del brano.", a: "Umberto Eco, La vertigine della lista" },
          { t: "Una collezione, un tesoro, un museo possono essere considerati una specie di lista materiale che ha la possibilità di incrementarsi indefinitamente.", a: "Umberto Eco, La vertigine della lista" },
          { t: "Ogni vita è un’enciclopedia, una biblioteca, un inventario d’oggetti, un campionario di stili, dove tutto può essere continuamente rimescolato e riordinato in tutti i modi possibili.", a: "Italo Calvino, Lezioni americane" }
        ]
      },
      "intimità": {
        slug: "intimita",
        def: "Dare forma ad un bisogno interiore, intimo ed emozionale, entrare in empatia con la forma, riconoscersi in geometrie e forme umane, a misura d’uomo.",
        excerpts: [
          { t: "Per Alchimia il progetto è delicato, non si impone, ma affianca e accompagna dolcemente l’andamento della vita e della morte delle persone cui quel progetto piace.", a: "Alessandro Mendini" }
        ]
      },
      "sacralità": {
        slug: "sacralita",
        def: "Evocare la sacralità e la solennità con la narrazione, rifarsi a gesti e scenari di ritualità, creare un oggetto totemico con forme simboliche.",
        excerpts: [
          { t: "La “bellezza” dell’oggetto consiste nell’amore e nella magia con cui esso viene proposto, nell’anima che esso contiene.", a: "Alessandro Mendini" }
        ]
      },
      "vitalità": {
        slug: "vitalita",
        def: "Risvegliare una materia inerte, con uno spirito dirompente, con una forma dinamica, mutevole, che cambia con l’interazione, narrata in modo emozionale.",
        excerpts: []
      }
    }
  },

  projects: [
    {
      id: "the-daily-crash",
      brief: ["“The Daily Crash”: an upcycled collection and live performance for MFW 2026, reinterpreting the brand’s statement, Crash Tests.", "Airbags, seat belts and floor mats are made to protect, yet at the end of production they become scrap.", "Fifteen students, with VerySeri Studio, turned them into five looks, each with its own performance. I designed the performance and two of the looks.", "Volvo brings circularity to the runway, the audience lives a five-station performance. Featured in Vogue, Elle Decor and Esquire."],
      poem: "We “crash” through ruptures in our plans, pressures and moments of instability that we go through every day, always reinventing the way we put ourselves back together.",
      client: "Volvo Studio Milano, Volvo Cars’ Milan space for bistrot and live events",
      mine: "I contributed designing the performance and two out of five looks, supporting production up to the show.",
      title: "The Daily Crash",
      kind: "Contest", // categoria: compare nella schedina, nei dettagli e nel CV
      type: "Upcycled capsule collection for Milan Fashion Week 2026",
      pdfFacts: true, // dettagli come nel portfolio PDF: niente categoria e ruolo in tabella
      featuredOn: "Vogue Italia, Elle Decor Italia",
      partner: "Volvo Studio Milano × Collettivo AAA × VerySeri",
      context: "Politecnico di Milano × Collettivo AAA · Milan Fashion Week 2026",
      teachers: "",
      team: "15 students",
      year: "2026",
      cv: "Volvo Studio Milano × Collettivo AAA × VerySeri. Upcycled capsule collection and live performance for MFW 2026: one of 15 students, performance and two of five looks", // riga nel CV (sezione Projects); se manca usa partner e tipo
      award: { // compare in "Projects & Awards" nella pagina About me (solo i progetti con "award")
        partner: "Volvo Studio Milano", title: "Capsule collection “The Daily Crash” for MFW 2026", when: "Feb – Sep 2026", place: "Milan",
        text: "Volvo Studio × Collettivo AAA × VerySeri. One of 15 students selected to deliver an upcycled fashion capsule collection with industry partners; art direction and production."
      },
      software: ["photoshop", "illustrator", "indesign"], // icone in img/software (nomi come nella lista "software" in alto)
      roles: ["Performance design", "Two of five looks", "Support to production"],
      note: "Presented at Volvo Studio Milano during Milan Fashion Week, September 2026",
      intro: "What happens when you take a car apart to fill the living shapes of the body? An upcycled capsule collection and live performance made from Volvo Cars’ industrial scraps, presented during Milan Fashion Week 2026.",
      text: [
        "The Daily Crash reads the “crash” not as a physical impact, but as the everyday ruptures, pressures and moments of instability we go through, and the way we put ourselves back together.",
        "Airbags, seat belts, floor mats and technical components recovered from Volvo Cars became garments, volumes and protective structures. At Volvo Studio Milano the collection came to life as a performance across five stations, from impact to suspension, from instability to regained protection, back to everyday life, with performers, light and sound."
      ],
      cover: "img/covers/daily-crash.jpg", focus: "50% 50%",
      coverCredit: "", // il credito è uno solo, in testa alla galleria dello show
      pageCover: "img/bts/dc-night-crash.jpg", // nella pagina la foto intera, non il ritaglio quadrato della home
      featured: "Vogue Italia · Elle Decor · Esquire", // riga piccola sotto la foto nella home
      photo: "img/film/dc.jpg",
      role: {
        label: "My role", title: "Two looks, from concept to the runway",
        text: [
          "With a team of 15 students from Politecnico di Milano, we conceived the whole project together: the story, the five stations and the collection.",
          "We imagined a crash through five moments, turned into five looks each with their own performance: I designed the performance and two of the looks, and supported production up to the show."
        ]
      },
      lead: { // foto grande subito dopo il titolo, con una breve descrizione
        full: true, // foto a tutta larghezza
        src: "img/bts/dc-night-car.jpg",
        label: "The project", title: "When a car becomes a garment",
        text: "15 students, one car taken apart, six months of work. The Daily Crash turns Volvo’s industrial scraps into a capsule collection about the small crashes of everyday life."
      },
      shots: [], // niente doppioni: la foto col cappello resta solo come copertina
      galleryHead: "The show",
      btsCredit: "Courtesy of Volvo Studio",
      headBelow: true, // la riga "The show · Courtesy" va sotto al titolo "Five stations, one performance"
      bts: [ // galleria del progetto: masonry: true = griglia a colonne per foto verticali e orizzontali
        {
          label: "Milan Fashion Week · September 2026", title: "Five stations, one performance", masonry: true,
          text: "During Milan Fashion Week the collection came to life as an immersive performance: performers, light and sound across five stations, from impact to suspension, from instability to regained protection.",
          items: [
            { src: "img/shots/dc-look2.jpg" },
            { src: "img/bts/dc-night-names.jpg" },
            { src: "img/bts/dc-night-eth-walk.jpg" },
            { src: "img/bts/dc-night-applause.jpg" },
            { src: "img/bts/dc-night-eth-perf.jpg" },
            { src: "img/bts/dc-night-team.jpg" }
          ]
        }
      ],
      galleryLink: { label: "Full photo gallery on Volvo Cars media", url: "https://www.volvocars.com/it/media/media-kits/59a2dd22d02b4a6994d3b4ce009ddfab/" },
      method: { // dopo la sezione Press: introduzione al metodo, poi le 4 tappe (sections) della linea a onda
        head: "Behind the looks",
        label: "Workshop · From March 2026", title: "Six months at Volvo Studio",
        text: "Volvo Studio Milano became an open classroom: lessons, reviews and talks with professionals from design, fashion and culture, guided by VerySeri Studio. This is how my two looks took shape, step by step.",
        items: [] // la foto del workshop sta, più piccola, accanto alla moodboard (tappa 01)
      },
      press: [ // carosello: shot = immagine dell'articolo (facoltativa)
        { name: "Vogue Italia", date: "13 Oct 2026", title: "Con The Daily Crash, l’ultimo progetto di Volvo Car Italia, le auto sono sempre più di moda (sostenibile)", url: "https://www.vogue.it/article/the-daily-crash-volvo-studio-milano-fashion-design-sostenibile", shot: "img/press/vogue.jpg" },
        { name: "Elle Decor Italia", date: "23 Sep 2026", title: "Airbag, cinture di sicurezza e paraurti: quando la moda nasce dall’automotive", url: "https://www.elledecor.com/it/lifestyle/a73846802/the-daily-crash-progetto-volvo-studio-milano/", shot: "img/press/elledecor.jpg" },
        { name: "Esquire Italia", date: "29 Sep 2026", title: "Volvo Studio conquista la Milano Fashion Week con il progetto The Daily Crash", url: "https://www.esquire.com/it/stile/moda-uomo/a73937827/volvo-the-daily-crash-moda-politecnico-materiali-auto-ex60/", shot: "img/press/esquire.jpg" }, // link provvisorio: incolla qui il link diretto all'articolo
        { name: "Auto&Design", date: "28 Sep 2026", title: "“The Daily Crash”, la moda va in scena al Volvo Studio", url: "https://www.google.com/search?q=autodesignmagazine%20%22The%20Daily%20Crash%22%20la%20moda%20va%20in%20scena%20al%20Volvo", host: "autodesignmagazine.com" }, // link provvisorio
        { name: "FashionUnited", date: "19 Aug 2026", title: "Politecnico di Milano students create upcycled Volvo capsule collection", url: "https://fashionunited.com/education/news/politecnico-di-milano-students-create-upcycled-volvo-capsule-collection/2026081974140" },
        { name: "Club Milano", date: "22 Sep 2026", title: "The Daily Crash, l’impatto che crea forme inaspettate", url: "https://www.google.com/search?q=clubmilano%20%22The%20Daily%20Crush%22%20impatto%20che%20crea%20forme%20inaspettate", host: "clubmilano.net" }, // link provvisorio
        { name: "Mediakey", date: "Sep 2026", title: "Quando i materiali cambiano forma e significato: The Daily Crash prende vita al Volvo Studio Milano", url: "https://mediakey.it/news/quando-i-materiali-cambiano-forma-e-significato-the-daily-crash-prende-vita-al-volvo-studio-milano/" },
        { name: "Volvo Cars Italia", official: true, date: "Media kit", title: "The Daily Crash: the official photo gallery", url: "https://www.volvocars.com/it/media/media-kits/59a2dd22d02b4a6994d3b4ce009ddfab/" }
      ],
      words: ["molteplicità", "vitalità", "frammento", "evoluzione"],
      journey: { question: "How did it come together?", from: "Brainstorming", to: "Runway" },
      sections: [ // le tappe della parte "Behind the looks", come nel portfolio PDF
        {
          label: "Concept", title: "What is a “Daily Crash”?",
          text: "Each of us collected words, fragments, sounds and crashed them together to narrate what a Daily Crash means for us, considering the brand’s perspective and values.",
          quote: "Per Volvo questo crash non è un incidente, ma il metodo intenzionale con cui creare un luogo sicuro. Nella performance i capi vengono plasmati, compressi, modificati, in modo presumibilmente errato. Evidenziando il gesto creativo e dirompente invitano a sperimentare e osare, cercando e perseguendo l’apparente errore come generatore di nuovi sentieri.",
          strip: true,
          items: [{ src: "img/proj/dc-concept-board.jpg", ar: 0.782 }, { src: "img/proj/dc-concept-music.jpg", ar: 0.634 }]
        },
        {
          label: "Method", title: "Hands-on the materials from day one",
          text: "Fifteen of us worked as one studio, guided by VerySeri and Collettivo AAA, with a real brief and a real client. We got hands-on with the car scraps from day one. It was a new, experimental approach that worked very effectively at helping us understand constraints and potentials of the materials.",
          masonry: true,
          items: [{ src: "img/proj/dc-method-1.jpg" }, { src: "img/proj/dc-method-3.jpg" }, { src: "img/proj/dc-method-2.jpg" }, { src: "img/proj/dc-method-4.jpg" }, { src: "img/proj/dc-method-5.jpg" }, { src: "img/proj/dc-method-6.jpg" }]
        },
        {
          label: "Stakeholders", title: "Our actors",
          text: "Volvo Studio Milano gave the materials and the venue, Collettivo AAA the brief and the coordination, VerySeri Studio the technical production; fifteen students from Politecnico di Milano designed the story, the five stations and the looks.",
          items: [{ src: "img/proj/dc-actors.jpg" }]
        },
        {
          label: "Look #1", title: "Crash",
          text: "We imagined a crash through five moments, turned into five looks each with their own performance. I worked on two looks: first, the Crash look, showcasing the moment of the impact.",
          items: [
            { src: "img/proj/dc-look1-sketches.jpg", wide: true },
            { src: "img/proj/dc-look1-photo.jpg" },
            { src: "img/proj/dc-look1-movie.jpg" },
            { src: "img/proj/dc-look1-perf.jpg", wide: true },
            { src: "img/process/dc-crash-explore.jpg", wide: true }
          ]
        },
        {
          label: "Look #2", title: "Etereo",
          text: "The moment where the realisation hits. A place where you can travel with your head in the clouds, as a suspended horizon, shielded from noise and fear.",
          items: [
            { src: "img/proj/dc-look2-aqua.jpg", wide: true },
            { src: "img/proj/dc-look2-collage1.jpg" },
            { src: "img/proj/dc-look2-collage2.jpg" },
            { src: "img/proj/dc-look2-perf.jpg" },
            { src: "img/proj/dc-look2-walk.jpg" },
            { src: "img/process/dc-eth-1.jpg" },
            { src: "img/process/dc-eth-2.jpg" },
            { src: "img/process/dc-eth-3.jpg", wide: true }
          ]
        },
        {
          label: "Realisation", title: "From the lab to the runway",
          text: "Reviews with VerySeri Studio turned the sketches into real garments. With the whole team I supported production, up to the night of the show.",
          items: [
            { src: "img/bts/dc-lab-2.jpg" }
          ]
        }
      ],
      pages: []
    },
    {
      id: "a-city-that-listens",
      brief: ["“Rethinking surfaces”: turning a digital surface from a tool for passive consultation into a space for activity.", "In waiting places people don’t talk to each other, and screens are only there to look up information.", "A conversation pit of screens: up to five people each add a word and AI weaves them into a story. The ascolto app carries it on.", "People waiting create something with strangers, Ventana gains a community. Finalist team, featured on Sky Arte."],
      poem: "In waiting places people don’t talk to each other, and screens are only there to look up information. We imagined a city that reflects every voice, every story and every neighborhood.",
      client: "Ventana by Megapixel, screens and digital surfaces for public spaces",
      mine: "Research, concept, sketches, storytelling and presentation, in a team of five.",
      title: "A City That Listens",
      kind: "Contest", // categoria: compare nella schedina e nei dettagli
      type: "Immersive installation",
      partner: "Ventana by Megapixel × SkyArte",
      context: "Politecnico di Milano, Passion in Action “Designing future ambient interactions”",
      teachers: "Emmanuele Villani, Venanzio Arquilla",
      team: "Donato Carabellese, Lorenzo Crivelli, Davide Gentilini, Antonella Rattini, Lavinia Tempesta",
      year: "2025",
      cv: "Ventana by Megapixel × SkyArte. “Rethinking Surfaces”, finalist team, featured on Sky Arte (“Viaggi Di.Segno”)", // riga nel CV (sezione Projects); se manca usa partner e tipo
      award: {
        title: "“Rethinking Surfaces”, finalist team", when: "Oct 2025", place: "Milan · Politecnico di Milano “Passion in Action”",
        text: "Ventana by Megapixel × SkyArte. Finalist project in a design contest documented on Sky Arte (“Viaggi Di.Segno”, November 2025), rethinking the brand’s product with a deeply innovative, improved user experience."
      },
      software: ["figma", "procreate", "photoshop", "after-effects", "indesign"], // icone in img/software (nomi come nella lista "software" in alto)
      roles: ["Research", "Concept", "Sketches", "Storytelling", "Presentation"],
      note: "Finalist team, featured on Sky Arte",
      intro: "Turning a digital surface from a tool for passive consultation into a space for activity, dialogue and human connection.",
      text: [
        "The first cave painting dates back 64,000 years. Storytelling is one of humanity’s oldest and most universal rituals. That is why we positioned Ventana’s technology as the latest step in the evolution of narrative media: from stone, to pixels, to living surfaces.",
        "We imagined a city that listens: the installation turns waiting time in public spaces such as gates and halls into a moment of shared creation, with AI supporting moments of dialogue."
      ],
      cover: "img/covers/actl.jpg", focus: "50% 50%",
      hero: "img/sky/actl-sky-01.jpg", // dopo lo schizzo rupestre e i dettagli: la parete "Every story matters" (foto Sky Arte)
      flowBg: "img/covers/actl-rupestre-txt.jpg", // sfondo della striscia "Process" (le pitture rupestri)
      photo: "img/film/actl-sky.jpg", // anteprima in home e in Gallery: la parete "Every story matters" (foto Sky Arte)
      words: ["molteplicità", "intimità", "rituale", "tempo", "ancestrale", "dialogo", "spazio", "evoluzione"],
      journey: { question: "How does a city listen?", from: "Stone", to: "Living surfaces" },
      top: { credit: "Courtesy of Sky Arte, from the series “Viaggi Di.Segno”", items: ["img/sky/actl-sky-02.jpg", "img/sky/actl-sky-08.jpg", "img/sky/actl-sky-04.jpg", "img/sky/actl-sky-07.jpg"] }, // in cima: quattro foto dell'installazione
      noDuo: true, firstPage: true, // "Rethinking rituals" come prima informazione, prima delle foto Sky Arte
      // niente copertina + tavola in alto: solo pitture rupestri, testi, frame, storyboard, prototipo e Sky Arte
      sections: [
        { before: "g:actl-sketch+actl-vortex", label: "Concept", title: "Rethinking rituals: storytelling as it happened 64,000 years ago",
          text: "We started from conversations as they happened all the way back to the beginning of humanity. Ventana’s screens can be imagined as its newest medium: from stone, to pixels, to living surfaces. The installation imagines a strongly symbolic structure: the screens sit around the visitors, below ground level, like a modern hearth and conversation pit, showcasing the topic of their interest." },
        { before: "g:actl-map", label: "UX", title: "From a GenAI prompt to a conversation prompt",
          text: "AI becomes a tool for lasting and genuine human connections. Scan the QR code, write a prompt, then wait for the magic to happen. Up to five people who scan together join the same narrative group: each one adds a word, and the AI weaves them into a story, with video and narration, projected on the screens." },
        { before: "proto:ascolto@archive", label: "UI", title: "Fostering a community around shared experiences",
          text: "After the experience, the app becomes a community hub, even away from the stand: an archive of every story created in the city, live statistics on the most used words, a vote for the story of the week and a showcase of Ventana’s products. Navigable prototype made with Figma × Claude." },
        { before: "g:actl-funnel", label: "KPI funnel", title: "Measuring impact",
          text: "What would make our project sustainable? We showed our numbers to founder Jeremy Hochman while pitching our idea: from the people who pass by to those who stop, scan, create, watch together and come back in the app. €2.14 AI cost per story, 40 stories per day per installation, 2 leads per day from the showcase." }
      ],
      pages: ["g:actl-sketch+actl-vortex", "g:actl-pit", "g:actl-map", "row:sk:actl-storyboard|proto:ascolto@scan", "proto:ascolto@archive", "g:actl-funnel", "docs"], // "g:" = foto e grafiche in img/proj,
      docs: { // fotogrammi della puntata Sky Arte
        label: "Final event", title: "Sky Arte “Viaggi Di.Segno”", cols: 2,
        text: "As a finalist team we pitched our project to Ventana founder Jeremy Hochman in November 2025. The final event was showcased on episode 6 of Sky Arte series “Viaggi Di.Segno”.",
        files: [{ label: "Ventana, ventanadesign.com", url: "https://ventanadesign.com/" }],
        strip: true, st1: true,
        items: [
          { src: "img/sky/actl-sky-10.jpg", ar: 2.17, cap: "Courtesy of Sky Arte" },
          { src: "img/sky/actl-team.jpg", ar: 1.14, cap: "Courtesy of Megapixel" }
        ],
        posts: [ // post LinkedIn: incorporati sul sito online, scheda con link nell'anteprima e nel PDF
          { urn: "urn:li:ugcPost:7402175996508114945", h: 627, title: "A City That Listens on LinkedIn" },
          { urn: "urn:li:ugcPost:7402172801111240704", h: 895, title: "A City That Listens on LinkedIn" }
        ]
      }
    },
    {
      id: "luno",
      brief: ["Designing a ceramic collection.", "Hospitality stops at the restroom: 130 survey answers point to missing surfaces and no continuity with the dining room.", "A human-looking collection with space to set things down. My Luno mirror has a dimmable light and USB-C charging.", "For guests a moment of self-care, for Alice Ceramica, ceramics enter hospitality. The mirror reached a prototype."],
      poem: "“Ceramica che accoglie”: feeling cosy and welcomed in public restrooms.",
      client: "Alice Ceramica, Italian maker of ceramic sanitaryware",
      mine: "Collection, in pairs: research, concept, sketches, prototyping. Luno mirror, solo: concept, 3D modelling, technical drawings, prototyping.",
      title: "Luno",
      kind: "Thesis project", // categoria: compare nella schedina e nei dettagli
      type: "Ceramic collection, Sanitary and Mirror",
      partner: "Alice Ceramica",
      context: "Politecnico di Milano, Final Synthesis Studio / Executive Product Development",
      teachers: "Patrizia Bolzan, Andrea Fiorati, Francesco Lucchese, Marcello Pirovano, Simone Fanciullacci",
      team: "Collection with Davide Gentilini, mirror individual",
      year: "2025–2026",
      software: ["inventor", "autocad", "keyshot", "photoshop", "illustrator", "indesign"], // icone in img/software (nomi come nella lista "software" in alto)
      roles: ["Research", "Concept", "Sketches", "3D modelling", "Technical drawings", "Prototyping"],
      note: "",
      intro: "“Premium Casual Dining”, a manifesto of contemporary HORECA: a collection that reads contemporary hospitality as one experience, from the dining room to the restroom.",
      text: [
        "From the Premium Casual Dining scenario comes a collection that interprets the spirit of contemporary hospitality, both functionally and emotionally: turning a trip to the restroom into a moment of self-care.",
        "The Luno mirror has a human, projecting, totemic gaze: interlocking mirror and diffuser, a dimmable touch sensor, USB-C charging. Developed up to a high-fidelity prototype."
      ],
      cover: "img/covers/luno.jpg", focus: "50% 50%",
      photo: "img/film/luno.jpg",
      words: ["molteplicità", "intimità", "sacralità", "vitalità", "rituale", "corpo", "luce", "interiore", "simbolo", "incastro"],
      journey: { question: "How did it take shape?", from: "Ritual of care", to: "Prototype" },
      sections: [
        { before: "g:luno-research", label: "Field research", title: "What guests want",
          text: "Interviews, a survey of 130 people aged 25–50 from North and central Italy, and field observation at Château Dufan, Milan. 80% struggle when there are no hooks or surfaces to set things down, 67% look for formal continuity between the venue and its restroom: versatile spaces with a social appeal and a family feeling.",
          quote: "The dining room sets expectations for the restroom too, and the restroom usually makes me uneasy. I’d like to feel pampered, like at home.", source: "Chiara, 34" },
        { before: "g:luno-vision", label: "Vision", title: "“Ceramica che accoglie”",
          text: "Turning informal luxury into a soft, human and bold line with a contemporary cut. The confident look of Premium Casual meets the warmth of home, with pieces that welcome personal belongings and invite you to take care of yourself." },
        { before: "g:luno-sketches", label: "Sketches", title: "Looking for a gaze",
          text: "Freehand sketches reveal the character of the collection: forms that seem to look, lean and welcome." },
        { before: "g:luno-collection", label: "Collection", title: "One family of pieces",
          text: "WC, bidet, stool, two washbasins, a freestanding basin, two mirrors and a cachepot, from the dining room to the restroom." },
        { before: "g:luno-inuse", label: "Luno mirror", title: "Double inclination",
          text: "Adding movement and dynamics to ceramic." },
        { before: "g:luno-func-1+luno-func-2", label: "Functions", title: "Magnetic, dimmable, cable-free",
          text: "A glass with a mirrored area and a diffuser that lifts off easily, to reach the electronics. A dimmable touch sensor hidden in the rim, with a ring that lights up, echoes the shapes of the collection. A USB-C port recharges the battery, so the mirror works without a cable, and two rubber feet keep it steady on the countertop." },
        { before: "g:luno-engineering", label: "Engineering", title: "Everything inside the ceramic body",
          text: "A custom LED ring behind the diffuser, a touch sensor hidden in the flange, and a rechargeable battery with USB-C." },
        { before: "g:luno-prototype", label: "Engineering", title: "High-fidelity prototype",
          text: "I modeled, 3D printed and assembled a working prototype, opened up to show what sits inside: the LED ring, the touch sensor wiring and the battery holder." },
        { before: "g:luno-cost+luno-breakeven", label: "Cost structure", title: "352 mirrors to break even",
          text: "On a 500–1,000 piece hypothesis, each mirror has a variable cost of €43.26 against €27,000 of fixed costs. Sold to the trade at €120, it leaves a margin of €76.74: €27,000 ÷ (€120 − €43.26) = 352 mirrors to break even." }
      ],
      docs: [ // gallerie in fondo alla pagina (slide di sviluppo, tavole tecniche): immagini con lightbox + PDF scaricabili; cols = colonne
      {
        label: "Prototype", title: "Built by hand, wired by hand", strip: true, // una sola riga di foto, senza testi
        items: [
          { src: "img/proto/luno-proto-01.jpg", ar: 1.5 },
          { src: "img/proto/luno-proto-03.jpg", ar: 0.8 },
          { src: "img/proto/luno-proto-06.jpg", ar: 0.75 },
          { src: "img/proto/luno-proto-11.jpg", ar: 0.75 }
        ]
      },
      {
        label: "Technical drawings", title: "The assembly, and the catalogue",
        flip: { // a fianco del complessivo: le pagine del catalogo da sfogliare
          label: "Collection catalogue",
          pages: ["img/catalogue/luno-01.jpg", "img/catalogue/luno-02.jpg", "img/catalogue/luno-03.jpg", "img/catalogue/luno-04.jpg", "img/catalogue/luno-05.jpg", "img/catalogue/luno-06.jpg", "img/catalogue/luno-07.jpg", "img/catalogue/luno-08.jpg", "img/catalogue/luno-09.jpg", "img/catalogue/luno-10.jpg", "img/catalogue/luno-11.jpg", "img/catalogue/luno-12.jpg", "img/catalogue/luno-13.jpg", "img/catalogue/luno-14.jpg"]
        },
        items: [
          { src: "img/tech/luno-02.jpg", cap: "Assembly, views and sections" }
        ],
        files: [
          { label: "Sheets 01–03 · A2 PDF", url: "img/docs/luno-technical-drawings-A2.pdf" },
          { label: "Sheets 04–07 · A3 PDF", url: "img/docs/luno-technical-drawings-A3.pdf" },
          { label: "Collection catalogue · PDF", url: "img/docs/luno-catalogue.pdf" }
        ]
      }
      ],
      pages: ["img/proj/luno-scenario.jpg", "g:luno-research", "g:luno-chateau-1+luno-chateau-2", "g:luno-vision", "g:luno-sketches", "g:luno-collection", "g:luno-context-1+luno-context-2", "g:luno-inuse", "g:luno-func-1+luno-func-2", "g:luno-engineering", "g:luno-prototype", "g:luno-cost+luno-breakeven"]
    },
    {
      id: "cisitalia-era",
      brief: ["A one-off restomod of the Cisitalia 202 Coupé that celebrates its iconic legacy, for UHNW collectors.", "Almost half of UHNW individuals prefer experiences to luxury goods: a car alone is no longer enough.", "A restomod true to the 202’s lines, sold together with comfortable journey packages across Italy.", "Cisitalia makes its heritage contemporary, the client buys a journey as well as a car."],
      poem: "Shown at MoMA in 1951, the 202 was called “a sculpture in motion”. Era, the Greek goddess of regality, gives it its name: one eye on the brand’s glorious history, one on a new era, evoking the spirit of the Grand Tour and of the Italian Dolce Vita.",
      client: "Cisitalia, Turin historical automotive brand",
      mine: "Research, concept, storytelling, Procreate sketches, model painting, sound design and video editing.",
      sketchFirst: true, // lo schizzo delle auto si disegna per primo, in cima alla pagina
      title: "Cisitalia Era",
      kind: "Curricular project", // categoria: compare nella schedina e nei dettagli
      type: "One-off restomod concept",
      partner: "Cisitalia",
      context: "Politecnico di Milano, Industrial Product Design Studio, Sec. 2",
      teachers: "Nicola Crea, Marco Antonelli, Paolo Perelli",
      team: "Groups of 4",
      year: "2024–2025",
      software: ["procreate", "alias", "keyshot", "photoshop", "premiere", "audition", "indesign"], // icone in img/software (nomi come nella lista "software" in alto)
      roles: ["Research", "Concept", "Storytelling", "Procreate sketches", "Model painting", "Sound design & video editing"],
      note: "",
      intro: "A one-off restomod of the Cisitalia 202 Coupé that celebrates its legacy, evoking the spirit of the Grand Tour and of the Italian Dolce Vita.",
      text: [
        "The 202 Coupé gave birth to the “European Look”, with a long bonnet, short tail and refined elegance, becoming an icon in MoMA’s collection. The project reinterprets it as a contemporary symbol of travel as an experience: a grand tourer designed for exclusive Italian itineraries, celebrating their landscapes, rituals and cultural heritage.",
        "Sketches made in Procreate on iPad Pro; video teaser edited in Adobe Premiere Pro and Audition."
      ],
      cover: "img/covers/cisitalia.jpg", focus: "55% 55%",
      video: { yt: "fs1f8YD10rk", poster: "img/covers/cisitalia.jpg", credit: "My role: sound design, video editing." }, // video subito dopo gli schizzi (miniplayer)
      photo: "img/film/cis.jpg",
      words: ["molteplicità", "sacralità", "rituale", "tempo", "simbolo", "evoluzione"],
      journey: { question: "How did it come to life?", from: "Heritage", to: "Restomod" },
      sections: [
        { before: "g:cis-scenario", label: "Project scenario", title: "Gran Turismo all’Italiana",
          text: "Fast yet comfortable, the coupé is the road version of the 202 S MM, winner at the Mille Miglia, and started the “European Look”: long bonnet, short tail and refined elegance. The scenario bundles the purchase of the car with an experience designed around Italian landscapes, between jewel car and yacht car, a “salotto su ruote”.",
          quote: "The luxury industry has sought to adjust to these changing tastes by turning the purchase of […] a Lamborghini into a premium shopping journey.", source: "Knight Frank Wealth Report 2023" },
        { before: "g:cis-benchmark", label: "Research", title: "Trends in luxury travel",
          text: "Benchmarks of gran turismo cars and luxury mobility, with comfort as the measure. About half of UHNW individuals prefer experiences to luxury objects, 87% of consumers see Made in Italy as essential, and Italy is the most sought-after destination in luxury travel." },
        { before: "g:cis-benchmark", label: "Strategic benchmark", title: "Benchmarking",
          text: "Restomod builders sell a car, and luxury travel companies sell an experience. Imagining a relaunch of the brand, Era combines the two, offering a restored classic car together with comfortable journey packages to enjoy it." },
        { before: "g:cis-exterior-sketch", label: "Sketches", title: "Exterior",
          text: "Starting from the original silhouette, we generated new, dynamic lines. I drew high-fidelity sketches on Procreate." },
        { before: "g:cis-model", label: "Model", title: "Painting and photography",
          text: "3D-printed model, details painted by hand." }
      ],
      mood: { label: "Interior & moodboard", title: "Dolce Vita in motion",
        quote: "This beautiful car was an immediate success. A ruby red model kept Italy’s breath bated as the co-star of the romantic Love Story which accompanied Roberto Rossellini and Ingrid Bergman from one end of the peninsula to the other.", source: "Italian Cars (UK), December 1990",
        items: [{ src: "img/cis/cis-interior.jpg", wide: true, alt: "Interior sketch" }, ...[1, 2, 3, 4, 5, 6, 7, 8].map(n => ({ src: `img/cis/cis-mood-${n}.jpg`, alt: "Moodboard" }))] },
      pages: ["img/proj/cis-exterior.jpg", "g:cis-scenario", "g:cis-benchmark", "g:cis-exterior-sketch", "g:cis-model"]
    },
    {
      id: "ferrari",
      brief: ["A workshop with Ferrari: the gift box for a winter edition.", "Winter boxes fall into Christmas clichés and all look alike.", "The skyline of Monte Bondone’s Three Peaks, home of the Lunelli estate, drawn by hand. It stands alone or as a triptych.", "A collector’s piece that ties Metodo Classico to Trentino, presented at the company."],
      poem: "In the dark the magic happens: an explosion of bubbles, a heavenly vault of stars, a fall of snowflakes, still and silent, covering the mountains in a white mantle.",
      mine: "In the CRAM group I was art director and illustrator: I led the visual direction of the box and drew its illustration entirely by hand.",
      title: "Ferrari Packaging",
      kind: "Curricular project", // categoria: compare nella schedina e nei dettagli
      type: "Winter edition packaging",
      partner: "Ferrari",
      context: "Istituto Artigianelli, Trento, Workshop",
      teachers: "",
      team: "CRAM: Aurora Mattei, Antonella Rattini, Christian Massetti, Cristian Moisan",
      year: "2022",
      software: ["procreate", "illustrator", "photoshop", "indesign"], // icone in img/software (nomi come nella lista "software" in alto)
      roles: ["Art direction", "Illustration", "Research", "Concept", "Storytelling and presentation"],
      note: "",
      intro: "A gift box that seals the bond between the Trentino land and the magic of Metodo Classico fermentation.",
      text: [
        "The Lunelli family estate lies at the foot of Monte Bondone, the mountain that defines Trento. The skyline of its Three Peaks (Cima Cornetto, Doss d’Abramo, Cima Verde) became the identity of the packaging, which can stand alone or be composed as a triptych.",
        "The illustration was drawn entirely by hand on iPad Pro: Ferrari’s black and white palette, pushed to strong contrasts and enriched with gold or gloss finishes."
      ],
      role: { label: "The concept", title: "Cultivating excellence", text: [
        "Every bottle of Ferrari is a direct expression of the land where it takes root: Trentino. Each glass draws its uniqueness from mountain vineyards, in the best-suited areas.",
        "The Lunelli family estate lies right at the foot of Monte Bondone, the mountain of Trento and of winter life in the mountains. The skyline of its Three Peaks, Cima Cornetto, Doss d’Abramo and Cima Verde, unfolds across the box, which stands alone or forms a triptych."
      ] },
      shots: [],
      insideHead: "The project",
      inside: [
        { label: "Promotional video · Inverno Trentodoc", title: "In the dark the magic happens", text: "Bubbles, stars, snow over the mountains. Frames from the promotional video for Ferrari’s winter gift box. Istituto Artigianelli, 2022.",
          items: [ { src: "img/fer/fer-video-grid.png", cap: "Frames from the promotional video", wide: true } ] },
        { label: "The box", title: "Three peaks, one triptych", text: "Seen from afar, the minimal forms make the peaks readable; up close, the care for detail typical of Giulio Ferrari lets you taste the nuances of the land, worked by hand layer upon layer, bubble after bubble.",
          items: [ { src: "img/fer/fer-triptych.jpg", cap: "The triptych", wide: true }, { src: "img/fer/fer-pair.jpg", cap: "Inverno Trentodoc" }, { src: "img/fer/fer-stone2.jpg", cap: "Mountain bubbles" } ] },
        { label: "Research", title: "Trentodoc, mountain bubbles", text: "A guided tour of the winery let us study up close how the iconic bubbles are made, to tell them in a winter key. The new box seals the bond between the richness of the Trentino land and the magic of Ferrari’s fermentation, made according to the Metodo Classico tradition.",
          items: [ { src: "img/fer/fer-tiraggio.jpg", cap: "Tirage · The base wine is enriched with selected sugars and yeasts, and left to rest in dark, silent cellars", wide: true }, { src: "img/fer/fer-spuma.jpg", cap: "Prise de mousse · In the dark the bubbles emerge: wine, yeasts and sugars produce the carbon dioxide behind the perlage", wide: true }, { src: "img/fer/fer-remuage.jpg", cap: "Remuage · Every day, by hand, the bottle is tilted so the sediment slides down the neck, to be removed at disgorgement", wide: true } ] },
        { label: "Illustration", title: "Wine is a work of art", text: "Drawn entirely by hand, the illustration stays true to Ferrari’s visual alphabet: the black and white palette is pushed to strong contrasts and enriched with gold or gloss finishes, each element a jewel set in layers of paint. It pushes the winter edition in a more artistic direction, beyond the times and clichés of Christmas, to become a collector’s piece for lovers of art, mountains and bubbles.",
          items: [ { src: "img/fer/fer-stone.jpg", cap: "Inverno Trentodoc", wide: true }, { src: "img/fer/fer-split.jpg", cap: "A collector’s piece", wide: true } ] },
        { label: "Presentation", title: "The Italian Art of Living", text: "Because Ferrari is also the frescoes of Villa Margon and the flavours of the Locanda: the art of painting, of cooking, of bubbles, of poetry and of savouring every moment to the full. The workshop ended with a presentation of the projects at the company.",
          items: [] }
      ],
      cover: "img/covers/ferrari.jpg", focus: "50% 50%",
      photo: "img/film/fer.jpg",
      words: ["sacralità", "vitalità", "tempo", "simbolo", "incastro", "silenzio"],
      journey: null,
      sections: [],
      pages: []
    },
    {
      id: "meridiana",
      brief: ["With Alessi: a kitchen object between tradition, saving resources and everyday rituals.", "In the kitchen, the heat from pots and pans is lost.", "Meridiana rests on a pot and uses its heat to warm, defrost or cook, with no extra gas.", "Less energy and time for people who cook, a new ritual for Alessi."],
      poem: "“To be the Dream Factory, where design lights up everyday moments.” Cooking is a ritual shared across cultures: Meridiana celebrates it with heat that would otherwise be lost.",
      mine: "In a group of four I worked on research, concept, sketches, rendering, storytelling and presentation, and handled the music, sound effects and editing of the video.",
      title: "Meridiana",
      kind: "Curricular project", // categoria: compare nella schedina e nei dettagli
      type: "Steam-cooking pot",
      partner: "Alessi",
      context: "Politecnico di Milano, Metadesign Studio",
      teachers: "Marina Parente, Carla Sedini",
      team: "Groups of 4",
      year: "2024–2025",
      software: ["procreate", "fusion-360", "keyshot", "photoshop", "premiere", "audition"], // icone in img/software (nomi come nella lista "software" in alto)
      roles: ["Research", "Concept", "Sketching and illustration", "Rendering", "Storytelling and presentation", "Audio and video editing"],
      note: "",
      intro: "A device to warm, defrost, cook or keep food warm while something else is cooking.",
      text: [
        "Meridiana uses the heat that a pot or pan would otherwise waste, without using any extra gas. It grew out of research on cooking traditions, saving resources and processes as rituals.",
        "“To be the Dream Factory, where design lights up everyday moments.” (Alessi vision). Model in thermoformed polystyrene."
      ],
      cover: "img/covers/meridiana.jpg", focus: "35% 50%",
      video: { yt: "HFYVp0TEwTI", poster: "img/covers/meridiana.jpg", credit: "My part: only the music, sound effects and video editing, in Adobe Premiere Pro and Audition." }, // video subito dopo gli schizzi (miniplayer)
      photo: "img/film/mer2.jpg",
      words: ["sacralità", "rituale", "tempo", "luce"],
      journey: { question: "How did it come about?", from: "Wasted heat", to: "Everyday ritual" },
      sections: [
        { before: "p-42", label: "Field research", title: "Wasted energy",
          text: "Observing people in the kitchen revealed unorthodox uses of utensils, wasted energy, heat loss and a constant rush to be efficient." },
        { before: "p-43", label: "Scenario", title: "Three ways of cooking",
          text: "Passionate, functional, emotional: three profiles, from “the art of cooking” to “minimum effort, maximum result”, to cooking made enjoyable." },
        { before: "p-44", label: "Concept", title: "Warm, defrost, cook",
          text: "Meridiana sits on top of another pot or pan while it cooks and uses its heat, with no extra gas." },
        { before: "p-46", label: "Prototype", title: "From vision to model",
          quote: "To be the Dream Factory, where design lights up everyday moments.", source: "Alessi vision",
          text: "The model was made in thermoformed polystyrene." }
      ],
      pages: ["p-41", "p-42", "p-43", "p-44", "p-45", "p-46"]
    },
    {
      id: "stringhetto",
      brief: ["Creative Hero 2022: packaging for Stringhetto’s artisan chocolate and biscuits, in Legnago.", "On the shelf, an artisan product can easily blend in with industrial ones.", "Hand-drawn fruit, watercolour stains and a length of twine that ties the box like a home-made parcel.", "A recognisable line and a box that is already a gift, in a contest with over 1,400 students."],
      poem: "A family, a love for the land and the dream of a business: this is how Stringhetto was born, in 1983, in the heart of the countryside.",
      mine: "In Gruppo CRAM I was illustrator and copywriter: I hand-inked the fruit on the labels and wrote the texts. With the team I printed, assembled and photographed the prototypes, entirely by hand.",
      title: "Stringhetto",
      kind: "Contest", // categoria: compare nella schedina, nei dettagli e nel CV
      type: "Packaging for artisan chocolate and biscuits",
      partner: "Stringhetto, Legnago (Verona)",
      context: "Creative Hero 2022 · Istituto Artigianelli, Trento",
      teachers: "",
      team: "Gruppo CRAM: Antonella Rattini, Christian Massetti, Cristian Moisan",
      year: "2022",
      cv: "Creative Hero 2022, national contest for graphic and art schools. Packaging for Stringhetto’s artisan chocolate and biscuits", // riga nel CV
      software: [], // icone in img/software (nomi come nella lista "software" in alto)
      roles: ["Concept", "Illustration", "Copywriting", "Packaging design"],
      note: "",
      intro: "A packaging line for Stringhetto’s artisan chocolate and biscuits: hand-drawn fruit, watercolour stains and a length of twine that ties everything together.",
      text: [
        "Creative Hero is a national contest for students of graphic and art schools, organised by Istituto Salesiano San Marco di Mestre with Confartigianato Imprese Vicenza: teams design labels and packaging for real companies. The 2022 edition involved over 1,400 students from 25 Italian schools."
      ],
      lead: { src: "img/bts/strg-wax.jpg", label: "The concept", title: "Artisans of sweetness", text: "For the new packaging we brought Stringhetto’s passion for craft onto the label: light drops and watercolour stains behind inked illustrations of the fruit, kraft card, twine and a wax seal, with a retro cut that honours a tradition that started in 1983. We illustrated the labels and printed, assembled and photographed the prototypes entirely by hand, so that both the product and its face are one of a kind." },
      insideHead: "The project",
      inside: [
        { label: "The packaging", title: "Tied by hand", text: "We took the name literally: a length of twine ties each label to its product, like a parcel wrapped by hand. Engraving-style fruit, watercolour stains and kraft card tell the craft behind every bar and every bag of biscuits.",
          items: [ { src: "img/bts/strg-bars.jpg", cap: "White chocolate with strawberries · Milk chocolate with berries", wide: true }, { src: "img/shots/strg-labels.jpg", cap: "Milk chocolate with berries · White chocolate with strawberries" }, { src: "img/bts/strg-flat.jpg", cap: "Labels, wax seal and twine" } ] },
        { label: "Materials", title: "When everything starts from nature", text: "Since 2013 Stringhetto has grown its own orchards. We proposed fully natural, eco-friendly papers whose texture recalls the earth to the eye and the touch, and an opaque paper wrap instead of a clear one: the product is still visible, it feels more premium and it is fully recyclable. The wrap carries a pattern of the label’s elements with a hand-written slogan.",
          items: [ { src: "img/bts/strg-twine.jpg", cap: "The biscuit bag" }, { src: "img/bts/strg-pattern.jpg", cap: "The wrapping pattern, with the hand-written slogan" } ] },
        { label: "Creative Hero 2022", title: "The pitch", text: "Presenting our packaging for Stringhetto on stage, in front of the jury and the other schools.",
          items: [ { src: "img/bts/strg-pitch.jpg", cap: "Creative Hero 2022", wide: true } ] },
        { label: "Behind the scenes", title: "Made by hand", text: "Printing, cutting, punching and tying: every prototype was assembled at the table before being photographed.",
          items: [ { src: "img/covers/stringhetto.jpg", cap: "Assembling the prototypes", wide: true } ] }
      ],
      coverOff: true, // la copertina resta per la galleria, ma nella pagina non si ripete
      cover: "img/covers/stringhetto.jpg", focus: "50% 50%",
      photo: "img/film/strg2.jpg",
      shots: [],
      words: ["intimità", "rituale", "tempo", "vitalità"],
      journey: null,
      sections: [],
      pages: []
    },
    {
      id: "lumen",
      brief: ["A solo project: the logo of Lumen Ensemble, the vocal group I sing with.", "It needed a mark joining the name, light, and the music.", "A logo born from a wave that is both sound and light, with hand-built lettering."],
      poem: "A voice is a wave travelling through the air, light a wave travelling through space: in the logo they become a single mark.",
      mine: "A solo project: I handled research, concept, lettering and logo design.",
      title: "Lumen",
      kind: "Freelance project", // categoria: compare nella schedina, nei dettagli e nel CV
      type: "Brand identity for a vocal ensemble",
      partner: "Lumen Ensemble",
      context: "Solo project",
      teachers: "",
      team: "Solo project",
      year: "2026",
      cv: "Solo project: the logo of Lumen Ensemble, the vocal group I sing with", // riga nel CV
      software: ["illustrator"],
      roles: ["Research", "Concept", "Lettering", "Logo design"],
      note: "",
      intro: "The logo of the vocal ensemble I perform with. The idea comes from a wave that is both sound and light.",
      text: [],
      cover: "img/pages/lumen-cover.jpg", focus: "50% 50%",
      photo: "", // nessuna foto: Lumen si apre dalla galleria Brand identity
      words: ["luce", "simbolo"],
      flow: false, // niente linea del tempo: la galleria parla da sé
      journey: null,
      sections: [ // una sola tappa: le tavole sono un filo di pensiero
        { before: "lumen-b2", label: "Exploration", title: "A train of thought" }
      ],
      pages: ["lumen-b1", "lumen-b2", "lumen-b3", "lumen-b4", "lumen-b5", "lumen-b6"]
    },
    {
      id: "raffaello-arreda",
      brief: ["With Federico Carotta: the brand redesign of Raffaello Arreda, a father-and-son carpentry workshop.", "The brand needed updating without losing the story of its name.", "A single line follows the profile of the plane and ends in a curling wood shaving."],
      poem: "Wood keeps every gesture: the plane glides, the shaving curls, and the story of a father and a son remains.",
      mine: "With Federico Carotta I handled the brand redesign and the logo design.",
      title: "Raffaello Arreda",
      kind: "Freelance project", // categoria: compare nella schedina, nei dettagli e nel CV
      type: "Brand redesign for a carpentry workshop",
      partner: "Raffaello Arreda",
      context: "Freelance, with Federico Carotta",
      teachers: "",
      team: "With Federico Carotta",
      cv: "Freelance graphic design with Federico Carotta: logos for Raffaello Arreda, Officina27, Pro Loco Barco Oltrebrenta",
      year: "",
      software: ["illustrator"],
      roles: ["Brand redesign", "Logo design"],
      note: "",
      intro: "A redesign of the original brand that honours the legacy of the name a father and son have built together.",
      text: ["A single line follows the profile of the carpenter’s plane and, at the end, the wood shaving curls up: the redesign keeps the craft at the heart of the brand."],
      cover: "img/covers/raffaello-arreda.jpg", focus: "50% 40%", // anteprima: lo screen del sito con il nuovo logo
      photo: "",
      words: ["simbolo", "tempo"],
      flow: false,
      journey: null,
      noDuo: true,
      sections: [],
      pages: [] // lo screen del sito con il nuovo logo è la prima immagine, in apertura
    },
    {
      id: "doopa",
      hidden: true, // tolto dai progetti (resta l’esperienza in Pigmento Lab nel CV)
      title: "Doopa",
      kind: "Curricular project (launched)", // categoria: compare nella schedina e nei dettagli
      draft: true, // togli questa riga quando aggiungi immagini e tavole
      type: "Beauty brand website",
      partner: "Pigmento Lab × Doopa",
      context: "Pigmento Lab, Trento, curricular internship",
      teachers: "",
      team: "",
      year: "2022",
      cv: "Pigmento Lab × Doopa. Beauty brand website, now live", // riga nel CV (sezione Projects); se manca usa partner e tipo
      software: ["figma"], // icone in img/software (nomi come nella lista "software" in alto)
      roles: ["UX research", "Website architecture", "UI design", "Figma assets"],
      note: "The website is live",
      intro: "The website of Doopa, a beauty brand: from UX research to a live site.",
      text: [
        "During my internship at Pigmento Lab I took part in the UX research, defined the website architecture and designed scalable Figma assets for the Doopa beauty brand website, which is now live."
      ],
      cover: "", focus: "50% 50%",
      photo: "",
      words: ["intimità", "corpo", "rituale"],
      journey: null,
      sections: [],
      pages: []
    },
    {
      id: "logos",
      title: "Logos",
      hidden: true, // sostituito dalla "Logo gallery" in fondo alla galleria (logoGallery più sotto)
      kind: "Freelance project", // categoria: compare nella schedina, nei dettagli e nel CV
      type: "Logo design for local brands",
      partner: "Officina27 · Pro Loco Barco Oltrebrenta",
      context: "Freelance",
      teachers: "",
      team: "",
      year: "",
      cv: "Logo design for local brands: Officina27, Pro Loco Barco Oltrebrenta", // riga nel CV
      software: [],
      roles: ["Brand identity", "Logo design"],
      note: "",
      intro: "Recent logos designed for local brands and associations.",
      text: [],
      cover: "", focus: "50% 50%",
      photo: "img/film/logos.jpg",
      logos: [ // la griglia di loghi: aggiungi qui i nuovi
        { src: "img/logowork/officina27.png", name: "Officina27", note: "Gelato, bistrot, music" },
        { src: "img/logowork/proloco-barco.png", name: "Pro Loco Barco Oltrebrenta", note: "Local association" }
      ],
      words: ["molteplicità", "simbolo"],
      journey: null,
      sections: [],
      pages: []
    },
    {
      id: "trama",
      title: "Trama",
      hidden: true, // nascosto: togli questa riga per rimetterlo nel sito
      kind: "Curricular project", // categoria: compare nella schedina e nei dettagli
      type: "3D-printed ceramic lamp",
      partner: "Superforma × Creative Cables",
      context: "Politecnico di Milano, Final Synthesis Studio",
      teachers: "Patrizia Bolzan, Andrea Fiorati, Francesco Lucchese, Marcello Pirovano, Simone Fanciullacci",
      team: "Individual project",
      year: "2025–2026",
      cv: "Superforma × Creative Cables. 3D-printed ceramic lamp, shown at “Interdependence”, MDW 2026, Fabbrica del Vapore", // riga nel CV (sezione Projects); se manca usa partner e tipo
      software: ["fusion-360", "keyshot", "photoshop", "indesign"], // icone in img/software (nomi come nella lista "software" in alto)
      roles: ["Research", "Concept", "3D modelling", "Rendering", "Storytelling and presentation"],
      note: "Prototyped and shown at the “Interdependence” exhibition, Fabbrica del Vapore, Milan Design Week 2026",
      intro: "Awakening inert matter: a simple yet living ceramic volume.",
      text: [
        "Trama starts from a reflection on the ceramic body. Its starting point is the repetition of the curve, the most natural gesture for the hand. From the rhythmic multiplication of this module, a body grows like a living organism, reinterpreting the archetypal curves of ceramics in their most essential form while exploring the technical possibilities of 3D printing.",
        "Designed as a pendant lamp, it gives a soft, enveloping light, ideal for hospitality and relaxation spaces: lobbies, living rooms, hotels and spas."
      ],
      cover: "img/covers/trama.jpg", focus: "50% 40%",
      photo: "img/film/trama.jpg",
      words: ["vitalità", "corpo", "luce", "ancestrale", "incastro", "spazio", "frammento"],
      journey: { question: "How does matter come alive?", from: "Inert matter", to: "Living light" },
      sections: [
        { before: "t-74", label: "Inspiration", title: "Awakening inert matter",
          text: "Woven textures, baskets and repeated gestures: references for a ceramic body that feels alive." },
        { before: "t-75", label: "Concept", title: "Planned disturbances",
          text: "Evolving 3D printing from a tool of rational reproduction into an accomplice of planned disturbances. Light passes through the weave of the body: the interlaced effect takes the ceramic far from its archetype, and light becomes the medium of a new ceramic." },
        { before: "t-76", label: "Production", title: "Designed for printing",
          text: "Dimensions are based on Creative Cables’ 24 cm support disc, but the body can be printed at maximum size and the disc laser-cut to fit. The body grows at an angle under 30 degrees, keeping it stable during printing." },
        { before: "t-77", label: "Prototype", title: "From print to light",
          text: "The ceramic prototype, printed and assembled, was shown at Milan Design Week 2026." }
      ],
      pages: ["t-73", "t-74", "t-75", "t-76", "t-77"]
    }
  ],

  // LOGO GALLERY: griglia in fondo alla galleria, loghi bianchi su nero.
  // project: id di un progetto = il logo si apre come pagina di progetto
  // MEMO: la sezione fra Gallery e About me. Ogni box apre un articolo intero (#memo/slug).
  // Ogni articolo: slug (indirizzo), author, title, meta (libro, editore, anno), themes (le parole chiave: in fondo compaiono i progetti collegati),
  // lead (la frase sul box), body: paragrafi (testo) e citazioni brevi { q: "testo", by: "autore, opera" }.
  // Per un tuo audio aggiungi audio: "audio/nome.mp3" all'articolo.
  memo: {
    articles: [
      {
        slug: "calvino-lezioni-americane", author: "Italo Calvino", title: "Lezioni americane",
        meta: "Lezioni americane. Sei proposte per il prossimo millennio · Garzanti, 1988", themes: ["molteplicità"],
        lead: "Six memos for the next millennium, and the one on multiplicity: the novel as an encyclopaedia, a way of holding the world together without simplifying it.",
        body: [
          "In 1985 Italo Calvino was preparing the Charles Eliot Norton Lectures he was due to give at Harvard. He planned six talks, each devoted to a value he wanted to hand on to the next millennium: Lightness, Quickness, Exactitude, Visibility, Multiplicity and Consistency. He died in September 1985, before leaving for America, and the sixth was never written. The five finished texts were published in 1988 as Lezioni americane, in English Six Memos for the Next Millennium.",
          "Multiplicity starts from the great novels of the twentieth century that try to contain everything: Gadda, who sees every event as a knot of causes, Musil, Proust. For Calvino the contemporary novel is an encyclopaedia, a method of knowledge, a network of connections between the events, the people and the things of the world. Not a closed totality, but an open one, always ready to be continued.",
          "He also looks at books built on a combinatorial rule, like Georges Perec’s Life: A User’s Manual, a Paris building described room by room, object by object. The list, the catalogue and the inventory are not a failure of form: they are a form of their own.",
          { q: "Ogni vita è un’enciclopedia, una biblioteca, un inventario d’oggetti, un campionario di stili, dove tutto può essere continuamente rimescolato e riordinato in tutti i modi possibili.", by: "Italo Calvino, Molteplicità" },
          "The lecture closes on the question of who each of us is: a combination of experiences, information, readings and imaginings. It is close to the way a project works. An object is never a single answer, but one possible arrangement among many, which can be reshuffled and put in order again."
        ]
      },
      {
        slug: "eco-vertigine-della-lista", author: "Umberto Eco", title: "La vertigine della lista",
        meta: "Bompiani, 2009", themes: ["molteplicità"],
        lead: "Why do we make lists? Umberto Eco follows them from Homer to modern art, and finds in them a way of speaking about what cannot be counted.",
        body: [
          "In 2009 the Louvre invited Umberto Eco to devote a series of events to a theme of his choice. He chose the list. From that work came La vertigine della lista, in English The Infinity of Lists: half essay and half anthology, with texts and images from antiquity to the present day.",
          "Eco starts from the Iliad. On one side there is the shield of Achilles, a closed form, complete and finished. On the other there is the catalogue of ships, a long enumeration that Homer turns to when he admits he cannot say everything. Between these two poles lie two ways of knowing: form, which holds a finished world, and the list, which tries to name a world that overflows.",
          "He then separates practical lists, like a shopping list or a library catalogue, which are finite and useful, from poetic lists, which stay open and suggest an “etcetera”. The poetic list does not close: it multiplies, and the reader feels the vertigo of everything that is left out.",
          { q: "La lista può essere presente anche in opere non verbali: anche opere figurative o persino musicali possono essere tali da suggerire una continuazione del quadro o del brano.", by: "Umberto Eco, La vertigine della lista" },
          "Lists, for Eco, also exist in things: the treasures of medieval churches, the cabinets of curiosities, the collections of the great museums. Gathering objects is another way of telling the world without ever finishing it.",
          { q: "Una collezione, un tesoro, un museo possono essere considerati una specie di lista materiale che ha la possibilità di incrementarsi indefinitamente.", by: "Umberto Eco, La vertigine della lista" }
        ]
      },
      {
        slug: "glissant-tout-monde", author: "Édouard Glissant", title: "Traité du Tout-Monde",
        meta: "Gallimard, 1997", themes: ["molteplicità"],
        lead: "From the Caribbean, Glissant proposes to think like an archipelago: in relation, without a single centre, accepting what trembles.",
        body: [
          "Édouard Glissant was born in Martinique in 1928 and spent his life thinking about the Caribbean as a laboratory of the world: a place where languages, cultures and histories meet and transform one another. He called this process créolisation, an encounter whose outcome cannot be predicted.",
          "In Traité du Tout-Monde he sets two ways of thinking against each other. Continental thought is the thought of systems: it looks for a root, a centre, a single truth that holds everything together. Archipelagic thought is made of islands: each one is distinct, yet they exist only in relation to one another, linked by the sea.",
          { q: "La pensée archipélique est une pensée du tremblement […] elle éclate sur tous les horizons, dans tous les sens.", by: "Édouard Glissant, Traité du Tout-Monde" },
          "Trembling, for Glissant, is not weakness. It is the refusal of fixed certainties, the ability to stay open to the other without absorbing it and without being absorbed. The Tout-Monde is the world as it is: diverse, connected, impossible to reduce to a single model."
        ]
      },
      {
        slug: "mendini-alchimia", author: "Alessandro Mendini", title: "The gentle project",
        meta: "Studio Alchimia, Milan", themes: ["intimità", "sacralità"],
        lead: "With Studio Alchimia, Alessandro Mendini imagined a design that does not impose itself, made of love, magic and memory.",
        body: [
          "Studio Alchimia was founded in Milan in 1976 by Alessandro Guerriero and soon became one of the centres of Italian radical design, with Alessandro Mendini as one of its main voices. Against the cold functionalism of the industrial object, Alchimia proposed unique pieces, decoration, irony and quotations from the history of art.",
          "In 1978 Mendini took an antique-style armchair, covered it with brushstrokes borrowed from the pointillism of Paul Signac and called it the Proust Armchair. It is a manifesto: an object that is not invented from nothing, but redesigned and covered with memory and emotion.",
          { q: "Per Alchimia il progetto è delicato, non si impone, ma affianca e accompagna dolcemente l’andamento della vita e della morte delle persone cui quel progetto piace.", by: "Alessandro Mendini" },
          "For Mendini the value of an object does not lie only in its function or its material, but in the relationship it builds with the person who chooses it. Design becomes a ritual and an affection, something that accompanies everyday life instead of correcting it.",
          { q: "La “bellezza” dell’oggetto consiste nell’amore e nella magia con cui esso viene proposto, nell’anima che esso contiene.", by: "Alessandro Mendini" }
        ]
      }
    ]
  },
  logoGallery: { // url: link all'organizzazione (Instagram, sito); se manca, "project" apre la pagina del progetto
    label: "Freelance",
    title: "Brand Identity",
    text: "As a freelance graphic designer, together with Federico Carotta I create brand identities for professionals, companies and SMEs, mainly in the Trentino area.",
    items: [
      { src: "img/logowork/lumen.png", name: "Lumen Ensemble", project: "lumen", url: "", scale: 0.68 },
      { src: "img/logowork/officina27.png", name: "Officina27", url: "" },
      { src: "img/logowork/proloco-barco.png", name: "Pro Loco Barco Oltrebrenta", url: "" },
      { src: "img/logowork/tm-studio.png", name: "TM Studio", url: "" },
      { src: "img/logowork/al-faro.png", name: "Ristorante Al Faro", url: "" },
      { src: "img/logowork/raffaello-arreda.png", name: "Raffaello Arreda", project: "raffaello-arreda", url: "" },
      { src: "img/logowork/lake-garda.png", name: "Luxury Villas on Lake Garda", wide: true, url: "" } // cartolina
    ]
  },

  experience: [
    { what: "Research Assistant", logo: "osservatori", where: "Osservatori Digital Innovation, Drones & AAM, contract. Currently supporting a Co-Creation lab for companies in Lombardy to develop drone standard Product-Service Systems", when: "Jun 2026 – present", place: "Milan" },
    { what: "UI & UX Designer", logo: "pigmento", where: "Pigmento Lab, internship. UX research, website architecture and scalable Figma assets for the Doopa beauty brand", when: "Jan – Apr 2022", place: "Trento" },
    { what: "Web Illustrator", logo: "tag", where: "Trentino Alta Formazione Grafica, internship. Website illustrations, digital assets and brand identity", when: "Oct 2021 – Apr 2022", place: "Trento" },
    { what: "Graphic Designer", logo: "pump", where: "Pump Communication, internship. Brand identities, social media content, client meetings and pitches", when: "Jan – Apr 2021", place: "Trento" },
    { what: "English Second Language Tutor (all levels)", where: "Letuelezioni", when: "2023 – 2024", place: "Milan" }
  ],
  // altri premi o progetti che non hanno una pagina (i progetti del portfolio entrano nel CV da soli)
  awards: [],
  education: [
    { what: "MSc Product-Service System Design", where: "Politecnico di Milano · Leadership & Systemic Innovation, UX Design", when: "Sep 2026 – ongoing" },
    { what: "BSc Industrial Product Design", where: "Politecnico di Milano", when: "2023 – 2026" },
    { what: "Professional High School Diploma", where: "Istituto Artigianelli for the Graphic Arts, Trento", when: "2018 – 2023" },
    { what: "Violin class", where: "Conservatory of Trento", when: "2016 – 2019" }
  ],
  skills: [
    { t: "Product & service design", d: "User research, UX design and rapid prototyping, from concept to high-fidelity digital and physical mock-ups." },
    { t: "Storytelling: presentations, art & music", d: "Telling ideas visually, verbally and emotionally: advanced sketching and illustration, presentation design and public speaking, choir and violin performance." },
    { t: "Research, data & GenAI", d: "Market and emerging-tech research at Osservatori Digital Innovation. Excel, Claude and Gemini; basic HTML/CSS/JavaScript; C++ for problem solving (OIS 2018 regional olympics)." },
    { t: "Diplomacy & leadership", d: "I strongly believe in cultivating a positive climate where everyone feels valued: results follow. My collaborative spirit leads me to seek harmony and dialogue within teams." }
  ],
  // sezione Lingue nella pagina About me
  langs: [
    { t: "Italian", level: "Native" },
    { t: "English", level: "Professional" },
    { t: "French", level: "Fluent" },
    { t: "German", level: "Basic" }
  ],
  languages: "Italian native · English professional · French fluent · German basic",
  // Software a gruppi, in ordine di importanza. Icone in img/software/<nome>.png
  softwareGroups: [
    { t: "Graphic design & illustration", items: ["photoshop", "illustrator", "indesign", "procreate"] },
    { t: "UX & collaboration", items: ["figma", "xd", "miro"] },
    { t: "3D modelling & CAD", items: ["fusion-360", "inventor", "alias", "autocad", "keyshot"] },
    { t: "Video & sound", items: ["premiere", "after-effects", "audition"] },
    { t: "Office", items: ["excel", "word", "powerpoint"] }
  ],
  software: ["photoshop", "illustrator", "indesign", "procreate", "figma", "xd", "miro", "fusion-360", "inventor", "alias", "autocad", "keyshot", "premiere", "after-effects", "audition", "excel", "word", "powerpoint"],
  softwareExtra: ""
};
