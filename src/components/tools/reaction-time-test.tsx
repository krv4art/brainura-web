"use client";

// Тест времени реакции: 5 попыток, экран зеленеет через случайную паузу 1,5–4,5 с.
// Время меряем от кадра, в котором зелёный реально нарисован (rAF после коммита),
// до pointerdown/клавиши — так браузер добавляет меньше лишнего.

import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { saveBest, loadBest } from "./storage";

const TRIALS = 5;
type Phase = "idle" | "wait" | "go" | "early" | "shown" | "done";

// 🔒 Строки — по языкам; новый язык в Locale без своей записи не соберётся.
interface Strings {
  idle: [string, string];
  wait: string;
  go: string;
  early: [string, string];
  shown: (attempt: number, total: number) => string;
  doneTitle: (avg: number) => string;
  doneSub: string;
  bestAvg: string;
  fastest: string;
  slowest: string;
  deviceNote: string;
  /** единица миллисекунд: «ms» / «мс» */
  ms: string;
}

const EN: Strings = {
  idle: ["Reaction time test", "Click or tap here (or press Space) to start. Wait for green, then click as fast as you can."],
  wait: "Wait for green…",
  go: "CLICK!",
  early: ["Too soon!", "You clicked before it turned green. Click to try this round again."],
  shown: (a, t) => `Attempt ${a} of ${t}. Click to continue.`,
  doneTitle: (avg) => `${avg} ms average`,
  doneSub: "Click to try again.",
  bestAvg: "Your best average:",
  fastest: "Fastest:",
  slowest: "slowest:",
  deviceNote: "Your device adds its own delay, so compare your scores on the same device rather than with other people.",
  ms: "ms",
};

const RU: Strings = {
  idle: ["Тест на реакцию", "Нажмите сюда (или клавишу «пробел»), чтобы начать. Дождитесь зелёного цвета и нажмите как можно быстрее."],
  wait: "Ждите зелёного…",
  go: "ЖМИТЕ!",
  early: ["Слишком рано!", "Вы нажали до того, как стало зелёным. Нажмите, чтобы повторить этот раунд."],
  shown: (a, t) => `Попытка ${a} из ${t}. Нажмите, чтобы продолжить.`,
  doneTitle: (avg) => `В среднем ${avg} мс`,
  doneSub: "Нажмите, чтобы пройти ещё раз.",
  bestAvg: "Лучшее среднее:",
  fastest: "Быстрее всего:",
  slowest: "медленнее всего:",
  deviceNote: "Устройство вносит свою задержку, поэтому сравнивайте результаты на одном и том же устройстве, а не с другими людьми.",
  ms: "мс",
};

const UK: Strings = {
  idle: ["Тест на реакцію", "Натисніть сюди (або клавішу «пробіл»), щоб почати. Дочекайтеся зеленого кольору й натисніть якомога швидше."],
  wait: "Чекайте зеленого…",
  go: "ТИСНІТЬ!",
  early: ["Зарано!", "Ви натиснули до того, як стало зелено. Натисніть, щоб повторити цей раунд."],
  shown: (a, t) => `Спроба ${a} з ${t}. Натисніть, щоб продовжити.`,
  doneTitle: (avg) => `У середньому ${avg} мс`,
  doneSub: "Натисніть, щоб пройти ще раз.",
  bestAvg: "Найкраще середнє:",
  fastest: "Найшвидше:",
  slowest: "найповільніше:",
  deviceNote: "Пристрій додає власну затримку, тож порівнюйте результати на тому самому пристрої, а не з іншими людьми.",
  ms: "мс",
};

const DE: Strings = {
  idle: ["Reaktionstest", "Klicken oder tippen Sie hier (oder drücken Sie die Leertaste), um zu starten. Warten Sie auf Grün und klicken Sie dann so schnell wie möglich."],
  wait: "Warten Sie auf Grün …",
  go: "KLICK!",
  early: ["Zu früh!", "Sie haben geklickt, bevor es grün wurde. Klicken Sie, um diese Runde zu wiederholen."],
  shown: (a, t) => `Versuch ${a} von ${t}. Klicken Sie, um weiterzumachen.`,
  doneTitle: (avg) => `${avg} ms im Schnitt`,
  doneSub: "Klicken Sie für einen neuen Versuch.",
  bestAvg: "Ihr bester Schnitt:",
  fastest: "Am schnellsten:",
  slowest: "am langsamsten:",
  deviceNote: "Ihr Gerät fügt eine eigene Verzögerung hinzu. Vergleichen Sie Ihre Werte deshalb auf demselben Gerät statt mit anderen Menschen.",
  ms: "ms",
};

const ES: Strings = {
  idle: ["Test de reacción", "Haz clic o toca aquí (o pulsa la barra espaciadora) para empezar. Espera a que se ponga verde y haz clic lo más rápido que puedas."],
  wait: "Espera al verde…",
  go: "¡YA!",
  early: ["¡Demasiado pronto!", "Hiciste clic antes de que se pusiera verde. Haz clic para repetir esta ronda."],
  shown: (a, t) => `Intento ${a} de ${t}. Haz clic para seguir.`,
  doneTitle: (avg) => `${avg} ms de media`,
  doneSub: "Haz clic para volver a intentarlo.",
  bestAvg: "Tu mejor media:",
  fastest: "La más rápida:",
  slowest: "la más lenta:",
  deviceNote: "Tu dispositivo añade su propio retraso. Por eso conviene comparar tus resultados en el mismo dispositivo y no con los de otras personas.",
  ms: "ms",
};

const PT: Strings = {
  idle: ["Teste de reflexo", "Clique ou toque aqui (ou aperte a barra de espaço) para começar. Espere ficar verde e clique o mais rápido que puder."],
  wait: "Espere o verde…",
  go: "JÁ!",
  early: ["Cedo demais!", "Você clicou antes de ficar verde. Clique para repetir esta rodada."],
  shown: (a, t) => `Tentativa ${a} de ${t}. Clique para continuar.`,
  doneTitle: (avg) => `Média de ${avg} ms`,
  doneSub: "Clique para tentar de novo.",
  bestAvg: "Sua melhor média:",
  fastest: "A mais rápida:",
  slowest: "a mais lenta:",
  deviceNote: "Seu dispositivo acrescenta um atraso próprio. Por isso, compare seus resultados no mesmo aparelho, e não com os de outras pessoas.",
  ms: "ms",
};

const IT: Strings = {
  idle: ["Test dei riflessi", "Clicca o tocca qui (oppure premi la barra spaziatrice) per iniziare. Aspetta il verde, poi clicca il più in fretta possibile."],
  wait: "Aspetta il verde…",
  go: "CLICCA!",
  early: ["Troppo presto!", "Hai cliccato prima del verde. Clicca per ripetere questo turno."],
  shown: (a, t) => `Tentativo ${a} di ${t}. Clicca per continuare.`,
  doneTitle: (avg) => `${avg} ms di media`,
  doneSub: "Clicca per un nuovo tentativo.",
  bestAvg: "La tua media migliore:",
  fastest: "Il più veloce:",
  slowest: "il più lento:",
  deviceNote: "Il tuo dispositivo aggiunge un suo ritardo. Per questo confronta i tuoi valori sullo stesso dispositivo invece che con altre persone.",
  ms: "ms",
};

const FR: Strings = {
  idle: ["Test de réaction", "Cliquez ou touchez ici (ou appuyez sur la barre d'espace) pour commencer. Attendez le vert, puis cliquez le plus vite possible."],
  wait: "Attendez le vert…",
  go: "CLIQUEZ !",
  early: ["Trop tôt !", "Vous avez cliqué avant le vert. Cliquez pour refaire ce tour."],
  shown: (a, t) => `Essai ${a} sur ${t}. Cliquez pour continuer.`,
  doneTitle: (avg) => `${avg} ms en moyenne`,
  doneSub: "Cliquez pour un nouvel essai.",
  bestAvg: "Votre meilleure moyenne :",
  fastest: "Le plus rapide :",
  slowest: "le plus lent :",
  deviceNote: "Votre appareil ajoute son propre délai. Comparez donc vos résultats sur le même appareil plutôt qu'avec ceux des autres.",
  ms: "ms",
};

const PL: Strings = {
  idle: ["Test reakcji", "Kliknij albo stuknij tutaj (albo naciśnij spację), żeby zacząć. Poczekaj na zielony, potem kliknij jak najszybciej."],
  wait: "Czekaj na zielony…",
  go: "KLIKNIJ!",
  early: ["Za wcześnie!", "Kliknięcie przed zielonym. Kliknij, żeby powtórzyć tę rundę."],
  shown: (a, t) => `Próba ${a} z ${t}. Kliknij, żeby kontynuować.`,
  doneTitle: (avg) => `Średnio ${avg} ms`,
  doneSub: "Kliknij, żeby spróbować jeszcze raz.",
  bestAvg: "Twoja najlepsza średnia:",
  fastest: "Najszybsza:",
  slowest: "najwolniejsza:",
  deviceNote: "Twoje urządzenie dodaje własne opóźnienie. Dlatego porównuj swoje wyniki na tym samym urządzeniu, a nie z wynikami innych osób.",
  ms: "ms",
};

const NL: Strings = {
  idle: ["Reactietest", "Klik of tik hier (of druk op de spatiebalk) om te beginnen. Wacht op groen en klik dan zo snel mogelijk."],
  wait: "Wacht op groen…",
  go: "KLIK!",
  early: ["Te vroeg!", "Je klikte voor het groen werd. Klik om deze ronde te herhalen."],
  shown: (a, t) => `Poging ${a} van ${t}. Klik om verder te gaan.`,
  doneTitle: (avg) => `Gemiddeld ${avg} ms`,
  doneSub: "Klik voor een nieuwe poging.",
  bestAvg: "Je beste gemiddelde:",
  fastest: "Snelste:",
  slowest: "traagste:",
  deviceNote: "Je apparaat voegt zelf vertraging toe. Vergelijk je tijden daarom op hetzelfde apparaat in plaats van met die van anderen.",
  ms: "ms",
};

const JA: Strings = {
  idle: ["反応速度テスト", "ここをクリックまたはタップ（スペースキーでも可）して始めます。緑になるのを待ち、なったらすぐにクリックしてください。"],
  wait: "緑になるまで待って…",
  go: "クリック！",
  early: ["早すぎます！", "緑になる前にクリックしました。クリックしてこの回をやり直してください。"],
  shown: (a, t) => `${t}回中${a}回目。クリックして続けます。`,
  doneTitle: (avg) => `平均 ${avg} ミリ秒`,
  doneSub: "クリックでもう一度。",
  bestAvg: "あなたの最高平均：",
  fastest: "最速：",
  slowest: "最遅：",
  deviceNote: "端末そのものにも遅れがあります。他人の記録と比べるより、同じ端末で自分の記録どうしを比べてください。",
  ms: "ミリ秒",
};

