"use client";

// «Анаграммы» (word scramble): буквы слова перемешаны, собрать слово. Раунд —
// 60 секунд, очки = собранные слова. Буквы — кликом по плиткам или с клавиатуры,
// Backspace убирает последнюю. Слово проверяется, когда набраны все буквы.
// 🔒 Списки слов — свои на каждый язык (не перевод), без слов, у которых есть
// другая анаграмма-слово (garden/danger, ракета/карета): иначе верный ответ
// засчитался бы как ошибка. Рекорд — больше слов за раунд.

import { pluralLv } from "@/lib/plural-lv";
import { pluralLt } from "@/lib/plural-lt";
import { pluralSl } from "@/lib/plural-sl";
import { countRo } from "@/lib/plural-ro";
import { pluralCs } from "@/lib/plural-cs";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { pluralPl } from "@/lib/plural-pl";
import { pluralRu } from "@/lib/plural-ru";
import { loadBest, saveBest } from "./storage";

const ROUND_MS = 60_000;

const WORDS_EN = [
  "planet", "winter", "bridge", "pencil", "rocket", "market", "island", "doctor", "travel", "monkey",
  "summer", "guitar", "yellow", "button", "kitten", "purple", "school", "cookie", "butter", "ticket",
  "jacket", "office", "letter", "camera", "puzzle", "number", "memory", "family", "wizard", "basket",
  "dragon", "pepper", "spring", "coffee", "window", "thunder", "blanket", "morning", "chicken", "battery",
  "library", "balance", "captain", "diamond", "freedom", "lantern", "mystery", "pyramid", "journey", "compass",
  "sunrise", "picture", "holiday", "orange", "castle", "helmet", "garlic", "pirate", "violin", "carrot",
];

const WORDS_RU = [
  "дорога", "яблоко", "машина", "солнце", "облако", "письмо", "кружка", "бабочка", "учитель", "картина",
  "телефон", "подарок", "цветок", "лягушка", "черепаха", "неделя", "праздник", "музыка", "дерево", "остров",
  "гитара", "кровать", "звезда", "улитка", "морковь", "ладонь", "огурец", "медведь", "собака", "зеркало",
  "комната", "конфета", "тетрадь", "карандаш", "фонарь", "корабль", "капуста", "ромашка", "пингвин", "крокодил",
  "автобус", "подушка", "чемодан", "компас", "тюльпан", "снеговик", "радуга", "загадка", "колесо", "ракушка",
  "клубника", "шоколад", "молоко", "одеяло",
];

const WORDS_UK = [
  "дорога", "яблуко", "машина", "сонце", "хмара", "чашка", "метелик", "вчитель", "картина", "телефон",
  "подарунок", "квітка", "черепаха", "тиждень", "свято", "музика", "дерево", "пташка", "острів", "гітара",
  "ліжко", "зірка", "равлик", "морква", "долоня", "огірок", "ведмідь", "собака", "дзеркало", "кімната",
  "цукерка", "зошит", "олівець", "ліхтар", "корабель", "капуста", "ромашка", "каструля", "пінгвін", "крокодил",
  "автобус", "подушка", "валіза", "компас", "тюльпан", "сніговик", "веселка", "морозиво", "загадка", "колесо",
  "драбина", "полуниця", "шоколад", "молоко", "ковдра", "бджола", "книжка", "годинник",
];

// Немецкий (29.11.2026): без слов с другой анаграммой-словом (insel/linse, lampe/ampel, regal/lager, nebel/leben).
const WORDS_DE = [
  "garten", "blume", "sommer", "winter", "brücke", "schule", "kuchen", "apfel", "katze", "hammer",
  "zucker", "spiegel", "flasche", "drache", "zwiebel", "tomate", "gurke", "kerze", "kamera", "rakete",
  "gabel", "teller", "löffel", "schrank", "koffer", "pinsel", "elefant", "pinguin", "giraffe", "biene",
  "wolke", "sonne", "fenster", "tasche", "kissen", "decke", "bleistift", "schlüssel", "brille", "fahrrad",
  "laterne", "kompass", "honig", "zitrone", "karotte", "schnecke", "frosch", "geige", "trommel", "gitarre",
  "banane", "muschel", "abenteuer", "freund", "teppich", "erdbeere", "schokolade", "regenbogen",
];

// Español (30.11.2026): sin tildes (para escribir sin acentos) y sin palabras con otra anagrama común
// (excluidas pirata/patria, escuela/secuela, pelota/palote, planeta/plantea, tormenta/montarte,
// cuaderno/educaron, camino/camión, fresa/frase).
const WORDS_ES = [
  "ventana", "manzana", "guitarra", "tortuga", "elefante", "jirafa", "mariposa", "naranja", "cuchara", "tenedor",
  "ladrillo", "bicicleta", "estrella", "chocolate", "galleta", "zanahoria", "pimienta", "invierno", "domingo", "castillo",
  "cohete", "espejo", "botella", "maleta", "paraguas", "linterna", "caracol", "conejo", "tomate", "pepino",
  "cebolla", "familia", "puente", "lluvia", "aventura", "tesoro", "mochila", "tijeras", "pincel", "pintura",
  "martillo", "sombrero", "zapato", "bufanda", "abrigo", "almohada", "calabaza", "ballena", "caballo", "gallina",
  "oveja", "cangrejo", "hormiga", "girasol", "helado", "cuchillo", "mantequilla", "biblioteca", "trompeta", "tambor",
  "reloj", "zorro", "ventilador",
];

// Português (30.11.2026): sem acentos nem cedilha (digita-se em qualquer teclado) e sem palavras com outro
// anagrama comum (excluídas castelo/escolta, tesoura/estoura, mala/alma/lama, amor/roma).
const WORDS_PT = [
  "janela", "banana", "girafa", "tartaruga", "elefante", "borboleta", "laranja", "colher", "garfo", "tijolo",
  "bicicleta", "estrela", "chocolate", "biscoito", "cenoura", "pimenta", "inverno", "domingo", "foguete", "espelho",
  "garrafa", "lanterna", "caracol", "coelho", "tomate", "pepino", "cebola", "ponte", "chuva", "aventura",
  "tesouro", "mochila", "pincel", "pintura", "martelo", "sapato", "cachecol", "casaco", "travesseiro", "baleia",
  "cavalo", "galinha", "ovelha", "caranguejo", "formiga", "girassol", "sorvete", "manteiga", "biblioteca", "trompete",
  "tambor", "raposa", "ventilador", "cadeira", "abacaxi", "morango", "melancia", "caneta", "jardim", "piano",
];
// Italiano (30.11.2026): senza parole che hanno un altro anagramma comune (mela/lame, torta/trota, fiore/fiero, gelato/legato,
// drago/grado, sole/leso, coperta/porcate).
const WORDS_IT = [
  "giardino", "inverno", "estate", "ponte", "scuola", "gatto", "martello", "zucchero", "specchio", "bottiglia",
  "cipolla", "pomodoro", "cetriolo", "candela", "macchina", "razzo", "forchetta", "piatto", "cucchiaio", "armadio",
  "valigia", "pennello", "elefante", "pinguino", "giraffa", "nuvola", "finestra", "cuscino", "matita", "chiave",
  "occhiali", "bicicletta", "lanterna", "bussola", "miele", "limone", "carota", "lumaca", "violino", "tamburo",
  "chitarra", "banana", "conchiglia", "avventura", "amico", "tappeto", "fragola", "cioccolato", "arcobaleno", "farfalla",
  "montagna", "ombrello", "cavallo", "tartaruga", "biscotto", "orologio", "telefono", "quaderno",
];

// Français (02.12.2026) : mots sans accents (saisie au clavier) et sans autre anagramme courante
// (exclus : chien/niche, lapin/alpin, cahier/chaire, camion/manioc, maison/aimons, lampe/palme, lion/loin, sucre/sucer).
const WORDS_FR = [
  "jardin", "bouteille", "citron", "cheval", "tortue", "girafe", "papillon", "montagne", "chocolat", "fromage",
  "poisson", "crayon", "bougie", "couteau", "fourchette", "cuisine", "voiture", "avion", "bateau", "parapluie",
  "chapeau", "manteau", "chaussure", "lunettes", "horloge", "miroir", "tambour", "violon", "guitare", "trompette",
  "citrouille", "carotte", "oignon", "biscuit", "nuage", "soleil", "hiver", "printemps", "dimanche", "famille",
  "chemin", "tomate", "banane", "pomme", "tigre", "renard", "abeille", "mouton", "baleine", "dauphin",
  "pingouin", "escargot", "valise", "boussole", "lanterne", "aventure", "ballon", "coussin", "marteau", "pinceau",
];

// Polski (02.12.2026): słowa bez polskich znaków (wpisywanie z klawiatury) i bez drugiego anagramu
// (wykluczone m.in. lampa/palma, kot/tok, mapa/pama, kosz/szok).
const WORDS_PL = [
  "telefon", "parasol", "pomidor", "rower", "samolot", "kalendarz", "marchew", "cebula", "kapusta", "banan",
  "cytryna", "truskawka", "malina", "ananas", "kaktus", "gitara", "bateria", "kanapa", "poduszka", "dywan",
  "zegarek", "okulary", "plecak", "walizka", "kompas", "latarnia", "biblioteka", "herbata", "czekolada", "cukierek",
  "motyl", "pingwin", "krokodyl", "jaszczurka", "kangur", "delfin", "papuga", "kamera", "komputer", "telewizor",
  "drabina", "kominek", "piekarnia", "zabawka", "przygoda", "tajemnica", "kalkulator", "magnes", "wiatrak", "ocean",
  "wulkan", "pustynia", "planeta", "kometa", "rakieta", "statek", "autobus", "tramwaj", "skrzynia", "ogrodnik",
];

// Nederlands (02.12.2026): woorden zonder accenten en zonder ander gangbaar anagram
// (uitgesloten o.a. lamp/palm, hamer/harem, regen/genre, stoel/loste, deken/kende).
const WORDS_NL = [
  "tafel", "fiets", "paraplu", "appel", "banaan", "citroen", "aardbei", "tomaat", "wortel", "komkommer",
  "olifant", "giraffe", "pinguin", "schildpad", "vlinder", "konijn", "zebra", "spiegel", "kussen", "sleutel",
  "telefoon", "computer", "camera", "gitaar", "trommel", "viool", "trompet", "ballon", "raket", "vliegtuig",
  "trein", "kompas", "lantaarn", "bibliotheek", "school", "handschoen", "sjaal", "koffer", "horloge", "schaar",
  "schroef", "emmer", "gieter", "tuinman", "bakker", "dokter", "avontuur", "zomer", "winter", "herfst",
  "maandag", "chocola", "pannenkoek", "boterham", "spinazie", "broccoli", "regenboog", "vuurtoren", "molen", "kasteel",
];

// Türkçe (02.12.2026): başka yaygın anagramı olmayan kelimeler (elma/alem, kalem/kelam, orman/roman, deniz/dizen çıkarıldı).
const WORDS_TR = [
  "telefon", "şemsiye", "domates", "bisiklet", "havuç", "soğan", "lahana", "limon", "çilek", "ananas",
  "kaktüs", "gitar", "kanepe", "yastık", "gözlük", "bavul", "pusula", "kütüphane", "çikolata", "penguen",
  "zürafa", "kaplumbağa", "kelebek", "tavşan", "anahtar", "bilgisayar", "kamera", "davul", "keman", "trompet",
  "balon", "roket", "uçurtma", "ıspanak", "brokoli", "gökkuşağı", "değirmen", "eldiven", "makas", "bahçıvan",
  "fırıncı", "doktor", "macera", "yağmur", "sonbahar", "pazartesi", "börek", "sandviç", "portakal", "karpuz",
  "maydanoz", "patlıcan", "salatalık", "sincap", "kirpi", "baykuş", "yunus", "kartal", "ördek", "bulut",
];

