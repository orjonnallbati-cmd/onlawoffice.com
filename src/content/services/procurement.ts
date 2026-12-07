import type { Locale } from "@/lib/i18n";
import type { ServicePageContent } from "./types";

/**
 * Faqja e dedikuar «Avokat për prokurime publike» (routeKey: "procurement").
 * Nenet e Ligjit nr. 162/2020, të ndryshuar me Ligjin nr. 16/2024, u verifikuan
 * më 07.12.2026 nga teksti i konsoliduar: 14, 76, 78, 82, 84, 93, 109–121, 130.
 * Tarifa e ankesës (VKM nr. 236/2023) përmendet pa përqindje, sepse ndryshon me VKM.
 * Afati i padisë në gjykatë nuk shënohet me ditë: Ligji 162/2020 dërgon te
 * legjislacioni për gjykatat administrative.
 */
export const PROCUREMENT_PAGE: Record<Locale, ServicePageContent> = {
  sq: {
    metaTitle: "Avokat për prokurime publike — ankesa në KPP",
    metaDescription:
      "Ankesa për dokumentet e tenderit dhe për vlerësimin, përfaqësim para KPP-së dhe në Gjykatën Administrative të Apelit, përjashtime nga APP-ja. Tiranë.",
    title: "Avokat për prokurime publike",
    subtitle:
      "Ankesa për dokumentet e tenderit dhe për vlerësimin e ofertave, përfaqësim para Komisionit të Prokurimit Publik dhe në Gjykatën Administrative të Apelit, sipas Ligjit nr. 162/2020.",
    intro: [
      "Në prokurimin publik afati për t'u ankuar është 7 ose 10 ditë, dhe kush e humbet nuk ankohet dot më, as para autoritetit kontraktor dhe as para Komisionit të Prokurimit Publik (neni 110 i Ligjit nr. 162/2020). Për këtë arsye puna nis ditën që publikohet njoftimi, jo ditën që mbaron afati.",
      "Përfaqësoj operatorë ekonomikë në ankesa para Komisionit të Prokurimit Publik (KPP) dhe në padi kundër vendimeve të tij në Gjykatën Administrative të Apelit. Çdo ankesë ndërtohet mbi dokumentet e tenderit, mbi ofertën e paraqitur dhe mbi vendimet e mëparshme të KPP-së për raste të ngjashme, të cilat janë publike.",
    ],
    areasTitle: "Çështjet që trajtoj",
    areas: [
      {
        title: "Ankesa për dokumentet e tenderit",
        text: "Kritere kualifikimi që nuk lidhen me objektin e kontratës, specifikime teknike që i përshtaten një operatori të vetëm, afate të parealizueshme. Ankesa paraqitet brenda 10 ditëve nga publikimi i njoftimit të kontratës në procedurat mbi kufirin e lartë monetar dhe brenda 7 ditëve në ato nën këtë kufi (neni 110, pika 1).",
      },
      {
        title: "Ankesa për vlerësimin e ofertave",
        text: "Skualifikim i pabazuar i ofertës suaj ose kualifikim i një oferte që nuk i plotëson kriteret. Afati është 10 ose 7 ditë nga publikimi i njoftimit të fituesit, sipas vlerës së procedurës (neni 110, pika 2).",
      },
      {
        title: "Mbrojtja e ofertës fituese",
        text: "Kur një konkurrent ankohet kundër klasifikimit ku ju jeni fitues, keni të drejtë të paraqisni argumentet tuaja si operator i interesuar: brenda 7 ditëve nga publikimi i ankesës nga KPP-ja në procedurat mbi kufirin e lartë dhe brenda 5 ditëve në të tjerat (neni 113).",
      },
      {
        title: "Padi kundër vendimit të KPP-së",
        text: "Vendimi i KPP-së është përfundimtar në rrugë administrative dhe kundërshtohet në Gjykatën Administrative të Apelit (neni 121). Padia nuk e pezullon lidhjen e kontratës, ndaj kërkimi dhe provat përgatiten duke pasur parasysh edhe dëmshpërblimin.",
      },
      {
        title: "Përjashtimi nga APP-ja dhe skualifikimi",
        text: "Agjencia e Prokurimit Publik mund ta përjashtojë një operator nga e drejta për të fituar kontrata publike për një periudhë nga 3 muaj deri në 3 vjet (neni 78). Përfaqësoj operatorin në procedurën para APP-së dhe në gjykatën administrative, si dhe në paraqitjen e provave për masat e marra, me të cilat operatori në kushte skualifikimi mund të tregojë besueshmërinë e tij (neni 76, pika 6).",
      },
      {
        title: "Përgatitja e ofertës",
        text: "Marrëveshja e bashkimit të operatorëve ekonomikë, mbështetja te kapacitetet e subjekteve të tjera (neni 84), kontrolli i dokumenteve të kualifikimit para dorëzimit dhe shpjegimet për ofertën anomalisht të ulët, që kërkohen me shkrim brenda tri ditëve pune (neni 93).",
      },
    ],
    processTitle: "Si zhvillohet një ankesë",
    process: [
      {
        title: "Shqyrtimi brenda afatit",
        text: "Më dërgoni dokumentet e tenderit ose njoftimin e fituesit sapo të publikohen. Brenda një ose dy ditësh merrni vlerësimin: cilat pretendime kanë bazë në ligj dhe në praktikën e KPP-së dhe cilat jo.",
      },
      {
        title: "Paraqitja e ankesës",
        text: "Ankesa dërgohet njëkohësisht tek autoriteti kontraktor dhe te KPP-ja, në Sistemin e Ankesave Elektronike (neni 111), bashkë me pagesën e tarifës. Me regjistrimin e saj procedura e prokurimit pezullohet deri në vendimin e KPP-së (neni 112).",
      },
      {
        title: "Shqyrtimi administrativ",
        text: "Autoriteti kontraktor shprehet brenda 5 ditëve nga regjistrimi i ankesës ose, kur kundërshtohet vlerësimi, nga mbarimi i afatit për argumentet e operatorëve të interesuar (neni 114). Për pjesën që nuk pranohet vendos KPP-ja: jo më vonë se 30 ditë nga marrja e dokumentacionit në procedurat mbi kufirin e lartë monetar dhe 20 ditë në ato nën këtë kufi (neni 115).",
      },
      {
        title: "Gjykata, kur duhet",
        text: "Nëse vendimi i KPP-së është i gabuar, çështja i paraqitet Gjykatës Administrative të Apelit brenda afatit të ligjit për gjykatat administrative. Dosja është ajo e ndërtuar që në ankesën e parë.",
      },
    ],
    abroadTitle: "Operatorë ekonomikë të huaj",
    abroad: [
      "Ligji nr. 162/2020 nuk kushtëzon pjesëmarrjen me shtetësinë e operatorit dhe i detyron autoritetet kontraktore të garantojnë trajtim të barabartë dhe jodiskriminues (neni 3). Operatori i huaj i paraqet dokumentet në formën që kërkon legjislacioni për njohjen e dokumenteve të huaja, në praktikë me apostilë dhe përkthim të noterizuar; kur një dokument nuk lëshohet në vendin e origjinës, ky fakt duhet provuar prej tij (neni 82, pika 4).",
      "Për grupet e operatorëve autoriteti kontraktor nuk mund të kërkojë një formë të veçantë juridike për dorëzimin e ofertës (neni 14, pika 2). Shoqëritë italiane që marrin pjesë bashkë me një partner shqiptar i ndjek drejtpërdrejt në italisht, nga marrëveshja e bashkimit deri te ankesa.",
    ],
    guidesTitle: "Shkrime të lidhura",
    guides: [],
    cta: {
      text: "Është publikuar njoftimi i fituesit ose keni vërejtje për dokumentet e tenderit? Afati është 7 ose 10 ditë. Dërgoni dokumentet dhe merrni vlerësimin brenda një ose dy ditësh.",
      button: "Dërgoni dokumentet",
    },
    faqTitle: "Pyetje të shpeshta për prokurimet",
    faq: [
      {
        q: "Sa është afati për t'u ankuar në një procedurë prokurimi?",
        a: "10 ditë në procedurat mbi kufirin e lartë monetar dhe 7 ditë në ato nën këtë kufi. Afati nis nga publikimi i njoftimit të kontratës, kur kundërshtohen dokumentet e tenderit, dhe nga publikimi i njoftimit të fituesit, kur kundërshtohet vlerësimi (neni 110 i Ligjit nr. 162/2020). Të shtunat, të dielat dhe festat zyrtare llogariten; vetëm kur dita e fundit bie në njërën prej tyre, afati mbaron ditën e punës që vjen pas. Pas afatit ankesa nuk shqyrtohet më.",
      },
      {
        q: "Ku paraqitet ankesa dhe a pezullohet procedura?",
        a: "Ankesa dërgohet njëkohësisht tek autoriteti kontraktor dhe te Komisioni i Prokurimit Publik, vetëm në rrugë elektronike, përmes Sistemit të Ankesave Elektronike. Me regjistrimin e saj procedura pezullohet deri në vendimin e KPP-së; Komisioni mund ta lejojë vazhdimin me vendim të ndërmjetëm kur pezullimi dëmton interesin publik, autoritetin kontraktor ose ofertuesit (nenet 111, 112 dhe 118).",
      },
      {
        q: "A paguhet tarifë për ankesën?",
        a: "Po. Tarifa paguhet me paraqitjen e ankesës dhe caktohet me vendim të Këshillit të Ministrave, si përqindje e vlerës së procedurës. Sipas nenit 120, ajo i kthehet ankimuesit kur ankesa pranohet plotësisht ose pjesërisht, ndërsa kur ankesa tërhiqet nuk kthehet (neni 117). Masën e saktë për procedurën tuaj e llogarisim para se të vendosni.",
      },
      {
        q: "Çfarë mund të bëj nëse KPP-ja e refuzon ankesën?",
        a: "Vendimi i KPP-së kundërshtohet në Gjykatën Administrative të Apelit (neni 121). Padia nuk pezullon as procedurën, as lidhjen e kontratës, as zbatimin e saj. Kur kontrata është lidhur ndërkohë, mbrojtja kalon te dëmshpërblimi për humbjet e shkaktuara nga shkelja e ligjit.",
      },
      {
        q: "Për çfarë mund të përjashtohet një operator nga prokurimet?",
        a: "Sipas nenit 78, APP-ja e përjashton operatorin nga e drejta për të fituar kontrata publike, për një periudhë nga 3 muaj deri në 3 vjet, kur ka dorëzuar dokumente me të dhëna të rreme për qëllime kualifikimi, kur është tërhequr mbi pesë herë brenda një viti kalendarik nga nënshkrimi i kontratës, ose kur ka vendim të formës së prerë të Autoritetit të Konkurrencës për marrëveshje në oferta. Vendimi i APP-së kundërshtohet në gjykatën administrative (neni 130, pika 4).",
      },
    ],
    linkLabel: "Avokat për prokurime publike",
    serviceType: "Prokurimi publik dhe e drejta administrative",
  },

  en: {
    metaTitle: "Public Procurement Lawyer in Albania",
    metaDescription:
      "Complaints on tender documents and bid evaluation, representation before the Public Procurement Commission and the Administrative Court of Appeal in Albania.",
    title: "Public Procurement Lawyer in Albania",
    subtitle:
      "Complaints on tender documents and on the evaluation of bids, representation before the Public Procurement Commission and the Administrative Court of Appeal, under Law No. 162/2020.",
    intro: [
      "In Albanian public procurement the deadline to complain is 7 or 10 days, and a bidder who misses it can no longer complain, either to the contracting authority or to the Public Procurement Commission (Article 110 of Law No. 162/2020). The work therefore starts on the day the notice is published, not on the day the deadline expires.",
      "I represent economic operators in complaints before the Public Procurement Commission (KPP) and in claims against its decisions before the Administrative Court of Appeal. Each complaint is built on the tender documents, on the bid as submitted and on the KPP's earlier decisions in similar cases, which are public.",
    ],
    areasTitle: "What I handle",
    areas: [
      {
        title: "Complaints on tender documents",
        text: "Qualification criteria unrelated to the subject of the contract, technical specifications tailored to a single operator, deadlines that cannot be met. The complaint is filed within 10 days of publication of the contract notice in procedures above the high monetary threshold and within 7 days in those below it (Article 110(1)).",
      },
      {
        title: "Complaints on the evaluation of bids",
        text: "Unfounded disqualification of your bid, or qualification of a bid that does not meet the criteria. The deadline is 10 or 7 days from publication of the winner notice, depending on the value of the procedure (Article 110(2)).",
      },
      {
        title: "Defending a winning bid",
        text: "When a competitor challenges a ranking in which you are the winner, you may submit your arguments as an interested operator: within 7 days of publication of the complaint by the KPP in procedures above the high threshold and within 5 days in the others (Article 113).",
      },
      {
        title: "Claims against KPP decisions",
        text: "A KPP decision is final at administrative level and is challenged before the Administrative Court of Appeal (Article 121). The claim does not suspend the signing of the contract, so the relief sought and the evidence are prepared with damages in mind as well.",
      },
      {
        title: "Exclusion by the APP and disqualification",
        text: "The Public Procurement Agency (APP) may exclude an operator from the right to win public contracts for a period from 3 months to 3 years (Article 78). I represent the operator in the proceedings before the APP and in the administrative court, and in presenting evidence of the measures taken, by which an operator facing disqualification may demonstrate its reliability (Article 76(6)).",
      },
      {
        title: "Preparing the bid",
        text: "The agreement between the members of a group of economic operators, reliance on the capacities of other entities (Article 84), a check of the qualification documents before submission and the explanations for an abnormally low tender, which must be given in writing within three working days (Article 93).",
      },
    ],
    processTitle: "How a complaint proceeds",
    process: [
      {
        title: "Review within the deadline",
        text: "Send the tender documents or the winner notice as soon as they are published. Within one or two days you receive an assessment: which grounds have a basis in the law and in KPP practice and which do not.",
      },
      {
        title: "Filing the complaint",
        text: "The complaint is sent at the same time to the contracting authority and to the KPP, through the Electronic Complaints System (Article 111), together with payment of the fee. Once it is registered, the procurement procedure is suspended until the KPP decides (Article 112).",
      },
      {
        title: "Administrative review",
        text: "The contracting authority must respond within 5 days of registration of the complaint or, where the evaluation is challenged, of the end of the period for interested operators' arguments (Article 114). The KPP decides on whatever is not accepted: no later than 30 days after receiving the file in procedures above the high monetary threshold and 20 days in those below it (Article 115).",
      },
      {
        title: "Court, when needed",
        text: "If the KPP decision is wrong, the case is brought before the Administrative Court of Appeal within the time limit set by the law on administrative courts. The file is the one built from the first complaint.",
      },
    ],
    abroadTitle: "Foreign economic operators",
    abroad: [
      "Law No. 162/2020 does not make participation depend on the operator's nationality and requires contracting authorities to guarantee equal and non-discriminatory treatment (Article 3). A foreign operator submits its documents in the form required by the legislation on recognition of foreign documents, in practice with an apostille and a certified Albanian translation; where a document is not issued in the country of origin, the operator has to prove that fact (Article 82(4)).",
      "For groups of operators, the contracting authority may not require a specific legal form in order to submit a bid (Article 14(2)). I assist foreign companies bidding with an Albanian partner in English or Italian, from the consortium agreement to the complaint.",
    ],
    guidesTitle: "Related articles",
    guides: [],
    cta: {
      text: "Has the winner notice been published, or do you have objections to the tender documents? The deadline is 7 or 10 days. Send the documents and receive an assessment within one or two days.",
      button: "Send the documents",
    },
    faqTitle: "Frequently asked questions on procurement",
    faq: [
      {
        q: "What is the deadline to challenge a tender in Albania?",
        a: "10 days in procedures above the high monetary threshold and 7 days in those below it. The period runs from publication of the contract notice, when the tender documents are challenged, and from publication of the winner notice, when the evaluation is challenged (Article 110 of Law No. 162/2020). Saturdays, Sundays and public holidays count; only when the last day falls on one of them does the period end on the next working day. After the deadline the complaint is no longer examined.",
      },
      {
        q: "Where is the complaint filed, and does it suspend the procedure?",
        a: "The complaint is sent at the same time to the contracting authority and to the Public Procurement Commission, electronically only, through the Electronic Complaints System. Once it is registered the procedure is suspended until the KPP decides; the Commission may allow it to continue by interim decision where the suspension harms the public interest, the contracting authority or the bidders (Articles 111, 112 and 118).",
      },
      {
        q: "Is there a fee for the complaint?",
        a: "Yes. The fee is paid when the complaint is filed and is set by decision of the Council of Ministers as a percentage of the value of the procedure. Under Article 120 it is refunded when the complaint is upheld in whole or in part; it is not refunded when the complaint is withdrawn (Article 117). We calculate the exact amount for your procedure before you decide.",
      },
      {
        q: "What can I do if the KPP rejects the complaint?",
        a: "The KPP decision is challenged before the Administrative Court of Appeal (Article 121). The claim suspends neither the procedure, nor the signing of the contract, nor its performance. Where the contract has been signed in the meantime, the remedy becomes compensation for the losses caused by the breach of the law.",
      },
      {
        q: "On what grounds can an operator be excluded from procurement?",
        a: "Under Article 78, the APP excludes an operator from the right to win public contracts, for a period from 3 months to 3 years, where it has submitted documents containing false information for qualification purposes, where it has withdrawn from signing a contract more than five times within a calendar year, or where there is a final decision of the Competition Authority on bid rigging. The APP decision is challenged before the administrative court (Article 130(4)).",
      },
    ],
    linkLabel: "Public procurement lawyer",
    serviceType: "Public procurement and administrative law",
  },

  it: {
    metaTitle: "Avvocato per appalti pubblici in Albania",
    metaDescription:
      "Ricorsi contro i documenti di gara e la valutazione delle offerte, assistenza davanti alla Commissione per gli Appalti Pubblici albanese. In italiano.",
    title: "Avvocato per appalti pubblici in Albania",
    subtitle:
      "Ricorsi contro i documenti di gara e contro la valutazione delle offerte, assistenza davanti alla Commissione per gli Appalti Pubblici (KPP) e alla Corte d'Appello Amministrativa, secondo la legge albanese n. 162/2020.",
    intro: [
      "Negli appalti pubblici albanesi il termine per ricorrere è di 7 o di 10 giorni, e chi lo lascia scadere non può più ricorrere, né davanti alla stazione appaltante né davanti alla Commissione per gli Appalti Pubblici (articolo 110 della legge n. 162/2020). Il lavoro comincia quindi il giorno in cui l'avviso è pubblicato, non quello in cui il termine scade.",
      "Assisto gli operatori economici nei ricorsi davanti alla Commissione per gli Appalti Pubblici (KPP) e nelle impugnazioni delle sue decisioni davanti alla Corte d'Appello Amministrativa. Ogni ricorso si fonda sui documenti di gara, sull'offerta presentata e sulle decisioni precedenti della KPP in casi analoghi, che sono pubbliche.",
    ],
    areasTitle: "Di che cosa mi occupo",
    areas: [
      {
        title: "Ricorsi contro i documenti di gara",
        text: "Criteri di qualificazione estranei all'oggetto del contratto, specifiche tecniche ritagliate su un solo operatore, termini impossibili da rispettare. Il ricorso si presenta entro 10 giorni dalla pubblicazione del bando nelle procedure sopra la soglia monetaria superiore ed entro 7 giorni in quelle sotto tale soglia (articolo 110, comma 1).",
      },
      {
        title: "Ricorsi contro la valutazione delle offerte",
        text: "Esclusione ingiustificata della vostra offerta, oppure ammissione di un'offerta che non soddisfa i criteri. Il termine è di 10 o di 7 giorni dalla pubblicazione dell'avviso di aggiudicazione, secondo il valore della procedura (articolo 110, comma 2).",
      },
      {
        title: "Difesa dell'offerta aggiudicataria",
        text: "Quando un concorrente ricorre contro la graduatoria in cui siete primi, potete presentare le vostre argomentazioni come operatore interessato: entro 7 giorni dalla pubblicazione del ricorso da parte della KPP nelle procedure sopra la soglia superiore ed entro 5 giorni nelle altre (articolo 113).",
      },
      {
        title: "Impugnazione delle decisioni della KPP",
        text: "La decisione della KPP è definitiva in via amministrativa e si impugna davanti alla Corte d'Appello Amministrativa (articolo 121). Il giudizio non sospende la stipula del contratto: domanda e prove si preparano tenendo conto anche del risarcimento.",
      },
      {
        title: "Esclusione da parte dell'APP",
        text: "L'Agenzia per gli Appalti Pubblici (APP) può escludere un operatore dal diritto di aggiudicarsi contratti pubblici per un periodo da 3 mesi a 3 anni (articolo 78). Assisto l'operatore nel procedimento davanti all'APP e davanti al giudice amministrativo, e nella prova delle misure adottate, con le quali l'operatore che si trova in una causa di esclusione può dimostrare la propria affidabilità (articolo 76, comma 6).",
      },
      {
        title: "Preparazione dell'offerta",
        text: "Accordo tra i membri del raggruppamento di operatori economici, avvalimento delle capacità di altri soggetti (articolo 84), controllo dei documenti di qualificazione prima della presentazione e giustificazioni dell'offerta anormalmente bassa, da fornire per iscritto entro tre giorni lavorativi (articolo 93).",
      },
    ],
    processTitle: "Come si svolge un ricorso",
    process: [
      {
        title: "Esame entro il termine",
        text: "Mi inviate i documenti di gara o l'avviso di aggiudicazione appena pubblicati. Entro uno o due giorni ricevete la valutazione: quali motivi hanno fondamento nella legge e nella prassi della KPP e quali no.",
      },
      {
        title: "Presentazione del ricorso",
        text: "Il ricorso è inviato contemporaneamente alla stazione appaltante e alla KPP, tramite il Sistema dei Ricorsi Elettronici (articolo 111), insieme al pagamento della tassa. Con la registrazione la procedura di gara è sospesa fino alla decisione della KPP (articolo 112).",
      },
      {
        title: "Esame in via amministrativa",
        text: "La stazione appaltante si pronuncia entro 5 giorni dalla registrazione del ricorso oppure, quando si contesta la valutazione, dalla scadenza del termine per le argomentazioni degli operatori interessati (articolo 114). Sulla parte non accolta decide la KPP: non oltre 30 giorni dal ricevimento della documentazione nelle procedure sopra la soglia monetaria superiore e 20 giorni in quelle sotto tale soglia (articolo 115).",
      },
      {
        title: "Il giudice, quando serve",
        text: "Se la decisione della KPP è errata, la causa è portata davanti alla Corte d'Appello Amministrativa nel termine previsto dalla legge sui tribunali amministrativi. Il fascicolo è quello costruito fin dal primo ricorso.",
      },
    ],
    abroadTitle: "Imprese italiane nelle gare albanesi",
    abroad: [
      "La legge n. 162/2020 non subordina la partecipazione alla nazionalità dell'operatore e impone alle stazioni appaltanti parità di trattamento e non discriminazione (articolo 3). L'operatore straniero presenta i documenti nella forma richiesta dalla legislazione sul riconoscimento dei documenti esteri, in pratica con apostille e traduzione giurata in albanese; se un documento non viene rilasciato nel paese d'origine, spetta all'operatore provarlo (articolo 82, comma 4).",
      "Ai raggruppamenti di operatori la stazione appaltante non può chiedere una forma giuridica particolare per presentare l'offerta (articolo 14, comma 2). Ho studiato giurisprudenza all'Università di Camerino e seguo direttamente in italiano le imprese che partecipano con un partner albanese, dall'accordo di raggruppamento al ricorso.",
    ],
    guidesTitle: "Articoli collegati",
    guides: [],
    cta: {
      text: "È stato pubblicato l'avviso di aggiudicazione o avete rilievi sui documenti di gara? Il termine è di 7 o di 10 giorni. Inviate i documenti e ricevete la valutazione entro uno o due giorni.",
      button: "Inviate i documenti",
    },
    faqTitle: "Domande frequenti sugli appalti",
    faq: [
      {
        q: "Qual è il termine per impugnare una gara in Albania?",
        a: "10 giorni nelle procedure sopra la soglia monetaria superiore e 7 giorni in quelle sotto tale soglia. Il termine decorre dalla pubblicazione del bando, quando si contestano i documenti di gara, e dalla pubblicazione dell'avviso di aggiudicazione, quando si contesta la valutazione (articolo 110 della legge n. 162/2020). Sabati, domeniche e festività si contano; solo se l'ultimo giorno cade in uno di essi il termine scade il primo giorno lavorativo successivo. Scaduto il termine, il ricorso non viene più esaminato.",
      },
      {
        q: "Dove si presenta il ricorso e la procedura viene sospesa?",
        a: "Il ricorso è inviato contemporaneamente alla stazione appaltante e alla Commissione per gli Appalti Pubblici, solo per via elettronica, tramite il Sistema dei Ricorsi Elettronici. Con la registrazione la procedura è sospesa fino alla decisione della KPP; la Commissione può autorizzarne la prosecuzione con decisione interlocutoria se la sospensione danneggia l'interesse pubblico, la stazione appaltante o gli offerenti (articoli 111, 112 e 118).",
      },
      {
        q: "Il ricorso è soggetto a una tassa?",
        a: "Sì. La tassa si paga alla presentazione del ricorso ed è fissata con decisione del Consiglio dei Ministri, in percentuale sul valore della procedura. Secondo l'articolo 120 viene restituita quando il ricorso è accolto in tutto o in parte; non viene restituita in caso di rinuncia (articolo 117). L'importo esatto per la vostra procedura viene calcolato prima che decidiate.",
      },
      {
        q: "Che cosa si può fare se la KPP respinge il ricorso?",
        a: "La decisione della KPP si impugna davanti alla Corte d'Appello Amministrativa (articolo 121). Il giudizio non sospende né la procedura, né la stipula del contratto, né la sua esecuzione. Se nel frattempo il contratto è stato stipulato, la tutela diventa il risarcimento delle perdite causate dalla violazione della legge.",
      },
      {
        q: "Per quali motivi un operatore può essere escluso dagli appalti?",
        a: "Secondo l'articolo 78, l'APP esclude l'operatore dal diritto di aggiudicarsi contratti pubblici, per un periodo da 3 mesi a 3 anni, quando ha presentato documenti con dati falsi ai fini della qualificazione, quando si è ritirato più di cinque volte in un anno solare dalla firma del contratto, oppure quando esiste una decisione definitiva dell'Autorità della Concorrenza per intese sulle offerte. La decisione dell'APP si impugna davanti al giudice amministrativo (articolo 130, comma 4).",
      },
    ],
    linkLabel: "Avvocato per appalti pubblici in Albania",
    serviceType: "Appalti pubblici e diritto amministrativo",
  },
};