const TR: Strings = {
  idle: ["Refleks testi", "Başlamak için buraya tıkla ya da dokun (veya boşluk tuşuna bas). Yeşili bekle, sonra olabildiğince hızlı tıkla."],
  wait: "Yeşili bekle…",
  go: "TIKLA!",
  early: ["Çok erken!", "Yeşil yanmadan tıkladın. Bu turu tekrarlamak için tıkla."],
  shown: (a, t) => `Deneme ${a} / ${t}. Devam etmek için tıkla.`,
  doneTitle: (avg) => `Ortalama ${avg} ms`,
  doneSub: "Yeniden denemek için tıkla.",
  bestAvg: "En iyi ortalaman:",
  fastest: "En hızlı:",
  slowest: "en yavaş:",
  deviceNote: "Cihazın da kendi gecikmesini ekler. Sürelerini başkalarınınkiyle değil, aynı cihazdaki kendi sonuçlarınla karşılaştır.",
  ms: "ms",
};

const CS: Strings = {
  idle: ["Test reakce", "Klikněte nebo klepněte sem (nebo stiskněte mezerník) a začněte. Počkejte na zelenou a pak klikněte co nejrychleji."],
  wait: "Počkejte na zelenou…",
  go: "KLIK!",
  early: ["Příliš brzy!", "Kliknutí přišlo dřív, než se pole zbarvilo zeleně. Kliknutím kolo zopakujete."],
  shown: (a, t) => `Pokus ${a} z ${t}. Kliknutím pokračujte.`,
  doneTitle: (avg) => `Průměr ${avg} ms`,
  doneSub: "Kliknutím zkusíte znovu.",
  bestAvg: "Váš nejlepší průměr:",
  fastest: "Nejrychlejší:",
  slowest: "nejpomalejší:",
  deviceNote: "Vaše zařízení přidává vlastní zpoždění. Své časy proto porovnávejte na stejném zařízení, ne s časy ostatních.",
  ms: "ms",
};

const SV: Strings = {
  idle: ["Reaktionstest", "Klicka eller tryck här (eller på mellanslag) för att börja. Vänta på grönt och klicka sedan så snabbt du kan."],
  wait: "Vänta på grönt…",
  go: "KLICKA!",
  early: ["För tidigt!", "Du klickade innan det blev grönt. Klicka för att göra om omgången."],
  shown: (a, t) => `Försök ${a} av ${t}. Klicka för att fortsätta.`,
  doneTitle: (avg) => `Snitt ${avg} ms`,
  doneSub: "Klicka för att försöka igen.",
  bestAvg: "Ditt bästa snitt:",
  fastest: "Snabbast:",
  slowest: "långsammast:",
  deviceNote: "Din enhet lägger till egen fördröjning. Jämför därför dina tider på samma enhet, inte med andras.",
  ms: "ms",
};

const RO: Strings = {
  idle: ["Test de reacție", "Faceți clic sau atingeți aici (sau apăsați bara de spațiu) ca să începeți. Așteptați verdele, apoi faceți clic cât mai repede."],
  wait: "Așteptați verdele…",
  go: "CLIC!",
  early: ["Prea devreme!", "Clicul a venit înainte de verde. Faceți clic ca să repetați runda."],
  shown: (a, t) => `Încercarea ${a} din ${t}. Faceți clic ca să continuați.`,
  doneTitle: (avg) => `Medie ${avg} ms`,
  doneSub: "Faceți clic pentru o nouă încercare.",
  bestAvg: "Cea mai bună medie:",
  fastest: "Cel mai rapid:",
  slowest: "cel mai lent:",
  deviceNote: "Dispozitivul adaugă propria întârziere. Comparați-vă timpii pe același dispozitiv, nu cu ai altora.",
  ms: "ms",
};

const HU: Strings = {
  idle: ["Reakcióidő-teszt", "Kattintson vagy koppintson ide (vagy nyomja meg a szóközt) az indításhoz. Várja meg a zöldet, majd kattintson, amilyen gyorsan csak tud."],
  wait: "Várjon a zöldre…",
  go: "KATT!",
  early: ["Túl korán!", "A kattintás a zöld előtt történt. Kattintson a kör megismétléséhez."],
  shown: (a, t) => `${a}. próba / ${t}. Kattintson a folytatáshoz.`,
  doneTitle: (avg) => `Átlag ${avg} ms`,
  doneSub: "Kattintson egy új próbához.",
  bestAvg: "Legjobb átlag:",
  fastest: "Leggyorsabb:",
  slowest: "leglassabb:",
  deviceNote: "Az eszköz saját késleltetést ad hozzá. Az idejeit ugyanazon az eszközön hasonlítsa össze, ne másokéval.",
  ms: "ms",
};

const EL: Strings = {
  idle: ["Τεστ αντανακλαστικών", "Κάντε κλικ ή πατήστε εδώ (ή το πλήκτρο διαστήματος) για να ξεκινήσετε. Περιμένετε το πράσινο και κάντε κλικ όσο πιο γρήγορα μπορείτε."],
  wait: "Περιμένετε το πράσινο…",
  go: "ΚΛΙΚ!",
  early: ["Πολύ νωρίς!", "Το κλικ έγινε πριν από το πράσινο. Κάντε κλικ για να επαναλάβετε τον γύρο."],
  shown: (a, t) => `Προσπάθεια ${a} από ${t}. Κάντε κλικ για να συνεχίσετε.`,
  doneTitle: (avg) => `Μέσος όρος ${avg} ms`,
  doneSub: "Κάντε κλικ για νέα προσπάθεια.",
  bestAvg: "Καλύτερος μέσος όρος:",
  fastest: "Ταχύτερος:",
  slowest: "βραδύτερος:",
  deviceNote: "Η συσκευή προσθέτει δική της καθυστέρηση. Συγκρίνετε τους χρόνους σας στην ίδια συσκευή, όχι με τους χρόνους άλλων.",
  ms: "ms",
};

const ID: Strings = {
  idle: ["Tes refleks", "Klik atau ketuk di sini (atau tekan spasi) untuk mulai. Tunggu sampai hijau, lalu klik secepat mungkin."],
  wait: "Tunggu sampai hijau…",
  go: "KLIK!",
  early: ["Terlalu cepat!", "Anda mengklik sebelum hijau. Klik untuk mengulang putaran ini."],
  shown: (a, t) => `Percobaan ${a} dari ${t}. Klik untuk lanjut.`,
  doneTitle: (avg) => `Rata-rata ${avg} ms`,
  doneSub: "Klik untuk mencoba lagi.",
  bestAvg: "Rata-rata terbaik:",
  fastest: "Tercepat:",
  slowest: "terlambat:",
  deviceNote: "Perangkat menambahkan jeda sendiri. Bandingkan waktu Anda di perangkat yang sama, bukan dengan waktu orang lain.",
  ms: "ms",
};

const VI: Strings = {
  idle: ["Test phản xạ", "Nhấp hoặc chạm vào đây (hoặc nhấn phím cách) để bắt đầu. Chờ đến khi chuyển xanh rồi nhấp thật nhanh."],
  wait: "Chờ đến khi chuyển xanh…",
  go: "NHẤP!",
  early: ["Sớm quá!", "Bạn nhấp trước khi chuyển xanh. Nhấp để làm lại lượt này."],
  shown: (a, t) => `Lần ${a}/${t}. Nhấp để tiếp tục.`,
  doneTitle: (avg) => `Trung bình ${avg} ms`,
  doneSub: "Nhấp để thử lại.",
  bestAvg: "Trung bình tốt nhất:",
  fastest: "Nhanh nhất:",
  slowest: "chậm nhất:",
  deviceNote: "Thiết bị tự thêm độ trễ. Hãy so sánh kết quả trên cùng một thiết bị, đừng so với người khác.",
  ms: "ms",
};

const DA: Strings = {
  idle: ["Reaktionstest", "Klik eller tryk her (eller på mellemrum) for at begynde. Vent på grønt, og klik så hurtigt du kan."],
  wait: "Vent på grønt…",
  go: "KLIK!",
  early: ["For tidligt!", "Du klikkede, før det blev grønt. Klik for at tage runden om."],
  shown: (a, t) => `Forsøg ${a} af ${t}. Klik for at fortsætte.`,
  doneTitle: (avg) => `Gennemsnit ${avg} ms`,
  doneSub: "Klik for at prøve igen.",
  bestAvg: "Dit bedste gennemsnit:",
  fastest: "Hurtigst:",
  slowest: "langsomst:",
  deviceNote: "Din enhed lægger sin egen forsinkelse til. Sammenlign derfor dine tider på samme enhed, ikke med andres.",
  ms: "ms",
};

const NB: Strings = {
  idle: ["Reaksjonstest", "Klikk eller trykk her (eller på mellomrom) for å begynne. Vent på grønt, og klikk så fort du kan."],
  wait: "Vent på grønt …",
  go: "KLIKK!",
  early: ["For tidlig!", "Du klikket før det ble grønt. Klikk for å ta runden på nytt."],
  shown: (a, t) => `Forsøk ${a} av ${t}. Klikk for å fortsette.`,
  doneTitle: (avg) => `Snitt ${avg} ms`,
  doneSub: "Klikk for å prøve igjen.",
  bestAvg: "Ditt beste snitt:",
  fastest: "Raskest:",
  slowest: "tregest:",
  deviceNote: "Enheten din legger til sin egen forsinkelse. Sammenlign derfor tidene dine på samme enhet, ikke med andres.",
  ms: "ms",
};

const FI: Strings = {
  idle: ["Reaktiotesti", "Aloita klikkaamalla tai napauttamalla tätä (tai välilyönnillä). Odota vihreää ja klikkaa niin nopeasti kuin voit."],
  wait: "Odota vihreää …",
  go: "KLIKKAA!",
  early: ["Liian aikaisin!", "Klikkasit ennen vihreää. Klikkaa ja aloita kierros uudelleen."],
  shown: (a, t) => `Yritys ${a}/${t}. Jatka klikkaamalla.`,
  doneTitle: (avg) => `Keskiarvo ${avg} ms`,
  doneSub: "Klikkaa ja yritä uudelleen.",
  bestAvg: "Paras keskiarvosi:",
  fastest: "Nopein:",
  slowest: "hitain:",
  deviceNote: "Laitteesi lisää oman viiveensä. Vertaa siksi aikojasi samalla laitteella, älä muiden tuloksiin.",
  ms: "ms",
};

const SK: Strings = {
  idle: ["Test reakcie", "Kliknite alebo ťuknite sem (alebo stlačte medzerník) a začnite. Počkajte na zelenú a potom kliknite čo najrýchlejšie."],
  wait: "Počkajte na zelenú…",
  go: "KLIK!",
  early: ["Príliš skoro!", "Kliknutie prišlo skôr, než sa pole sfarbilo nazeleno. Kliknutím kolo zopakujete."],
  shown: (a, t) => `Pokus ${a} z ${t}. Kliknutím pokračujte.`,
  doneTitle: (avg) => `Priemer ${avg} ms`,
  doneSub: "Kliknutím skúsite znova.",
  bestAvg: "Váš najlepší priemer:",
  fastest: "Najrýchlejší:",
  slowest: "najpomalší:",
  deviceNote: "Vaše zariadenie pridáva vlastné oneskorenie. Svoje časy preto porovnávajte na rovnakom zariadení, nie s časmi ostatných.",
  ms: "ms",
};