// Čeština (02.12.2026): slova bez diakritiky (dají se psát na každé klávesnici) a bez jiné běžné přesmyčky
// (vyřazeno mj. sova/vosa, kapr/park, hrad/drah, kino/okin).
const WORDS_CS = [
  "telefon", "citron", "jahoda", "malina", "ananas", "kaktus", "kytara", "baterie", "kompas", "knihovna",
  "okurka", "paprika", "cibule", "mrkev", "brambor", "slunce", "meloun", "broskev", "kokos", "vanilka",
  "zelenina", "motorka", "autobus", "letadlo", "raketa", "balon", "kamera", "obraz", "hodinky", "batoh",
  "kufr", "deka", "kalhoty", "rukavice", "klobouk", "kabelka", "zahrada", "kostel", "nemocnice", "divadlo",
  "muzeum", "lednice", "obchod", "krokodyl", "tygr", "slon", "opice", "zebra", "klokan", "pavouk",
  "motyl", "jezevec", "veverka", "holub", "drak", "robot", "princezna", "kometa", "planeta", "sopka",
];

// Svenska (02.12.2026): ord utan andra vanliga anagram (bl.a. tomat/motat uteslutet).
const WORDS_SV = [
  "telefon", "paraply", "banan", "citron", "jordgubbe", "hallon", "ananas", "kaktus", "gitarr", "batteri",
  "soffa", "kudde", "klocka", "glasögon", "ryggsäck", "resväska", "kompass", "fyrtorn", "bibliotek", "choklad",
  "pannkaka", "kanelbulle", "lingon", "blåbär", "potatis", "morot", "gurka", "paprika", "elefant", "giraff",
  "pingvin", "sköldpadda", "fjäril", "kanin", "zebra", "krokodil", "ekorre", "igelkott", "uggla", "flygplan",
  "cykel", "raket", "ballong", "kamera", "trumpet", "fiol", "trumma", "vante", "halsduk", "regnbåge",
  "snögubbe", "vulkan", "planet", "komet", "slott", "kyrka", "nyckel", "spegel", "fotboll", "sjöstjärna",
];

// Română (02.12.2026): cuvinte fără altă anagramă uzuală (excluse între altele lampă/palmă, ardei).
const WORDS_RO = [
  "telefon", "umbrelă", "lămâie", "căpșună", "banană", "ananas", "cactus", "chitară", "baterie", "canapea",
  "pernă", "covor", "ceas", "ochelari", "rucsac", "valiză", "busolă", "bibliotecă", "ciocolată", "clătită",
  "morcov", "castravete", "cartof", "ceapă", "varză", "elefant", "girafă", "pinguin", "broască", "fluture",
  "iepure", "zebră", "crocodil", "veveriță", "arici", "bufniță", "avion", "bicicletă", "rachetă", "balon",
  "cameră", "trompetă", "vioară", "tobă", "mănușă", "fular", "curcubeu", "vulcan", "planetă", "cometă",
  "castel", "biserică", "cheie", "oglindă", "minge", "pădure", "munte", "zăpadă", "copac", "floare",
];

// Magyar (03.12.2026): szavak más gyakori anagramma nélkül (kimaradt pl. erdő/dőre, alma/láma).
const WORDS_HU = [
  "telefon", "esernyő", "citrom", "banán", "ananász", "kaktusz", "gitár", "szőnyeg", "párna", "kanapé",
  "szemüveg", "hátizsák", "bőrönd", "iránytű", "könyvtár", "csokoládé", "palacsinta", "sárgarépa", "uborka", "burgonya",
  "hagyma", "káposzta", "elefánt", "zsiráf", "pingvin", "pillangó", "zebra", "krokodil", "mókus", "sündisznó",
  "bagoly", "repülő", "bicikli", "rakéta", "léggömb", "kamera", "trombita", "hegedű", "kesztyű", "szivárvány",
  "vulkán", "bolygó", "üstökös", "kastély", "templom", "kulcs", "tükör", "labda", "virág", "ablak",
  "ceruza", "kenyér", "nyúl", "béka", "sajt", "hegy", "fazék", "vonat", "hajó", "villamos",
];

// Ελληνικά (03.12.2026): λέξεις χωρίς άλλον συνηθισμένο αναγραμματισμό· χωρίς λέξεις σε -ς, ώστε το τελικό σίγμα να μη μπερδεύει.
const WORDS_EL = [
  "τηλέφωνο", "ομπρέλα", "λεμόνι", "μπανάνα", "κιθάρα", "χαλί", "μαξιλάρι", "γυαλιά", "σακίδιο", "βαλίτσα",
  "πυξίδα", "βιβλιοθήκη", "σοκολάτα", "τηγανίτα", "καρότο", "αγγούρι", "πατάτα", "κρεμμύδι", "λάχανο", "καμηλοπάρδαλη",
  "πεταλούδα", "ζέβρα", "κουκουβάγια", "χελώνα", "αεροπλάνο", "ποδήλατο", "μπαλόνι", "κάμερα", "τρομπέτα", "βιολί",
  "γάντι", "ηφαίστειο", "κάστρο", "εκκλησία", "κλειδί", "μπάλα", "λουλούδι", "παράθυρο", "μολύβι", "ψωμί",
  "κουνέλι", "τυρί", "βουνό", "κατσαρόλα", "τρένο", "καράβι", "πορτοκάλι", "φράουλα", "καρπούζι", "ντομάτα",
  "αρκούδα", "καμήλα", "γάτα", "σκυλί", "φεγγάρι", "σύννεφο", "θάλασσα", "καρέκλα", "τραπέζι", "ψαλίδι",
];

// Bahasa Indonesia (03.12.2026): kata tanpa anagram lain yang umum (tanpa kapal/palka, koper/poker, istana/santai).
const WORDS_ID = [
  "telepon", "payung", "jeruk", "pisang", "gitar", "karpet", "bantal", "kacamata", "ransel", "kompas",
  "cokelat", "wortel", "timun", "kentang", "bawang", "kubis", "jerapah", "zebra", "pesawat", "sepeda",
  "balon", "kamera", "terompet", "biola", "sarung", "gunung", "kunci", "bunga", "jendela", "pensil",
  "kelinci", "panci", "kereta", "stroberi", "semangka", "tomat", "beruang", "kucing", "anjing", "lautan",
  "kursi", "gunting", "sendok", "lemari", "sepatu", "cermin", "harimau", "gajah", "monyet", "mangga",
  "durian", "nanas", "perahu", "tangga", "dompet", "selimut", "piring", "kalung", "cincin", "pohon",
];

// Tiếng Việt (03.12.2026): từ một âm tiết, như ngân hàng từ của ứng dụng (chữ có dấu là một ô).
const WORDS_VI = [
  "trời", "nước", "sáng", "biển", "sông", "rừng", "sách", "ngày", "tuần", "tháng",
  "xuân", "nhạc", "vườn", "trăng", "nắng", "bông", "hồng", "xanh", "trắng", "vàng",
  "tình", "mộng", "trái", "bình", "phúc", "nhanh", "chậm", "mạnh", "thông", "hoàng",
  "trường", "thường", "nghiêng", "nghiêm", "khuyên", "thuyền", "chuyện", "nguyên", "thương", "truyền",
  "khoảng", "nghiệp", "chương", "thưởng", "nguyện", "trưởng", "phường", "thiêng", "nghiệm", "chuyên",
  "ngưỡng", "nghiên", "khuynh", "nghênh", "khuyến", "chuyến", "phương", "trướng", "nhường", "thượng",
];

// Dansk (03.12.2026): ordene fra appens ordbank (let + mellem), uden ord med et andet anagram (bl.a. stol/slot, regn/gren).
const WORDS_DA = [
  "hjem", "skov", "brød", "vand", "musik", "smil", "fred", "glad", "klog", "modig",
  "æble", "skole", "bord", "kage", "mælk", "fisk", "hund", "fugl", "blad", "måne",
  "papir", "fjord", "kyst", "bjerg", "kirke", "tårn", "gulv", "pude", "jakke", "kjole",
  "frihed", "respekt", "balance", "venskab", "køkken", "kultur", "trappe", "problem", "samfund", "harmoni",
  "eventyr", "sommer", "vinter", "efterår", "blomst", "stjerne", "regnbue", "skygge", "kamera", "klaver",
  "guitar", "tromme", "maleri", "elefant", "pingvin", "delfin", "jordbær", "morgen", "vindue", "kompas",
];

// Norsk (03.12.2026): ordene fra appens ordbank (lett + middels); «stol» er byttet ut med «katt», fordi «stol» har anagrammet «slot».
const WORDS_NB = [
  "hage", "skog", "fjell", "brød", "suppe", "kopp", "hjem", "pute", "glede", "drøm",
  "tanke", "måne", "vind", "skip", "hund", "fugl", "eple", "skole", "bord", "seng",
  "vegg", "vindu", "buss", "gris", "bjørn", "smil", "kaffe", "hånd", "katt", "snill",
  "sommer", "vinter", "blomst", "musikk", "frihet", "stjerne", "skygge", "trening", "kjøkken", "morgen",
  "familie", "sykkel", "løsning", "oppgave", "balanse", "harmoni", "respekt", "tapper", "kultur", "samfunn",
  "utvikle", "læring", "snømann", "himmel", "fotball", "frukost", "tromme", "fiolin", "eventyr", "romskip",
];

// Suomi (03.12.2026): sanat sovelluksen sanapankista (helppo + keskitaso); «talo» vaihdettu sanaan «lehti», koska «talo» ↔ «lato».
const WORDS_FI = [
  "sydän", "sieni", "leipä", "kivi", "vesi", "valo", "ääni", "hymy", "sukka", "rauha",
  "kala", "lehti", "metsä", "järvi", "kukka", "lintu", "päivä", "kirja", "kynä", "saari",
  "tuuli", "pilvi", "talvi", "lumi", "poika", "kukko", "marja", "vene", "kettu", "karhu",
  "vapaus", "totuus", "kunnia", "rakkaus", "rohkeus", "viisaus", "tanssi", "maailma", "keittiö", "taivas",
  "iloinen", "muisti", "ajatus", "tehtävä", "kysymys", "vastaus", "tarina", "ystävä", "huomio", "nopeus",
  "satama", "tunturi", "suklaa", "kahvila", "puhelin", "elokuva", "lapsuus", "osaaja", "kantele", "pihlaja",
];

// Slovenčina (03.12.2026): 60 slov z banky aplikácie (easy + medium), bez slov s inou bežnou prešmyčkou.
const WORDS_SK = [
  "srdce", "mozog", "voda", "kameň", "svet", "zvuk", "hudba", "tanec", "úsmev", "zima",
  "ráno", "kniha", "stôl", "okno", "lopta", "ryba", "mačka", "vták", "lúka", "rieka",
  "hora", "dážď", "vánok", "cesta", "pero", "mlyn", "nebo", "vlak", "sneh", "strom",
  "sloboda", "radosť", "odvaha", "pravda", "kultúra", "príroda", "záhrada", "učiteľ", "počasie", "zrkadlo",
  "telefón", "počítač", "divadlo", "kamarát", "rodina", "príbeh", "hviezda", "jablko", "dedina", "stanica",
  "zdravie", "spánok", "klavír", "gitara", "kvetina", "obloha", "mesiac", "pieseň", "tabuľa", "pekáreň",
];

