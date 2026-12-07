import type { Locale } from "@/lib/i18n";

/**
 * Faqja e dedikuar «Avokat për prona dhe kadastër» (routeKey: "property").
 * Përmbajtja mbështetet te dy udhëzuesit e publikuar në blog
 * (translationKey: property-registration, buying-property-albania).
 */
export type ServicePageContent = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  subtitle: string;
  intro: string[];
  areasTitle: string;
  areas: { title: string; text: string }[];
  processTitle: string;
  process: { title: string; text: string }[];
  abroadTitle: string;
  abroad: string[];
  guidesTitle: string;
  guides: { label: string; slug: string }[];
  cta: { text: string; button: string };
  faqTitle: string;
  faq: { q: string; a: string }[];
  /** Teksti i lidhjes nga faqja e përgjithshme e shërbimeve. */
  linkLabel: string;
  serviceType: string;
};

export const PROPERTY_PAGE: Record<Locale, ServicePageContent> = {
  sq: {
    metaTitle: "Avokat për prona dhe kadastër në Tiranë",
    metaDescription:
      "Avokat pronësie në Tiranë: verifikim para blerjes, regjistrim në ASHK, mbivendosje, ankime dhe gjyqe pronësie. Gjashtë vjet përvojë brenda regjistrit.",
    title: "Avokat për prona dhe kadastër",
    subtitle:
      "Verifikim para blerjes, regjistrim në ASHK, mosmarrëveshje pronësie dhe përfaqësim gjyqësor, nga një avokat që ka punuar gjashtë vjet brenda regjistrit të pasurive të paluajtshme.",
    intro: [
      "Para se të hapja zyrën në vitin 2013, kam punuar gjashtë vjet në zyrat e regjistrimit të pasurive të paluajtshme, në Korçë dhe në Tiranë, nga specialist jurist deri në përgjegjës të sektorit juridik. Dosjet që sot mbërrijnë tek unë si avokat janë të njëjtat që dikur i shqyrtoja nga ana tjetër e sportelit: tituj që mbivendosen, sipërfaqe që nuk përputhen, kalime pronësie të mbetura pa regjistruar prej vitesh.",
      "Kjo përvojë përcakton mënyrën si punoj. Çdo çështje nis nga dokumentet e kadastrës dhe jo nga rrëfimi i palëve: kartela e pasurisë, harta treguese dhe akti nga i cili buron titulli. Vetëm pasi të jetë e qartë çfarë figuron në regjistër dhe pse, vlerësoj nëse zgjidhja kalon nga rruga administrative apo nga gjykata.",
    ],
    areasTitle: "Çështjet që trajtoj",
    areas: [
      {
        title: "Verifikim para blerjes",
        text: "Para kaparit ose aktit noterial kontrolloj kartelën e pasurisë dhe hartën treguese, origjinën e titullit të shitësit, barrët e regjistruara (hipoteka, sekuestro, kufizime), gjendjen civile të shitësit dhe statusin e ndërtimit. Përfundimin e merrni me shkrim, bashkë me rreziqet që duhen zgjidhur para firmës.",
      },
      {
        title: "Regjistrim dhe saktësim në ASHK",
        text: "Regjistrim i kalimit të pronësisë nga kontrata, trashëgimia, leja e legalizimit, AMTP-ja ose vendimi gjyqësor; saktësim i sipërfaqes dhe i kufijve; plotësim i hallkave që mungojnë në zinxhirin e pronësisë.",
      },
      {
        title: "Mbivendosje dhe tituj në konflikt",
        text: "Kur mbi të njëjtën sipërfaqe figurojnë dy tituj, analizoj origjinën e secilit: cili akt është i pari në kohë dhe cili ka bazë të ligjshme. Mbi këtë analizë ndërtohet kërkesa drejtuar ASHK-së ose padia.",
      },
      {
        title: "Refuzim ose vonesë nga ASHK-ja",
        text: "Kërkesë me shkrim, ankim administrativ brenda afatit dhe, kur rruga administrative nuk jep rezultat, padi në gjykatën administrative për detyrimin e organit të kryejë regjistrimin.",
      },
      {
        title: "Kontrata për pasuri të paluajtshme",
        text: "Hartim dhe rishikim i kontratave paraprake me kapar, i kontratave të shitblerjes, të sipërmarrjes me ndërtuesin, të qirasë dhe të blerjes së apartamenteve në ndërtim, me klauzolat që mbrojnë blerësin kur afati ose sipërfaqja nuk respektohen.",
      },
      {
        title: "Gjyqe pronësie",
        text: "Përfaqësim në padi për njohje pronësie, rivendikim, pavlefshmëri kontrate dhe pjesëtim të pasurisë në bashkëpronësi, si dhe në çështje kompensimi prone ose shpronësimi, në të gjitha shkallët e gjykimit, deri në Gjykatën e Lartë dhe në Gjykatën Kushtetuese.",
      },
    ],
    processTitle: "Si zhvillohet puna",
    process: [
      {
        title: "Shqyrtimi i dokumenteve",
        text: "Më dërgoni ose sillni çfarë keni: certifikatë pronësie, kontrata, vendime, përgjigje të ASHK-së. Kur mungon kartela e përditësuar, e nxjerr unë.",
      },
      {
        title: "Vlerësimi me shkrim",
        text: "Merrni një vlerësim të shkurtër: çfarë problemi ka pasuria, cilat rrugë ekzistojnë, sa kohë kërkon zakonisht secila dhe sa kushton angazhimi im. Vendimin e merrni pasi ta keni lexuar.",
      },
      {
        title: "Rruga administrative",
        text: "Shumica e çështjeve të regjistrimit zgjidhen, ose duhet të provohen fillimisht, në ASHK. Çdo kërkesë depozitohet me shkrim dhe me protokoll, që data dhe përmbajtja të mund të provohen më vonë.",
      },
      {
        title: "Gjykata, kur duhet",
        text: "Nëse organi refuzon pa bazë ligjore ose pala tjetër nuk pranon zgjidhje, çështja shkon në gjykatë me një dosje të përgatitur që në fazën administrative.",
      },
    ],
    abroadTitle: "Klientë jashtë Shqipërisë",
    abroad: [
      "Punoj rregullisht me klientë që jetojnë jashtë vendit: shqiptarë me prona të trashëguara dhe shtetas të huaj, kryesisht italianë, që blejnë në Shqipëri. Përfaqësimi bëhet me prokurë të posaçme, të lëshuar para një noteri të huaj me apostilë dhe përkthim të noterizuar në shqip, ose në konsullatën shqiptare. Komunikimi zhvillohet në shqip, italisht ose anglisht dhe takimet mund të mbahen online.",
      "Shtetasit e huaj blejnë lirisht apartamente dhe ndërtesa; kufizimet e Ligjit nr. 7980/1995 lidhen me truallin dhe me tokën bujqësore. Rasti konkret analizohet para se të jepet kapari.",
    ],
    guidesTitle: "Udhëzues të lidhur",
    guides: [
      { label: "Si regjistrohet një pronë në kadastër", slug: "si-regjistrohet-prona-ne-kadaster" },
      {
        label: "Blerja e një shtëpie në Shqipëri: kontrollet para noterit",
        slug: "blerja-e-shtepise-ne-shqiperi-kontrollet-para-noterit",
      },
    ],
    cta: {
      text: "Po përgatiteni të blini ose keni një pronë me problem regjistrimi? Përshkruani shkurt rastin dhe caktojmë një takim, në zyrë ose online.",
      button: "Kërkoni një konsultë",
    },
    faqTitle: "Pyetje të shpeshta për pronat",
    faq: [
      {
        q: "Çfarë kontrollesh duhen bërë para se të blej një pronë?",
        a: "Të paktën pesë: kartela e pasurisë dhe harta treguese të lëshuara ditët e fundit, origjina e titullit të shitësit, gjendja civile e shitësit, statusi i ndërtimit (leje ndërtimi, leje përdorimi, legalizim) dhe detyrimet e papaguara që ndjekin pronën. Kontrollet kërkojnë zakonisht disa ditë pune dhe bëhen para se të jepet kapari.",
      },
      {
        q: "Çfarë bëj kur ASHK-ja nuk përgjigjet ose refuzon regjistrimin?",
        a: "Fillimisht paraqitet kërkesë me shkrim te drejtoria vendore, me numrin e aplikimit dhe me protokoll. Ndaj refuzimit bëhet ankim administrativ brenda afatit të shënuar në akt. Kur rruga administrative nuk jep rezultat, çështja i paraqitet gjykatës administrative, e cila mund ta detyrojë organin të kryejë regjistrimin.",
      },
      {
        q: "A mund të blejë një shtetas i huaj pronë në Shqipëri?",
        a: "Apartamentet dhe ndërtesat blihen lirisht, me pasaportë dhe pa leje qëndrimi. Kufizimet kanë të bëjnë me tokën: sipas Ligjit nr. 7980/1995, trualli u shitet të huajve vetëm në lidhje me një investim, ndërsa toka bujqësore, pyjet dhe kullotat mund të merren vetëm me qira.",
      },
      {
        q: "A mund të më përfaqësoni nëse jetoj jashtë Shqipërisë?",
        a: "Po, me prokurë të posaçme. Prokura e lëshuar para një noteri të huaj duhet të ketë apostilë dhe përkthim të noterizuar në shqip; alternativa është prokura në konsullatën shqiptare. Ajo duhet të përshkruajë saktë pasurinë dhe veprimet që autorizohen.",
      },
      {
        q: "Sa kushton?",
        a: "Varet nga lloji i punës: një verifikim para blerjes ka kosto të ndryshme nga një proces gjyqësor. Pas shqyrtimit të dokumenteve merrni një ofertë me shkrim, në mënyrë që ta dini paraprakisht çfarë përfshihet dhe sa kushton.",
      },
    ],
    linkLabel: "Avokat për prona dhe kadastër",
    serviceType: "E drejta e pronësisë dhe pasuritë e paluajtshme",
  },

  en: {
    metaTitle: "Property Lawyer in Albania — Tirana",
    metaDescription:
      "Property lawyer in Tirana: pre-purchase due diligence, cadastre (ASHK) registration, title disputes and litigation. Assistance in English and Italian.",
    title: "Property Lawyer in Albania",
    subtitle:
      "Pre-purchase checks, registration with the State Cadastre Agency (ASHK), ownership disputes and court representation, from a lawyer who spent six years inside the Albanian property register.",
    intro: [
      "Before opening my practice in 2013, I worked for six years in the immovable property registration offices in Korçë and Tirana, from legal specialist to head of the legal department. The files that reach me today as a lawyer are the ones I used to examine from the other side of the counter: overlapping titles, surface areas that do not match, transfers left unregistered for years.",
      "That experience shapes how I work. Every matter starts from the cadastre documents rather than from the parties' account: the property card (kartela), the indicative map and the deed the title derives from. Once it is clear what the register shows and why, I assess whether the solution lies in the administrative route or in court.",
    ],
    areasTitle: "What I handle",
    areas: [
      {
        title: "Due diligence before purchase",
        text: "Before any deposit or notarial deed I check the property card and indicative map, the origin of the seller's title, registered encumbrances (mortgages, seizures, restrictions), the seller's marital status and the building's permit status. You receive the findings in writing, with the risks to resolve before signing.",
      },
      {
        title: "Registration and corrections at ASHK",
        text: "Registration of transfers based on a contract, inheritance, legalisation permit, land allocation act (AMTP) or court decision; correction of surface area and boundaries; completing missing links in the chain of ownership.",
      },
      {
        title: "Overlapping and conflicting titles",
        text: "Where two titles cover the same land, I analyse the origin of each: which act came first and which has a lawful basis. The request to ASHK or the court claim is built on that analysis.",
      },
      {
        title: "Refusals and delays by ASHK",
        text: "Written request, administrative appeal within the deadline and, where the administrative route fails, a claim before the administrative court to order the registration.",
      },
      {
        title: "Real estate contracts",
        text: "Drafting and review of preliminary contracts with deposit, sale contracts, development agreements with builders, leases and off-plan purchases, with clauses that protect the buyer if the deadline or the surface area is not respected.",
      },
      {
        title: "Property litigation",
        text: "Representation in claims for recognition of ownership, recovery of property, invalidity of contracts and division of co-owned property, and in compensation and expropriation cases, at every level up to the High Court and the Constitutional Court.",
      },
    ],
    processTitle: "How the work proceeds",
    process: [
      {
        title: "Document review",
        text: "Send or bring what you have: ownership certificate, contracts, decisions, replies from ASHK. Where an up-to-date property card is missing, I obtain it.",
      },
      {
        title: "Written assessment",
        text: "You receive a short assessment: what the problem is, which routes exist, how long each usually takes and what my engagement costs. You decide after reading it.",
      },
      {
        title: "Administrative route",
        text: "Most registration matters are resolved, or must first be attempted, at ASHK. Every request is filed in writing and recorded, so that its date and content can be proved later.",
      },
      {
        title: "Court, when needed",
        text: "If the agency refuses without legal basis or the other party will not settle, the case goes to court with a file prepared since the administrative stage.",
      },
    ],
    abroadTitle: "Clients outside Albania",
    abroad: [
      "I regularly work with clients who live abroad: Albanians with inherited property and foreign nationals, mostly Italian, buying in Albania. Representation is by special power of attorney, executed before a foreign notary with an apostille and a certified Albanian translation, or at an Albanian consulate. Communication is in English, Italian or Albanian, and meetings can be held online.",
      "Foreign nationals can freely buy apartments and buildings; the restrictions of Law No. 7980/1995 concern building land and agricultural land. The specific case should be analysed before any deposit is paid.",
    ],
    guidesTitle: "Related guides",
    guides: [
      { label: "How to register property in Albania", slug: "how-to-register-property-in-albania" },
      { label: "Buying property in Albania: a legal guide", slug: "buying-property-in-albania-legal-guide" },
    ],
    cta: {
      text: "Planning a purchase, or dealing with a registration problem? Describe the case briefly and we will arrange a meeting, at the office or online.",
      button: "Request a consultation",
    },
    faqTitle: "Frequently asked questions on property",
    faq: [
      {
        q: "What should be checked before buying property in Albania?",
        a: "At least five things: a property card and indicative map issued in the last few days, the origin of the seller's title, the seller's marital status, the building's status (building permit, occupancy permit, legalisation) and unpaid charges that follow the property. The checks usually take a few working days and are done before the deposit is paid.",
      },
      {
        q: "What can I do if ASHK does not reply or refuses registration?",
        a: "First, a written request to the local directorate, quoting the application number and filed with a record of receipt. A refusal can be challenged by administrative appeal within the deadline stated in the act. Where the administrative route fails, the case is brought before the administrative court, which can order the agency to carry out the registration.",
      },
      {
        q: "Can a foreigner buy property in Albania?",
        a: "Apartments and buildings can be bought freely, with a passport and without a residence permit. The restrictions concern land: under Law No. 7980/1995, building land is sold to foreigners only in connection with an investment, while agricultural land, forests and pastures can only be leased.",
      },
      {
        q: "Can you represent me if I live outside Albania?",
        a: "Yes, by special power of attorney. A power of attorney executed before a foreign notary needs an apostille and a certified Albanian translation; the alternative is a power of attorney issued at an Albanian consulate. It must describe precisely the property and the acts being authorised.",
      },
      {
        q: "How much does it cost?",
        a: "It depends on the work: due diligence before a purchase costs differently from court proceedings. After reviewing the documents you receive a written offer, so that you know in advance what is included and what it costs.",
      },
    ],
    linkLabel: "Property lawyer in Albania",
    serviceType: "Property and real estate law",
  },

  it: {
    metaTitle: "Avvocato immobiliare in Albania — Tirana",
    metaDescription:
      "Avvocato immobiliare a Tirana: verifiche prima dell'acquisto, registrazione al catasto albanese (ASHK), controversie sulla proprietà. Assistenza in italiano.",
    title: "Avvocato immobiliare in Albania",
    subtitle:
      "Verifiche prima dell'acquisto, registrazione al catasto albanese (ASHK), controversie sulla proprietà e assistenza in giudizio, con un avvocato che ha lavorato sei anni all'interno del registro immobiliare.",
    intro: [
      "Prima di aprire lo studio nel 2013 ho lavorato per sei anni negli uffici del registro immobiliare, a Korçë e a Tirana, da giurista fino a responsabile del settore giuridico. Le pratiche che oggi mi arrivano come avvocato sono quelle che allora esaminavo dall'altra parte dello sportello: titoli che si sovrappongono, superfici che non corrispondono, trasferimenti rimasti senza registrazione per anni.",
      "Per questo ogni incarico parte dai documenti del catasto e non dal racconto delle parti: la scheda dell'immobile (kartela), la mappa indicativa e l'atto da cui deriva il titolo. Quando è chiaro che cosa risulta dal registro e perché, valuto se la soluzione passa dalla via amministrativa o dal tribunale.",
    ],
    areasTitle: "Di che cosa mi occupo",
    areas: [
      {
        title: "Verifiche prima dell'acquisto",
        text: "Prima della caparra o dell'atto notarile controllo la kartela e la mappa indicativa, l'origine del titolo del venditore, i gravami iscritti (ipoteche, sequestri, vincoli), lo stato civile del venditore e la regolarità edilizia. L'esito viene consegnato per iscritto, con i rischi da risolvere prima della firma.",
      },
      {
        title: "Registrazione e rettifiche presso l'ASHK",
        text: "Registrazione del trasferimento di proprietà sulla base di contratto, successione, permesso di legalizzazione, atto di assegnazione della terra (AMTP) o sentenza; rettifica di superficie e confini; ricostruzione degli anelli mancanti nella catena dei titoli.",
      },
      {
        title: "Sovrapposizioni e titoli in conflitto",
        text: "Quando sulla stessa superficie risultano due titoli, analizzo l'origine di ciascuno: quale atto è anteriore e quale ha un fondamento legittimo. Su questa analisi si costruisce l'istanza all'ASHK o la domanda giudiziale.",
      },
      {
        title: "Rifiuto o ritardo dell'ASHK",
        text: "Istanza scritta, ricorso amministrativo entro il termine e, se la via amministrativa non dà esito, ricorso al tribunale amministrativo perché ordini la registrazione.",
      },
      {
        title: "Contratti immobiliari",
        text: "Redazione e revisione di contratti preliminari con caparra, compravendite, contratti di appalto con il costruttore, locazioni e acquisti di immobili in costruzione, con le clausole che tutelano l'acquirente se il termine o la superficie non vengono rispettati.",
      },
      {
        title: "Contenzioso sulla proprietà",
        text: "Assistenza nelle azioni di accertamento della proprietà, di rivendicazione, di nullità del contratto e di divisione, e nelle cause di indennizzo ed espropriazione, in ogni grado di giudizio fino alla Corte Suprema e alla Corte Costituzionale.",
      },
    ],
    processTitle: "Come si svolge l'incarico",
    process: [
      {
        title: "Esame dei documenti",
        text: "Mi inviate ciò che avete: certificato di proprietà, contratti, decisioni, risposte dell'ASHK. Se manca una kartela aggiornata, la richiedo io.",
      },
      {
        title: "Valutazione scritta",
        text: "Ricevete una valutazione breve: qual è il problema, quali strade esistono, quanto tempo richiede di solito ciascuna e quanto costa il mio incarico. Decidete dopo averla letta.",
      },
      {
        title: "Via amministrativa",
        text: "La maggior parte delle questioni di registrazione si risolve, o va comunque tentata, presso l'ASHK. Ogni istanza è depositata per iscritto e protocollata, così che data e contenuto possano essere provati in seguito.",
      },
      {
        title: "Tribunale, quando serve",
        text: "Se l'ufficio rifiuta senza base legale o la controparte non accetta una soluzione, la causa arriva in tribunale con un fascicolo preparato già nella fase amministrativa.",
      },
    ],
    abroadTitle: "Clienti italiani e residenti all'estero",
    abroad: [
      "Assisto regolarmente clienti che non vivono in Albania: cittadini italiani che acquistano e albanesi con immobili ereditati. Ho studiato giurisprudenza all'Università di Camerino e seguo le pratiche direttamente in italiano. L'incarico si svolge con procura speciale, ricevuta da un notaio italiano con apostille e traduzione giurata in albanese, oppure rilasciata presso il consolato albanese; gli incontri possono tenersi online.",
      "Un cittadino straniero può acquistare liberamente appartamenti ed edifici; i limiti della legge n. 7980/1995 riguardano il terreno edificabile e il terreno agricolo. Il caso va esaminato prima di versare la caparra.",
    ],
    guidesTitle: "Guide collegate",
    guides: [
      { label: "Come registrare un immobile in Albania", slug: "come-registrare-un-immobile-in-albania" },
      { label: "Comprare casa in Albania: guida legale", slug: "comprare-casa-in-albania-guida-legale" },
    ],
    cta: {
      text: "State per acquistare o avete un immobile con un problema di registrazione? Descrivete in breve il caso e fissiamo un incontro, in studio o online.",
      button: "Richiedete una consulenza",
    },
    faqTitle: "Domande frequenti sugli immobili",
    faq: [
      {
        q: "Quali controlli vanno fatti prima di comprare un immobile in Albania?",
        a: "Almeno cinque: kartela e mappa indicativa rilasciate negli ultimi giorni, origine del titolo del venditore, stato civile del venditore, stato dell'edificio (permesso di costruire, agibilità, legalizzazione) e debiti che seguono l'immobile. I controlli richiedono di solito alcuni giorni lavorativi e si fanno prima di versare la caparra.",
      },
      {
        q: "Che cosa posso fare se l'ASHK non risponde o rifiuta la registrazione?",
        a: "Per prima cosa un'istanza scritta alla direzione locale, con il numero della domanda e con protocollo. Contro il rifiuto si propone ricorso amministrativo entro il termine indicato nell'atto. Se la via amministrativa non dà esito, la questione viene portata al tribunale amministrativo, che può ordinare all'ufficio di eseguire la registrazione.",
      },
      {
        q: "Uno straniero può comprare casa in Albania?",
        a: "Appartamenti ed edifici si acquistano liberamente, con il passaporto e senza permesso di soggiorno. I limiti riguardano il terreno: secondo la legge n. 7980/1995 il terreno edificabile è venduto agli stranieri solo in relazione a un investimento, mentre terreni agricoli, boschi e pascoli possono essere soltanto presi in affitto.",
      },
      {
        q: "Potete rappresentarmi se vivo fuori dall'Albania?",
        a: "Sì, con procura speciale. La procura ricevuta da un notaio italiano deve essere munita di apostille e di traduzione giurata in albanese; in alternativa si fa presso il consolato albanese. Deve descrivere con precisione l'immobile e gli atti autorizzati.",
      },
      {
        q: "Quanto costa?",
        a: "Dipende dall'attività: una verifica prima dell'acquisto ha un costo diverso da una causa. Dopo l'esame dei documenti ricevete un'offerta scritta, così da sapere in anticipo che cosa è compreso e quanto costa.",
      },
    ],
    linkLabel: "Avvocato immobiliare in Albania",
    serviceType: "Diritto immobiliare",
  },
};