const HR: Strings = {
  idle: ["Test reakcije", "Kliknite ili dodirnite ovdje (ili pritisnite razmaknicu) za početak. Pričekajte zeleno, a zatim kliknite što brže."],
  wait: "Pričekajte zeleno…",
  go: "KLIK!",
  early: ["Prerano!", "Klik je stigao prije nego što je polje postalo zeleno. Kliknite za ponavljanje kruga."],
  shown: (a, t) => `Pokušaj ${a} od ${t}. Kliknite za nastavak.`,
  doneTitle: (avg) => `Prosjek ${avg} ms`,
  doneSub: "Kliknite za novi pokušaj.",
  bestAvg: "Vaš najbolji prosjek:",
  fastest: "Najbrži:",
  slowest: "najsporiji:",
  deviceNote: "Vaš uređaj dodaje vlastitu odgodu. Zato svoja vremena uspoređujte na istom uređaju, a ne s vremenima drugih.",
  ms: "ms",
};
const BG: Strings = {
  idle: ["Тест за реакция", "Кликнете или докоснете тук (или натиснете интервал), за да започнете. Изчакайте зеленото и после кликнете възможно най-бързо."],
  wait: "Изчакайте зеленото…",
  go: "КЛИК!",
  early: ["Твърде рано!", "Кликът дойде, преди полето да стане зелено. Кликнете, за да повторите кръга."],
  shown: (a, t) => `Опит ${a} от ${t}. Кликнете, за да продължите.`,
  doneTitle: (avg) => `Средно ${avg} ms`,
  doneSub: "Кликнете за нов опит.",
  bestAvg: "Вашето най-добро средно:",
  fastest: "Най-бързо:",
  slowest: "най-бавно:",
  deviceNote: "Устройството ви добавя собствено забавяне. Затова сравнявайте времената си на едно и също устройство, а не с чужди резултати.",
  ms: "ms",
};
const MK: Strings = {
  idle: ["Тест за реакција", "Кликнете или допрете тука (или притиснете празно место) за да почнете. Почекајте зелено, а потоа кликнете што побрзо."],
  wait: "Почекајте зелено…",
  go: "КЛИК!",
  early: ["Прерано!", "Кликнавте пред полето да стане зелено. Кликнете за да го повторите кругот."],
  shown: (a, t) => `Обид ${a} од ${t}. Кликнете за да продолжите.`,
  doneTitle: (avg) => `Просечно ${avg} ms`,
  doneSub: "Кликнете за нов обид.",
  bestAvg: "Вашиот најдобар просек:",
  fastest: "Најбрзо:",
  slowest: "најбавно:",
  deviceNote: "Вашиот уред додава сопствено доцнење. Затоа споредувајте ги своите времиња на ист уред, а не со туѓи резултати.",
  ms: "ms",
};

const TG: Strings = {
  idle: ["Тести реаксия", "Барои оғоз ин ҷо клик кунед ё пахш кунед (ё пробелро пахш кунед). Сабзро интизор шавед ва баъд ҳар чӣ зудтар клик кунед."],
  wait: "Сабзро интизор шавед…",
  go: "КЛИК!",
  early: ["Хеле барвақт!", "Клик пеш аз сабз шудани майдон буд. Барои такрори давр клик кунед."],
  shown: (a, t) => `Кӯшиши ${a} аз ${t}. Барои идома клик кунед.`,
  doneTitle: (avg) => `Ба ҳисоби миёна ${avg} мс`,
  doneSub: "Барои кӯшиши нав клик кунед.",
  bestAvg: "Беҳтарин натиҷаи миёнаи шумо:",
  fastest: "Зудтарин:",
  slowest: "сусттарин:",
  deviceNote: "Дастгоҳи шумо таъхири худро илова мекунад. Бинобар ин вақтҳои худро дар як дастгоҳ муқоиса кунед, на бо натиҷаҳои дигарон.",
  ms: "мс",
};
const SR: Strings = {
  idle: ["Тест рефлекса", "Кликните или додирните овде (или притисните размак) да почнете. Сачекајте зелено и онда кликните што брже."],
  wait: "Сачекајте зелено…",
  go: "КЛИК!",
  early: ["Прерано!", "Клик је стигао пре него што је поље позеленело. Кликните да поновите круг."],
  shown: (a, t) => `Покушај ${a} од ${t}. Кликните да наставите.`,
  doneTitle: (avg) => `Просечно ${avg} ms`,
  doneSub: "Кликните за нови покушај.",
  bestAvg: "Ваш најбољи просек:",
  fastest: "Најбрже:",
  slowest: "најспорије:",
  deviceNote: "Ваш уређај додаје сопствено кашњење. Зато поредите своја времена на истом уређају, а не са туђим резултатима.",
  ms: "ms",
};
const SL: Strings = {
  idle: ["Test reakcijskega časa", "Klikni ali tapni tukaj (ali pritisni preslednico) za začetek. Počakaj na zeleno in nato klikni čim hitreje."],
  wait: "Počakaj na zeleno …",
  go: "KLIK!",
  early: ["Prezgodaj!", "Klik je prišel, preden je polje postalo zeleno. Klikni, da ponoviš krog."],
  shown: (a, t) => `Poskus ${a} od ${t}. Klikni za nadaljevanje.`,
  doneTitle: (avg) => `Povprečno ${avg} ms`,
  doneSub: "Klikni za nov poskus.",
  bestAvg: "Tvoje najboljše povprečje:",
  fastest: "Najhitreje:",
  slowest: "najpočasneje:",
  deviceNote: "Tvoja naprava doda svojo zakasnitev. Zato primerjaj svoje čase na isti napravi, ne s tujimi rezultati.",
  ms: "ms",
};
const LT: Strings = {
  idle: ["Reakcijos laiko testas", "Spustelėkite arba bakstelėkite čia (arba paspauskite tarpo klavišą), kad pradėtumėte. Palaukite žalios spalvos ir spustelėkite kuo greičiau."],
  wait: "Palaukite žalios …",
  go: "SPAUSKITE!",
  early: ["Per anksti!", "Spustelėjote, kol laukas dar nebuvo žalias. Spustelėkite, kad pakartotumėte raundą."],
  shown: (a, t) => `Bandymas ${a} iš ${t}. Spustelėkite, kad tęstumėte.`,
  doneTitle: (avg) => `Vidutiniškai ${avg} ms`,
  doneSub: "Spustelėkite naujam bandymui.",
  bestAvg: "Jūsų geriausias vidurkis:",
  fastest: "Greičiausiai:",
  slowest: "lėčiausiai:",
  deviceNote: "Jūsų įrenginys prideda savo vėlavimą. Todėl lyginkite savo laikus tame pačiame įrenginyje, o ne su kitų žmonių rezultatais.",
  ms: "ms",
};
const LV: Strings = {
  idle: ["Reakcijas tests", "Noklikšķiniet vai pieskarieties šeit (vai nospiediet atstarpes taustiņu), lai sāktu. Gaidiet zaļo krāsu un noklikšķiniet pēc iespējas ātrāk."],
  wait: "Gaidiet zaļo …",
  go: "SPIEDIET!",
  early: ["Par agru!", "Jūs noklikšķinājāt, kad lauks vēl nebija zaļš. Noklikšķiniet, lai atkārtotu raundu."],
  shown: (a, t) => `Mēģinājums ${a} no ${t}. Noklikšķiniet, lai turpinātu.`,
  doneTitle: (avg) => `Vidēji ${avg} ms`,
  doneSub: "Noklikšķiniet, lai mēģinātu vēlreiz.",
  bestAvg: "Jūsu labākais vidējais:",
  fastest: "Ātrākais:",
  slowest: "lēnākais:",
  deviceNote: "Jūsu ierīce pievieno savu aizkavi. Tāpēc salīdziniet savus laikus vienā un tajā pašā ierīcē, nevis ar citu cilvēku rezultātiem.",
  ms: "ms",
};
const ET: Strings = {
  idle: ["Reaktsioonitest", "Klõpsa või puuduta siin (või vajuta tühikut), et alustada. Oota rohelist värvi ja klõpsa nii kiiresti kui suudad."],
  wait: "Oota rohelist …",
  go: "VAJUTA!",
  early: ["Liiga vara!", "Klõpsasid, kui väli polnud veel roheline. Klõpsa, et vooru korrata."],
  shown: (a, t) => `Katse ${a}/${t}. Klõpsa, et jätkata.`,
  doneTitle: (avg) => `Keskmiselt ${avg} ms`,
  doneSub: "Klõpsa, et uuesti proovida.",
  bestAvg: "Sinu parim keskmine:",
  fastest: "Kiireim:",
  slowest: "aeglaseim:",
  deviceNote: "Sinu seade lisab oma viivituse. Seepärast võrdle oma aegu samas seadmes, mitte teiste inimeste tulemustega.",
  ms: "ms",
};
const MS: Strings = {
  idle: ["Ujian masa tindak balas", "Klik atau sentuh di sini (atau tekan bar ruang) untuk mula. Tunggu warna hijau dan klik secepat mungkin."],
  wait: "Tunggu hijau …",
  go: "TEKAN!",
  early: ["Terlalu awal!", "Anda klik sebelum ruang bertukar hijau. Klik untuk ulang pusingan ini."],
  shown: (a, t) => `Cubaan ${a}/${t}. Klik untuk teruskan.`,
  doneTitle: (avg) => `Purata ${avg} ms`,
  doneSub: "Klik untuk cuba lagi.",
  bestAvg: "Purata terbaik anda:",
  fastest: "Terpantas:",
  slowest: "terlambat:",
  deviceNote: "Peranti anda menambah kelewatan sendiri. Jadi bandingkan masa anda pada peranti yang sama, bukan dengan keputusan orang lain.",
  ms: "ms",
};
// العربية (05.12.2026): «مللي ثانية» كاملة — اختصار مستقر في العربية غير شائع.
const AR: Strings = {
  idle: ["اختبار سرعة رد الفعل", "انقر أو المس هنا (أو اضغط مفتاح المسافة) للبدء. انتظر اللون الأخضر، ثم انقر بأسرع ما يمكنك."],
  wait: "انتظر الأخضر…",
  go: "انقر!",
  early: ["مبكر جدًا!", "نقرت قبل أن يتحول اللون إلى الأخضر. انقر لإعادة هذه الجولة."],
  shown: (a, t) => `المحاولة ${a} من ${t}. انقر للمتابعة.`,
  doneTitle: (avg) => `المتوسط ${avg} مللي ثانية`,
  doneSub: "انقر لتحاول مجددًا.",
  bestAvg: "أفضل متوسط لك:",
  fastest: "الأسرع:",
  slowest: "الأبطأ:",
  deviceNote: "جهازك يضيف تأخيرًا خاصًا به، لذا قارن نتائجك على الجهاز نفسه بدل مقارنتها بنتائج الآخرين.",
  ms: "مللي ثانية",
};
const FIL: Strings = {
  idle: ["Reaction time test", "I-click o pindutin dito (o ang spacebar) para magsimula. Hintayin ang berde at mag-click nang pinakamabilis na kaya mo."],
  wait: "Hintayin ang berde …",
  go: "PINDOT!",
  early: ["Masyadong maaga!", "Nag-click ka bago naging berde. I-click para ulitin ang round na ito."],
  shown: (a, t) => `Subok ${a}/${t}. I-click para magpatuloy.`,
  doneTitle: (avg) => `Average ${avg} ms`,
  doneSub: "I-click para subukan ulit.",
  bestAvg: "Pinakamagandang average mo:",
  fastest: "Pinakamabilis:",
  slowest: "pinakamabagal:",
  deviceNote: "May sariling delay ang device mo. Kaya ikumpara ang oras mo sa parehong device, hindi sa resulta ng ibang tao.",
  ms: "ms",
};