// Hrvatski (04.12.2026): 60 riječi iz banke aplikacije (easy + medium + 4 hard), bez riječi s drugim uobičajenim anagramom (trava/vatra, list/stil, ruka, stol).
const WORDS_HR = [
  "srce", "mozak", "kruh", "kamen", "voda", "zvuk", "ples", "vjera", "sreća", "pamet",
  "mačka", "žaba", "kuća", "ptica", "šuma", "nebo", "sunce", "more", "otok", "oblak",
  "kiša", "zima", "jesen", "voće", "jaje", "škola", "sloboda", "pravda", "mudrost", "strast",
  "znanost", "kultura", "društvo", "uzorak", "problem", "planina", "jezero", "glazba", "pjesma", "svjetlo",
  "osmijeh", "cvijet", "jabuka", "kruška", "vjetar", "snijeg", "rijeka", "vrijeme", "radost", "tišina",
  "susjed", "priroda", "prozor", "svemir", "mjesec", "pobjeda", "hrabrost", "povijest", "zvijezda", "čokolada",
];
// Български (04.12.2026): 60 думи от банката на приложението (easy + medium + 4 hard), без думи с друга честа анаграма (луна/улан, дума).
const WORDS_BG = [
  "сърце", "мозък", "мечта", "хляб", "камък", "вода", "земя", "звук", "танц", "смях",
  "песен", "река", "есен", "небе", "вятър", "облак", "цвете", "дърво", "книга", "урок",
  "мисъл", "огън", "сняг", "море", "къща", "утро", "пчела", "птица", "свобода", "баланс",
  "смелост", "страст", "мъдрост", "история", "култура", "проблем", "здраве", "природа", "музика", "усмивка",
  "доверие", "звезда", "слънце", "ябълка", "пролет", "градина", "планина", "училище", "приятел", "радост",
  "знание", "талант", "празник", "подарък", "вечеря", "театър", "хармония", "внимание", "пеперуда", "библиотека",
];
const WORDS_MK = [
  "срце", "мозок", "сонце", "леб", "камен", "вода", "земја", "звук", "танц", "вера",
  "среќа", "памет", "книга", "школа", "река", "поле", "гора", "море", "небо", "цвет",
  "дрво", "птица", "песна", "мачка", "ветер", "оган", "зима", "есен", "куќа", "луѓе",
  "слобода", "правда", "култура", "проблем", "пролет", "ѕвезда", "музика", "насмев", "знаење", "мудрост",
  "страст", "градина", "планина", "компас", "пијано", "јаболко", "перница", "учител", "детство", "кошарка",
  "фудбал", "театар", "играчка", "жирафа", "костен", "лешник", "вечера", "друштво", "здравје", "џемпер",
];
// Тоҷикӣ (18.12.2026): 60 калима аз бонки барнома (easy + medium), бе калимаҳое, ки анаграммаи дигари маъмул доранд (дарс/сард, рақс/қаср).
const WORDS_TG = [
  "хона", "китоб", "дарё", "офтоб", "борон", "санг", "моҳӣ", "шамол", "барф", "дӯст",
  "қалам", "суруд", "баҳор", "ханда", "шодӣ", "доно", "қавӣ", "боғча", "шаҳр", "сабз",
  "оила", "замин", "осмон", "пахта", "ҷавоб", "фикр", "савол", "чашма", "гурба", "оина",
  "дарахт", "дафтар", "мактаб", "гулдон", "нонвой", "кӯҳсор", "донишҷӯ", "муаллим", "табиат", "озмоиш",
  "хотира", "диққат", "мантиқ", "тараққӣ", "ҳамсоя", "баҳорон", "тирамоҳ", "душанбе", "сешанбе", "парвоз",
  "рассом", "ошхона", "кабӯтар", "харгӯш", "паланг", "дастур", "саёҳат", "зиндагӣ", "адолат", "тарона",
];
// Српски (04.12.2026): 60 речи из банке апликације (easy + medium), без речи са другом честом анаграмом.
const WORDS_SR = [
  "срце", "мозак", "хлеб", "камен", "цвет", "звук", "дрво", "земља", "срећа", "памет",
  "мачка", "жаба", "кућа", "песма", "птица", "шума", "глава", "небо", "сунце", "море",
  "љубав", "облак", "киша", "зима", "јесен", "трава", "њива", "воће", "јаје", "школа",
  "слобода", "правда", "мудрост", "страст", "култура", "друштво", "образац", "проблем", "планина", "језеро",
  "музика", "светло", "острво", "јабука", "крушка", "радост", "тишина", "комшија", "природа", "прозор",
  "свемир", "звезда", "победа", "пролеће", "лептир", "задатак", "одговор", "питање", "учитељ", "трешња",
];
// Slovenščina (04.12.2026): 60 besed iz banke aplikacije (easy + medium), brez besed z drugim pogostim anagramom.
const WORDS_SL = [
  "srce", "hiša", "voda", "kruh", "kamen", "pesem", "juha", "smeh", "sanje", "glava",
  "nebo", "mleko", "ogenj", "gozd", "reka", "morje", "sonce", "luna", "drevo", "okno",
  "vrata", "ptič", "riba", "mačka", "volk", "cvet", "trava", "veter", "most", "sreča",
  "svoboda", "pravica", "strast", "modrost", "kuhinja", "znanost", "kultura", "družba", "vzorec", "problem",
  "zvezda", "zemlja", "knjiga", "jabolko", "medved", "poletje", "spomin", "glasba", "pomlad", "čebela",
  "slikar", "zdravje", "veselje", "telefon", "škatla", "okolje", "kosilo", "večerja", "praznik", "dežnik",
];
// Lietuvių (04.12.2026): 60 žodžių iš programėlės banko (easy + medium), be žodžių su antra dažna anagrama.
const WORDS_LT = [
  "namas", "medis", "saulė", "diena", "knyga", "gėlė", "duona", "ranka", "galva", "akis",
  "katė", "žuvis", "jūra", "kėdė", "metai", "ruduo", "žiema", "šaka", "šokis", "žodis",
  "laimė", "rytas", "mėnuo", "pieva", "sodas", "liepa", "vėjas", "lapas", "takas", "sūris",
  "draugas", "vakaras", "širdis", "viltis", "mintis", "pasaka", "muzika", "spalva", "miškas", "kelias",
  "langas", "stalas", "vasara", "naktis", "juokas", "dangus", "pienas", "vanduo", "mokslas", "kultūra",
  "darbas", "laisvė", "tėvynė", "pagarba", "ramybė", "kelionė", "virtuvė", "dėmesys", "logika", "greitis",
];
// Latviešu (04.12.2026): 60 vārdi no lietotnes bankas (easy + medium); «doma» aizstāta ar «egle» (DOMA ↔ MODA).
const WORDS_LV = [
  "sirds", "ūdens", "zeme", "skaņa", "deja", "miers", "dārzs", "mežs", "jūra", "saule",
  "vējš", "puķe", "koks", "lapa", "suns", "kaķis", "zirgs", "putns", "zivs", "galds",
  "logs", "gulta", "egle", "ābols", "siers", "piens", "tēja", "skola", "laime", "ozols",
  "akmens", "gaisma", "smaids", "prieks", "lietus", "sniegs", "sapnis", "draugs", "ģimene", "vasara",
  "rudens", "skapis", "krēsls", "durvis", "kafija", "grāmata", "dziesma", "virtuve", "brīvība", "vēsture",
  "kultūra", "mūzika", "māksla", "zinātne", "drosme", "gudrība", "atbilde", "vakars", "teātris", "dāvana",
];
// Eesti (04.12.2026): 60 sõna rakenduse pangast (easy + medium); «kass» → «leht» (KASS ↔ SAKS), «õun» → «õnn» (ÕUN ↔ NÕU).
const WORDS_ET = [
  "koer", "leht", "lill", "jõgi", "mets", "leib", "piim", "vesi", "tuba", "laud",
  "aken", "sõber", "pilv", "täht", "lumi", "õnn", "kala", "lind", "põld", "talv",
  "kevad", "mäng", "laul", "puder", "juust", "muna", "õhtu", "tuul", "vihm", "sild",
  "raamat", "hobune", "hommik", "muusika", "õpetaja", "sõprus", "kohvik", "teater", "kartul", "vabadus",
  "tervis", "julgus", "tarkus", "ajalugu", "loodus", "puhkus", "küünal", "jäätis", "õhupall", "peegel",
  "lennuk", "suvila", "vanaema", "õpilane", "käsitöö", "jõulud", "küpsis", "kapsas", "kõrvits", "porgand",
];
// Bahasa Melayu (04.12.2026): 60 perkataan dari bank aplikasi (easy + medium), tanpa anagram kedua yang jelas.
const WORDS_MS = [
  "awan", "bulan", "bunga", "pokok", "laut", "hujan", "angin", "tanah", "kayu", "pintu",
  "jalan", "meja", "hati", "otak", "minda", "cinta", "padi", "tari", "rakan", "guru",
  "ilmu", "bijak", "baca", "tulis", "fikir", "mimpi", "damai", "sabar", "riang", "gigih",
  "sungai", "gunung", "pelangi", "bintang", "sekolah", "belajar", "membaca", "pandai", "berani", "tenang",
  "senyum", "gembira", "harapan", "impian", "cabaran", "jawapan", "soalan", "masalah", "sejarah", "budaya",
  "lukisan", "permata", "harimau", "kucing", "telinga", "kereta", "percaya", "maruah", "hormat", "angkasa",
];
// Filipino: mula sa bangko ng app (`anagram_words_service.dart`, abakada lang; inalis ang may pangalawang anagram).
const WORDS_FIL = [
  "araw", "plato", "buwan", "puso", "isda", "bigas", "tubig", "bulak", "puno", "dahon",
  "pusa", "kamay", "buhok", "bahay", "itlog", "palay", "lapis", "bukid", "mesa", "pinto",
  "gubat", "dagat", "sayaw", "tawa", "ginto", "pilak", "kahon", "libro", "sabon", "kanin",
  "bundok", "langit", "bituin", "hangin", "suklay", "mangga", "bintana", "kusina", "salamin", "pamilya",
  "orasan", "tinapay", "prutas", "kalsada", "kabayo", "kalabaw", "payong", "sapatos", "dyaryo", "lamesa",
  "kuwarto", "kandila", "gitara", "musika", "laruan", "pagkain", "hardin", "tahanan", "kamatis", "liwanag",
];
// Català: del banc de l'app (`anagram_words_service.dart`): sense diacrítics, Ç ni L·L, sense segona anagrama.
const WORDS_CA = [
  "lluna", "arbre", "taula", "peix", "flor", "poma", "camp", "vent", "pluja", "pont",
  "bosc", "somni", "llet", "pedra", "fulla", "festa", "cant", "ball", "goma", "fusta",
  "guant", "boca", "dent", "sang", "tassa", "cotxe", "blau", "verd", "paper", "sopar",
  "cervell", "cadira", "ovella", "mirall", "carrer", "cavall", "llibre", "ciutat", "camisa", "escola",
  "persona", "cartera", "castell", "botiga", "coratge", "amistat", "cultura", "armari", "teclat", "pinzell",
  "vaixell", "martell", "cargol", "espelma", "balena", "gallina", "conill", "tortuga", "campana", "ganivet",
];
// עברית: מבנק האפליקציה (`anagram_words_service.dart`): אף מילה לא נגמרת באות סופית (ך ם ן ף ץ) — אריח כזה באמצע נקרא כטעות.
const WORDS_HE = [
  "אביב", "ילדה", "שמחה", "תפוח", "כוכב", "ברזל", "שמלה", "מיטה", "כיסא", "מזלג",
  "כפית", "סוכר", "תפוז", "בננה", "אגוז", "חתול", "פרפר", "נמלה", "אריה", "זברה",
  "סירה", "רכבת", "מטוס", "מחשב", "מפתח", "מטבח", "גינה", "צליל", "שירה", "ציור",
  "ציפור", "דבורה", "גבינה", "ריקוד", "אמנות", "ספרות", "לימוד", "ידיעה", "מחשבה", "חוכמה",
  "תקווה", "גאווה", "הצלחה", "החלטה", "בחירה", "תשובה", "מדינה", "שחייה", "חגיגה", "מסיבה",
  "ארוחה", "גלידה", "פירות", "ירקות", "בקבוק", "כוסות", "כתובת", "חופשה", "שכונה", "תמונה",
];
// Кыргызча: 60 сөз колдонмонун банкынан (anagram_words_service.dart, `_easyWordsKy` / `_mediumWordsKy` / `_hardWordsKy`), экинчи анаграммасы жок.
const WORDS_KY = [
  "китеп", "бакча", "дарыя", "талаа", "калем", "булут", "жылкы", "жомок", "кызыл", "жашыл",
  "токой", "жемиш", "эшик", "уйку", "жүрөк", "акыл", "күлкү", "тарых", "сабак", "өнөр",
  "билим", "эмгек", "шамал", "мышык", "деңиз", "жылдыз", "мектеп", "көпүрө", "жамгыр", "достук",
  "терезе", "музыка", "окуучу", "мугалим", "табият", "чындык", "арстан", "байлык", "жамаат", "бүркүт",
  "мейман", "жайлоо", "талант", "жаңылык", "максат", "котормо", "тарбия", "ташбака", "дайыма", "кайрат",
  "эркиндик", "сулуулук", "дасторкон", "китепкана", "жалбырак", "тажрыйба", "жумуртка", "карындаш", "маданият", "саякатчы",
];
// Azərbaycanca (18.12.2026): tətbiqin bankından (`anagram_words_service.dart`, easy + medium), ikinci anaqramı olanlar orada çıxarılıb.
const WORDS_AZ = [
  "kitab", "qələm", "dəniz", "bahar", "alma", "günəş", "ulduz", "çiçək", "meşə", "bulud",
  "yağış", "körpü", "stol", "qapı", "şəhər", "kənd", "çörək", "balıq", "oyun", "səhər",
  "axşam", "gecə", "üzüm", "armud", "limon", "dost", "ailə", "ürək", "ağac", "tülkü",
  "məktəb", "torpaq", "bayram", "musiqi", "dəftər", "pəncərə", "qarpız", "bənövşə", "yarpaq", "qartal",
  "şəlalə", "sevinc", "dostluq", "cəsarət", "zəhmət", "mətbəx", "köynək", "paltar", "müəllim", "şagird",
  "dərslik", "tərəvəz", "xoşbəxt", "sağlam", "ildırım", "yumurta", "şokolad", "kəpənək", "dovşan", "canavar",
];
// Беларуская (18.12.2026): 50 слоў з банка праграмы (easy + medium), малымі літарамі.
const WORDS_BE = [
  "мара", "вада", "мост", "кава", "рука", "рэка", "кніга", "зіма", "лета", "весна",
  "снег", "вецер", "сонца", "месяц", "зорка", "неба", "мора", "гора", "трава", "рыба",
  "хата", "лампа", "сэрца", "свет", "душа", "поле", "дрэва", "нага", "вока", "стол",
  "свабода", "павага", "прырода", "дарога", "возера", "кветка", "птушка", "сталіца", "пагода", "вясёлка",
  "талерка", "валасы", "алавік", "агарод", "бяроза", "музыка", "навука", "чалавек", "сшытак", "яблыня",
];
// O‘zbekcha (18.12.2026): ilova bankidan (`anagram_words_service.dart`), o‘/g‘ va sh/ch/ng diagraflarisiz —
// plitkada bular ikki belgi bo‘lib qoladi. Ikkinchi anagrammasi bor so‘zlar (anor/nora) olinmagan.
const WORDS_UZ = [
  "kitob", "qalam", "daryo", "osmon", "bahor", "gilos", "olma", "uzum", "sabzi", "bola",
  "dala", "bozor", "fikr", "dunyo", "hayot", "baxt", "sevgi", "terak", "arava", "bulut",
  "tulki", "quyon", "buqa", "ilon", "baliq", "devor", "kalit", "havo", "olov", "meva",
  "maktab", "yulduz", "tuproq", "bayram", "daraxt", "musiqa", "maqsad", "hikoya", "xotira", "diqqat",
  "mantiq", "tezlik", "sayohat", "kapalak", "bulbul", "laylak", "tarvuz", "zargar", "dehqon", "surnay",
  "navruz", "mehmon", "xazina", "kompas", "rassom", "boylik", "iqtidor", "mahorat", "saodat", "tabassum",
];
// Қазақша (18.12.2026): қосымшадағы банктен 60 сөз (easy + medium + hard), жұп-анаграммасы бар сөздерсіз (мысалы, «алма»/«амал»).
const WORDS_KK = [
  "бала", "дала", "қала", "айна", "қоян", "бұлт", "әнші", "ойын", "өлең", "есік",
  "кесе", "өзен", "кітап", "қалам", "сурет", "орман", "теңіз", "аспан", "түлкі", "сағат",
  "мектеп", "дәптер", "жаңбыр", "тышқан", "терезе", "наурыз", "жұлдыз", "достық", "қуаныш", "отбасы",
  "көктем", "жазушы", "құрмет", "саяхат", "арыстан", "домбыра", "табиғат", "мұғалім", "дәрігер", "шаңырақ",
  "қарлығаш", "еркіндік", "дастархан", "қызғалдақ", "теміржол", "денсаулық", "кітапхана", "аурухана", "математика", "еңбекқор",
  "мүмкіндік", "тәжірибе", "жетістік", "ғарышкер", "байланыс", "күнбағыс", "зертхана", "балабақша", "теледидар", "жерұйық",
];
// Íslenska (17.12.2026): orðin úr orðabanka appsins (létt + miðlungs), sem þar eru valin án annarra stafarugla (GAMAN/MAGNA sleppt).
const WORDS_IS = [
  "fjall", "brauð", "skóli", "blóm", "tungl", "skip", "bíll", "húfa", "kaffi", "mjólk",
  "epli", "lampi", "borð", "stóll", "fugl", "regn", "snjór", "vatn", "eldur", "ljós",
  "hljóð", "vinur", "brúða", "saga", "dúfa", "hönd", "auga", "kisa", "súpa", "ostur",
  "hestur", "fiskur", "köttur", "gluggi", "stjarna", "draumur", "friður", "hjarta", "tónlist", "skógur",
  "eldhús", "spegill", "klukka", "dansari", "söngur", "kennari", "nemandi", "þekking", "fjörður", "jökull",
  "garður", "leikur", "skyrta", "málverk", "sólskin", "ástríða", "virðing", "hugmynd", "vinátta", "frelsi",
];
// Հայերեն (19.12.2026). հավելվածի բանկից (`anagram_words_service.dart`, easy + medium), առանց «ու»-ի և «և»-ի, երկրորդ անագրամներն այնտեղ հեռացված են։
const WORDS_HY = [
  "գիրք", "գրիչ", "տանիք", "աստղ", "սեղան", "աթոռ", "դպրոց", "ծաղիկ", "խնձոր", "տանձ",
  "նավակ", "ձմեռ", "ամառ", "գարին", "ամիս", "տերեվ", "սիրտ", "խաղող", "պանիր", "մեղր",
  "աղվես", "գայլ", "երկիր", "քաղաք", "երեկո", "մատիտ", "արեվ", "լիմոն", "շաքար", "մայր",
  "դասարան", "առավոտ", "օրագիր", "ժամանակ", "սենյակ", "անձրեվ", "եղբայր", "ծիածան", "ձիավոր", "քամանի",
  "մեքենա", "երաժիշտ", "նկարիչ", "հեծանիվ", "նարինջ", "բանջար", "գոգնոց", "շալվար", "գլխարկ", "ձեռնոց",
  "աշակերտ", "մարզիկ", "օդանավ", "հարեվան", "ջրաղաց", "ճաշարան", "հանգիստ", "խաղալիք", "համերգ", "տիեզերք",
];
// ქართული (19.12.2026): აპის ბანკიდან (`anagram_words_service.dart`, easy + medium); რეგისტრი არ არის — CSS-ის капс выключен в globals.css.
const WORDS_KA = [
  "ბაღი", "წყალი", "პური", "ხიდი", "სახლი", "წიგნი", "ვაშლი", "ზღვა", "თოვლი", "ქარი",
  "წვიმა", "გული", "თვალი", "ხელი", "ფეხი", "კატა", "ძაღლი", "ცხენი", "თევზი", "ჩიტი",
  "ღვინო", "ყველი", "ველი", "კლდე", "სკამი", "ჭიქა", "ბურთი", "ფული", "ხილი", "ლამპა",
  "სიმღერა", "ქალაქი", "კალამი", "ფანჯარა", "მთვარე", "ცეცხლი", "ყვავილი", "ღრუბელი", "მდინარე", "სინათლე",
  "ბავშვი", "ზაფხული", "ზამთარი", "კომპასი", "ისტორია", "მუსიკა", "ღიმილი", "მარილი", "ბოსტანი", "კუნძული",
  "მოედანი", "კარავი", "ტყემალი", "ხინკალი", "მაგიდა", "კედელი", "ბალიში", "სახელი", "ვენახი", "ლოგიკა",
];
// Kiswahili (19.12.2026): kutoka benki ya programu (`anagram_words_service.dart`, easy + medium); maneno yenye anagramu ya pili yameondolewa huko.
const WORDS_SW = [
  "simba", "maji", "moto", "chai", "safi", "mtoto", "ndege", "ndizi", "wimbo", "mlima",
  "mvua", "upepo", "meza", "kiti", "simu", "barua", "nuru", "amani", "moyo", "njia",
  "mbwa", "paka", "tembo", "shule", "kamba", "dawa", "mbuzi", "kuku", "ngoma", "tunda",
  "nyumba", "kitabu", "samaki", "kalamu", "rafiki", "sukari", "furaha", "hekima", "ubongo", "mchezo",
  "maziwa", "chumvi", "sahani", "kikombe", "bustani", "bahari", "mwalimu", "safari", "upendo", "ukweli",
  "hesabu", "kipaji", "darasa", "maarifa", "juhudi", "makini", "kisiwa", "kiboko", "shamba", "kinanda",
];
// Shqip (20.12.2026): nga banka e aplikacionit (`anagram_words_service.dart`, easy + medium); fjalët me anagram të dytë janë hequr atje.
const WORDS_SQ = [
  "zemër", "truri", "ëndër", "bukë", "guri", "ujëra", "toka", "dritë", "zëri", "këngë",
  "valle", "gojë", "paqe", "lule", "darkë", "libri", "mollë", "deti", "mali", "qiell",
  "ylli", "hëna", "diell", "pyll", "lumë", "vend", "derë", "rrugë", "lojë", "fjalë",
  "shpresë", "besimi", "respekt", "nderimi", "harmoni", "balancë", "guximi", "pasion", "qëllim", "urtësi",
  "kuzhinë", "shkencë", "histori", "kulturë", "shoqëri", "modeli", "detyra", "cilësi", "udhëtim", "mësuesi",
  "fitore", "kërkim", "mirësi", "këndim", "shpirti", "qyteti", "matjet", "analizë", "lidhje", "kujtesë",
];
// Afrikaans (20.12.2026): woorde uit die app se woordbank (maklik + medium), dieselfde as in die app.
const WORDS_AF = [
  "hart", "brein", "droom", "brood", "klip", "water", "aarde", "klank", "dans", "vrede",
  "blom", "slim", "boom", "huis", "skool", "boek", "leer", "dink", "skryf", "lees",
  "spel", "tuin", "berg", "brug", "ster", "maan", "wind", "vuur", "tafel", "kaart",
  "vryheid", "respek", "balans", "passie", "wysheid", "kombuis", "kultuur", "patroon", "verhaal", "vriend",
  "familie", "musiek", "skilder", "geheue", "aandag", "logika", "ontdek", "bereik", "winter", "toekoms",
  "verlede", "venster", "klavier", "kompas", "oseaan", "raaisel", "planeet", "heelal", "sterre", "gesprek",
];

