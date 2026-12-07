import type { Locale } from "@/lib/i18n";
import type { ServicePageContent } from "./types";

/**
 * Faqja e dedikuar «DPO i jashtëm dhe mbrojtja e të dhënave» (routeKey: "dpo").
 * Nenet e Ligjit nr. 124/2024 ndjekin numërimin e verifikuar te artikulli
 * «DPO në Shqipëri» (translationKey: dpo-albania): 12, 13, 26–29, 31–34, 39–41, 94.
 */
export const DPO_PAGE: Record<Locale, ServicePageContent> = {
  sq: {
    metaTitle: "DPO i jashtëm në Shqipëri — Ligji 124/2024",
    metaDescription:
      "DPO i jashtëm për shoqëri shqiptare dhe italiane: vlerësim i detyrimit, njoftim i Komisionerit, regjistër, DPIA, cenime. Në këtë rol që nga viti 2014.",
    title: "DPO i jashtëm dhe mbrojtja e të dhënave",
    subtitle:
      "Nëpunës i Mbrojtjes së të Dhënave me kontratë shërbimi, sipas neneve 33 dhe 34 të Ligjit nr. 124/2024, për shoqëri shqiptare dhe për grupe italiane me veprimtari në Shqipëri.",
    intro: [
      "E ushtroj rolin e Nëpunësit të Mbrojtjes së të Dhënave (DPO) që nga viti 2014, për shoqëri shqiptare dhe italiane. Me Ligjin nr. 124/2024 caktimi i DPO-së u bë detyrim për tri kategori subjektesh, dhe Komisioneri ka filluar ta kontrollojë: në vendimet e para me gjobë mungesa e DPO-së shfaqet krahas mungesës së regjistrit të përpunimeve dhe të masave të sigurisë.",
      "Shërbimin e ofroj përmes OnLaw Office dhe ITAKA7, shoqërisë së specializuar në privacy që kam bashkëthemeluar. Punoj në të dy regjimet, Ligji nr. 124/2024 dhe GDPR, dhe në të dyja gjuhët, gjë që u shërben sidomos shoqërive shqiptare që përpunojnë të dhëna për klientë italianë.",
    ],
    areasTitle: "Çfarë përfshin shërbimi",
    areas: [
      {
        title: "Vlerësimi i detyrimit",
        text: "Vlerësim me shkrim nëse shoqëria hyn në njërin nga tre rastet e nenit 33, pika 1: organ publik, monitorim i rregullt dhe sistematik i subjekteve në shkallë të gjerë, ose përpunim në shkallë të gjerë i të dhënave sensitive a penale. Edhe përfundimi se detyrimi nuk ekziston dokumentohet, sepse Komisioneri e pyet.",
      },
      {
        title: "DPO i jashtëm me kontratë shërbimi",
        text: "Marr rolin e DPO-së sipas nenit 34: vendimi i caktimit, kontrata me garancitë e pavarësisë, njoftimi i Komisionerit dhe publikimi i kontakteve. Më pas këshilloj organet drejtuese, monitoroj përputhshmërinë dhe shërbej si pikë kontakti për Komisionerin.",
      },
      {
        title: "Regjistri, informimet dhe kontratat",
        text: "Regjistri i veprimtarive të përpunimit (neni 27), informimet për punonjësit, klientët dhe vizitorët (neni 13), kontratat me përpunuesit (neni 26) dhe rregullorja e brendshme me masat e sigurisë (neni 28). Mungesa e tyre është baza e vendimeve të para me gjobë të Komisionerit.",
      },
      {
        title: "Vlerësimi i ndikimit (DPIA)",
        text: "Për përpunimet me rrezik të lartë, si videovëzhgimi i gjerë, biometria ose monitorimi i punonjësve, hartoj ose rishikoj vlerësimin e ndikimit sipas nenit 31 dhe, kur rreziku mbetet i lartë, përgatis konsultimin paraprak me Komisionerin (neni 32).",
      },
      {
        title: "Cenimet dhe kërkesat e subjekteve",
        text: "Procedurë e brendshme për cenimin e të dhënave, me njoftimin e Komisionerit brenda 72 orëve (neni 29), dhe për kërkesat e subjekteve për akses, korrigjim, fshirje ose kundërshtim, që marrin përgjigje brenda 30 ditëve (neni 12).",
      },
      {
        title: "Inspektimet dhe aktet e Komisionerit",
        text: "Përgatitje për inspektim, përgjigje ndaj kërkesave për informacion dhe ndaj rekomandimeve, plan masash me afate dhe, kur vendimi me gjobë nuk ka bazë, kundërshtim i tij në gjykatë.",
      },
    ],
    processTitle: "Si zhvillohet puna",
    process: [
      {
        title: "Pasqyra fillestare",
        text: "Një takim dhe një pyetësor i shkurtër: çfarë të dhënash përpunohen, për kë, me cilat sisteme dhe nga cilët furnitorë. Mbi këtë bazë merrni vlerësimin me shkrim për detyrimin e DPO-së dhe listën e mangësive sipas përparësisë.",
      },
      {
        title: "Caktimi dhe njoftimi",
        text: "Vendimi i administratorit, kontrata e shërbimit dhe njoftimi i Komisionerit. Kontaktet e DPO-së publikohen te politika e privatësisë dhe te informimet për punonjësit e klientët.",
      },
      {
        title: "Vënia në rregull",
        text: "Plotësohen regjistri, informimet, kontratat me përpunuesit dhe procedurat e brendshme, duke filluar nga mangësitë me rrezikun më të lartë. Stafi që punon me të dhëna trajnohet.",
      },
      {
        title: "Monitorimi i vazhdueshëm",
        text: "Kontrolle periodike, mendim me shkrim për çdo projekt të ri që prek të dhënat dhe raport për administratorin. DPO raporton drejtpërdrejt para nivelit më të lartë drejtues, sikundër kërkon neni 34, pika 5.",
      },
    ],
    abroadTitle: "Grupe italiane dhe ndërkombëtare",
    abroad: [
      "Një grup shoqërish mund të caktojë një DPO të vetëm, me kusht që të jetë lehtësisht i arritshëm nga secila shoqëri e grupit (neni 33, pika 2). Për shoqëritë shqiptare që përpunojnë të dhëna për llogari të klientëve italianë, si call center-at dhe shoqëritë e shërbimeve IT, zbatohen njëkohësisht Ligji nr. 124/2024 dhe GDPR: kontrata e përpunimit me klientin, sipas nenit 28 të GDPR-së, dhe detyrimet ndaj Komisionerit shqiptar duhet të përputhen me njëra-tjetrën.",
      "Kam studiuar drejtësi në Universitetin e Camerino-s dhe punoj drejtpërdrejt në italisht me zyrat ligjore dhe me DPO-të e shoqërive mëmë. Transferimi i të dhënave nga dhe drejt Shqipërisë trajtohet sipas neneve 39–41 të ligjit shqiptar dhe kapitullit V të GDPR-së, me klauzola kontraktore standarde aty ku nevojiten.",
    ],
    guidesTitle: "Shkrime të lidhura",
    guides: [
      {
        label: "DPO në Shqipëri: kush e ka detyrim ta caktojë",
        slug: "dpo-ne-shqiperi-kush-e-ka-detyrim-ligji-124-2024",
      },
      {
        label: "Ligji 124/2024: çfarë rrezikon konkretisht biznesi juaj",
        slug: "ligji-124-2024-cfare-rrezikon-biznesi",
      },
      {
        label: "Komisioneri filloi gjobat: 5 mësime nga vendimet e janarit 2026",
        slug: "komisioneri-filloi-gjobat-5-mesime",
      },
    ],
    cta: {
      text: "Doni të dini nëse shoqëria juaj e ka detyrimin e DPO-së? Përshkruani shkurt veprimtarinë dhe merrni përgjigje me shkrim brenda pak ditësh.",
      button: "Kërkoni një vlerësim",
    },
    faqTitle: "Pyetje të shpeshta për DPO-në",
    faq: [
      {
        q: "A e ka shoqëria ime detyrim të caktojë DPO?",
        a: "Po, nëse veprimtaria kryesore kërkon monitorim të rregullt dhe sistematik të subjekteve në shkallë të gjerë, ose përpunim në shkallë të gjerë të të dhënave sensitive a penale (neni 33, pika 1). Ligji nuk jep numra. Në praktikë preken call center-at, platformat online, shoqëritë e sigurimeve, institucionet financiare, klinikat dhe laboratorët. Përjashtimi për shoqëritë me më pak se 250 të punësuar vlen për regjistrin e përpunimeve, jo për DPO-në.",
      },
      {
        q: "A mund të jetë DPO një person jashtë shoqërisë?",
        a: "Po. Neni 34 lejon si DPO-në e brendshme, të punësuar pranë shoqërisë, ashtu edhe DPO-në e jashtme me kontratë shërbimi. DPO nuk mund të jetë personi që vendos vetë qëllimet dhe mjetet e përpunimit, si administratori, drejtori i IT-së ose drejtori i burimeve njerëzore; për këtë arsye në shoqëritë e mesme zgjidhet zakonisht DPO i jashtëm.",
      },
      {
        q: "A mjafton një DPO për të gjitha shoqëritë e grupit?",
        a: "Po. Neni 33, pika 2, lejon një DPO të vetëm për grupin, me kusht që të jetë lehtësisht i arritshëm nga secila shoqëri. Në praktikë kjo do të thotë që DPO të njohë ligjin shqiptar dhe praktikën e Komisionerit dhe të komunikojë në gjuhën e punonjësve dhe të klientëve në Shqipëri.",
      },
      {
        q: "Çfarë rrezikon shoqëria që nuk e cakton DPO-në?",
        a: "Sipas nenit 94, pika 1, gjobë deri në 1.000.000.000 lekë ose, për shoqëritë tregtare, deri në 2% të xhiros vjetore globale, cilado është më e lartë. Masa konkrete varet nga rrethanat e nenit 93: natyra dhe kohëzgjatja e shkeljes, bashkëpunimi me Komisionerin, shkeljet e mëparshme.",
      },
      {
        q: "Sa kushton shërbimi?",
        a: "Varet nga madhësia e shoqërisë, nga lloji i të dhënave dhe nga gjendja e dokumentacionit. Pas pasqyrës fillestare merrni një ofertë me shkrim, në mënyrë që ta dini paraprakisht çfarë përfshihet dhe sa kushton.",
      },
    ],
    linkLabel: "DPO i jashtëm dhe mbrojtja e të dhënave",
    serviceType: "Mbrojtja e të dhënave personale dhe shërbimi i DPO-së",
  },

  en: {
    metaTitle: "External DPO in Albania — Law 124/2024",
    metaDescription:
      "External DPO for companies operating in Albania: obligation assessment, notification to the Commissioner, records, DPIA, breaches. In the role since 2014.",
    title: "External DPO and Data Protection in Albania",
    subtitle:
      "Data Protection Officer under a service contract, in accordance with Articles 33 and 34 of Law No. 124/2024, for Albanian companies and for foreign groups operating in Albania.",
    intro: [
      "I have acted as Data Protection Officer (DPO) since 2014, for Albanian and Italian companies. Law No. 124/2024 made the appointment of a DPO mandatory for three categories of organisations, and the Commissioner has started to check: in the first decisions imposing fines, the missing DPO appears alongside the missing record of processing and missing security measures.",
      "The service is provided through OnLaw Office and ITAKA7, the privacy consultancy I co-founded. I work under both regimes, Law No. 124/2024 and the GDPR, and in Albanian, Italian and English, which matters most to Albanian companies processing data on behalf of clients in the European Union.",
    ],
    areasTitle: "What the service covers",
    areas: [
      {
        title: "Assessing the obligation",
        text: "A written assessment of whether the company falls within one of the three cases of Article 33(1): public body, regular and systematic monitoring of data subjects on a large scale, or large-scale processing of sensitive or criminal data. A finding that no obligation exists is documented as well, because the Commissioner asks for it.",
      },
      {
        title: "External DPO under a service contract",
        text: "I take on the DPO role under Article 34: the appointment decision, a contract with the guarantees of independence, notification to the Commissioner and publication of the contact details. From then on I advise management, monitor compliance and act as contact point for the Commissioner.",
      },
      {
        title: "Records, notices and contracts",
        text: "The record of processing activities (Article 27), privacy notices for employees, customers and visitors (Article 13), contracts with processors (Article 26) and internal rules on security measures (Article 28). Their absence is the basis of the Commissioner's first fines.",
      },
      {
        title: "Data protection impact assessment (DPIA)",
        text: "For high-risk processing, such as extensive video surveillance, biometrics or employee monitoring, I draft or review the impact assessment under Article 31 and, where the risk remains high, prepare the prior consultation with the Commissioner (Article 32).",
      },
      {
        title: "Breaches and data subject requests",
        text: "An internal procedure for personal data breaches, with notification to the Commissioner within 72 hours (Article 29), and for data subject requests for access, rectification, erasure or objection, which must be answered within 30 days (Article 12).",
      },
      {
        title: "Inspections and Commissioner decisions",
        text: "Preparation for inspections, replies to requests for information and to recommendations, a remediation plan with deadlines and, where a fine has no basis, a challenge before the court.",
      },
    ],
    processTitle: "How the work proceeds",
    process: [
      {
        title: "Initial review",
        text: "One meeting and a short questionnaire: what data is processed, for whom, with which systems and through which suppliers. On that basis you receive the written assessment of the DPO obligation and a list of gaps in order of priority.",
      },
      {
        title: "Appointment and notification",
        text: "The director's decision, the service contract and the notification to the Commissioner. The DPO's contact details are published in the privacy policy and in the notices to employees and customers.",
      },
      {
        title: "Remediation",
        text: "The record, the notices, the processor contracts and the internal procedures are completed, starting from the gaps that carry the highest risk. Staff who handle personal data are trained.",
      },
      {
        title: "Ongoing monitoring",
        text: "Periodic checks, a written opinion on every new project that affects personal data and a report to the director. The DPO reports directly to the highest management level, as Article 34(5) requires.",
      },
    ],
    abroadTitle: "Foreign groups with operations in Albania",
    abroad: [
      "A group of companies may appoint a single DPO, provided the officer is easily accessible from each company of the group (Article 33(2)). Albanian companies that process data on behalf of EU clients, such as call centres and IT service providers, are subject to Law No. 124/2024 and to the GDPR at the same time: the processing agreement with the client under Article 28 GDPR and the obligations towards the Albanian Commissioner have to be consistent with each other.",
      "I studied law at the University of Camerino in Italy and work directly with the legal departments and DPOs of parent companies. Transfers of data to and from Albania are handled under Articles 39–41 of the Albanian law and Chapter V of the GDPR, with standard contractual clauses where they are needed.",
    ],
    guidesTitle: "Related articles",
    guides: [
      {
        label: "DPO in Albania: who must appoint one",
        slug: "dpo-in-albania-who-must-appoint-one-law-124-2024",
      },
      {
        label: "Law 124/2024: what your business actually risks",
        slug: "law-124-2024-what-your-business-risks",
      },
      {
        label: "The Commissioner has started fining: 5 lessons from January 2026",
        slug: "commissioner-started-fines-5-lessons",
      },
    ],
    cta: {
      text: "Do you need to know whether your company must appoint a DPO? Describe the business briefly and you will receive a written answer within a few days.",
      button: "Request an assessment",
    },
    faqTitle: "Frequently asked questions on the DPO",
    faq: [
      {
        q: "Is my company required to appoint a DPO in Albania?",
        a: "Yes, if its core activities require regular and systematic monitoring of data subjects on a large scale, or large-scale processing of sensitive or criminal data (Article 33(1)). The law gives no figures. In practice this covers call centres, online platforms, insurers, financial institutions, clinics and laboratories. The exemption for companies with fewer than 250 employees applies to the record of processing, not to the DPO.",
      },
      {
        q: "Can the DPO be someone outside the company?",
        a: "Yes. Article 34 allows both an internal DPO, employed by the company, and an external DPO under a service contract. The DPO cannot be the person who decides the purposes and means of processing, such as the director, the head of IT or the head of HR; this is why medium-sized companies usually choose an external DPO.",
      },
      {
        q: "Is one DPO enough for all the companies of a group?",
        a: "Yes. Article 33(2) allows a single DPO for the group, provided the officer is easily accessible from each company. In practice this means a DPO who knows Albanian law and the Commissioner's practice and can communicate in the language of the employees and customers in Albania.",
      },
      {
        q: "What does a company risk if it does not appoint a DPO?",
        a: "Under Article 94(1), a fine of up to ALL 1,000,000,000 or, for companies, up to 2% of worldwide annual turnover, whichever is higher. The actual amount depends on the circumstances listed in Article 93: the nature and duration of the infringement, cooperation with the Commissioner, previous infringements.",
      },
      {
        q: "How much does the service cost?",
        a: "It depends on the size of the company, the type of data and the state of its documentation. After the initial review you receive a written offer, so that you know in advance what is included and what it costs.",
      },
    ],
    linkLabel: "External DPO and data protection",
    serviceType: "Data protection and DPO services",
  },

  it: {
    metaTitle: "DPO esterno in Albania — Legge 124/2024",
    metaDescription:
      "DPO esterno per società italiane e albanesi: valutazione dell'obbligo, notifica al Commissario, registro, DPIA, violazioni. In italiano, nel ruolo dal 2014.",
    title: "DPO esterno e protezione dei dati in Albania",
    subtitle:
      "Data Protection Officer con contratto di servizio, secondo gli articoli 33 e 34 della legge albanese n. 124/2024, per i gruppi italiani con società in Albania e per le società albanesi.",
    intro: [
      "Svolgo il ruolo di Data Protection Officer (DPO) dal 2014, per società albanesi e italiane. La legge n. 124/2024 ha reso obbligatoria la nomina del DPO per tre categorie di soggetti e il Commissario ha iniziato a verificarla: nelle prime decisioni con sanzione la mancanza del DPO compare insieme alla mancanza del registro dei trattamenti e delle misure di sicurezza.",
      "Il servizio è offerto tramite OnLaw Office e ITAKA7, la società specializzata in privacy che ho co-fondato. Lavoro nei due regimi, la legge n. 124/2024 e il GDPR, e in italiano: è ciò che serve alle società albanesi che trattano dati per conto di clienti italiani e alle case madri che devono controllarle.",
    ],
    areasTitle: "Che cosa comprende il servizio",
    areas: [
      {
        title: "Valutazione dell'obbligo",
        text: "Valutazione scritta per stabilire se la società rientra in uno dei tre casi dell'articolo 33, comma 1: organismo pubblico, monitoraggio regolare e sistematico degli interessati su larga scala, trattamento su larga scala di dati sensibili o penali. Anche la conclusione che l'obbligo non sussiste va documentata, perché il Commissario la chiede.",
      },
      {
        title: "DPO esterno con contratto di servizio",
        text: "Assumo il ruolo di DPO secondo l'articolo 34: atto di nomina, contratto con le garanzie di indipendenza, notifica al Commissario e pubblicazione dei contatti. Da quel momento assisto gli organi direttivi, sorveglio la conformità e sono il punto di contatto per il Commissario.",
      },
      {
        title: "Registro, informative e contratti",
        text: "Registro delle attività di trattamento (articolo 27), informative per dipendenti, clienti e visitatori (articolo 13), contratti con i responsabili del trattamento (articolo 26) e regolamento interno con le misure di sicurezza (articolo 28). La loro mancanza è alla base delle prime sanzioni del Commissario.",
      },
      {
        title: "Valutazione d'impatto (DPIA)",
        text: "Per i trattamenti a rischio elevato, come la videosorveglianza estesa, la biometria o il controllo dei dipendenti, redigo o rivedo la valutazione d'impatto prevista dall'articolo 31 e, se il rischio resta elevato, preparo la consultazione preventiva del Commissario (articolo 32).",
      },
      {
        title: "Violazioni e richieste degli interessati",
        text: "Procedura interna per le violazioni dei dati, con notifica al Commissario entro 72 ore (articolo 29), e per le richieste di accesso, rettifica, cancellazione od opposizione, alle quali si risponde entro 30 giorni (articolo 12).",
      },
      {
        title: "Ispezioni e provvedimenti del Commissario",
        text: "Preparazione all'ispezione, risposte alle richieste di informazioni e alle raccomandazioni, piano di adeguamento con scadenze e, quando la sanzione è infondata, impugnazione davanti al giudice.",
      },
    ],
    processTitle: "Come si svolge l'incarico",
    process: [
      {
        title: "Ricognizione iniziale",
        text: "Un incontro e un questionario breve: quali dati sono trattati, per conto di chi, con quali sistemi e tramite quali fornitori. Su questa base ricevete la valutazione scritta sull'obbligo del DPO e l'elenco delle lacune in ordine di priorità.",
      },
      {
        title: "Nomina e notifica",
        text: "Decisione dell'amministratore, contratto di servizio e notifica al Commissario. I contatti del DPO sono pubblicati nella privacy policy e nelle informative per dipendenti e clienti.",
      },
      {
        title: "Adeguamento",
        text: "Si completano il registro, le informative, i contratti con i responsabili e le procedure interne, partendo dalle lacune che comportano il rischio maggiore. Il personale che tratta dati viene formato.",
      },
      {
        title: "Sorveglianza continua",
        text: "Verifiche periodiche, parere scritto su ogni nuovo progetto che riguarda i dati e relazione all'amministratore. Il DPO riferisce direttamente al vertice della società, come richiede l'articolo 34, comma 5.",
      },
    ],
    abroadTitle: "Gruppi italiani con società in Albania",
    abroad: [
      "Un gruppo può nominare un unico DPO, purché sia facilmente raggiungibile da ciascuna società (articolo 33, comma 2). Le società albanesi che trattano dati per conto di clienti italiani, come i call center e i fornitori di servizi IT, sono soggette insieme alla legge n. 124/2024 e al GDPR: il contratto con il titolare italiano previsto dall'articolo 28 del GDPR e gli obblighi verso il Commissario albanese devono essere coerenti tra loro.",
      "Ho studiato giurisprudenza all'Università di Camerino e lavoro direttamente in italiano con gli uffici legali e con i DPO delle case madri. Il trasferimento dei dati da e verso l'Albania è regolato dagli articoli 39–41 della legge albanese e dal capo V del GDPR, con le clausole contrattuali tipo quando sono necessarie.",
    ],
    guidesTitle: "Articoli collegati",
    guides: [
      {
        label: "DPO in Albania: chi deve nominarlo",
        slug: "dpo-in-albania-chi-deve-nominarlo-legge-124-2024",
      },
      {
        label: "Legge 124/2024: cosa rischia concretamente la tua azienda",
        slug: "legge-124-2024-cosa-rischia-la-tua-azienda",
      },
      {
        label: "Il Commissario ha iniziato a multare: 5 lezioni dalle decisioni di gennaio 2026",
        slug: "commissario-inizia-multe-5-lezioni",
      },
    ],
    cta: {
      text: "Volete sapere se la vostra società in Albania ha l'obbligo di nominare un DPO? Descrivete in breve l'attività e ricevete una risposta scritta in pochi giorni.",
      button: "Richiedete una valutazione",
    },
    faqTitle: "Domande frequenti sul DPO",
    faq: [
      {
        q: "La mia società in Albania deve nominare un DPO?",
        a: "Sì, se le attività principali richiedono un monitoraggio regolare e sistematico degli interessati su larga scala, oppure il trattamento su larga scala di dati sensibili o penali (articolo 33, comma 1). La legge non indica soglie numeriche. In pratica sono coinvolti call center, piattaforme online, assicurazioni, istituti finanziari, cliniche e laboratori. L'esenzione per le società con meno di 250 dipendenti riguarda il registro dei trattamenti, non il DPO.",
      },
      {
        q: "Il DPO può essere esterno alla società?",
        a: "Sì. L'articolo 34 ammette sia il DPO interno, dipendente della società, sia il DPO esterno con contratto di servizio. Non può essere DPO chi decide finalità e mezzi del trattamento, come l'amministratore, il responsabile IT o il responsabile delle risorse umane; per questo nelle società di medie dimensioni si sceglie di solito un DPO esterno.",
      },
      {
        q: "Basta un solo DPO per tutte le società del gruppo?",
        a: "Sì. L'articolo 33, comma 2, consente un unico DPO per il gruppo, purché sia facilmente raggiungibile da ciascuna società. In concreto serve un DPO che conosca la legge albanese e la prassi del Commissario e che comunichi nella lingua dei dipendenti e dei clienti in Albania.",
      },
      {
        q: "Che cosa rischia la società che non nomina il DPO?",
        a: "Secondo l'articolo 94, comma 1, una sanzione fino a 1.000.000.000 di lek (circa 10 milioni di euro) o, per le società, fino al 2% del fatturato annuo globale, se superiore. La misura concreta dipende dalle circostanze dell'articolo 93: natura e durata della violazione, collaborazione con il Commissario, violazioni precedenti.",
      },
      {
        q: "Quanto costa il servizio?",
        a: "Dipende dalle dimensioni della società, dal tipo di dati e dallo stato della documentazione. Dopo la ricognizione iniziale ricevete un'offerta scritta, così da sapere in anticipo che cosa è compreso e quanto costa.",
      },
    ],
    linkLabel: "DPO esterno e protezione dei dati",
    serviceType: "Protezione dei dati personali e servizio di DPO",
  },
};