const CA: Strings = {
  idle: ["Test de reflexos", "Fes clic o toca aquí (o prem la barra espaiadora) per començar. Espera el verd i fes clic tan ràpid com puguis."],
  wait: "Espera el verd …",
  go: "ARA!",
  early: ["Massa aviat!", "Has fet clic abans que es posés verd. Fes clic per repetir aquesta ronda."],
  shown: (a, t) => `Intent ${a}/${t}. Fes clic per continuar.`,
  doneTitle: (avg) => `Mitjana ${avg} ms`,
  doneSub: "Fes clic per tornar-ho a provar.",
  bestAvg: "La teva millor mitjana:",
  fastest: "El més ràpid:",
  slowest: "el més lent:",
  deviceNote: "El teu dispositiu hi afegeix el seu propi retard. Per això compara els teus temps al mateix dispositiu, no amb els resultats d'altres persones.",
  ms: "ms",
};

const HE: Strings = {
  idle: ["מבחן זמן תגובה", "לחיצה כאן (או על מקש הרווח) מתחילה את המבחן. מחכים לירוק ולוחצים הכי מהר שאפשר."],
  wait: "מחכים לירוק …",
  go: "עכשיו!",
  early: ["מוקדם מדי!", "הלחיצה הייתה לפני שהשטח הפך לירוק. לחיצה נוספת תחזור על הסבב."],
  shown: (a, t) => `ניסיון ${a}/${t}. לחיצה להמשך.`,
  doneTitle: (avg) => `ממוצע ${avg} מ"ש`,
  doneSub: "לחיצה לניסיון נוסף.",
  bestAvg: "הממוצע הטוב ביותר שלך:",
  fastest: "המהיר ביותר:",
  slowest: "האיטי ביותר:",
  deviceNote: "גם המכשיר מוסיף השהיה משלו. לכן כדאי להשוות זמנים על אותו מכשיר, ולא מול תוצאות של אחרים.",
  ms: "מ\"ש",
};

const FA: Strings = {
  idle: ["تست سرعت عکس‌العمل", "برای شروع اینجا کلیک یا لمس کنید (یا کلید فاصله را بزنید). منتظر سبز بمانید و هر چه سریع‌تر کلیک کنید."],
  wait: "منتظر سبز بمانید …",
  go: "الان!",
  early: ["خیلی زود!", "پیش از سبز شدن کلیک کردید. برای تکرار این دور کلیک کنید."],
  shown: (a, t) => `تلاش ${a}/${t}. برای ادامه کلیک کنید.`,
  doneTitle: (avg) => `میانگین ${avg} میلی‌ثانیه`,
  doneSub: "برای امتحان دوباره کلیک کنید.",
  bestAvg: "بهترین میانگین شما:",
  fastest: "سریع‌ترین:",
  slowest: "کندترین:",
  deviceNote: "دستگاه شما هم تأخیر خودش را اضافه می‌کند. پس زمان‌ها را روی همان دستگاه مقایسه کنید، نه با نتیجه‌ی دیگران.",
  ms: "میلی‌ثانیه",
};

const UR: Strings = {
  idle: ["ری ایکشن ٹیسٹ", "شروع کرنے کے لیے یہاں کلک یا ٹیپ کریں (یا اسپیس دبائیں)۔ سبز رنگ کا انتظار کریں اور جتنی جلدی ہو سکے کلک کریں۔"],
  wait: "سبز رنگ کا انتظار کریں …",
  go: "اب!",
  early: ["بہت جلدی!", "سبز ہونے سے پہلے کلک ہو گیا۔ یہ راؤنڈ دوبارہ کرنے کے لیے کلک کریں۔"],
  shown: (a, t) => `کوشش ${a}/${t}۔ آگے بڑھنے کے لیے کلک کریں۔`,
  doneTitle: (avg) => `اوسط ${avg} ملی سیکنڈ`,
  doneSub: "دوبارہ آزمانے کے لیے کلک کریں۔",
  bestAvg: "آپ کی بہترین اوسط:",
  fastest: "سب سے تیز:",
  slowest: "سب سے سست:",
  deviceNote: "آپ کا آلہ بھی اپنی تاخیر شامل کرتا ہے۔ اس لیے وقت ایک ہی آلے پر موازنہ کریں، دوسروں کے نتائج سے نہیں۔",
  ms: "ملی سیکنڈ",
};

const HI: Strings = {
  idle: ["रिएक्शन टाइम टेस्ट", "शुरू करने के लिए यहाँ क्लिक या टैप करें (या स्पेस दबाएँ)। हरे रंग का इंतज़ार करें और जितनी जल्दी हो सके क्लिक करें।"],
  wait: "हरे रंग का इंतज़ार करें …",
  go: "अभी!",
  early: ["बहुत जल्दी!", "हरा होने से पहले क्लिक हो गया। यह राउंड दोबारा करने के लिए क्लिक करें।"],
  shown: (a, t) => `कोशिश ${a}/${t}। आगे बढ़ने के लिए क्लिक करें।`,
  doneTitle: (avg) => `औसत ${avg} मिलीसेकंड`,
  doneSub: "फिर से आज़माने के लिए क्लिक करें।",
  bestAvg: "आपका सबसे अच्छा औसत:",
  fastest: "सबसे तेज़:",
  slowest: "सबसे धीमा:",
  deviceNote: "आपका डिवाइस भी अपनी देरी जोड़ता है। इसलिए समय की तुलना उसी डिवाइस पर करें, दूसरों के नतीजों से नहीं।",
  ms: "मिलीसेकंड",
};

const MR: Strings = {
  idle: ["प्रतिक्रिया वेळ चाचणी", "सुरू करण्यासाठी इथे क्लिक किंवा टॅप करा (किंवा स्पेस दाबा). हिरव्या रंगाची वाट पाहा आणि शक्य तितक्या लवकर क्लिक करा."],
  wait: "हिरव्या रंगाची वाट पाहा …",
  go: "आता!",
  early: ["खूप लवकर!", "हिरवे होण्याआधीच क्लिक झाले. ही फेरी पुन्हा करण्यासाठी क्लिक करा."],
  shown: (a, t) => `प्रयत्न ${a}/${t}. पुढे जाण्यासाठी क्लिक करा.`,
  doneTitle: (avg) => `सरासरी ${avg} मिलिसेकंद`,
  doneSub: "पुन्हा करून पाहण्यासाठी क्लिक करा.",
  bestAvg: "तुमची सर्वोत्तम सरासरी:",
  fastest: "सर्वात वेगवान:",
  slowest: "सर्वात संथ:",
  deviceNote: "तुमचे डिव्हाइसही स्वतःचा विलंब जोडते. त्यामुळे वेळांची तुलना त्याच डिव्हाइसवर करा, इतरांच्या निकालांशी नाही.",
  ms: "मिलिसेकंद",
};

const NE: Strings = {
  idle: ["प्रतिक्रिया समय परीक्षण", "सुरु गर्न यहाँ क्लिक वा ट्याप गर्नुहोस् (वा स्पेस थिच्नुहोस्)। हरियो रङको पर्खाइ गर्नुहोस् र सकेसम्म छिटो क्लिक गर्नुहोस्।"],
  wait: "हरियो रङको पर्खाइ गर्नुहोस् …",
  go: "अहिले!",
  early: ["धेरै चाँडो!", "हरियो हुनुअघि नै क्लिक भयो। यो चरण दोहोर्‍याउन क्लिक गर्नुहोस्।"],
  shown: (a, t) => `प्रयास ${a}/${t}। अगाडि बढ्न क्लिक गर्नुहोस्।`,
  doneTitle: (avg) => `औसत ${avg} मिलिसेकेन्ड`,
  doneSub: "फेरि प्रयास गर्न क्लिक गर्नुहोस्।",
  bestAvg: "तपाईंको सबैभन्दा राम्रो औसत:",
  fastest: "सबैभन्दा छिटो:",
  slowest: "सबैभन्दा ढिलो:",
  deviceNote: "तपाईंको उपकरणले पनि आफ्नै ढिलाइ थप्छ। त्यसैले समयको तुलना उही उपकरणमा गर्नुहोस्, अरूको नतिजासँग होइन।",
  ms: "मिलिसेकेन्ड",
};

const BN: Strings = {
  idle: ["রিঅ্যাকশন টাইম টেস্ট", "শুরু করতে এখানে ক্লিক বা ট্যাপ করুন (অথবা স্পেস চাপুন)। সবুজের জন্য অপেক্ষা করুন আর যত দ্রুত সম্ভব ক্লিক করুন।"],
  wait: "সবুজের জন্য অপেক্ষা করুন …",
  go: "এখন!",
  early: ["খুব তাড়াতাড়ি!", "সবুজ হওয়ার আগেই ক্লিক হয়েছে। এই রাউন্ড আবার করতে ক্লিক করুন।"],
  shown: (a, t) => `চেষ্টা ${a}/${t}। এগোতে ক্লিক করুন।`,
  doneTitle: (avg) => `গড় ${avg} মিলিসেকেন্ড`,
  doneSub: "আবার চেষ্টা করতে ক্লিক করুন।",
  bestAvg: "আপনার সেরা গড়:",
  fastest: "সবচেয়ে দ্রুত:",
  slowest: "সবচেয়ে ধীর:",
  deviceNote: "আপনার ডিভাইসও নিজের দেরি যোগ করে। তাই সময়ের তুলনা একই ডিভাইসে করুন, অন্যদের ফলাফলের সঙ্গে নয়।",
  ms: "মিলিসেকেন্ড",
};

const TA: Strings = {
  idle: ["எதிர்வினை நேர சோதனை", "தொடங்க இங்கே கிளிக் செய்யுங்கள் அல்லது தொடுங்கள் (அல்லது ஸ்பேஸ் அழுத்துங்கள்). பச்சைக்காகக் காத்திருந்து முடிந்தவரை வேகமாகக் கிளிக் செய்யுங்கள்."],
  wait: "பச்சைக்காகக் காத்திருங்கள் …",
  go: "இப்போது!",
  early: ["மிக விரைவு!", "பச்சையாவதற்கு முன்பே கிளிக் செய்துவிட்டீர்கள். இந்தச் சுற்றை மீண்டும் செய்ய கிளிக் செய்யுங்கள்."],
  shown: (a, t) => `முயற்சி ${a}/${t}. தொடர கிளிக் செய்யுங்கள்.`,
  doneTitle: (avg) => `சராசரி ${avg} மில்லி வினாடிகள்`,
  doneSub: "மீண்டும் முயற்சி செய்ய கிளிக் செய்யுங்கள்.",
  bestAvg: "உங்கள் சிறந்த சராசரி:",
  fastest: "மிக வேகமானது:",
  slowest: "மிக மெதுவானது:",
  deviceNote: "உங்கள் சாதனமும் தன் தாமதத்தைச் சேர்க்கிறது. எனவே நேரங்களை ஒரே சாதனத்தில் ஒப்பிடுங்கள், மற்றவர்களின் முடிவுகளுடன் அல்ல.",
  ms: "மில்லி வினாடிகள்",
};