// Монгол: колдонмын сангаас 60 үг (anagram_words_service.dart, `_easyWordsMn` / `_mediumWordsMn` / `_hardWordsMn`), жижиг үсгээр.
const WORDS_MN = [
  "талх", "заан", "үнэг", "чоно", "тэмээ", "нохой", "цэцэг", "далай", "мөрөн", "тогоо",
  "шувуу", "зураг", "гутал", "дээл", "чулуу", "гахай", "тахиа", "загас", "навч", "ширээ",
  "цонх", "бөгж", "торго", "өглөө", "бороо", "салхи", "дэвтэр", "туулай", "хаалга", "дэнлүү",
  "лууван", "тосгон", "эмнэлэг", "дэлгүүр", "захидал", "тэнгэр", "майхан", "тарвага", "бүргэд", "шонхор",
  "дуучин", "жолооч", "хувцас", "малгай", "халбага", "толгой", "дэлхий", "наадам", "үйлдвэр", "цэцэрлэг",
  "харандаа", "цахилгаан", "хөдөлгүүр", "сонирхол", "эрдэмтэн", "тамирчин", "уралдаан", "мэдээлэл", "жуулчлал", "мэргэжил",
];

// Euskara (27.12.2026): aplikazioko hitz-bankuko hitzak (errazak + ertainak), aplikazioan bezalaxe.
const WORDS_EU = [
  "etxe", "mendi", "esku", "buru", "gazta", "hiri", "amets", "joko", "kanta", "izar",
  "harri", "baso", "haize", "euri", "elur", "lagun", "mahai", "leiho", "kale", "bide",
  "gogo", "hitz", "mapa", "lore", "begi", "sagar", "txori", "gela", "esne", "zubi",
  "itsaso", "liburu", "eskola", "ilargi", "bihotz", "dantza", "zuhaitz", "arrain", "iturri", "musika",
  "familia", "memoria", "arreta", "logika", "kultura", "istorio", "sukalde", "planeta", "txakur", "erloju",
  "argazki", "eguzki", "ostadar", "gaztelu", "txanpon", "mahats", "laranja", "erreka", "hiztegi", "zorion",
];

