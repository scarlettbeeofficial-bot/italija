// Sadržaj igre. Svaki grad je jedna lekcija.
// reci:  "italijanski|srpski"
// izbor: [rečenica sa ___ (ili pitanje), tačno, [netačno...], prevod, objašnjenje]
// upis:  [rečenica sa ___, tačno, prevod, objašnjenje]
// red:   [italijanska rečenica, prevod]
// Novi grad se dodaje tako što se popuni isti oblik; ključevi napretka zavise od teksta stavke.
const GLAGOLI={
 essere:["biti","sono","sei","è","siamo","siete","sono"],
 avere:["imati","ho","hai","ha","abbiamo","avete","hanno"],
 chiamarsi:["zvati se","mi chiamo","ti chiami","si chiama"],
 lavorare:["raditi","lavoro","lavori","lavora","lavoriamo","lavorate","lavorano"],
 abitare:["stanovati","abito","abiti","abita","abitiamo","abitate","abitano"],
 parlare:["govoriti","parlo","parli","parla","parliamo","parlate","parlano"],
 prendere:["uzeti","prendo","prendi","prende","prendiamo","prendete","prendono"],
 leggere:["čitati","leggo","leggi","legge","leggiamo","leggete","leggono"],
 aprire:["otvoriti","apro","apri","apre","apriamo","aprite","aprono"],
 partire:["otputovati","parto","parti","parte","partiamo","partite","partono"],
 dormire:["spavati","dormo","dormi","dorme","dormiamo","dormite","dormono"],
 finire:["završiti","finisco","finisci","finisce","finiamo","finite","finiscono"],
 capire:["razumeti","capisco","capisci","capisce","capiamo","capite","capiscono"],
 preferire:["više voleti","preferisco","preferisci","preferisce","preferiamo","preferite","preferiscono"],
 andare:["ići","vado","vai","va","andiamo","andate","vanno"],
 venire:["doći","vengo","vieni","viene","veniamo","venite","vengono"],
 fare:["raditi, praviti","faccio","fai","fa","facciamo","fate","fanno"],
 stare:["biti, osećati se","sto","stai","sta","stiamo","state","stanno"],
 dare:["dati","do","dai","dà","diamo","date","danno"],
 sapere:["znati","so","sai","sa","sappiamo","sapete","sanno"],
 uscire:["izaći","esco","esci","esce","usciamo","uscite","escono"],
 giocare:["igrati","gioco","giochi","gioca","giochiamo","giocate","giocano"],
 pagare:["platiti","pago","paghi","paga","paghiamo","pagate","pagano"],
 bere:["piti","bevo","bevi","beve","beviamo","bevete","bevono"],
 dire:["reći","dico","dici","dice","diciamo","dite","dicono"],
 rimanere:["ostati","rimango","rimani","rimane","rimaniamo","rimanete","rimangono"],
 potere:["moći","posso","puoi","può","possiamo","potete","possono"],
 volere:["hteti","voglio","vuoi","vuole","vogliamo","volete","vogliono"],
 dovere:["morati","devo","devi","deve","dobbiamo","dovete","devono"]
};
const LICA=["io","tu","lui / lei","noi","voi","loro"];
const PRED={di:["del","dello","dell'","della","dei","degli","delle"],a:["al","allo","all'","alla","ai","agli","alle"],da:["dal","dallo","dall'","dalla","dai","dagli","dalle"],in:["nel","nello","nell'","nella","nei","negli","nelle"],su:["sul","sullo","sull'","sulla","sui","sugli","sulle"]};
const CLAN=["il","lo","l'","la","i","gli","le"];