const TE: Strings = {
  idle: ["ప్రతిస్పందన సమయ పరీక్ష", "ప్రారంభించడానికి ఇక్కడ క్లిక్ చేయండి లేదా నొక్కండి (లేదా స్పేస్ నొక్కండి). ఆకుపచ్చ కోసం వేచి ఉండి, వీలైనంత వేగంగా క్లిక్ చేయండి."],
  wait: "ఆకుపచ్చ కోసం వేచి ఉండండి …",
  go: "ఇప్పుడే!",
  early: ["చాలా తొందరగా!", "ఆకుపచ్చ రాకముందే క్లిక్ చేశారు. ఈ రౌండ్‌ను మళ్లీ ఆడటానికి క్లిక్ చేయండి."],
  shown: (a, t) => `ప్రయత్నం ${a}/${t}. కొనసాగడానికి క్లిక్ చేయండి.`,
  doneTitle: (avg) => `సగటు ${avg} మిల్లీసెకన్లు`,
  doneSub: "మళ్లీ ప్రయత్నించడానికి క్లిక్ చేయండి.",
  bestAvg: "మీ ఉత్తమ సగటు:",
  fastest: "అత్యంత వేగవంతమైనది:",
  slowest: "అత్యంత నెమ్మదైనది:",
  deviceNote: "మీ పరికరం కూడా కొంత ఆలస్యాన్ని కలుపుతుంది. కాబట్టి సమయాలను ఒకే పరికరంలో పోల్చండి, ఇతరుల ఫలితాలతో కాదు.",
  ms: "మిల్లీసెకన్లు",
};

const GU: Strings = {
  idle: ["પ્રતિક્રિયા સમય ટેસ્ટ", "શરૂ કરવા અહીં ક્લિક કરો અથવા ટૅપ કરો (અથવા સ્પેસ દબાવો). લીલા રંગની રાહ જુઓ અને શક્ય એટલું ઝડપથી ક્લિક કરો."],
  wait: "લીલા રંગની રાહ જુઓ …",
  go: "હમણાં!",
  early: ["બહુ વહેલું!", "લીલો રંગ આવે તે પહેલાં ક્લિક થઈ ગયું. આ રાઉન્ડ ફરી રમવા ક્લિક કરો."],
  shown: (a, t) => `પ્રયાસ ${a}/${t}. આગળ વધવા ક્લિક કરો.`,
  doneTitle: (avg) => `સરેરાશ ${avg} મિલિસેકન્ડ`,
  doneSub: "ફરી પ્રયાસ કરવા ક્લિક કરો.",
  bestAvg: "તમારી શ્રેષ્ઠ સરેરાશ:",
  fastest: "સૌથી ઝડપી:",
  slowest: "સૌથી ધીમો:",
  deviceNote: "તમારું ઉપકરણ પણ થોડો વિલંબ ઉમેરે છે. તેથી સમયની સરખામણી એક જ ઉપકરણ પર કરો, બીજાનાં પરિણામો સાથે નહીં.",
  ms: "મિલિસેકન્ડ",
};

const KN: Strings = {
  idle: ["ಪ್ರತಿಕ್ರಿಯೆ ಸಮಯ ಪರೀಕ್ಷೆ", "ಪ್ರಾರಂಭಿಸಲು ಇಲ್ಲಿ ಕ್ಲಿಕ್ ಮಾಡಿ ಅಥವಾ ಟ್ಯಾಪ್ ಮಾಡಿ (ಅಥವಾ ಸ್ಪೇಸ್ ಒತ್ತಿ). ಹಸಿರು ಬಣ್ಣಕ್ಕಾಗಿ ಕಾಯಿರಿ ಮತ್ತು ಸಾಧ್ಯವಾದಷ್ಟು ಬೇಗ ಕ್ಲಿಕ್ ಮಾಡಿ."],
  wait: "ಹಸಿರು ಬಣ್ಣಕ್ಕಾಗಿ ಕಾಯಿರಿ …",
  go: "ಈಗ!",
  early: ["ತುಂಬಾ ಬೇಗ!", "ಹಸಿರು ಬರುವ ಮೊದಲೇ ಕ್ಲಿಕ್ ಆಯಿತು. ಈ ಸುತ್ತನ್ನು ಮತ್ತೆ ಆಡಲು ಕ್ಲಿಕ್ ಮಾಡಿ."],
  shown: (a, t) => `ಪ್ರಯತ್ನ ${a}/${t}. ಮುಂದುವರಿಯಲು ಕ್ಲಿಕ್ ಮಾಡಿ.`,
  doneTitle: (avg) => `ಸರಾಸರಿ ${avg} ಮಿಲಿಸೆಕೆಂಡ್`,
  doneSub: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಲು ಕ್ಲಿಕ್ ಮಾಡಿ.",
  bestAvg: "ನಿಮ್ಮ ಉತ್ತಮ ಸರಾಸರಿ:",
  fastest: "ಅತ್ಯಂತ ವೇಗ:",
  slowest: "ಅತ್ಯಂತ ನಿಧಾನ:",
  deviceNote: "ನಿಮ್ಮ ಸಾಧನವೂ ಸ್ವಲ್ಪ ವಿಳಂಬ ಸೇರಿಸುತ್ತದೆ. ಆದ್ದರಿಂದ ಸಮಯವನ್ನು ಒಂದೇ ಸಾಧನದಲ್ಲಿ ಹೋಲಿಸಿ, ಇತರರ ಫಲಿತಾಂಶಗಳೊಂದಿಗೆ ಅಲ್ಲ.",
  ms: "ಮಿಲಿಸೆಕೆಂಡ್",
};
const MY: Strings = {
  idle: ["တုံ့ပြန်ချိန် စစ်ဆေးမှု", "စတင်ဖို့ ဒီနေရာကို နှိပ်ပါ (ဒါမှမဟုတ် Space ခလုတ်)။ အစိမ်းရောင် ပြောင်းတာကို စောင့်ပြီး တတ်နိုင်သမျှ မြန်မြန် နှိပ်ပါ။"],
  wait: "အစိမ်းရောင်ကို စောင့်ပါ …",
  go: "အခု!",
  early: ["စောလွန်းပါတယ်!", "အစိမ်းရောင် မပေါ်ခင် နှိပ်မိသွားပါတယ်။ ဒီအချီကို ပြန်ကစားဖို့ နှိပ်ပါ။"],
  shown: (a, t) => `ကြိုးစားမှု ${a}/${t}။ ဆက်ဖို့ နှိပ်ပါ။`,
  doneTitle: (avg) => `ပျမ်းမျှ ${avg} မီလီစက္ကန့်`,
  doneSub: "ထပ်ကြိုးစားဖို့ နှိပ်ပါ။",
  bestAvg: "အကောင်းဆုံး ပျမ်းမျှ:",
  fastest: "အမြန်ဆုံး:",
  slowest: "အနှေးဆုံး:",
  deviceNote: "စက်ကိုယ်တိုင်ကလည်း နှောင့်နှေးချိန် အနည်းငယ် ထည့်ပါတယ်။ ဒါကြောင့် အချိန်တွေကို တခြားသူတွေရဲ့ ရလဒ်နဲ့ မဟုတ်ဘဲ စက်တစ်ခုတည်းမှာ နှိုင်းယှဉ်ပါ။",
  ms: "မီလီစက္ကန့်",
};

const ML: Strings = {
  idle: ["പ്രതികരണ സമയ ടെസ്റ്റ്", "ആരംഭിക്കാൻ ഇവിടെ ക്ലിക്ക് ചെയ്യുക അല്ലെങ്കിൽ ടാപ്പ് ചെയ്യുക (അല്ലെങ്കിൽ സ്പേസ് അമർത്തുക). പച്ച നിറം വരുന്നതുവരെ കാത്തിരുന്ന്, കഴിയുന്നത്ര വേഗത്തിൽ ക്ലിക്ക് ചെയ്യുക."],
  wait: "പച്ച നിറത്തിനായി കാത്തിരിക്കുക …",
  go: "ഇപ്പോൾ!",
  early: ["വളരെ നേരത്തെ!", "പച്ച വരുന്നതിനു മുമ്പേ ക്ലിക്ക് ചെയ്തു. ഈ റൗണ്ട് വീണ്ടും കളിക്കാൻ ക്ലിക്ക് ചെയ്യുക."],
  shown: (a, t) => `ശ്രമം ${a}/${t}. തുടരാൻ ക്ലിക്ക് ചെയ്യുക.`,
  doneTitle: (avg) => `ശരാശരി ${avg} മില്ലിസെക്കൻഡ്`,
  doneSub: "വീണ്ടും ശ്രമിക്കാൻ ക്ലിക്ക് ചെയ്യുക.",
  bestAvg: "നിങ്ങളുടെ മികച്ച ശരാശരി:",
  fastest: "ഏറ്റവും വേഗം:",
  slowest: "ഏറ്റവും പതുക്കെ:",
  deviceNote: "നിങ്ങളുടെ ഉപകരണവും അൽപം കാലതാമസം കൂട്ടുന്നുണ്ട്. അതുകൊണ്ട് സമയം ഒരേ ഉപകരണത്തിൽ മാത്രം താരതമ്യം ചെയ്യുക, മറ്റുള്ളവരുടെ ഫലങ്ങളുമായി അല്ല.",
  ms: "മില്ലിസെക്കൻഡ്",
};

// ไทย (th.brainura.app), 17.12.2026: «ทดสอบรีเฟล็กซ์» ตามคำค้น (KP TH 320)
const TH: Strings = {
  idle: ["ทดสอบรีเฟล็กซ์", "คลิกหรือแตะตรงนี้ (หรือกด Space) เพื่อเริ่ม รอจนเป็นสีเขียว แล้วคลิกให้เร็วที่สุด"],
  wait: "รอสีเขียว…",
  go: "คลิก!",
  early: ["เร็วเกินไป!", "คุณคลิกก่อนที่จะเป็นสีเขียว คลิกเพื่อเล่นรอบนี้ใหม่"],
  shown: (a, t) => `ครั้งที่ ${a} จาก ${t} คลิกเพื่อไปต่อ`,
  doneTitle: (avg) => `เฉลี่ย ${avg} มิลลิวินาที`,
  doneSub: "คลิกเพื่อลองอีกครั้ง",
  bestAvg: "ค่าเฉลี่ยที่ดีที่สุดของคุณ:",
  fastest: "เร็วที่สุด:",
  slowest: "ช้าที่สุด:",
  deviceNote: "อุปกรณ์แต่ละเครื่องมีความหน่วงของตัวเอง จึงควรเทียบผลกับตัวเองบนอุปกรณ์เดิม ไม่ใช่เทียบกับคนอื่น",
  ms: "มิลลิวินาที",
};