// Galego (27.12.2026): do banco da app, sen palabras con til nin Ñ e sen as que teñen outro anagrama (carro/corra,
// canle/lance, copa/capo, cidade/decida, mercado/demarco, cebola/cabelo, estrela/estelar,
// leite/elite, praia/paria, gaita/taiga, folla/fallo) — revisado co dicionario Hunspell gl.
const WORDS_GL = [
  "auga", "bico", "ameixa", "nube", "figueira", "formiga", "uvas", "verde", "campo", "guitarra",
  "tixola", "paraugas", "trevo", "tesoira", "peixe", "polbo", "lume", "neve", "chuva", "xogo",
  "libro", "zapato", "balea", "avoa", "martelo", "festa", "cuncha", "dedo", "queixo", "cereixa",
  "amigos", "amizade", "carballo", "espello", "bosque", "parque", "cambio", "madeira", "flores", "cultura",
  "domingo", "familia", "xanela", "cadeira", "gaivota", "mochila", "camisa", "botella", "tomate", "laranxa",
  "ovella", "pataca", "coruxa", "burbulla", "inverno", "outono", "escuma", "planeta", "pintura", "palabra",
];

// isiZulu (27.12.2026): слова подобраны вручную для этой страницы — в приложении языка zu и его банка нет. Выкинуты слова со вторым
// чтением из тех же букв (imali/ilima). Все на латинице a–z, существительные с приставкой.
const WORDS_ZU = [
  "inja", "ikati", "izulu", "umoya", "imoto", "umama", "ubaba", "ubisi", "ingwe", "itiye",
  "amanzi", "umlilo", "intaba", "umfula", "ilanga", "imvula", "imbuzi", "inkomo", "inyoni", "inyoka",
  "ingoma", "umculo", "ukudla", "iqanda", "inyama", "ibhola", "ikhasi", "isandla", "ubuhle", "ingubo",
  "isinkwa", "inyanga", "ihhashi", "indlovu", "itafula", "incwadi", "isikole", "uthisha", "umfundi", "umngani",
  "umdlalo", "indlela", "isibani", "umhlaba", "intambo", "uthando", "ukuthula", "amandla", "ikhanda", "iqiniso",
  "isihlalo", "ibhubesi", "umnyango", "ushukela", "usawoti", "idolobha", "ulwandle", "inkanyezi", "inhliziyo", "ifasitela",
];

// rm: simpels pleds da mintgadi en rumantsch grischun, senza accents (scriver sin mintga tastatura) e senza dublas schliaziuns enconuschentas.
const WORDS_RM = [
  "chasa", "scola", "cudesch", "aua", "terra", "glina", "staila", "sulegl", "vent", "fieu",
  "punt", "via", "flur", "pastg", "guaud", "lai", "naiv", "chaun", "giat", "nivel",
  "vatga", "paun", "latg", "chaschiel", "mail", "maisa", "sutga", "fanestra", "porta", "letg",
  "maun", "egl", "bucca", "cor", "chau", "ami", "famiglia", "uffant", "gieu", "musica",
  "lingua", "pled", "patratg", "memoria", "logica", "lavur", "viadi", "muntogna", "vallada", "stagiun",
  "primavaira", "stad", "atun", "enviern", "damaun", "saira", "colur", "maletg", "chanzun", "legria",
];

export const WORDS: Record<Locale, string[]> = { en: WORDS_EN, am: WORDS_EN, ru: WORDS_RU, uk: WORDS_UK, de: WORDS_DE, es: WORDS_ES, pt: WORDS_PT, qa: WORDS_EN, it: WORDS_IT, fr: WORDS_FR, pl: WORDS_PL, nl: WORDS_NL , ja: WORDS_EN, tr: WORDS_TR, cs: WORDS_CS, sv: WORDS_SV, ro: WORDS_RO, hu: WORDS_HU, el: WORDS_EL, id: WORDS_ID, vi: WORDS_VI, da: WORDS_DA, nb: WORDS_NB, fi: WORDS_FI, sk: WORDS_SK, hr: WORDS_HR, bg: WORDS_BG, sr: WORDS_SR, sl: WORDS_SL, lt: WORDS_LT, lv: WORDS_LV, et: WORDS_ET, ms: WORDS_MS, ar: WORDS_EN, fil: WORDS_FIL, ca: WORDS_CA, he: WORDS_HE, fa: WORDS_EN, ur: WORDS_EN, hi: WORDS_EN, mr: WORDS_EN, ne: WORDS_EN, bn: WORDS_EN, ta: WORDS_EN, te: WORDS_EN, gu: WORDS_EN, kn: WORDS_EN, ml: WORDS_EN, th: WORDS_EN, ko: WORDS_EN, pa: WORDS_EN, km: WORDS_EN, ky: WORDS_KY, my: WORDS_EN, az: WORDS_AZ, be: WORDS_BE , uz: WORDS_UZ, kk: WORDS_KK, tg: WORDS_TG, zh: WORDS_EN, zhs: WORDS_EN, is: WORDS_IS, hy: WORDS_HY, ka: WORDS_KA, sw: WORDS_SW, sq: WORDS_SQ, af: WORDS_AF, rm: WORDS_RM, mk: WORDS_MK, zu: WORDS_ZU, mn: WORDS_MN, eu: WORDS_EU, gl: WORDS_GL, si: WORDS_EN, lo: WORDS_EN };

function scramble(word: string): string[] {
  const letters = [...word];
  for (let attempt = 0; attempt < 10; attempt++) {
    for (let i = letters.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [letters[i], letters[j]] = [letters[j], letters[i]];
    }
    if (letters.join("") !== word) break;
  }
  return letters;
}

function pickWord(lang: Locale, prev: string | null): string {
  const list = WORDS[lang];
  let w = prev;
  while (w === prev) w = list[Math.floor(Math.random() * list.length)];
  return w!;
}

// 🔒 Строки — по языкам; новый язык в Locale без своей записи не соберётся.
interface Strings {
  words: (n: number) => string;
  best: string;
  start: string;
  result: (n: number) => string;
  skip: string;
  clear: string;
  answerWas: (w: string) => string;
  hint: string;
  sec: string;
}

const EN: Strings = {
  words: (n) => `${n} word${n === 1 ? "" : "s"}`,
  best: "Best:",
  start: "Start · 60 s",
  result: (n) => `${n} word${n === 1 ? "" : "s"} in 60 s — play again`,
  skip: "Skip",
  clear: "Clear",
  answerWas: (w) => `It was “${w}”`,
  hint: "Unscramble as many words as you can in 60 seconds. Click the letters in order or just type the word. Stuck? Skip to the next one: the clock keeps running, so do not spend too long on a single word.",
  sec: "s",
};

const RU: Strings = {
  words: (n) => `${n} ${pluralRu(n, "слово", "слова", "слов")}`,
  best: "Рекорд:",
  start: "Начать · 60 с",
  result: (n) => `${n} ${pluralRu(n, "слово", "слова", "слов")} за 60 с — ещё раз`,
  skip: "Пропустить",
  clear: "Стереть",
  answerWas: (w) => `Было слово «${w}»`,
  hint: "Соберите из перемешанных букв как можно больше слов за 60 секунд. Нажимайте буквы по порядку или просто наберите слово на клавиатуре. Не получается — пропустите: время идёт, и на одно слово лучше не тратить слишком много.",
  sec: "с",
};

const UK: Strings = {
  words: (n) => `${n} ${pluralRu(n, "слово", "слова", "слів")}`,
  best: "Рекорд:",
  start: "Почати · 60 с",
  result: (n) => `${n} ${pluralRu(n, "слово", "слова", "слів")} за 60 с — ще раз`,
  skip: "Пропустити",
  clear: "Стерти",
  answerWas: (w) => `Було слово «${w}»`,
  hint: "Складіть із перемішаних літер якомога більше слів за 60 секунд. Натискайте літери по черзі або просто наберіть слово на клавіатурі. Не виходить — пропустіть: час іде, і на одне слово краще не витрачати забагато.",
  sec: "с",
};

const DE: Strings = {
  words: (n) => `${n} ${n === 1 ? "Wort" : "Wörter"}`,
  best: "Rekord:",
  start: "Start · 60 s",
  result: (n) => `${n} ${n === 1 ? "Wort" : "Wörter"} in 60 s – noch einmal`,
  skip: "Überspringen",
  clear: "Löschen",
  answerWas: (w) => `Das Wort war „${w.charAt(0).toUpperCase()}${w.slice(1)}“`, // Substantive groß
  hint: "Bilden Sie aus den vertauschten Buchstaben in 60 Sekunden so viele Wörter wie möglich. Tippen Sie die Buchstaben der Reihe nach an oder schreiben Sie das Wort einfach mit der Tastatur. Kommen Sie nicht weiter, überspringen Sie es: Die Uhr läuft weiter, also verweilen Sie nicht zu lange bei einem Wort.",
  sec: "s",
};

const ES: Strings = {
  words: (n) => `${n} ${n === 1 ? "palabra" : "palabras"}`,
  best: "Récord:",
  start: "Empezar · 60 s",
  result: (n) => `${n} ${n === 1 ? "palabra" : "palabras"} en 60 s · otra vez`,
  skip: "Saltar",
  clear: "Borrar",
  answerWas: (w) => `Era «${w}»`,
  hint: "Forma tantas palabras como puedas con las letras desordenadas en 60 segundos. Pulsa las letras en orden o escribe la palabra con el teclado. ¿Te atascas? Sáltala: el reloj sigue corriendo, así que no te quedes demasiado en una sola palabra.",
  sec: "s",
};

const PT: Strings = {
  words: (n) => `${n} ${n === 1 ? "palavra" : "palavras"}`,
  best: "Recorde:",
  start: "Começar · 60 s",
  result: (n) => `${n} ${n === 1 ? "palavra" : "palavras"} em 60 s · de novo`,
  skip: "Pular",
  clear: "Apagar",
  answerWas: (w) => `Era “${w}”`,
  hint: "Forme o máximo de palavras que conseguir com as letras embaralhadas em 60 segundos. Toque nas letras em ordem ou digite a palavra no teclado. Travou? Pule: o relógio continua correndo, então não fique muito tempo numa palavra só.",
  sec: "s",
};

const IT: Strings = {
  words: (n) => `${n} ${n === 1 ? "parola" : "parole"}`,
  best: "Record:",
  start: "Inizia · 60 s",
  result: (n) => `${n} ${n === 1 ? "parola" : "parole"} in 60 s – ancora una volta`,
  skip: "Salta",
  clear: "Cancella",
  answerWas: (w) => `La parola era «${w}»`,
  hint: "Forma con le lettere mescolate più parole possibile in 60 secondi. Tocca le lettere in ordine oppure scrivi la parola con la tastiera. Se ti blocchi, salta: il tempo continua a scorrere, quindi non fermarti troppo su una parola.",
  sec: "s",
};

const FR: Strings = {
  words: (n) => `${n} ${n <= 1 ? "mot" : "mots"}`,
  best: "Record :",
  start: "Commencer · 60 s",
  result: (n) => `${n} ${n <= 1 ? "mot" : "mots"} en 60 s – encore une fois`,
  skip: "Passer",
  clear: "Effacer",
  answerWas: (w) => `Le mot était « ${w} »`,
  hint: "Formez un maximum de mots à partir des lettres mélangées en 60 secondes. Touchez les lettres dans l'ordre ou tapez le mot au clavier. Si vous bloquez, passez : le temps continue de tourner, alors ne vous attardez pas sur un seul mot.",
  sec: "s",
};