const GRADOVI=[
{id:"roma",ime:"Roma",sr:"Rim",lekcija:"Uvodna lekcija",naslov:"Benvenuti!",opis:"Avion sleće. Predstavi se, broj do 30 i naruči prvu kafu.",
 reci:`la finestra|prozor
la notte|noć
il pesce|riba
la borsa|torba
il treno|voz
l'aereo|avion
il libro|knjiga
la chiave|ključ
il gelato|sladoled
la macchina|auto
la casa|kuća
l'isola|ostrvo
l'albero|drvo
lo zaino|ranac
lo zio|ujak, stric
lo stivale|čizma
il museo|muzej
il fratello|brat
la sorella|sestra
la famiglia|porodica
il figlio|sin
lo zucchero|šećer
il ghiaccio|led
l'insegnante|nastavnik
la canzone|pesma
la doccia|tuš
la cucina|kuhinja
aperto|otvoren
alto|visok
nuovo|nov
piccolo|mali
oggi|danas`,
 stanice:[
 {t:"reci",ime:"Aerodrom",opis:"Prve reči"},
 {t:"mnozina",ime:"Piazza Navona",opis:"Član i množina",imenice:`il gatto|i gatti|mačka
il libro|i libri|knjiga
il pesce|i pesci|riba
lo studente|gli studenti|student
lo zaino|gli zaini|ranac
lo zio|gli zii|ujak, stric
l'albero|gli alberi|drvo
l'aereo|gli aerei|avion
la casa|le case|kuća
la finestra|le finestre|prozor
la chiave|le chiavi|ključ
la notte|le notti|noć
l'isola|le isole|ostrvo
l'opera|le opere|opera, delo
l'amico|gli amici|prijatelj
l'amica|le amiche|prijateljica
il caffè|i caffè|kafa
la città|le città|grad
lo sport|gli sport|sport
il problema|i problemi|problem
il medico|i medici|lekar
l'albergo|gli alberghi|hotel
il film|i film|film
la foto|le foto|fotografija
la farmacia|le farmacie|apoteka
l'esercizio|gli esercizi|vežba`},
 {t:"mix",ime:"Recepcija",opis:"Essere, avere, chiamarsi",glagoli:["essere","avere","chiamarsi"],izbor:[
  ["Ciao, io ___ Ana.","sono",["è","sei"],"Ćao, ja sam Ana.","Uz io ide sono."],
  ["Voi ___ americani?","siete",["siamo","sono"],"Jeste li vi Amerikanci?","Uz voi ide siete."],
  ["Paolo ___ 11 anni.","ha",["è","hanno"],"Paolo ima 11 godina.","Godine se u italijanskom imaju: avere, ne essere."],
  ["Maria ___ due fratelli.","ha",["hanno","hai"],"Marija ima dva brata.","Maria je lei, dakle ha."],
  ["Loro ___ brasiliani.","sono",["è","siete"],"Oni su Brazilci.","Sono je i za io i za loro."],
  ["Quanti anni ___?","hai",["sei","hanno"],"Koliko imaš godina?","Pitanje je za tu: hai."],
  ["Lei ___ Carla.","si chiama",["ti chiami","mi chiama"],"Ona se zove Karla.","Mi chiamo, ti chiami, si chiama."],
  ["Le ragazze sono ___.","spagnole",["spagnola","spagnoli"],"Devojke su Španjolke.","Ženski rod množine od -a je -e."],
  ["I ragazzi sono ___.","italiani",["italiano","italiane"],"Momci su Italijani.","Muški rod množine od -o je -i."],
  ["Koja rečenica je tačna?","Noi siamo italiani.",["Noi siamo italiano.","Noi sono italiani."],"Mi smo Italijani.","Noi traži siamo i pridev u množini."],
  ["Koja rečenica je tačna?","Lei è inglese.",["Lei è inglesa.","Lei ha inglese."],"Ona je Engleskinja.","Pridevi na -e imaju isti oblik za oba roda."],
  ["Koja rečenica je tačna?","Chi è questa ragazza?",["Chi sei questa ragazza?","Chi ha questa ragazza?"],"Ko je ova devojka?","Questa ragazza je lei, dakle è."]]},
 {t:"mix",ime:"Trastevere",opis:"Brojevi i rečenice",brojevi:[3,7,8,11,12,13,14,15,16,17,18,19,21,23,24,27,28,30],red:[
  ["Io ho le chiavi della macchina","Ja imam ključeve od auta."],
  ["Come ti chiami e quanti anni hai","Kako se zoveš i koliko imaš godina?"],
  ["Questa è la macchina di Paolo","Ovo je Paolov auto."],
  ["Le finestre della casa sono aperte","Prozori kuće su otvoreni."],
  ["Lui è australiano e io sono italiana","On je Australijanac, a ja sam Italijanka."],
  ["Gli studenti di italiano sono molti","Studenata italijanskog ima mnogo."],
  ["Hai un fratello o una sorella","Imaš li brata ili sestru?"]]},
 {t:"dijalog",ime:"Bar Colosseo",opis:"Naruči kafu",osoba:"Marco, barista",koraci:[
  ["Buongiorno! Benvenuta a Roma!","Dobar dan! Dobro došla u Rim!",[["Buongiorno! Grazie!",1],["Buonanotte! Grazie!",0,"Buonanotte se kaže tek pred spavanje."],["Piacere, ho Roma!",0,"Ovo znači „imam Rim“."]]],
  ["Io sono Marco. E tu, come ti chiami?","Ja sam Marko. A ti, kako se zoveš?",[["Si chiama Ana.",0,"Si chiama je „on/ona se zove“."],["Mi chiamo Ana, piacere!",1],["Ti chiami Ana.",0,"Ti chiami je „ti se zoveš“."]]],
  ["Piacere! Sei spagnola?","Drago mi je! Jesi li Španjolka?",[["No, ho serba.",0,"Za nacionalnost ide essere: sono."],["No, sono serbo.",0,"Ana je ženskog roda: serba."],["No, sono serba.",1]]],
  ["Ah, che bello! E quanti anni hai?","A, baš lepo! A koliko imaš godina?",[["Ho ventotto anni.",1],["Sono ventotto anni.",0,"Godine se imaju: ho ... anni."],["Ha ventotto anni.",0,"Ha je za lui/lei."]]],
  ["Allora, che cosa prendi?","Dakle, šta uzimaš?",[["Uno cappuccino, per favore.",0,"Ispred c + samoglasnik ide un."],["Un cappuccino, per favore.",1],["La cappuccino, per favore.",0,"Cappuccino je muškog roda."]]],
  ["Con lo zucchero?","Sa šećerom?",[["Sì, grazie! E anche un gelato.",1],["Sì, prego! E anche una gelato.",0,"Gelato je muškog roda, a „hvala“ je grazie."],["No, sono lo zucchero.",0,"Ovo znači „ne, ja sam šećer“."]]],
  ["Ecco a te! Buona giornata!","Izvoli! Prijatan dan!",[["Piacere mio fratello!",0,"Ovo je „drago mi je, moj brate“."],["Grazie, ciao!",1],["Come ti chiami?",0,"To smo već pitali."]]]]}]
},
{id:"firenze",ime:"Firenze",sr:"Firenca",lekcija:"Lekcija 1",naslov:"Un nuovo inizio",opis:"Novi posao, nove kolege. Pitaj za put i opiši koga vidiš.",
 reci:`il giornale|novine
l'ufficio|kancelarija
il collega|kolega
il lavoro|posao
la metro|metro
il centro|centar
l'appuntamento|sastanak
la fermata|stanica (autobuska)
il ristorante|restoran
l'edicola|kiosk
la pronuncia|izgovor
la vacanza|odmor
straniero|stranac
simpatico|simpatičan
antipatico|nesimpatičan
gentile|ljubazan
scortese|neljubazan
allegro|veseo
triste|tužan
contento|zadovoljan
basso|nizak
magro|mršav
giovane|mlad
anziano|star (čovek)
biondo|plavokos
gli occhi|oči
i capelli|kosa
il naso|nos
la testa|glava
la bocca|usta
il viso|lice
la mano|ruka, šaka
spedire|poslati
pulire|čistiti
scendere|sići`,
 stanice:[
 {t:"reci",ime:"Santa Maria Novella",opis:"Posao i izgled"},
 {t:"glagoli",ime:"Prvi radni dan",opis:"Glagoli na -are, -ere, -ire",glagoli:["lavorare","abitare","parlare","prendere","leggere","aprire","partire","dormire","finire","capire","preferire"]},
 {t:"mix",ime:"Uffizi",opis:"Un, uno, una i pridevi na -e",izbor:[
  ["___ studente","uno",["un","una"],"jedan student","Uno ide ispred s + suglasnik, z, ps, gn, y."],
  ["___ amica","un'",["un","una"],"jedna prijateljica","Ženski rod ispred samoglasnika: un' sa apostrofom."],
  ["___ amico","un",["un'","uno"],"jedan prijatelj","Muški rod nikad nema apostrof: un amico."],
  ["___ zaino","uno",["un","una"],"jedan ranac","Ispred z ide uno."],
  ["___ appuntamento","un",["un'","uno"],"jedan sastanak","Muški rod ispred samoglasnika: un, bez apostrofa."],
  ["___ ragazza dolce","una",["un'","uno"],"jedna slatka devojka","Ženski rod ispred suglasnika: una."],
  ["___ edicola","un'",["una","un"],"jedan kiosk","Edicola je ženskog roda i počinje samoglasnikom."],
  ["___ psicologo","uno",["un","una"],"jedan psiholog","Ispred ps ide uno."],
  ["___ problema","un",["una","uno"],"jedan problem","Problema se završava na -a, ali je muškog roda."],
  ["Le storie sono ___.","interessanti",["interessante","interessanta"],"Priče su zanimljive.","Pridevi na -e imaju -i u množini, za oba roda."],
  ["Gli uomini sono ___.","intelligenti",["intelligente","intelligenta"],"Muškarci su inteligentni.","Jednina -e, množina -i."],
  ["È una ragazza ___.","gentile",["gentila","gentili"],"To je ljubazna devojka.","Gentile je isto za muški i ženski rod."],
  ["Michela ha i capelli ___.","corti",["corto","corte"],"Mikela ima kratku kosu.","Capelli je muški rod množine."],
  ["Ha gli occhi ___.","verdi",["verde","verdo"],"Ima zelene oči.","Verde, u množini verdi."],
  ["Il contrario di alto è ___.","basso",["brutto","magro"],"Suprotno od visok je nizak.",""],
  ["Il contrario di allegro è ___.","triste",["gentile","giovane"],"Suprotno od veseo je tužan.",""]]},
 {t:"mix",ime:"Ponte Vecchio",opis:"Tu ili Lei, pitanja",izbor:[
  ["Signora, di ___ è?","dove",["come","chi"],"Gospođo, odakle ste?","Di dove je „odakle“."],
  ["Persiranje: „Kako se zovete?“","Come si chiama?",["Come ti chiami?","Come si chiami?"],"","Lei koristi 3. lice jednine."],
  ["Persiranje: „Izvinite, znate li gde je ulica Alberti?“","Scusi, sa dov'è via Alberti?",["Scusa, sai dov'è via Alberti?","Scusi, sai dov'è via Alberti?"],"","Scusi i sa idu uz Lei, scusa i sai uz tu."],
  ["Koji pozdrav je formalan?","ArrivederLa!",["Ci vediamo!","Ciao!"],"","La u ArrivederLa je Lei."],
  ["Da quanto tempo studi l'italiano? — Studio l'italiano ___ due anni.","da",["per","di"],"Učim italijanski dve godine.","Za radnju koja još traje: da + vreme."],
  ["Sono in Italia ___ studiare l'italiano.","per",["da","di"],"U Italiji sam zbog učenja italijanskog.","Cilj se izražava sa per + infinitiv."],
  ["Prendi il 22 e ___ all'ultima fermata.","scendi",["scende","scendo"],"Uzmi 22 i siđi na poslednjoj stanici.","Obraćaš se sa tu."],
  ["Abito ___ via Verdi.","in",["a","di"],"Stanujem u ulici Verdi.","Uz via i piazza ide in."],
  ["Sono ___ Parigi.","di",["da","a"],"Iz Pariza sam.","Essere di + grad."]],
  red:[
  ["Scusa per andare in centro","Izvini, kako se ide u centar?"],
  ["Sono qui da due giorni","Ovde sam dva dana."],
  ["Lavora in un giornale da due anni","Radi u novinama dve godine."],
  ["Ha i capelli lunghi e gli occhi neri","Ima dugu kosu i crne oči."],
  ["A che ora apre l'ufficio","U koliko sati se otvara kancelarija?"],
  ["Prendo la metro e in dieci minuti sono lì","Uzimam metro i za deset minuta sam tamo."],
  ["Non abito qui sono straniera","Ne stanujem ovde, strankinja sam."]]},
 {t:"dijalog",ime:"Caffè degli Artisti",opis:"Upoznaj koleginicu",osoba:"Giulia, koleginica",koraci:[
  ["Ciao! Sei nuova qui, vero?","Ćao! Nova si ovde, zar ne?",[["Sì, è il mio primo giorno di lavoro.",1],["Sì, è la mia prima giorno di lavoro.",0,"Giorno je muškog roda: il mio primo giorno."],["Sì, ho nuova.",0,"Treba essere: sono nuova."]]],
  ["Ben arrivata! Io sono Giulia. Di dove sei?","Dobro došla! Ja sam Đulija. Odakle si?",[["Sono da Belgrado.",0,"Uz essere ide di: sono di Belgrado."],["Sono di Belgrado, e tu?",1],["Abito Belgrado.",0,"Fali predlog: abito a Belgrado."]]],
  ["Io sono di Siena. Parli molto bene l'italiano!","Ja sam iz Sijene. Mnogo dobro govoriš italijanski!",[["Grazie! Studio l'italiano per sei mesi.",0,"Radnja i dalje traje, pa ide da: da sei mesi."],["Grazie! Studia l'italiano da sei mesi.",0,"Studia je 3. lice. Za io ide studio."],["Grazie! Studio l'italiano da sei mesi.",1]]],
  ["Complimenti! E dove abiti?","Svaka čast! A gde stanuješ?",[["Abito in via Verdi, vicino al centro.",1],["Abiti a via Verdi, vicino al centro.",0,"Za io: abito. Uz via ide in."],["Abito di via Verdi.",0,"Uz via ide in."]]],
  ["Anch'io! Prendi l'autobus la mattina?","I ja! Ideš li ujutru autobusom?",[["No, preferisci la metro.",0,"Za io: preferisco."],["No, preferisco la metro.",1],["No, preferiro la metro.",0,"Preferire dobija -isc-: preferisco."]]],
  ["Vedi quel ragazzo? È Fabio, il mio collega. Com'è, secondo te?","Vidiš onog momka? To je Fabio, moj kolega. Kakav je, po tebi?",[["È alto e biondo. Sembra simpatico!",1],["È alta e bionda. Sembra simpatica!",0,"Fabio je muškog roda: alto, biondo, simpatico."],["Ha alto e biondo.",0,"Osobine idu uz essere: è alto."]]],
  ["Sì, molto! Stasera mangiamo una pizza, alle otto. Vieni?","Da, baš! Večeras jedemo picu, u osam. Dolaziš?",[["Volentieri! A stasera!",1],["Buonanotte, piacere!",0,"Ovo ne odgovara na poziv."],["Volentieri! Da stasera!",0,"„Vidimo se večeras“ je A stasera!"]]]]}]
},
{id:"milano",ime:"Milano",sr:"Milano",lekcija:"Lekcija 2",naslov:"Tempo libero",opis:"Karta za tramvaj, poziv u Skalu i stan kod San Sira.",
 reci:`il tempo libero|slobodno vreme
la palestra|teretana
la piscina|bazen
la partita|utakmica
il biglietto|karta
la gita|izlet
l'impegno|obaveza
suonare|svirati
ballare|plesati
ascoltare|slušati
spegnere|ugasiti
purtroppo|nažalost
volentieri|rado
l'appartamento|stan
il soggiorno|dnevna soba
la camera da letto|spavaća soba
il bagno|kupatilo
il balcone|terasa
il ripostiglio|ostava
l'ascensore|lift
l'affitto|kirija
il piano|sprat
luminoso|svetao
comodo|udoban
la periferia|periferija
la tabaccheria|trafika
convalidare|overiti (kartu)
il passeggero|putnik
la corsa|vožnja
lunedì|ponedeljak
mercoledì|sreda
giovedì|četvrtak
venerdì|petak
domani|sutra
mezzogiorno|podne
mezzanotte|ponoć`,
 stanice:[
 {t:"reci",ime:"Stazione Centrale",opis:"Slobodno vreme i stan"},
 {t:"glagoli",ime:"Palestra",opis:"Nepravilni glagoli",glagoli:["andare","venire","fare","stare","dare","sapere","uscire","giocare","pagare","bere","dire","rimanere"]},
 {t:"mix",ime:"Teatro alla Scala",opis:"Potere, volere, dovere i pozivi",glagoli:["potere","volere","dovere"],izbor:[
  ["Mi dispiace, stasera non ___ venire.","posso",["puoi","può"],"Žao mi je, večeras ne mogu da dođem.","Io: posso."],
  ["Ragazzi, ___ bere un caffè con noi?","volete",["vogliono","vuoi"],"Društvo, hoćete li na kafu s nama?","Ragazzi su voi: volete."],
  ["Marco ___ studiare per l'esame.","deve",["devi","devo"],"Marko mora da uči za ispit.","Lui: deve."],
  ["Noi non ___ fare tardi stasera.","vogliamo",["volete","vogliono"],"Večeras ne želimo da se zadržimo do kasno.","Noi: vogliamo."],
  ["Posle modalnog glagola ide:","Devo partire",["Devo parto","Devo di partire"],"Moram da otputujem.","Modalni glagol + infinitiv, bez predloga."],
  ["Kako prihvataš poziv?","Volentieri!",["Ho già un impegno.","Magari un'altra volta."],"Rado!","Druga dva su učtiva odbijanja."],
  ["Kako učtivo odbijaš poziv?","Mi dispiace, non posso.",["D'accordo!","Perché no?"],"Žao mi je, ne mogu.",""],
  ["Che ne ___ di andare a teatro?","dici",["dice","fai"],"Šta kažeš da odemo u pozorište?","Che ne dici di + infinitiv."],
  ["Perché non ___ al mare domani?","andiamo",["andare","andato"],"Što ne bismo sutra na more?","Poziv: perché non + noi."]]},
 {t:"mix",ime:"Metro Duomo",opis:"Predlozi, sati i brojevi",sati:[[9,0],[6,35],[1,0],[8,5],[12,0],[3,20],[1,30],[8,45],[11,15],[4,48],[7,40],[2,10]],brojevi:[31,48,64,71,88,100,259,312,467,500,600,673,871,1000,1492,1988,2000],izbor:[
  ["Vado ___ centro in metro.","in",["a","al"],"Idem u centar metroom.","In centro, in ufficio, in città, in periferia."],
  ["Stasera andiamo ___ teatro.","a",["da","per"],"Večeras idemo u pozorište.","A teatro, a casa, a scuola, a letto."],
  ["Il fine settimana vado ___ mare.","al",["in","a"],"Vikendom idem na more.","Al mare, al cinema, al ristorante, al bar."],
  ["Vado ___ Antonio.","da",["a","in"],"Idem kod Antonija.","Kod osobe: da."],
  ["Parto ___ Venezia domani.","per",["in","a"],"Sutra putujem za Veneciju.","Partire per + odredište."],
  ["Vado a Roma ___ aereo.","in",["con","per"],"U Rim idem avionom.","Prevoz: in aereo, in treno, in autobus."],
  ["Vado al lavoro ___ piedi.","a",["in","con"],"Na posao idem peške.","A piedi je izuzetak."],
  ["Lucio viene ___ Palermo.","da",["di","per"],"Lučo dolazi iz Palerma.","Venire da + mesto."],
  ["Abito al ___ piano (3°).","terzo",["tre","terza"],"Stanujem na trećem spratu.","Redni broj se slaže sa piano."],
  ["L'ufficio è al ___ piano (8°).","ottavo",["otto","ottesimo"],"Kancelarija je na osmom spratu.","Do 10. su posebni oblici, od 11. ide -esimo."],
  ["Il giorno dopo mercoledì è ___.","giovedì",["martedì","venerdì"],"Dan posle srede je četvrtak.",""],
  ["„Svakog ponedeljka“ je:","il lunedì",["lunedì","lunedì prossimo"],"","Sa članom: svaki ponedeljak. Bez člana: ovaj."]],
  red:[
  ["Nel tempo libero gioco a tennis con gli amici","U slobodno vreme igram tenis s prijateljima."],
  ["Devo comprare il biglietto in tabaccheria","Moram da kupim kartu u trafici."],
  ["Il mio appartamento è piccolo ma luminoso","Moj stan je mali, ali svetao."],
  ["Quanto paghi di affitto al mese","Koliko plaćaš kiriju mesečno?"],
  ["Che ne dici di mangiare una pizza stasera","Šta kažeš da večeras pojedemo picu?"]]},
 {t:"dijalog",ime:"Tram 1",opis:"Kupi kartu i dogovori izlazak",osoba:"Lorenzo, prijatelj",koraci:[
  ["(U trafici) Buongiorno, mi dica!","Dobar dan, izvolite!",[["Buongiorno, voglio il tram.",0,"To znači „hoću tramvaj“. Treba ti karta, i to učtivo."],["Buongiorno, un biglietto per il tram, per favore.",1],["Buongiorno, un'abitazione, per favore.",0,"Abitazione je stan."]]],
  ["Ecco. Sono due euro e venti. Il biglietto è da convalidare, eh!","Izvolite. Dva evra i dvadeset. Kartu treba overiti!",[["Certo, convalido il biglietto sul tram. Grazie!",1],["Certo, convalidi il biglietto sul tram. Grazie!",0,"Za io: convalido."],["Certo, spengo il biglietto.",0,"Spegnere je „ugasiti“."]]],
  ["(Lorenzo zove) Pronto! Ciao, come stai?","Halo! Ćao, kako si?",[["Sono bene, grazie. E tu?",0,"Kako se osećaš ide sa stare: sto bene."],["Sto bene, grazie. E tu?",1],["Sta bene, grazie.",0,"Za io: sto."]]],
  ["Bene! Senti, ho due biglietti per la Scala. Sei libera venerdì sera?","Dobro! Slušaj, imam dve karte za Skalu. Jesi li slobodna u petak uveče?",[["Sì, volentieri! A che ora comincia?",1],["Sì, volentieri! Che ora comincia?",0,"Pitanje „u koliko sati“ je A che ora."],["Sì, purtroppo! A che ora?",0,"Purtroppo je „nažalost“."]]],
  ["Alle otto. Vieni in metro?","U osam. Dolaziš metroom?",[["No, vengo a piedi: abito in centro.",1],["No, vengo in piedi: abito in centro.",0,"In piedi je „stojeći“. Peške je a piedi."],["No, vado con piedi.",0,"Peške je a piedi."]]],
  ["Che fortuna! Dopo il teatro andiamo da Michela?","Blago tebi! Posle pozorišta idemo kod Mikele?",[["Mi dispiace, non posso: sabato devo partire presto.",1],["Mi dispiace, non posso: sabato devo parto presto.",0,"Posle devo ide infinitiv: partire."],["Mi dispiace, non può: sabato deve partire.",0,"Za io: posso, devo."]]],
  ["Va bene, magari un'altra volta. A venerdì!","U redu, možda drugi put. Vidimo se u petak!",[["D'accordo, a venerdì! Ciao!",1],["D'accordo, il venerdì! Ciao!",0,"Il venerdì je „petkom“. Ovde: a venerdì!"],["Ho già un impegno!",0,"Ana je upravo prihvatila poziv."]]]]}]
},
{id:"venezia",ime:"Venezia",sr:"Venecija",lekcija:"Lekcija 3",naslov:"In contatto",opis:"Mostovi, poruke i stan pun nameštaja. Gde je šta?",
 reci:`inviare|poslati (poruku)
il messaggio|poruka
la lettera|pismo
la busta|koverta
il pacco|paket
il portatile|laptop
la cartella|fascikla (na računaru)
scaricare|preuzeti (sa interneta)
condividere|podeliti
il cellulare|mobilni telefon
il mittente|pošiljalac
accanto a|pored
dentro|unutra, u
dietro|iza
davanti a|ispred
sotto|ispod
sopra|iznad
tra|između
vicino a|blizu
lontano da|daleko od
intorno a|oko, okolo
il divano|kauč
la poltrona|fotelja
il tappeto|tepih
lo specchio|ogledalo
l'armadio|orman
la scrivania|pisaći sto
il quadro|slika (na zidu)
il cuscino|jastuk
la parete|zid
il cassetto|fioka
la libreria|polica za knjige
lo sciopero|štrajk
forse|možda
verso le due|oko dva (sata)
la primavera|proleće
l'autunno|jesen`,
 stanice:[
 {t:"reci",ime:"Santa Lucia",opis:"Poruke i nameštaj"},
 {t:"predlozi",ime:"Ponte di Rialto",opis:"Del, nella, sugli..."},
 {t:"mix",ime:"Palazzo",opis:"Gde je šta: c'è, ci sono",izbor:[
  ["Nella piazza ___ una farmacia.","c'è",["ci sono","è"],"Na trgu ima jedna apoteka.","Jednina: c'è."],
  ["Sul divano ___ due cuscini.","ci sono",["c'è","sono"],"Na kauču su dva jastuka.","Množina: ci sono."],
  ["Oggi ___ molto traffico.","c'è",["ci sono","ha"],"Danas je velika gužva.","Traffico je jednina."],
  ["In Sicilia ___ delle isole bellissime.","ci sono",["c'è","stanno"],"Na Siciliji ima prelepih ostrva.","Isole je množina."],
  ["Pronto, ___ Matteo?","c'è",["è","ci sono"],"Halo, je li Mateo tu?","C'è Matteo? = je li tu."],
  ["Il tappeto è ___ il tavolino.","sotto",["dentro","tra"],"Tepih je ispod stočića.","Sotto i sopra idu bez predloga a."],
  ["La lettera è ___ busta.","nella",["sulla","alla"],"Pismo je u koverti.","In + la = nella."],
  ["Il quadro è ___ parete.","sulla",["nella","dalla"],"Slika je na zidu.","Su + la = sulla."],
  ["Il bar è accanto ___ Posta.","alla",["della","la"],"Bar je pored pošte.","Accanto a + la = accanto alla."],
  ["Il gatto è ___ all'armadio.","davanti",["tra","su"],"Mačka je ispred ormana.","Davanti a + l' = davanti all'."],
  ["Il tavolino è ___ le due poltrone.","tra",["intorno","vicino"],"Stočić je između dve fotelje.","Tra se nikad ne spaja sa članom."],
  ["L'università non è lontana ___ bar.","dal",["al","del"],"Fakultet nije daleko od bara.","Lontano da + il = dal."]],
  red:[
  ["Il televisore è accanto al camino","Televizor je pored kamina."],
  ["Le chiavi di casa sono nella mia borsa","Ključevi od kuće su u mojoj torbi."],
  ["Sulla scrivania ci sono dei libri","Na pisaćem stolu ima knjiga."],
  ["Il gatto dorme sotto il letto","Mačka spava ispod kreveta."]]},
 {t:"mix",ime:"Mercato di Rialto",opis:"Partitiv, moj i tvoj, meseci",brojevi:[2000,2860,6458,10500,21000,43900,505000,1000000],izbor:[
  ["Vado a comprare ___ pane.","del",["dello","un po'"],"Idem da kupim hleba.","Di + il = del. Un po' traži i di."],
  ["Vuoi ___ zucchero?","dello",["del","della"],"Hoćeš li šećera?","Lo zucchero, zato dello."],
  ["Compro ___ frutta.","della",["del","delle"],"Kupujem voća.","La frutta, zato della."],
  ["Stasera arrivano ___ amici.","degli",["dei","delle"],"Večeras dolaze neki prijatelji.","Gli amici, zato degli."],
  ["Vengono a cena ___ amiche.","delle",["degli","dei"],"Na večeru dolaze neke prijateljice.","Le amiche, zato delle."],
  ["Fanno ___ panini buonissimi.","dei",["degli","del"],"Prave odlične sendviče.","I panini, zato dei."],
  ["Gianni, quanto è bella la ___ casa!","tua",["tuo","sua"],"Đani, kako ti je lepa kuća!","Obraćaš se sa tu, a casa je ženskog roda."],
  ["Marco e il ___ professore partono per Milano.","suo",["sua","mio"],"Marko i njegov profesor putuju za Milano.","Slaže se sa professore, ne sa Marko."],
  ["Di chi è la penna? È di Anna, è la ___ penna.","sua",["suo","mia"],"Čija je olovka? Anina je, to je njena olovka.","Suo/sua gleda rod stvari, ne vlasnika."],
  ["Io ho un gatto. Il ___ gatto si chiama Gigi.","mio",["mia","suo"],"Imam mačka. Moj mačak se zove Điđi.",""],
  ["Aprile è in ___.","primavera",["autunno","inverno"],"April je u proleće.",""],
  ["Il mese dopo dicembre è ___.","gennaio",["giugno","febbraio"],"Mesec posle decembra je januar.",""],
  ["Il mese prima di settembre è ___.","agosto",["ottobre","luglio"],"Mesec pre septembra je avgust.",""],
  ["Neko ti kaže „Grazie!“. Ti odgovaraš:","Figurati!",["Ti ringrazio!","Magari!"],"Nema na čemu!","Još: prego, di niente, non c'è di che."],
  ["Ne znaš tačan odgovor. Kažeš:","Ma... non so.",["Certo!","Di niente!"],"Pa... ne znam.","Još: forse, penso di sì, boh."],
  ["Il treno parte ___ nove.","alle",["le","dalle"],"Voz polazi u devet.","U koliko sati: alle + sat."],
  ["La banca è aperta ___ 9 alle 13.","dalle",["alle","dai"],"Banka radi od 9 do 13.","Dalle ... alle."]]},
 {t:"dijalog",ime:"Casa sul canale",opis:"Pogledaj stan",osoba:"Signora Alessi, stanodavka",koraci:[
  ["Buongiorno! Lei è qui per l'appartamento?","Dobar dan! Vi ste ovde zbog stana?",[["Sì, buongiorno, signora! Ho un appuntamento alle dieci.",1],["Sì, ciao! Hai un appuntamento?",0,"Gospođi se persira: buongiorno, Lei."],["Sì, buongiorno! Ho un appuntamento le dieci.",0,"„U deset“ je alle dieci."]]],
  ["Prego, entri! Ecco il soggiorno. Le piace?","Izvolite, uđite! Evo dnevne sobe. Dopada li Vam se?",[["Bello! C'è molti mobili.",0,"Mobili je množina: ci sono."],["Bello! Ci sono un camino e un divano grande.",1],["Bello! Sono un camino.",0,"Ovo znači „ja sam kamin“."]]],
  ["Sì. Il tavolino è tra le poltrone, e il tappeto è...","Da. Stočić je između fotelja, a tepih je...",[["...sotto il tavolino, vedo.",1],["...sopra la lampada, vedo.",0,"Tepih iznad lampe bi bio čudan."],["...dentro il tavolino, vedo.",0,"Dentro je „unutar“."]]],
  ["Esatto! E il televisore è sulla parete.","Tačno! A televizor je na zidu.",[["E a che ora è il bagno?",0,"A che ora pita za vreme. Gde je: dov'è."],["E di chi è il bagno?",0,"Di chi je „čiji“."],["E dov'è il bagno?",1]]],
  ["Accanto alla camera da letto. C'è anche il wi-fi, sa?","Pored spavaće sobe. Ima i wi-fi, znate?",[["Perfetto! Posso inviare delle foto a mia sorella.",1],["Perfetto! Posso invio delle foto a mia sorella.",0,"Posle posso ide infinitiv: inviare."],["Perfetto! Posso inviare degli foto.",0,"Le foto, zato delle foto."]]],
  ["Certo! La fermata del vaporetto è davanti alla casa.","Naravno! Stanica vaporeta je ispred kuće.",[["Che bello! E quanto costa al mese?",1],["Che bello! E quanti costa dal mese?",0,"Quanto costa, i al mese za „mesečno“."],["Che bello! E quando costa?",0,"Quando je „kada“."]]],
  ["Ottocento euro. Ecco il mio numero, per ogni domanda.","Osamsto evra. Evo mog broja, za svako pitanje.",[["La ringrazio, signora. ArrivederLa!",1],["Ti ringrazio, signora. Ciao ciao!",0,"Uz persiranje: La ringrazio, ArrivederLa."],["Figurati, signora!",0,"Figurati je odgovor na hvala, i to neformalan."]]]]}]
},
{id:"napoli",ime:"Napoli",sr:"Napulj",lekcija:"Lekcija 4",naslov:"Buon fine settimana!",uskoro:1},
{id:"palermo",ime:"Palermo",sr:"Palermo",lekcija:"Lekcija 5",naslov:"Tempo di vacanze",uskoro:1}
];