// 한국어 (ko.brainura.app), 17.12.2026: «반응속도 테스트» (KP 한국 90 500)
const KO: Strings = {
  idle: ["반응속도 테스트", "여기를 클릭하거나 탭하면(또는 스페이스바) 시작해요. 초록색이 되면 최대한 빨리 클릭하세요."],
  wait: "초록색을 기다리세요…",
  go: "클릭!",
  early: ["너무 빨라요!", "초록색이 되기 전에 클릭했어요. 클릭해서 이번 라운드를 다시 하세요."],
  shown: (a, t) => `${t}번 중 ${a}번째. 클릭해서 계속하세요.`,
  doneTitle: (avg) => `평균 ${avg}ms`,
  doneSub: "클릭해서 다시 하기",
  bestAvg: "내 최고 평균:",
  fastest: "가장 빠름:",
  slowest: "가장 느림:",
  deviceNote: "기기마다 자체 지연이 있어서, 다른 사람과 비교하기보다 같은 기기에서 내 기록끼리 비교하는 게 좋아요.",
  ms: "ms",
};

const PA: Strings = {
  idle: ["ਪ੍ਰਤੀਕਿਰਿਆ ਸਮਾਂ ਟੈਸਟ", "ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਇੱਥੇ ਕਲਿੱਕ ਜਾਂ ਟੈਪ ਕਰੋ (ਜਾਂ ਸਪੇਸ ਦਬਾਓ)। ਹਰੇ ਰੰਗ ਦੀ ਉਡੀਕ ਕਰੋ ਅਤੇ ਜਿੰਨੀ ਛੇਤੀ ਹੋ ਸਕੇ ਕਲਿੱਕ ਕਰੋ।"],
  wait: "ਹਰੇ ਰੰਗ ਦੀ ਉਡੀਕ ਕਰੋ …",
  go: "ਹੁਣ!",
  early: ["ਬਹੁਤ ਛੇਤੀ!", "ਹਰਾ ਆਉਣ ਤੋਂ ਪਹਿਲਾਂ ਹੀ ਕਲਿੱਕ ਹੋ ਗਿਆ। ਇਹ ਗੇੜ ਦੁਬਾਰਾ ਖੇਡਣ ਲਈ ਕਲਿੱਕ ਕਰੋ।"],
  shown: (a, t) => `ਕੋਸ਼ਿਸ਼ ${a}/${t}। ਜਾਰੀ ਰੱਖਣ ਲਈ ਕਲਿੱਕ ਕਰੋ।`,
  doneTitle: (avg) => `ਔਸਤ ${avg} ਮਿਲੀਸਕਿੰਟ`,
  doneSub: "ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰਨ ਲਈ ਕਲਿੱਕ ਕਰੋ।",
  bestAvg: "ਤੁਹਾਡੀ ਸਭ ਤੋਂ ਵਧੀਆ ਔਸਤ:",
  fastest: "ਸਭ ਤੋਂ ਤੇਜ਼:",
  slowest: "ਸਭ ਤੋਂ ਹੌਲੀ:",
  deviceNote: "ਤੁਹਾਡਾ ਡਿਵਾਈਸ ਵੀ ਥੋੜ੍ਹੀ ਦੇਰੀ ਜੋੜਦਾ ਹੈ। ਇਸ ਲਈ ਸਮਾਂ ਇੱਕੋ ਡਿਵਾਈਸ ਉੱਤੇ ਹੀ ਮਿਲਾਓ, ਦੂਜਿਆਂ ਦੇ ਨਤੀਜਿਆਂ ਨਾਲ ਨਹੀਂ।",
  ms: "ਮਿਲੀਸਕਿੰਟ",
};

const KM: Strings = {
  idle: ["តេស្តល្បឿនប្រតិកម្ម", "ចុចនៅទីនេះ (ឬចុចគ្រាប់ចុច Space) ដើម្បីចាប់ផ្ដើម។ រង់ចាំពណ៌បៃតង ហើយចុចឱ្យលឿនបំផុត។"],
  wait: "រង់ចាំពណ៌បៃតង…",
  go: "ឥឡូវនេះ!",
  early: ["លឿនពេក!", "អ្នកបានចុចមុនពេលពណ៌បៃតងលេចឡើង។ ចុចដើម្បីលេងជុំនេះម្ដងទៀត។"],
  shown: (a, t) => `ការសាកល្បង ${a}/${t}។ ចុចដើម្បីបន្ត។`,
  doneTitle: (avg) => `មធ្យម ${avg} មិល្លីវិនាទី`,
  doneSub: "ចុចដើម្បីសាកម្ដងទៀត។",
  bestAvg: "មធ្យមល្អបំផុតរបស់អ្នក៖",
  fastest: "លឿនបំផុត៖",
  slowest: "យឺតបំផុត៖",
  deviceNote: "ឧបករណ៍របស់អ្នកក៏បន្ថែមការពន្យារពេលបន្តិចដែរ។ ដូច្នេះប្រៀបធៀបពេលវេលាលើឧបករណ៍តែមួយ មិនមែនជាមួយលទ្ធផលអ្នកដទៃទេ។",
  ms: "មិល្លីវិនាទី",
};

const KY: Strings = {
  idle: ["Реакция тести", "Баштоо үчүн бул жерди басыңыз (же боштук баскычын). Жашыл түстү күтүп, андан кийин мүмкүн болушунча тез басыңыз."],
  wait: "Жашылды күтүңүз…",
  go: "БАСЫҢЫЗ!",
  early: ["Өтө эрте!", "Талаа жашыл боло электе бастыңыз. Раундду кайталоо үчүн басыңыз."],
  shown: (a, t) => `${t} аракеттин ${a}-аракети. Улантуу үчүн басыңыз.`,
  doneTitle: (avg) => `Орточо ${avg} мс`,
  doneSub: "Жаңы аракет үчүн басыңыз.",
  bestAvg: "Эң жакшы орточо жыйынтыгыңыз:",
  fastest: "Эң тезы:",
  slowest: "эң жайы:",
  deviceNote: "Түзмөгүңүз өзүнүн кечигүүсүн кошот. Ошондуктан убакытыңызды башка бирөөнүн жыйынтыгы менен эмес, ошол эле түзмөктөгү өз жыйынтыктарыңыз менен салыштырыңыз.",
  ms: "мс",
};

const AZ: Strings = {
  idle: ["Reaksiya testi", "Başlamaq üçün bura klikləyin və ya toxunun (yaxud boşluq düyməsini basın). Yaşıl rəngi gözləyin, sonra mümkün qədər tez klikləyin."],
  wait: "Yaşılı gözləyin…",
  go: "KLİKLƏYİN!",
  early: ["Çox tez!", "Yaşıl yanmamış kliklədiniz. Bu cəhdi təkrarlamaq üçün klikləyin."],
  shown: (a, t) => `Cəhd ${a} / ${t}. Davam etmək üçün klikləyin.`,
  doneTitle: (avg) => `Orta hesabla ${avg} ms`,
  doneSub: "Yenidən cəhd etmək üçün klikləyin.",
  bestAvg: "Ən yaxşı ortanız:",
  fastest: "Ən sürətli:",
  slowest: "ən yavaş:",
  deviceNote: "Cihazın özü də gecikmə əlavə edir. Nəticələrinizi başqalarınınkı ilə deyil, eyni cihazdakı öz nəticələrinizlə müqayisə edin.",
  ms: "ms",
};

const BE: Strings = {
  idle: ["Тэст на рэакцыю", "Націсні тут (або прабел), каб пачаць. Чакай зялёнага колеру і тады націскай як мага хутчэй."],
  wait: "Чакай зялёнага…",
  go: "ЦІСНІ!",
  early: ["Зарана!", "Націск быў раней, чым поле пазелянела. Націсні, каб паўтарыць спробу."],
  shown: (a, t) => `Спроба ${a} з ${t}. Націсні, каб працягнуць.`,
  doneTitle: (avg) => `У сярэднім ${avg} мс`,
  doneSub: "Націсні для новай спробы.",
  bestAvg: "Твой лепшы сярэдні вынік:",
  fastest: "Найхутчэй:",
  slowest: "найпавольней:",
  deviceNote: "Твая прылада дадае ўласную затрымку. Таму параўноўвай свае часы на адной прыладзе, а не з чужымі вынікамі.",
  ms: "мс",
};
const UZ: Strings = {
  idle: ["Reaksiya testi", "Boshlash uchun shu yerga bosing (yoki probel tugmasini bosing). Yashil rangni kuting, keyin imkon qadar tez bosing."],
  wait: "Yashil rangni kuting…",
  go: "BOSING!",
  early: ["Juda erta!", "Yashil yonmasdan bosdingiz. Bu raundni qaytarish uchun bosing."],
  shown: (a, t) => `Urinish ${a}/${t}. Davom etish uchun bosing.`,
  doneTitle: (avg) => `O‘rtacha ${avg} ms`,
  doneSub: "Qayta urinish uchun bosing.",
  bestAvg: "Eng yaxshi o‘rtachangiz:",
  fastest: "Eng tezi:",
  slowest: "eng sekini:",
  deviceNote: "Qurilmangiz ham o‘z kechikishini qo‘shadi. Shuning uchun natijalaringizni boshqalarniki bilan emas, o‘sha qurilmadagi o‘z natijalaringiz bilan solishtiring.",
  ms: "ms",
};

const KK: Strings = {
  idle: ["Реакция уақыты тесті", "Бастау үшін осы жерді басыңыз (немесе бос орын пернесін). Жасыл түсті күтіңіз де, мүмкіндігінше тез басыңыз."],
  wait: "Жасыл түсті күтіңіз…",
  go: "БАСЫҢЫЗ!",
  early: ["Тым ерте!", "Алаң жасыл болмай тұрып бастыңыз. Раундты қайталау үшін басыңыз."],
  shown: (a, t) => `${t} әрекеттің ${a}-сі. Жалғастыру үшін басыңыз.`,
  doneTitle: (avg) => `Орташа ${avg} мс`,
  doneSub: "Жаңа әрекет үшін басыңыз.",
  bestAvg: "Ең жақсы орташа нәтижеңіз:",
  fastest: "Ең жылдамы:",
  slowest: "ең баяуы:",
  deviceNote: "Құрылғыңыз өз кідірісін қосады. Сондықтан уақытыңызды басқалардың нәтижесімен емес, сол бір құрылғыдағы өз нәтижеңізбен салыстырыңыз.",
  ms: "мс",
};

// 繁體中文（zh.brainura.app，2026-12-17）：「反應速度測試」（KP 臺灣 4 400）
const ZH: Strings = {
  idle: ["反應速度測試", "點擊或輕觸這裡（或按空白鍵）開始。等變成綠色，再以最快速度點擊。"],
  wait: "等待綠色…",
  go: "點！",
  early: ["太快了！", "還沒變綠你就點了。點擊重玩這一回合。"],
  shown: (a, t) => `第 ${a} 次，共 ${t} 次。點擊繼續。`,
  doneTitle: (avg) => `平均 ${avg} 毫秒`,
  doneSub: "點擊再試一次。",
  bestAvg: "你的最佳平均：",
  fastest: "最快：",
  slowest: "最慢：",
  deviceNote: "每台裝置都有自己的延遲，所以請在同一台裝置上和自己的成績比，而不是和別人比。",
  ms: "毫秒",
};