const PL: Strings = {
  words: (n) => `${n} ${pluralPl(n, "słowo", "słowa", "słów")}`,
  best: "Rekord:",
  start: "Start · 60 s",
  result: (n) => `${n} ${pluralPl(n, "słowo", "słowa", "słów")} w 60 s – jeszcze raz`,
  skip: "Pomiń",
  clear: "Wyczyść",
  answerWas: (w) => `Słowo to „${w}”`,
  hint: "Ułóż z pomieszanych liter jak najwięcej słów w 60 sekund. Stukaj litery po kolei albo wpisz słowo z klawiatury. Jeśli utkniesz, pomiń — czas leci dalej, więc nie zatrzymuj się za długo przy jednym słowie.",
  sec: "s",
};

const NL: Strings = {
  words: (n) => `${n} ${n === 1 ? "woord" : "woorden"}`,
  best: "Record:",
  start: "Start · 60 s",
  result: (n) => `${n} ${n === 1 ? "woord" : "woorden"} in 60 s – nog een keer`,
  skip: "Overslaan",
  clear: "Wissen",
  answerWas: (w) => `Het woord was ‘${w}’`,
  hint: "Maak in 60 seconden zoveel mogelijk woorden van de gehusselde letters. Tik de letters in volgorde aan of typ het woord. Kom je er niet uit, sla het dan over: de tijd loopt door, dus blijf niet te lang op één woord hangen.",
  sec: "s",
};

const TR: Strings = {
  words: (n) => `${n} kelime`,
  best: "Rekor:",
  start: "Başla · 60 sn",
  result: (n) => `60 saniyede ${n} kelime – tekrar dene`,
  skip: "Geç",
  clear: "Sil",
  answerWas: (w) => `Kelime “${w}” idi`,
  hint: "60 saniyede karışık harflerden olabildiğince çok kelime bul. Harflere sırayla dokun ya da kelimeyi yaz. Takılırsan geç: süre işlemeye devam eder, tek kelimede fazla oyalanma.",
  sec: "sn",
};

const CS: Strings = {
  words: (n) => `${n} ${pluralCs(n, "slovo", "slova", "slov")}`,
  best: "Rekord:",
  start: "Start · 60 s",
  result: (n) => `${n} ${pluralCs(n, "slovo", "slova", "slov")} za 60 s – znovu`,
  skip: "Přeskočit",
  clear: "Smazat",
  answerWas: (w) => `Slovo bylo „${w}“`,
  hint: "Za 60 sekund složte z přeházených písmen co nejvíc slov. Klepejte na písmena v pořadí nebo slovo napište. Když nevíte, přeskočte: čas běží dál, nezdržujte se u jednoho slova.",
  sec: "s",
};

const SV: Strings = {
  words: (n) => `${n} ord`,
  best: "Rekord:",
  start: "Start · 60 s",
  result: (n) => `${n} ord på 60 s – en gång till`,
  skip: "Hoppa över",
  clear: "Rensa",
  answerWas: (w) => `Ordet var ”${w}”`,
  hint: "Bilda så många ord du kan av de blandade bokstäverna på 60 sekunder. Tryck på bokstäverna i ordning eller skriv ordet. Kör du fast, hoppa över: tiden går vidare, så fastna inte på ett ord.",
  sec: "s",
};

const RO: Strings = {
  words: (n) => countRo(n, "cuvânt", "cuvinte"),
  best: "Record:",
  start: "Start · 60 s",
  result: (n) => `${countRo(n, "cuvânt", "cuvinte")} în 60 s – încă o dată`,
  skip: "Sari peste",
  clear: "Șterge",
  answerWas: (w) => `Cuvântul era „${w}”`,
  hint: "Formați cât mai multe cuvinte din literele amestecate în 60 de secunde. Atingeți literele în ordine sau scrieți cuvântul. Dacă vă blocați, săriți peste: timpul curge, nu zăboviți la un singur cuvânt.",
  sec: "s",
};

const HU: Strings = {
  words: (n) => `${n} szó`,
  best: "Rekord:",
  start: "Indítás · 60 mp",
  result: (n) => `${n} szó 60 mp alatt – még egyszer`,
  skip: "Kihagyás",
  clear: "Törlés",
  answerWas: (w) => `A szó: „${w}”`,
  hint: "Rakjon ki minél több szót az összekevert betűkből 60 másodperc alatt. Koppintson a betűkre sorban, vagy gépelje be a szót. Ha elakad, ugorjon tovább: az idő megy, ne ragadjon le egy szónál.",
  sec: "mp",
};

const EL: Strings = {
  words: (n) => (n === 1 ? "1 λέξη" : `${n} λέξεις`),
  best: "Ρεκόρ:",
  start: "Έναρξη · 60 δευτ.",
  result: (n) => `${n === 1 ? "1 λέξη" : `${n} λέξεις`} σε 60 δευτ. – ξανά`,
  skip: "Παράλειψη",
  clear: "Καθαρισμός",
  answerWas: (w) => `Η λέξη ήταν «${w}»`,
  hint: "Φτιάξτε όσο περισσότερες λέξεις μπορείτε από ανακατεμένα γράμματα μέσα σε 60 δευτερόλεπτα. Πατήστε τα γράμματα με τη σειρά ή πληκτρολογήστε τη λέξη. Αν κολλήσετε, προχωρήστε: ο χρόνος τρέχει.",
  sec: "δευτ.",
};

const ID: Strings = {
  words: (n) => `${n} kata`,
  best: "Rekor:",
  start: "Mulai · 60 dtk",
  result: (n) => `${n} kata dalam 60 dtk – lagi`,
  skip: "Lewati",
  clear: "Hapus",
  answerWas: (w) => `Katanya adalah «${w}»`,
  hint: "Susun sebanyak mungkin kata dari huruf acak dalam 60 detik. Ketuk huruf sesuai urutan atau ketik katanya. Jika buntu, lewati saja: waktu terus berjalan.",
  sec: "dtk",
};

const VI: Strings = {
  words: (n) => `${n} từ`,
  best: "Kỷ lục:",
  start: "Bắt đầu · 60 giây",
  result: (n) => `${n} từ trong 60 giây – chơi lại`,
  skip: "Bỏ qua",
  clear: "Xóa",
  answerWas: (w) => `Từ đúng là “${w}”`,
  hint: "Ghép càng nhiều từ càng tốt từ các chữ cái bị đảo trong 60 giây. Chạm vào các chữ cái theo đúng thứ tự; chữ có dấu là một ô riêng. Bí quá thì bỏ qua: đồng hồ vẫn chạy.",
  sec: "giây",
};

const DA: Strings = {
  words: (n) => `${n} ord`,
  best: "Rekord:",
  start: "Start · 60 sek.",
  result: (n) => `${n} ord på 60 sek. – en gang til`,
  skip: "Spring over",
  clear: "Ryd",
  answerWas: (w) => `Ordet var ”${w}”`,
  hint: "Lav så mange ord som muligt af de blandede bogstaver på 60 sekunder. Tryk på bogstaverne i rækkefølge, eller skriv ordet. Sidder du fast, så spring over: tiden løber videre, så hæng ikke fast i ét ord.",
  sec: "sek.",
};

const NB: Strings = {
  words: (n) => `${n} ord`,
  best: "Rekord:",
  start: "Start · 60 sek.",
  result: (n) => `${n} ord på 60 sek. – én gang til`,
  skip: "Hopp over",
  clear: "Tøm",
  answerWas: (w) => `Ordet var «${w}»`,
  hint: "Lag så mange ord som mulig av de blandede bokstavene på 60 sekunder. Trykk på bokstavene i rekkefølge, eller skriv ordet. Står du fast, så hopp over: tiden går videre, så ikke heng deg opp i ett ord.",
  sec: "sek.",
};

const FI: Strings = {
  words: (n) => `${n} sanaa`,
  best: "Ennätys:",
  start: "Aloita · 60 s",
  result: (n) => `${n} sanaa 60 sekunnissa – uudelleen`,
  skip: "Ohita",
  clear: "Tyhjennä",
  answerWas: (w) => `Sana oli ”${w}”`,
  hint: "Muodosta sekoitetuista kirjaimista mahdollisimman monta sanaa 60 sekunnissa. Napauta kirjaimia oikeassa järjestyksessä tai kirjoita sana. Jos jäät jumiin, ohita: aika kulkee koko ajan, joten älä jää yhteen sanaan.",
  sec: "s",
};

const SK: Strings = {
  words: (n) => `${n} ${pluralCs(n, "slovo", "slová", "slov")}`,
  best: "Rekord:",
  start: "Štart · 60 s",
  result: (n) => `${n} ${pluralCs(n, "slovo", "slová", "slov")} za 60 s – znova`,
  skip: "Preskočiť",
  clear: "Vymazať",
  answerWas: (w) => `Slovo bolo „${w}“`,
  hint: "Za 60 sekúnd poskladajte z pomiešaných písmen čo najviac slov. Ťukajte na písmená v poradí alebo slovo napíšte. Keď neviete, preskočte: čas beží ďalej, nezdržujte sa pri jednom slove.",
  sec: "s",
};

// Hrvatski: oblici broja kao u ruskom (1, 21 riječ · 2–4 riječi · 5+, 11–14 riječi) — pluralRu.
const HR: Strings = {
  words: (n) => `${n} ${pluralRu(n, "riječ", "riječi", "riječi")}`,
  best: "Rekord:",
  start: "Start · 60 s",
  result: (n) => `${n} ${pluralRu(n, "riječ", "riječi", "riječi")} za 60 s – ponovno`,
  skip: "Preskoči",
  clear: "Obriši",
  answerWas: (w) => `Riječ je bila „${w}“`,
  hint: "Za 60 sekundi složite od ispremetanih slova što više riječi. Dodirujte slova redom ili riječ upišite. Kad ne znate, preskočite: vrijeme teče dalje, ne zadržavajte se na jednoj riječi.",
  sec: "s",
};
// Български: две форми (1 дума · 2+ думи), като в английския.
const BG: Strings = {
  words: (n) => `${n} ${n === 1 ? "дума" : "думи"}`,
  best: "Рекорд:",
  start: "Старт · 60 с",
  result: (n) => `${n} ${n === 1 ? "дума" : "думи"} за 60 с – отново`,
  skip: "Пропусни",
  clear: "Изчисти",
  answerWas: (w) => `Думата беше „${w}“`,
  hint: "За 60 секунди съставете от разбърканите букви колкото може повече думи. Докосвайте буквите поред или напишете думата. Ако не се сещате, пропуснете: времето тече, не се задържайте на една дума.",
  sec: "с",
};
const MK: Strings = {
  words: (n) => `${n} ${n % 10 === 1 && n % 100 !== 11 ? "збор" : "зборови"}`,
  best: "Рекорд:",
  start: "Почни · 60 с",
  result: (n) => `${n} ${n % 10 === 1 && n % 100 !== 11 ? "збор" : "зборови"} за 60 с – повторно`,
  skip: "Прескокни",
  clear: "Избриши",
  answerWas: (w) => `Зборот беше „${w}“`,
  hint: "За 60 секунди составете што повеќе зборови од измешаните букви. Допирајте ги буквите по ред или напишете го зборот. Ако не се сеќавате, прескокнете: времето тече, не задржувајте се на еден збор.",
  sec: "с",
};

const TG: Strings = {
  words: (n) => `${n} калима`,
  best: "Рекорд:",
  start: "Оғоз · 60 с",
  result: (n) => `${n} калима дар 60 с — боз як бор`,
  skip: "Гузаштан",
  clear: "Тоза кардан",
  answerWas: (w) => `Калима «${w}» буд`,
  hint: "Дар 60 сония аз ҳарфҳои омехта ҳар қадар бештар калима созед. Ҳарфҳоро бо навбат пахш кунед ё калимаро нависед. Агар ёфта натавонед, гузаред: вақт мегузарад, дар як калима истода намонед.",
  sec: "с",
};
// Српски: облици 1 / 2–4 / 5+ (pluralRu), као у хрватском.
const SR: Strings = {
  words: (n) => `${n} ${pluralRu(n, "реч", "речи", "речи")}`,
  best: "Рекорд:",
  start: "Старт · 60 с",
  result: (n) => `${n} ${pluralRu(n, "реч", "речи", "речи")} за 60 с – поново`,
  skip: "Прескочи",
  clear: "Обриши",
  answerWas: (w) => `Реч је била „${w}“`,
  hint: "За 60 секунди саставите од измешаних слова што више речи. Додирујте слова редом или откуцајте реч. Ако не иде, прескочите: време тече, не задржавајте се на једној речи.",
  sec: "с",
};
// Slovenščina: ednina / dvojina / 3–4 / 5+ (pluralSl).
const SL: Strings = {
  words: (n) => `${n} ${pluralSl(n, "beseda", "besedi", "besede", "besed")}`,
  best: "Rekord:",
  start: "Začni · 60 s",
  result: (n) => `${n} ${pluralSl(n, "beseda", "besedi", "besede", "besed")} v 60 s – znova`,
  skip: "Preskoči",
  clear: "Pobriši",
  answerWas: (w) => `Beseda je bila „${w}“`,
  hint: "V 60 sekundah iz premešanih črk sestavi čim več besed. Tapkaj črke po vrsti ali besedo natipkaj. Če ne gre, jo preskoči: čas teče, ne obtiči pri eni besedi.",
  sec: "s",
};
// Lietuvių: 1 žodis / 2 žodžiai / 10 žodžių (pluralLt).
const LT: Strings = {
  words: (n) => `${n} ${pluralLt(n, "žodis", "žodžiai", "žodžių")}`,
  best: "Rekordas:",
  start: "Pradėti · 60 s",
  result: (n) => `${n} ${pluralLt(n, "žodis", "žodžiai", "žodžių")} per 60 s – dar kartą`,
  skip: "Praleisti",
  clear: "Išvalyti",
  answerWas: (w) => `Žodis buvo „${w}“`,
  hint: "Per 60 sekundžių iš sumaišytų raidžių sudėkite kuo daugiau žodžių. Bakstelėkite raides iš eilės arba įveskite žodį klaviatūra. Jei nesiseka, praleiskite: laikas eina, neužsibūkite prie vieno žodžio.",
  sec: "s",
};
// Latviešu: 1 vārds / 2 vārdi / 21 vārds (pluralLv).
const LV: Strings = {
  words: (n) => `${n} ${pluralLv(n, "vārds", "vārdi")}`,
  best: "Rekords:",
  start: "Sākt · 60 s",
  result: (n) => `${n} ${pluralLv(n, "vārds", "vārdi")} 60 sekundēs – vēlreiz`,
  skip: "Izlaist",
  clear: "Notīrīt",
  answerWas: (w) => `Vārds bija «${w}»`,
  hint: "60 sekundēs salieciet no sajauktiem burtiem pēc iespējas vairāk vārdu. Pieskarieties burtiem pēc kārtas vai ierakstiet vārdu ar tastatūru. Ja neveicas, izlaidiet: laiks iet, nekavējieties pie viena vārda.",
  sec: "s",
};
// Eesti: 1 sõna / 5 sõna (osastav = nimetav).
const ET: Strings = {
  words: (n) => `${n} sõna`,
  best: "Rekord:",
  start: "Alusta · 60 s",
  result: (n) => `${n} sõna 60 sekundiga – uuesti`,
  skip: "Jäta vahele",
  clear: "Tühjenda",
  answerWas: (w) => `Sõna oli „${w}“`,
  hint: "Pane 60 sekundiga segatud tähtedest kokku võimalikult palju sõnu. Puuduta tähti õiges järjekorras või kirjuta sõna klaviatuuril. Kui jääd toppama, jäta vahele: aeg jookseb, ära jää ühe sõna juurde kinni.",
  sec: "s",
};
// Bahasa Melayu: tiada bentuk jamak selepas nombor.
const MS: Strings = {
  words: (n) => `${n} perkataan`,
  best: "Rekod:",
  start: "Mula · 60 s",
  result: (n) => `${n} perkataan dalam 60 saat – lagi`,
  skip: "Langkau",
  clear: "Padam",
  answerWas: (w) => `Perkataannya “${w}”`,
  hint: "Susun huruf yang bercampur menjadi seberapa banyak perkataan dalam 60 saat. Sentuh huruf mengikut urutan atau taip perkataan pada papan kekunci. Jika buntu, langkau: masa terus berjalan, jangan tersangkut pada satu perkataan.",
  sec: "s",
};
// Filipino: walang anyong maramihan pagkatapos ng numero.
const FIL: Strings = {
  words: (n) => `${n} salita`,
  best: "Rekord:",
  start: "Simulan · 60 s",
  result: (n) => `${n} salita sa 60 segundo – ulit`,
  skip: "Laktawan",
  clear: "Burahin",
  answerWas: (w) => `Ang salita ay “${w}”`,
  hint: "Ayusin ang magkakahalong letra para makabuo ng pinakamaraming salita sa loob ng 60 segundo. Pindutin ang mga letra nang sunod-sunod o i-type ang salita sa keyboard. Kapag naipit, laktawan: tuloy ang oras, huwag magtagal sa iisang salita.",
  sec: "s",
};
const CA: Strings = {
  words: (n) => (n === 1 ? "1 paraula" : `${n} paraules`),
  best: "Rècord:",
  start: "Comença · 60 s",
  result: (n) => `${n === 1 ? "1 paraula" : `${n} paraules`} en 60 segons – un altre cop`,
  skip: "Salta",
  clear: "Esborra",
  answerWas: (w) => `La paraula era «${w}»`,
  hint: "Ordena les lletres barrejades per formar tantes paraules com puguis en 60 segons. Toca les lletres en ordre o escriu la paraula amb el teclat. Si t'encalles, salta: el temps corre, no et quedis en una sola paraula.",
  sec: "s",
};
const HE: Strings = {
  words: (n) => (n === 1 ? "מילה אחת" : `${n} מילים`),
  best: "שיא:",
  start: "התחלה · 60 שנ'",
  result: (n) => `${n === 1 ? "מילה אחת" : `${n} מילים`} ב-60 שניות – שוב`,
  skip: "דילוג",
  clear: "מחיקה",
  answerWas: (w) => `המילה הייתה "${w}"`,
  hint: "מסדרים את האותיות המעורבבות כדי לבנות כמה שיותר מילים ב-60 שניות. נוגעים באותיות לפי הסדר או מקלידים את המילה במקלדת. נתקעת? דילוג: הזמן רץ, לא כדאי להיתקע על מילה אחת.",
  sec: "שנ'",
};
// Кыргызча: сандан кийин зат атооч жекелик санда (5 сөз).
const KY: Strings = {
  words: (n) => `${n} сөз`,
  best: "Рекорд:",
  start: "Баштоо · 60 сек",
  result: (n) => `60 секундда ${n} сөз — кайра`,
  skip: "Өткөрүп жиберүү",
  clear: "Тазалоо",
  answerWas: (w) => `Сөз мындай болчу: «${w}»`,
  hint: "60 секунддун ичинде аралаш тамгалардан мүмкүн болушунча көп сөз түзүңүз. Тамгаларды ирети менен басыңыз же сөздү жазыңыз. Таппай калсаңыз, өткөрүп жибериңиз: убакыт өтүп жатат, бир сөзгө токтоп калбаңыз.",
  sec: "сек",
};
const AZ: Strings = {
  words: (n) => `${n} söz`,
  best: "Rekord:",
  start: "Başla · 60 san",
  result: (n) => `60 saniyədə ${n} söz — yenidən cəhd edin`,
  skip: "Keç",
  clear: "Sil",
  answerWas: (w) => `Söz belə idi: «${w}»`,
  hint: "60 saniyə ərzində qarışıq hərflərdən mümkün qədər çox söz düzəldin. Hərflərə ardıcıl toxunun və ya sözü yazın. Tapa bilmirsinizsə, keçin: vaxt dayanmır, bir sözün üstündə çox ləngiməyin.",
  sec: "san",
};

const BE: Strings = {
  words: (n) => `${n} ${pluralRu(n, "слова", "словы", "слоў")}`,
  best: "Рэкорд:",
  start: "Пачаць · 60 с",
  result: (n) => `${n} ${pluralRu(n, "слова", "словы", "слоў")} за 60 с — яшчэ раз`,
  skip: "Прапусціць",
  clear: "Сцерці",
  answerWas: (w) => `Было слова «${w}»`,
  hint: "Складзі з перамяшаных літар як мага больш слоў за 60 секунд. Націскай літары па чарзе або проста набяры слова на клавіятуры. Не атрымліваецца — прапусці: час ідзе, і на адно слова лепш не марнаваць яго зашмат.",
  sec: "с",
};
const UZ: Strings = {
  words: (n) => `${n} ta so‘z`,
  best: "Rekord:",
  start: "Boshlash · 60 s",
  result: (n) => `60 soniyada ${n} ta so‘z – yana urinib ko‘ring`,
  skip: "O‘tkazish",
  clear: "O‘chirish",
  answerWas: (w) => `So‘z «${w}» edi`,
  hint: "60 soniya ichida aralash harflardan iloji boricha ko‘p so‘z tuzing. Harflarni tartib bilan bosing yoki so‘zni klaviaturada yozing. Qiynalsangiz, o‘tkazib yuboring: vaqt to‘xtamaydi, bitta so‘zga osilib qolmang.",
  sec: "s",
};

const KK: Strings = {
  words: (n) => `${n} сөз`,
  best: "Рекорд:",
  start: "Бастау · 60 с",
  result: (n) => `60 секундта ${n} сөз — қайтадан`,
  skip: "Өткізу",
  clear: "Тазалау",
  answerWas: (w) => `Сөз мынау еді: «${w}»`,
  hint: "60 секунд ішінде араласқан әріптерден мүмкіндігінше көп сөз құраңыз. Әріптерді ретімен басыңыз немесе сөзді жазыңыз. Таба алмасаңыз, өткізіп жіберіңіз: уақыт жүріп жатыр, бір сөзге тоқтап қалмаңыз.",
  sec: "с",
};

const IS: Strings = {
  words: (n) => `${n} orð`,
  best: "Met:",
  start: "Byrja · 60 sek.",
  result: (n) => `${n} orð á 60 sek. – aftur`,
  skip: "Sleppa",
  clear: "Hreinsa",
  answerWas: (w) => `Orðið var „${w}“`,
  hint: "Búðu til eins mörg orð og þú getur úr rugluðu stöfunum á 60 sekúndum. Pikkaðu á stafina í réttri röð eða skrifaðu orðið. Ef þú festist skaltu sleppa því: tíminn heldur áfram, svo ekki eyða of löngum tíma í eitt orð.",
  sec: "sek.",
};
const HY: Strings = {
  words: (n) => `${n} բառ`,
  best: "Ռեկորդ՝",
  start: "Սկսել · 60 վ",
  result: (n) => `${n} բառ 60 վայրկյանում. փորձեք նորից`,
  skip: "Բաց թողնել",
  clear: "Մաքրել",
  answerWas: (w) => `Բառն էր՝ «${w}»`,
  hint: "60 վայրկյանում խառնված տառերից կազմեք հնարավորինս շատ բառ։ Հպեք տառերին հերթականությամբ կամ մուտքագրեք բառը։ Չե՞ք գտնում՝ բաց թողեք. ժամանակը չի կանգնում, մի բառի վրա երկար մի մնացեք։",
  sec: "վ",
};

const KA: Strings = {
  words: (n) => `${n} სიტყვა`,
  best: "რეკორდი:",
  start: "დაწყება · 60 წმ",
  result: (n) => `${n} სიტყვა 60 წამში — სცადეთ თავიდან`,
  skip: "გამოტოვება",
  clear: "გასუფთავება",
  answerWas: (w) => `სიტყვა იყო „${w}“`,
  hint: "60 წამში არეული ასოებიდან შეადგინეთ რაც შეიძლება მეტი სიტყვა. შეეხეთ ასოებს რიგრიგობით ან აკრიფეთ სიტყვა. ვერ პოულობთ? გამოტოვეთ: დრო არ ჩერდება, ერთ სიტყვაზე დიდხანს ნუ შეყოვნდებით.",
  sec: "წმ",
};

const SW: Strings = {
  words: (n) => `maneno ${n}`,
  best: "Rekodi:",
  start: "Anza · sek 60",
  result: (n) => `Maneno ${n} ndani ya sekunde 60 — jaribu tena`,
  skip: "Ruka",
  clear: "Futa",
  answerWas: (w) => `Neno lilikuwa «${w}»`,
  hint: "Ndani ya sekunde 60 unda maneno mengi iwezekanavyo kutoka herufi zilizochanganywa. Gusa herufi kwa mpangilio au andika neno. Hupati? Ruka: muda hausimami, usikawie kwenye neno moja.",
  sec: "sek",
};