// 简体中文（zhs.brainura.app，2026-12-17）：「反应速度测试」
const ZHS: Strings = {
  idle: ["反应速度测试", "点击或轻触这里（或按空格键）开始。等变成绿色，再以最快速度点击。"],
  wait: "等待绿色…",
  go: "点！",
  early: ["太快了！", "还没变绿你就点了。点击重玩这一轮。"],
  shown: (a, t) => `第 ${a} 次，共 ${t} 次。点击继续。`,
  doneTitle: (avg) => `平均 ${avg} 毫秒`,
  doneSub: "点击再试一次。",
  bestAvg: "你的最佳平均：",
  fastest: "最快：",
  slowest: "最慢：",
  deviceNote: "每台设备都有自己的延迟，所以请在同一台设备上和自己的成绩比，而不是和别人比。",
  ms: "毫秒",
};

const IS: Strings = {
  idle: ["Viðbragðspróf", "Smelltu eða pikkaðu hér (eða ýttu á bilslána) til að byrja. Bíddu eftir grænu og smelltu svo eins hratt og þú getur."],
  wait: "Bíddu eftir grænu…",
  go: "SMELLTU!",
  early: ["Of snemma!", "Þú smelltir áður en liturinn varð grænn. Smelltu til að taka umferðina aftur."],
  shown: (a, t) => `Tilraun ${a} af ${t}. Smelltu til að halda áfram.`,
  doneTitle: (avg) => `Meðaltal ${avg} ms`,
  doneSub: "Smelltu til að reyna aftur.",
  bestAvg: "Besta meðaltalið þitt:",
  fastest: "Hraðast:",
  slowest: "hægast:",
  deviceNote: "Tækið þitt bætir við eigin töf. Berðu því tímana þína saman á sama tæki, ekki við tíma annarra.",
  ms: "ms",
};

const HY: Strings = {
  idle: ["Ռեակցիայի թեստ", "Սկսելու համար սեղմեք կամ հպեք այստեղ (կամ սեղմեք բացատը)։ Սպասեք կանաչին, ապա սեղմեք հնարավորինս արագ։"],
  wait: "Սպասեք կանաչին…",
  go: "ՍԵՂՄԵՔ։",
  early: ["Շատ շուտ է։", "Սեղմեցիք մինչև կանաչը։ Սեղմեք՝ այս փորձը կրկնելու համար։"],
  shown: (a, t) => `Փորձ ${a} / ${t}։ Սեղմեք՝ շարունակելու համար։`,
  doneTitle: (avg) => `Միջինը՝ ${avg} մվ`,
  doneSub: "Սեղմեք՝ նորից փորձելու համար։",
  bestAvg: "Ձեր լավագույն միջինը՝",
  fastest: "Ամենաարագ՝",
  slowest: "ամենադանդաղ՝",
  deviceNote: "Սարքն ինքը նույնպես ուշացում է ավելացնում։ Ձեր արդյունքները համեմատեք նույն սարքի վրա ձեր սեփականների, ոչ թե ուրիշների հետ։",
  ms: "մվ",
};

const KA: Strings = {
  idle: ["რეაქციის ტესტი", "დასაწყებად დააჭირეთ ან შეეხეთ აქ (ან დააჭირეთ ჰარს). დაელოდეთ მწვანეს, შემდეგ დააჭირეთ რაც შეიძლება სწრაფად."],
  wait: "დაელოდეთ მწვანეს…",
  go: "დააჭირეთ!",
  early: ["ზედმეტად ადრე!", "მწვანემდე დააჭირეთ. დააჭირეთ, რომ ეს ცდა გაიმეოროთ."],
  shown: (a, t) => `ცდა ${a} / ${t}. დააჭირეთ გასაგრძელებლად.`,
  doneTitle: (avg) => `საშუალოდ ${avg} მწმ`,
  doneSub: "დააჭირეთ თავიდან საცდელად.",
  bestAvg: "თქვენი საუკეთესო საშუალო:",
  fastest: "ყველაზე სწრაფი:",
  slowest: "ყველაზე ნელი:",
  deviceNote: "მოწყობილობაც თავისას ამატებს დაყოვნებას. შედეგები შეადარეთ იმავე მოწყობილობაზე საკუთარ შედეგებს და არა სხვებისას.",
  ms: "მწმ",
};

const SW: Strings = {
  idle: ["Jaribio la mwitikio", "Bofya au gusa hapa ili kuanza (au bonyeza kitufe cha nafasi). Subiri kijani, kisha bofya haraka iwezekanavyo."],
  wait: "Subiri kijani…",
  go: "BOFYA!",
  early: ["Mapema mno!", "Umebofya kabla ya kijani. Bofya ili kurudia jaribio hili."],
  shown: (a, t) => `Jaribio ${a} / ${t}. Bofya ili kuendelea.`,
  doneTitle: (avg) => `Wastani ${avg} ms`,
  doneSub: "Bofya ili kujaribu tena.",
  bestAvg: "Wastani wako bora:",
  fastest: "Haraka zaidi:",
  slowest: "polepole zaidi:",
  deviceNote: "Kifaa chenyewe pia kinaongeza ucheleweshaji. Linganisha matokeo yako na yako mwenyewe kwenye kifaa kilekile, si na ya watu wengine.",
  ms: "ms",
};

const SQ: Strings = {
  idle: ["Testi i reagimit", "Klikoni ose prekni këtu për të filluar (ose shtypni tastin e hapësirës). Prisni ngjyrën jeshile, pastaj klikoni sa më shpejt."],
  wait: "Prisni jeshilen…",
  go: "KLIKONI!",
  early: ["Shumë herët!", "Klikuat para se të ndizej jeshilja. Klikoni për ta përsëritur këtë provë."],
  shown: (a, t) => `Prova ${a} / ${t}. Klikoni për të vazhduar.`,
  doneTitle: (avg) => `Mesatarisht ${avg} ms`,
  doneSub: "Klikoni për të provuar përsëri.",
  bestAvg: "Mesatarja juaj më e mirë:",
  fastest: "Më e shpejta:",
  slowest: "më e ngadalta:",
  deviceNote: "Edhe vetë pajisja shton vonesë. Krahasoni rezultatet me rezultatet tuaja në të njëjtën pajisje, jo me ato të të tjerëve.",
  ms: "ms",
};

const AF: Strings = {
  idle: ["Reaksietyd-toets", "Klik of tik hier (of druk die spasiebalk) om te begin. Wag vir groen en klik dan so vinnig as wat jy kan."],
  wait: "Wag vir groen…",
  go: "KLIK!",
  early: ["Te vroeg!", "Jy het geklik voordat die kleur groen geword het. Klik om die rondte oor te doen."],
  shown: (a, t) => `Poging ${a} van ${t}. Klik om voort te gaan.`,
  doneTitle: (avg) => `Gemiddeld ${avg} ms`,
  doneSub: "Klik om weer te probeer.",
  bestAvg: "Jou beste gemiddelde:",
  fastest: "Vinnigste:",
  slowest: "stadigste:",
  deviceNote: "Jou toestel voeg sy eie vertraging by. Vergelyk jou tye dus op dieselfde toestel, nie met ander mense s'n nie.",
  ms: "ms",
};
const GL: Strings = {
  idle: ["Test de reflexos", "Fai clic ou toca aquí (ou preme a barra espazadora) para comezar. Agarda polo verde e fai clic o máis rápido que poidas."],
  wait: "Agarda polo verde …",
  go: "AGORA!",
  early: ["Demasiado cedo!", "Fixeches clic antes do verde. Fai clic para repetir esta rolda."],
  shown: (a, t) => `Intento ${a}/${t}. Fai clic para continuar.`,
  doneTitle: (avg) => `Media: ${avg} ms`,
  doneSub: "Fai clic para volver tentalo.",
  bestAvg: "A túa mellor media:",
  fastest: "O máis rápido:",
  slowest: "o máis lento:",
  deviceNote: "O teu dispositivo engade o seu propio atraso. Por iso compara os teus tempos no mesmo dispositivo, non cos resultados doutras persoas.",
  ms: "ms",
};

const MN: Strings = {
  idle: ["Хариу үйлдлийн тест", "Эхлэхийн тулд энд дарна уу (эсвэл зай авах товч). Ногоон өнгийг хүлээгээд, аль болох хурдан дараарай."],
  wait: "Ногоон өнгийг хүлээнэ үү…",
  go: "ДАР!",
  early: ["Хэтэрхий эрт!", "Талбар ногоон болохоос өмнө дарлаа. Энэ шатыг давтахын тулд дарна уу."],
  shown: (a, t) => `${t} оролдлогын ${a}-р нь. Үргэлжлүүлэхийн тулд дарна уу.`,
  doneTitle: (avg) => `Дунджаар ${avg} мс`,
  doneSub: "Шинэ оролдлого хийхийн тулд дарна уу.",
  bestAvg: "Таны хамгийн сайн дундаж:",
  fastest: "Хамгийн хурдан:",
  slowest: "хамгийн удаан:",
  deviceNote: "Таны төхөөрөмж өөрийн саатлыг нэмдэг. Тиймээс цагаа бусдын үр дүнтэй биш, мөн энэ төхөөрөмж дээрх өөрийн үр дүнтэйгээ харьцуулаарай.",
  ms: "мс",
};

const EU: Strings = {
  idle: ["Erreakzio denboraren testa", "Egin klik edo sakatu hemen (edo zuriune-barra) hasteko. Itxaron berdeari, eta orduan egin klik ahalik eta azkarren."],
  wait: "Itxaron berdeari…",
  go: "KLIK!",
  early: ["Goizegi!", "Berde jarri baino lehen egin duzu klik. Egin klik txanda errepikatzeko."],
  shown: (a, t) => `Saiakera: ${a}/${t}. Egin klik jarraitzeko.`,
  doneTitle: (avg) => `Batez beste ${avg} ms`,
  doneSub: "Egin klik berriro saiatzeko.",
  bestAvg: "Zure batez besteko onena:",
  fastest: "Azkarrena:",
  slowest: "motelena:",
  deviceNote: "Gailuak bere atzerapena gehitzen du. Beraz, alderatu zure denborak gailu berean, ez beste pertsona batzuenekin.",
  ms: "ms",
};

const SI: Strings = {
  idle: ["ප්‍රතික්‍රියා කාල පරීක්ෂණය", "ආරම්භ කිරීමට මෙතැන ඔබන්න (නැතහොත් Space යතුර). කොළ පාට වන තෙක් සිට, හැකි තරම් ඉක්මනින් ඔබන්න."],
  wait: "කොළ පාට වන තෙක් සිටින්න…",
  go: "දැන්!",
  early: ["ඉක්මන් වැඩියි!", "කොළ පාට වීමට පෙර එබුවා. මෙම වටය නැවත කිරීමට ඔබන්න."],
  shown: (a, t) => `උත්සාහය ${a}/${t}. ඉදිරියට යාමට ඔබන්න.`,
  doneTitle: (avg) => `සාමාන්‍යය: මිලිතත්පර ${avg}`,
  doneSub: "නැවත උත්සාහ කිරීමට ඔබන්න.",
  bestAvg: "ඔබේ හොඳම සාමාන්‍යය:",
  fastest: "වේගවත්ම:",
  slowest: "මන්දගාමීම:",
  deviceNote: "ඔබේ උපාංගයද සුළු ප්‍රමාදයක් එකතු කරයි. එබැවින් අන් අයගේ ප්‍රතිඵල සමඟ නොව, එකම උපාංගයේ ලබාගත් ඔබේම ප්‍රතිඵල සමඟ සසඳන්න.",
  ms: "මි.තත්.",
};