const SQ: Strings = {
  words: (n) => `${n} fjalë`,
  best: "Rekordi:",
  start: "Fillo · 60 sek.",
  result: (n) => `${n} fjalë në 60 sekonda — provoni përsëri`,
  skip: "Kapërce",
  clear: "Fshi",
  answerWas: (w) => `Fjala ishte: «${w}»`,
  hint: "Në 60 sekonda formoni sa më shumë fjalë nga shkronjat e përziera. Prekni shkronjat me radhë ose shkruajeni fjalën. Nuk e gjeni? Kapërceni: koha nuk ndalet, mos qëndroni gjatë te një fjalë.",
  sec: "sek.",
};

const AF: Strings = {
  words: (n) => `${n} ${n === 1 ? "woord" : "woorde"}`,
  best: "Rekord:",
  start: "Begin · 60 sek.",
  result: (n) => `${n} ${n === 1 ? "woord" : "woorde"} in 60 sek. – speel weer`,
  skip: "Slaan oor",
  clear: "Vee uit",
  answerWas: (w) => `Die woord was “${w}”`,
  hint: "Maak in 60 sekondes soveel woorde as wat jy kan uit die deurmekaar letters. Tik die letters in volgorde of tik die woord in. Vashaak? Slaan dit oor: die tyd loop aan, so moenie te lank by een woord bly nie.",
  sec: "sek.",
};
const GL: Strings = {
  words: (n) => (n === 1 ? "1 palabra" : `${n} palabras`),
  best: "Marca:",
  start: "Comezar · 60 s",
  result: (n) => `${n === 1 ? "1 palabra" : `${n} palabras`} en 60 segundos – outra vez`,
  skip: "Omitir",
  clear: "Borrar",
  answerWas: (w) => `A palabra era «${w}»`,
  hint: "Ordena as letras mesturadas para formar todas as palabras que poidas en 60 segundos. Toca as letras en orde ou escribe a palabra co teclado. Se te trabas, omítea: o tempo corre, non quedes nunha soa palabra.",
  sec: "s",
};

// Монгол: тооны дараа нэр үг ганц тоонд (5 үг).
const MN: Strings = {
  words: (n) => `${n} үг`,
  best: "Дээд амжилт:",
  start: "Эхлэх · 60 сек",
  result: (n) => `60 секундэд ${n} үг — дахин`,
  skip: "Алгасах",
  clear: "Арилгах",
  answerWas: (w) => `Үг нь «${w}» байсан`,
  hint: "Холимог үсгээс 60 секундэд аль болох олон үг зохионо уу. Үсгийг дарааллаар нь дарах эсвэл үгээ бичнэ үү. Олохгүй бол алгасаарай: цаг явж байгаа тул нэг үг дээр удаж болохгүй.",
  sec: "сек",
};

const EU: Strings = {
  words: (n) => (n === 1 ? "hitz 1" : `${n} hitz`),
  best: "Marka:",
  start: "Hasi · 60 s",
  result: (n) => `${n === 1 ? "Hitz 1" : `${n} hitz`} 60 segundotan – jokatu berriro`,
  skip: "Saltatu",
  clear: "Garbitu",
  answerWas: (w) => `Hitza hau zen: «${w}»`,
  hint: "Osatu ahalik eta hitz gehien 60 segundotan, letra nahasiekin. Sakatu letrak ordenan edo idatzi hitza. Trabatuta? Saltatu: erlojua ez da gelditzen, eta ez du merezi hitz bakar batean luze egotea.",
  sec: "s",
};

const ZU: Strings = {
  words: (n) => `Amagama: ${n}`,
  best: "Irekhodi:",
  start: "Qala · 60 s",
  result: (n) => `Amagama: ${n} ngemizuzwana engu-60 — zama futhi`,
  skip: "Yeqa",
  clear: "Sula",
  answerWas: (w) => `Igama bekungu-“${w}”`,
  hint: "Ngemizuzwana engu-60, yakha amagama amaningi ngangokunokwenzeka ngezinhlamvu ezixubekile. Thepha izinhlamvu ngokulandelana noma uthayiphe igama. Awulitholi? Leqe: isikhathi asimi, ungabambeleli egameni elilodwa.",
  sec: "s",
};

const RM: Strings = {
  words: (n) => `${n} ${n === 1 ? "pled" : "pleds"}`,
  best: "Record:",
  start: "Cumenzar · 60 sec.",
  result: (n) => `${n} ${n === 1 ? "pled" : "pleds"} en 60 sec. – anc ina giada`,
  skip: "Sursiglir",
  clear: "Stizzar",
  answerWas: (w) => `Il pled era «${w}»`,
  hint: "Furma en 60 secundas tants pleds sco pussaivel cun ils bustabs maschadads. Clicca sin ils bustabs en urden u scriva il pled. Ti na vegns betg vinavant? Sursiglia il pled: il temp curra vinavant.",
  sec: "sec.",
};

const STRINGS: Record<Locale, Strings> = { en: EN, am: EN, ru: RU, uk: UK, de: DE, es: ES, pt: PT, qa: EN, it: IT, fr: FR, pl: PL, nl: NL , ja: EN, tr: TR, cs: CS, sv: SV, ro: RO, hu: HU, el: EL, id: ID, vi: VI, da: DA, nb: NB, fi: FI, sk: SK, hr: HR, bg: BG, sr: SR, sl: SL, lt: LT, lv: LV, et: ET, ms: MS, ar: EN, fil: FIL, ca: CA, he: HE, fa: EN, ur: EN, hi: EN, mr: EN, ne: EN, bn: EN, ta: EN, te: EN, gu: EN, kn: EN, ml: EN, th: EN, ko: EN, pa: EN, km: EN, ky: KY, my: EN, az: AZ, be: BE , uz: UZ, kk: KK, tg: TG, zh: EN, zhs: EN, is: IS, hy: HY, ka: KA, sw: SW, sq: SQ, af: AF, rm: RM, mk: MK, zu: ZU, mn: MN, eu: EU, gl: GL, si: EN, lo: EN };

export function AnagramsGame({ lang = "en" }: { lang?: Locale }) {
  const tx = STRINGS[lang];
  const [word, setWord] = useState<string>(WORDS[lang][0]);
  const [tiles, setTiles] = useState<string[]>(() => [...WORDS[lang][0]]);
  const [picked, setPicked] = useState<number[]>([]);
  const [solved, setSolved] = useState(0);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const [left, setLeft] = useState(ROUND_MS);
  const [best, setBest] = useState<number | null>(null);
  const [flash, setFlash] = useState<"ok" | "bad" | null>(null);
  const [skipped, setSkipped] = useState<string | null>(null);
  const started = useRef(0);
  const boxRef = useRef<HTMLDivElement>(null);
  const solvedRef = useRef(0);

  useEffect(() => setBest(loadBest(`anagrams-${lang}`)), [lang]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      const rest = ROUND_MS - (performance.now() - started.current);
      if (rest <= 0) {
        setLeft(0);
        setRunning(false);
        setDone(true);
        setBest(saveBest(`anagrams-${lang}`, solvedRef.current, "max"));
      } else setLeft(rest);
    }, 200);
    return () => clearInterval(id);
  }, [running, lang]);

  const nextWord = (prev: string | null) => {
    const w = pickWord(lang, prev);
    setWord(w);
    setTiles(scramble(w));
    setPicked([]);
  };

  const start = () => {
    solvedRef.current = 0;
    setSolved(0);
    setSkipped(null);
    setDone(false);
    setLeft(ROUND_MS);
    nextWord(null);
    setRunning(true);
    started.current = performance.now();
    setTimeout(() => boxRef.current?.focus(), 0);
  };

  const check = (sel: number[]) => {
    const guess = sel.map((i) => tiles[i]).join("");
    if (guess === word) {
      solvedRef.current += 1;
      setSolved(solvedRef.current);
      setSkipped(null);
      setFlash("ok");
      setTimeout(() => setFlash(null), 300);
      nextWord(word);
    } else {
      setFlash("bad");
      setTimeout(() => {
        setFlash(null);
        setPicked([]);
      }, 350);
    }
  };

  const pick = (i: number) => {
    if (!running || picked.includes(i) || flash === "bad") return;
    const sel = [...picked, i];
    setPicked(sel);
    if (sel.length === tiles.length) check(sel);
  };

  const unpick = () => setPicked((p) => p.slice(0, -1));

  const skip = () => {
    if (!running) return;
    setSkipped(word);
    nextWord(word);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (!running) return;
    if (e.key === "Backspace") {
      e.preventDefault();
      unpick();
      return;
    }
    if (e.key.length !== 1) return;
    const ch = e.key.toLowerCase();
    const i = tiles.findIndex((t, k) => t === ch && !picked.includes(k));
    if (i >= 0) {
      e.preventDefault();
      pick(i);
    }
  };

  const secs = Math.ceil(left / 1000);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-[var(--color-primary)]/10 px-3 py-1 text-sm font-semibold tabular-nums text-[var(--color-primary)]" aria-live="polite">
          {tx.words(solved)}
        </span>
        {running && (
          <span className="rounded-full border border-[var(--color-border)] px-3 py-1 text-sm tabular-nums text-[var(--color-text-secondary)]">
            {secs} {tx.sec}
          </span>
        )}
        {!running && best !== null && (
          <span className="text-sm tabular-nums text-[var(--color-text-secondary)]">
            {tx.best} <strong className="text-[var(--color-text)]">{tx.words(best)}</strong>
          </span>
        )}
      </div>

      <div className="relative mx-auto mt-4 w-full max-w-[560px]">
        <div
          ref={boxRef}
          tabIndex={0}
          onKeyDown={onKey}
          className="flex min-h-[260px] flex-col items-center justify-center gap-5 rounded-3xl bg-[var(--color-surface)] p-4 shadow-inner outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
        >
          <div
            className={`flex min-h-14 flex-wrap justify-center gap-1.5 rounded-2xl px-2 py-1 transition-colors ${
              flash === "ok" ? "bg-[#E8F8EF]" : flash === "bad" ? "bg-[#FDECEA]" : ""
            }`}
            aria-live="polite"
          >
            {tiles.map((_, k) => (
              <span
                key={k}
                className="flex h-12 w-10 items-center justify-center border-b-4 border-[var(--color-primary)]/40 text-2xl font-black uppercase text-[var(--color-text)] sm:h-14 sm:w-12"
              >
                {picked[k] !== undefined ? tiles[picked[k]] : ""}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {tiles.map((t, i) => (
              <button
                key={`${word}-${i}`}
                type="button"
                disabled={!running || picked.includes(i)}
                onClick={() => pick(i)}
                className={`flex h-12 w-12 items-center justify-center rounded-xl border text-2xl font-black uppercase touch-manipulation select-none transition sm:h-14 sm:w-14 ${
                  picked.includes(i)
                    ? "border-transparent bg-[var(--color-primary)]/10 text-transparent"
                    : "border-[var(--color-border)] bg-white text-[var(--color-text)] shadow-sm hover:-translate-y-0.5"
                } ${!running && !done ? "blur-[3px]" : ""}`}
              >
                {t}
              </button>
            ))}
          </div>

          {running && (
            <div className="flex gap-2">
              <button type="button" onClick={unpick} className="rounded-full border border-[var(--color-border)] bg-white px-4 py-1.5 text-sm font-semibold text-[var(--color-text)]">
                {tx.clear}
              </button>
              <button type="button" onClick={skip} className="rounded-full border border-[var(--color-border)] bg-white px-4 py-1.5 text-sm font-semibold text-[var(--color-text)]">
                {tx.skip}
              </button>
            </div>
          )}
          {running && skipped && <p className="text-sm text-[var(--color-text-secondary)]">{tx.answerWas(skipped)}</p>}
        </div>
        {!running && (
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              type="button"
              onClick={start}
              className="btn-gradient rounded-full px-8 py-4 text-lg font-bold text-white shadow-xl transition hover:scale-[1.03]"
            >
              {done ? tx.result(solved) : tx.start}
            </button>
          </div>
        )}
      </div>
      <p className="mt-3 text-sm text-[var(--color-text-secondary)]">{tx.hint}</p>
    </div>
  );
}