const AM: Strings = {
  idle: ["የምላሽ ፍጥነት ፈተና", "ለመጀመር እዚህ ይንኩ (ወይም የክፍተት ቁልፉን ይጫኑ)። አረንጓዴ እስኪሆን ይጠብቁ፣ ከዚያ በተቻለዎት ፍጥነት ይንኩ።"],
  wait: "አረንጓዴውን ይጠብቁ…",
  go: "አሁን ይንኩ!",
  early: ["ቸኩለዋል!", "አረንጓዴ ከመሆኑ በፊት ነክተዋል። ዙሩን ለመድገም ይንኩ።"],
  shown: (a, t) => `ሙከራ ${a} ከ${t}። ለመቀጠል ይንኩ።`,
  doneTitle: (avg) => `አማካይ ${avg} ms`,
  doneSub: "እንደገና ለመሞከር ይንኩ።",
  bestAvg: "ምርጥ አማካይዎ፦",
  fastest: "ፈጣኑ፦",
  slowest: "ቀርፋፋው፦",
  deviceNote: "መሣሪያዎ የራሱን መዘግየት ይጨምራል። ስለዚህ ውጤትዎን ከሌሎች ሰዎች ጋር ሳይሆን በዚያው መሣሪያ ላይ ካገኙት የራስዎ ውጤት ጋር ያነጻጽሩ።",
  ms: "ms",
};

const ZU: Strings = {
  idle: ["Hlola isivinini sakho sokusabela", "Cindezela noma uthephe lapha ukuze uqale (noma ucindezele ibha yesikhala). Linda kuze kube luhlaza, bese ucindezela ngokushesha ngangokunokwenzeka."],
  wait: "Linda kube luhlaza…",
  go: "CINDEZELA!",
  early: ["Usheshe kakhulu!", "Ucindezele ngaphambi kokuba kube luhlaza. Cindezela ukuze uphinde lo mzamo."],
  shown: (a, t) => `Umzamo ${a} / ${t}. Cindezela ukuze uqhubeke.`,
  doneTitle: (avg) => `Isilinganiso: ${avg} ms`,
  doneSub: "Cindezela ukuze uzame futhi.",
  bestAvg: "Isilinganiso sakho esihle kakhulu:",
  fastest: "Umzamo oshesha kakhulu:",
  slowest: "umzamo ophuza kakhulu:",
  deviceNote: "Idivayisi nayo yengeza ukulibaziseka. Qhathanisa imiphumela yakho neyakho futhi kudivayisi efanayo, hhayi neyabanye abantu.",
  ms: "ms",
};

// ລາວ (27.12.2026)
const LO: Strings = {
  idle: ["ທົດສອບປະຕິກິລິຍາ", "ຄລິກ ຫຼື ແຕະບ່ອນນີ້ (ຫຼື ກົດ Space) ເພື່ອເລີ່ມ. ລໍຖ້າຈົນເປັນສີຂຽວ ແລ້ວຄລິກໃຫ້ໄວທີ່ສຸດ."],
  wait: "ລໍຖ້າສີຂຽວ…",
  go: "ຄລິກ!",
  early: ["ໄວເກີນໄປ!", "ທ່ານຄລິກກ່ອນທີ່ຈະເປັນສີຂຽວ. ຄລິກເພື່ອຫຼິ້ນຮອບນີ້ຄືນໃໝ່."],
  shown: (a, t) => `ເທື່ອທີ ${a} ຈາກ ${t}. ຄລິກເພື່ອໄປຕໍ່.`,
  doneTitle: (avg) => `ສະເລ່ຍ ${avg} ມິລລິວິນາທີ`,
  doneSub: "ຄລິກເພື່ອລອງອີກຄັ້ງ.",
  bestAvg: "ຄ່າສະເລ່ຍທີ່ດີທີ່ສຸດຂອງທ່ານ:",
  fastest: "ໄວທີ່ສຸດ:",
  slowest: "ຊ້າທີ່ສຸດ:",
  deviceNote: "ອຸປະກອນແຕ່ລະເຄື່ອງມີຄວາມໜ່ວງຂອງມັນເອງ ຈຶ່ງຄວນທຽບຜົນກັບຕົນເອງໃນເຄື່ອງດຽວກັນ ບໍ່ແມ່ນທຽບກັບຄົນອື່ນ.",
  ms: "ມິລລິວິນາທີ",
};

const RM: Strings = {
  idle: ["Test da reacziun", "Clicca u tutga qua (u smatga la tasta da spazi) per cumenzar. Spetga il verd e clicca lura uschè svelt sco pussaivel."],
  wait: "Spetga il verd…",
  go: "CLICCA!",
  early: ["Memia baud!", "Ti has cliccà avant ch'il champ è daventà verd. Clicca per repeter la runda."],
  shown: (a, t) => `Emprova ${a} da ${t}. Clicca per cuntinuar.`,
  doneTitle: (avg) => `Media ${avg} ms`,
  doneSub: "Clicca per empruvar anc ina giada.",
  bestAvg: "Tia meglra media:",
  fastest: "Il pli svelt:",
  slowest: "il pli plaun:",
  deviceNote: "Tes apparat agiuntescha ses agen retard. Cumpareglia pia tes temps sin il medem apparat, betg cun quels d'autras persunas.",
  ms: "ms",
};

const STRINGS: Record<Locale, Strings> = { en: EN, am: AM, ru: RU, uk: UK, de: DE, es: ES, pt: PT, qa: EN, it: IT, fr: FR, pl: PL, nl: NL , ja: JA, tr: TR, cs: CS, sv: SV, ro: RO, hu: HU, el: EL, id: ID, vi: VI, da: DA, nb: NB, fi: FI, sk: SK, hr: HR, bg: BG, sr: SR, sl: SL, lt: LT, lv: LV, et: ET, ms: MS, ar: AR, fil: FIL, ca: CA, he: HE, fa: FA, ur: UR, hi: HI, mr: MR, ne: NE, bn: BN, ta: TA, te: TE, gu: GU, kn: KN, ml: ML, th: TH, ko: KO, pa: PA, km: KM, ky: KY, my: MY, az: AZ, be: BE, uz: UZ, kk: KK, tg: TG, zh: ZH, zhs: ZHS, is: IS, hy: HY, ka: KA, sw: SW, sq: SQ, af: AF, rm: RM, mk: MK, zu: ZU, mn: MN, eu: EU, gl: GL, si: SI, lo: LO };

export function ReactionTimeTest({ lang = "en" }: { lang?: Locale }) {
  const tx = STRINGS[lang];
  const [phase, setPhase] = useState<Phase>("idle");
  const [times, setTimes] = useState<number[]>([]);
  const [best, setBest] = useState<number | null>(null);
  const goAt = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => setBest(loadBest("reaction-time")), []);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  useEffect(() => {
    if (phase !== "go") return;
    const id = requestAnimationFrame(() => { goAt.current = performance.now(); });
    return () => cancelAnimationFrame(id);
  }, [phase]);

  const arm = useCallback(() => {
    setPhase("wait");
    const delay = 1500 + Math.random() * 3000;
    timer.current = setTimeout(() => setPhase("go"), delay);
  }, []);

  const press = useCallback(() => {
    if (phase === "idle" || phase === "early" || phase === "shown") {
      arm();
    } else if (phase === "wait") {
      if (timer.current) clearTimeout(timer.current);
      setPhase("early");
    } else if (phase === "go") {
      const ms = Math.round(performance.now() - (goAt.current || performance.now()));
      const next = [...times, ms];
      setTimes(next);
      if (next.length >= TRIALS) {
        const avg = Math.round(next.reduce((a, b) => a + b, 0) / next.length);
        setBest(saveBest("reaction-time", avg, "min"));
        setPhase("done");
      } else {
        setPhase("shown");
      }
    } else if (phase === "done") {
      setTimes([]);
      arm();
    }
  }, [phase, times, arm]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== "Space" && e.code !== "Enter") return;
      const t = e.target as HTMLElement | null;
      if (t && t.id !== "rt-pad" && ["INPUT", "TEXTAREA", "BUTTON", "A", "SUMMARY"].includes(t.tagName)) return;
      e.preventDefault();
      press();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [press]);

  const avg = times.length ? Math.round(times.reduce((a, b) => a + b, 0) / times.length) : 0;
  const last = times[times.length - 1];

  const look: Record<Phase, { bg: string; title: string; sub: string }> = {
    idle: { bg: "bg-[#4A90E2]", title: tx.idle[0], sub: tx.idle[1] },
    wait: { bg: "bg-[#C0392B]", title: tx.wait, sub: "" },
    go: { bg: "bg-[#27AE60]", title: tx.go, sub: "" },
    early: { bg: "bg-[#E67E22]", title: tx.early[0], sub: tx.early[1] },
    shown: { bg: "bg-[#4A90E2]", title: `${last} ${tx.ms}`, sub: tx.shown(times.length, TRIALS) },
    done: { bg: "bg-[#4A90E2]", title: tx.doneTitle(avg), sub: tx.doneSub },
  };
  const l = look[phase];

  return (
    <div>
      <button
        id="rt-pad"
        type="button"
        onPointerDown={(e) => { e.preventDefault(); press(); }}
        onKeyDown={(e) => { if (e.code === "Space" || e.code === "Enter") e.preventDefault(); }}
        className={`${l.bg} flex min-h-[300px] w-full select-none flex-col items-center justify-center rounded-3xl px-6 text-center text-white shadow-lg transition-colors duration-75 touch-manipulation sm:min-h-[340px]`}
        aria-live="polite"
      >
        <span className="text-4xl font-extrabold tracking-tight sm:text-5xl">{l.title}</span>
        {l.sub && <span className="mt-3 max-w-md text-base text-white/90">{l.sub}</span>}
      </button>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-[var(--color-text-secondary)]">
        {Array.from({ length: TRIALS }, (_, i) => (
          <span
            key={i}
            className={`rounded-full border px-3 py-1 tabular-nums ${times[i] ? "border-[var(--color-primary)] text-[var(--color-text)]" : "border-[var(--color-border)]"}`}
          >
            {times[i] ? `${times[i]} ${tx.ms}` : `#${i + 1}`}
          </span>
        ))}
        {best !== null && <span className="ms-auto">{tx.bestAvg} <strong className="text-[var(--color-text)]">{best} {tx.ms}</strong></span>}
      </div>
      {phase === "done" && (
        <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
          {tx.fastest} <strong className="text-[var(--color-text)]">{Math.min(...times)} {tx.ms}</strong> · {tx.slowest}{" "}
          <strong className="text-[var(--color-text)]">{Math.max(...times)} {tx.ms}</strong>. {tx.deviceNote}
        </p>
      )}
    </div>
  );
}
