"use client";

// Экран результата игры/теста на сайте с кнопкой «Бросить вызов другу» (решение владельца 15.11.2026):
// маскот, конфетти, крупный результат и одна яркая кнопка — чтобы хотелось поделиться.
//
// Как делится:
//   • телефон (pointer: coarse) — системное «Поделиться» (Web Share) с картинкой-карточкой результата
//     1080×1080 (рисуется на canvas: маскот, игра, результат, «Сможешь лучше?», brainura.app);
//     если файл не поддерживается — тем же окном, но текст + ссылка;
//   • компьютер — панель: Telegram, WhatsApp, X, «Скопировать».
// Ссылка ведёт на эту же страницу с utm_source=share&utm_medium=<способ>&utm_campaign=<игра>.
// GA4: стандартное событие `share` (method, content_type = game_result, item_id = игра).
//
// 🔒 Маскот без имени (имя нигде не звучит в UI). Текст для друга — на «ты» и без рода говорящего
// («Все пары найдены…», а не «я нашёл»): пол пользователя неизвестен.

import { useEffect, useRef, useState } from "react";
import { Copy, Check, RotateCcw, Share2, Send, MessageCircle } from "lucide-react";
import type { Locale } from "@/lib/i18n";

interface Strings {
  done: string;
  record: string;
  nudge: string;
  cta: string;
  again: string;
  via: string;
  copy: string;
  copied: string;
}

const EN: Strings = {
  done: "Done!",
  record: "New personal best! 🏆",
  nudge: "Think a friend can beat that? Send them the challenge.",
  cta: "Challenge a friend",
  again: "Play again",
  via: "Send the challenge:",
  copy: "Copy",
  copied: "Copied!",
};
const RU: Strings = {
  done: "Готово!",
  record: "Новый рекорд! 🏆",
  nudge: "Думаете, друг справится лучше? Отправьте ему вызов.",
  cta: "Бросить вызов другу",
  again: "Ещё раз",
  via: "Отправить вызов:",
  copy: "Скопировать",
  copied: "Скопировано!",
};
const UK: Strings = {
  done: "Готово!",
  record: "Новий рекорд! 🏆",
  nudge: "Думаєте, друг упорається краще? Надішліть йому виклик.",
  cta: "Кинути виклик другові",
  again: "Ще раз",
  via: "Надіслати виклик:",
  copy: "Скопіювати",
  copied: "Скопійовано!",
};
const DE: Strings = {
  done: "Geschafft!",
  record: "Neuer persönlicher Rekord! 🏆",
  nudge: "Glauben Sie, jemand schafft das besser? Schicken Sie die Herausforderung weiter.",
  cta: "Jemanden herausfordern",
  again: "Noch einmal",
  via: "Herausforderung senden:",
  copy: "Kopieren",
  copied: "Kopiert!",
};

const ES: Strings = {
  done: "¡Listo!",
  record: "¡Nuevo récord personal! 🏆",
  nudge: "¿Crees que alguien lo hará mejor? Envíale el reto.",
  cta: "Retar a alguien",
  again: "Otra vez",
  via: "Enviar el reto:",
  copy: "Copiar",
  copied: "¡Copiado!",
};

const PT: Strings = {
  done: "Pronto!",
  record: "Novo recorde pessoal! 🏆",
  nudge: "Acha que alguém consegue fazer melhor? Mande o desafio.",
  cta: "Desafiar alguém",
  again: "De novo",
  via: "Enviar o desafio:",
  copy: "Copiar",
  copied: "Copiado!",
};

const IT: Strings = {
  done: "Fatto!",
  record: "Nuovo record personale! 🏆",
  nudge: "Pensi che qualcuno possa fare meglio? Lancia la sfida.",
  cta: "Sfida qualcuno",
  again: "Ancora una volta",
  via: "Invia la sfida:",
  copy: "Copia",
  copied: "Copiato!",
};

const FR: Strings = {
  done: "Terminé !",
  record: "Nouveau record personnel ! 🏆",
  nudge: "Quelqu'un peut faire mieux, à votre avis ? Lancez le défi.",
  cta: "Lancer un défi",
  again: "Encore une fois",
  via: "Envoyer le défi :",
  copy: "Copier",
  copied: "Copié !",
};

const PL: Strings = {
  done: "Gotowe!",
  record: "Nowy rekord osobisty! 🏆",
  nudge: "Myślisz, że ktoś zrobi to lepiej? Rzuć wyzwanie.",
  cta: "Rzuć wyzwanie",
  again: "Jeszcze raz",
  via: "Wyślij wyzwanie:",
  copy: "Kopiuj",
  copied: "Skopiowano!",
};

const NL: Strings = {
  done: "Klaar!",
  record: "Nieuw persoonlijk record! 🏆",
  nudge: "Denk je dat iemand het beter kan? Daag diegene uit.",
  cta: "Daag iemand uit",
  again: "Nog een keer",
  via: "Stuur de uitdaging:",
  copy: "Kopiëren",
  copied: "Gekopieerd!",
};

const JA: Strings = {
  done: "完了！",
  record: "自己ベスト更新！ 🏆",
  nudge: "もっとうまくできる人がいそうですか？ 挑戦状を送ってみましょう。",
  cta: "挑戦状を送る",
  again: "もう一度",
  via: "挑戦状の送り先：",
  copy: "コピー",
  copied: "コピーしました！",
};

const TR: Strings = {
  done: "Bitti!",
  record: "Yeni kişisel rekor! 🏆",
  nudge: "Daha iyisini yapabilecek biri mi var? Ona meydan oku.",
  cta: "Meydan oku",
  again: "Tekrar dene",
  via: "Meydan okumayı gönder:",
  copy: "Kopyala",
  copied: "Kopyalandı!",
};

const CS: Strings = {
  done: "Hotovo!",
  record: "Nový osobní rekord! 🏆",
  nudge: "Myslíte, že to někdo zvládne líp? Vyzvěte ho.",
  cta: "Vyzvat",
  again: "Znovu",
  via: "Poslat výzvu:",
  copy: "Kopírovat",
  copied: "Zkopírováno!",
};

const SV: Strings = {
  done: "Klart!",
  record: "Nytt personbästa! 🏆",
  nudge: "Tror du att någon klarar det bättre? Utmana dem.",
  cta: "Utmana",
  again: "En gång till",
  via: "Skicka utmaningen:",
  copy: "Kopiera",
  copied: "Kopierat!",
};

const RO: Strings = {
  done: "Gata!",
  record: "Record personal nou! 🏆",
  nudge: "Credeți că cineva poate mai bine? Provocați-l.",
  cta: "Provocați",
  again: "Încă o dată",
  via: "Trimiteți provocarea:",
  copy: "Copiați",
  copied: "Copiat!",
};

const HU: Strings = {
  done: "Kész!",
  record: "Új egyéni rekord! 🏆",
  nudge: "Úgy gondolja, valaki jobb lenne? Hívja ki.",
  cta: "Kihívás",
  again: "Még egyszer",
  via: "Kihívás küldése:",
  copy: "Másolás",
  copied: "Másolva!",
};

const EL: Strings = {
  done: "Τέλος!",
  record: "Νέο προσωπικό ρεκόρ! 🏆",
  nudge: "Ξέρετε κάποιον που θα τα πήγαινε καλύτερα; Προκαλέστε τον.",
  cta: "Πρόκληση",
  again: "Ξανά",
  via: "Στείλτε την πρόκληση μέσω:",
  copy: "Αντιγραφή",
  copied: "Αντιγράφηκε!",
};

const ID: Strings = {
  done: "Selesai!",
  record: "Rekor pribadi baru! 🏆",
  nudge: "Kenal seseorang yang bisa lebih baik? Tantang dia.",
  cta: "Tantang",
  again: "Lagi",
  via: "Kirim tantangan lewat:",
  copy: "Salin",
  copied: "Tersalin!",
};

const VI: Strings = {
  done: "Xong!",
  record: "Kỷ lục cá nhân mới! 🏆",
  nudge: "Biết ai làm tốt hơn không? Thách đấu họ.",
  cta: "Thách đấu",
  again: "Chơi lại",
  via: "Gửi lời thách đấu qua:",
  copy: "Sao chép",
  copied: "Đã sao chép!",
};

const DA: Strings = {
  done: "Færdig!",
  record: "Ny personlig rekord! 🏆",
  nudge: "Tror du, nogen kan gøre det bedre? Udfordr dem.",
  cta: "Udfordr",
  again: "En gang til",
  via: "Send udfordringen:",
  copy: "Kopiér",
  copied: "Kopieret!",
};

const NB: Strings = {
  done: "Ferdig!",
  record: "Ny personlig rekord! 🏆",
  nudge: "Tror du noen klarer det bedre? Utfordre dem.",
  cta: "Utfordre",
  again: "Én gang til",
  via: "Send utfordringen:",
  copy: "Kopier",
  copied: "Kopiert!",
};

const FI: Strings = {
  done: "Valmis!",
  record: "Uusi oma ennätys! 🏆",
  nudge: "Pystyykö joku parempaan? Haasta hänet.",
  cta: "Haasta",
  again: "Uudelleen",
  via: "Lähetä haaste:",
  copy: "Kopioi",
  copied: "Kopioitu!",
};

const SK: Strings = {
  done: "Hotovo!",
  record: "Nový osobný rekord! 🏆",
  nudge: "Myslíte, že to niekto zvládne lepšie? Vyzvite ho.",
  cta: "Vyzvať",
  again: "Znova",
  via: "Poslať výzvu:",
  copy: "Kopírovať",
  copied: "Skopírované!",
};

const HR: Strings = {
  done: "Gotovo!",
  record: "Novi osobni rekord! 🏆",
  nudge: "Mislite da netko može bolje? Izazovite ga.",
  cta: "Izazovi",
  again: "Ponovno",
  via: "Pošalji izazov:",
  copy: "Kopiraj",
  copied: "Kopirano!",
};
const BG: Strings = {
  done: "Готово!",
  record: "Нов личен рекорд! 🏆",
  nudge: "Мислите, че някой може по-добре? Предизвикайте го.",
  cta: "Предизвикай",
  again: "Отново",
  via: "Изпрати предизвикателство:",
  copy: "Копирай",
  copied: "Копирано!",
};
const MK: Strings = {
  done: "Готово!",
  record: "Нов личен рекорд! 🏆",
  nudge: "Мислите дека некој може подобро? Предизвикајте го.",
  cta: "Предизвикај",
  again: "Повторно",
  via: "Испрати предизвик:",
  copy: "Копирај",
  copied: "Копирано!",
};

const TG: Strings = {
  done: "Тайёр!",
  record: "Рекорди нави шахсӣ! 🏆",
  nudge: "Фикр мекунед, касе беҳтар карда метавонад? Ӯро даъват кунед.",
  cta: "Даъват кардан",
  again: "Боз як бор",
  via: "Даъватро фиристодан:",
  copy: "Нусха бардоштан",
  copied: "Нусха бардошта шуд!",
};
const SR: Strings = {
  done: "Готово!",
  record: "Нови лични рекорд! 🏆",
  nudge: "Мислите да неко може боље? Изазовите га.",
  cta: "Изазови",
  again: "Поново",
  via: "Пошаљи изазов:",
  copy: "Копирај",
  copied: "Копирано!",
};
const SL: Strings = {
  done: "Končano!",
  record: "Nov osebni rekord! 🏆",
  nudge: "Misliš, da zmore kdo bolje? Izzovi ga.",
  cta: "Izzovi",
  again: "Znova",
  via: "Pošlji izziv:",
  copy: "Kopiraj",
  copied: "Kopirano!",
};
const LT: Strings = {
  done: "Baigta!",
  record: "Naujas asmeninis rekordas! 🏆",
  nudge: "Manote, kad kas nors gali geriau? Meskite iššūkį.",
  cta: "Mesti iššūkį",
  again: "Dar kartą",
  via: "Siųsti iššūkį:",
  copy: "Kopijuoti",
  copied: "Nukopijuota!",
};
const LV: Strings = {
  done: "Gatavs!",
  record: "Jauns personīgais rekords! 🏆",
  nudge: "Domājat, ka kāds var labāk? Izaiciniet.",
  cta: "Izaicināt",
  again: "Vēlreiz",
  via: "Sūtīt izaicinājumu:",
  copy: "Kopēt",
  copied: "Nokopēts!",
};
const ET: Strings = {
  done: "Valmis!",
  record: "Uus isiklik rekord! 🏆",
  nudge: "Arvad, et keegi suudab paremini? Esita väljakutse.",
  cta: "Esita väljakutse",
  again: "Uuesti",
  via: "Saada väljakutse:",
  copy: "Kopeeri",
  copied: "Kopeeritud!",
};
const MS: Strings = {
  done: "Siap!",
  record: "Rekod peribadi baharu! 🏆",
  nudge: "Rasa ada orang boleh buat lebih baik? Cabar mereka.",
  cta: "Cabar",
  again: "Cuba lagi",
  via: "Hantar cabaran melalui:",
  copy: "Salin",
  copied: "Disalin!",
};
// العربية (05.12.2026).
const AR: Strings = {
  done: "انتهيت!",
  record: "رقم قياسي شخصي جديد! 🏆",
  nudge: "تظن أن صديقك يستطيع أن يتفوّق عليك؟ أرسل له التحدي.",
  cta: "تحدَّ صديقًا",
  again: "العب مجددًا",
  via: "أرسل التحدي عبر:",
  copy: "نسخ",
  copied: "تم النسخ!",
};
const FIL: Strings = {
  done: "Tapos na!",
  record: "Bagong personal na rekord! 🏆",
  nudge: "Sa tingin mo may makakatalo nito? Hamunin sila.",
  cta: "Hamunin",
  again: "Subukan ulit",
  via: "Ipadala ang hamon sa:",
  copy: "Kopyahin",
  copied: "Nakopya!",
};

const CA: Strings = {
  done: "Fet!",
  record: "Nou rècord personal! 🏆",
  nudge: "Creus que algú ho pot superar? Repta'l.",
  cta: "Repta",
  again: "Torna-ho a provar",
  via: "Envia el repte per:",
  copy: "Copia",
  copied: "Copiat!",
};

const HE: Strings = {
  done: "סיום!",
  record: "שיא אישי חדש! 🏆",
  nudge: "מכירים מישהו שיעשה את זה טוב יותר? זה הזמן לאתגר.",
  cta: "אתגר",
  again: "עוד פעם",
  via: "שליחת האתגר דרך:",
  copy: "העתקה",
  copied: "הועתק!",
};

const FA: Strings = {
  done: "تمام شد!",
  record: "رکورد شخصی جدید! 🏆",
  nudge: "فکر می‌کنید کسی بهتر از این می‌تواند؟ به چالش بکشیدش.",
  cta: "چالش",
  again: "دوباره امتحان کنید",
  via: "ارسال چالش از طریق:",
  copy: "کپی",
  copied: "کپی شد!",
};

const UR: Strings = {
  done: "مکمل!",
  record: "نیا ذاتی ریکارڈ! 🏆",
  nudge: "کیا کوئی اس سے بہتر کر سکتا ہے؟ اسے چیلنج دیں۔",
  cta: "چیلنج",
  again: "دوبارہ کوشش کریں",
  via: "چیلنج بھیجیں:",
  copy: "کاپی",
  copied: "کاپی ہو گیا!",
};

const HI: Strings = {
  done: "हो गया!",
  record: "नया निजी रिकॉर्ड! 🏆",
  nudge: "क्या कोई इससे बेहतर कर सकता है? उसे चुनौती दें।",
  cta: "चुनौती दें",
  again: "फिर से कोशिश करें",
  via: "चुनौती भेजें:",
  copy: "कॉपी करें",
  copied: "कॉपी हो गया!",
};

const MR: Strings = {
  done: "पूर्ण!",
  record: "नवा वैयक्तिक विक्रम! 🏆",
  nudge: "कोणी यापेक्षा चांगले करू शकेल का? आव्हान द्या.",
  cta: "आव्हान द्या",
  again: "पुन्हा प्रयत्न करा",
  via: "आव्हान पाठवा:",
  copy: "कॉपी करा",
  copied: "कॉपी झाले!",
};

const NE: Strings = {
  done: "सकियो!",
  record: "नयाँ व्यक्तिगत रेकर्ड! 🏆",
  nudge: "कसैले यसभन्दा राम्रो गर्न सक्ला? चुनौती दिनुहोस्।",
  cta: "चुनौती दिनुहोस्",
  again: "फेरि प्रयास गर्नुहोस्",
  via: "चुनौती पठाउनुहोस्:",
  copy: "कपी गर्नुहोस्",
  copied: "कपी भयो!",
};

const BN: Strings = {
  done: "শেষ!",
  record: "নতুন ব্যক্তিগত রেকর্ড! 🏆",
  nudge: "কেউ কি এর চেয়ে ভালো পারবে? চ্যালেঞ্জ দিন।",
  cta: "চ্যালেঞ্জ দিন",
  again: "আবার চেষ্টা করুন",
  via: "চ্যালেঞ্জ পাঠান:",
  copy: "কপি করুন",
  copied: "কপি হয়েছে!",
};

const TA: Strings = {
  done: "முடிந்தது!",
  record: "புதிய தனிப்பட்ட சாதனை! 🏆",
  nudge: "யாராவது இதைவிடச் சிறப்பாகச் செய்வார்களா? சவால் விடுங்கள்.",
  cta: "சவால் விடு",
  again: "மீண்டும் முயற்சி செய்",
  via: "சவாலை அனுப்பு:",
  copy: "நகலெடு",
  copied: "நகலெடுக்கப்பட்டது!",
};

const TE: Strings = {
  done: "పూర్తయింది!",
  record: "కొత్త వ్యక్తిగత రికార్డు! 🏆",
  nudge: "ఎవరైనా ఇంతకంటే బాగా చేయగలరా? సవాల్ విసరండి.",
  cta: "సవాల్ విసురు",
  again: "మళ్లీ ప్రయత్నించు",
  via: "సవాల్ పంపండి:",
  copy: "కాపీ చేయి",
  copied: "కాపీ అయింది!",
};

const GU: Strings = {
  done: "પૂરું!",
  record: "નવો વ્યક્તિગત રેકોર્ડ! 🏆",
  nudge: "કોઈ આનાથી સારું કરી શકે? પડકાર ફેંકો.",
  cta: "પડકાર ફેંકો",
  again: "ફરી પ્રયાસ કરો",
  via: "પડકાર મોકલો:",
  copy: "કૉપિ કરો",
  copied: "કૉપિ થઈ ગયું!",
};

const KN: Strings = {
  done: "ಮುಗಿಯಿತು!",
  record: "ಹೊಸ ವೈಯಕ್ತಿಕ ದಾಖಲೆ! 🏆",
  nudge: "ಯಾರಾದರೂ ಇದಕ್ಕಿಂತ ಚೆನ್ನಾಗಿ ಮಾಡಬಲ್ಲರೇ? ಸವಾಲು ಹಾಕಿ.",
  cta: "ಸವಾಲು ಹಾಕಿ",
  again: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
  via: "ಸವಾಲು ಕಳುಹಿಸಿ:",
  copy: "ನಕಲಿಸಿ",
  copied: "ನಕಲಿಸಲಾಗಿದೆ!",
};
const MY: Strings = {
  done: "ပြီးပါပြီ!",
  record: "ကိုယ်ပိုင် စံချိန်သစ်! 🏆",
  nudge: "ဒီထက် ကောင်းအောင် လုပ်နိုင်မယ့်သူ ရှိလား။ စိန်ခေါ်ကြည့်ပါ။",
  cta: "စိန်ခေါ်ရန်",
  again: "ထပ်ကြိုးစားရန်",
  via: "စိန်ခေါ်မှု ပို့ရန်:",
  copy: "ကူးယူရန်",
  copied: "ကူးယူပြီးပါပြီ!",
};

const ML: Strings = {
  done: "പൂർത്തിയായി!",
  record: "പുതിയ വ്യക്തിഗത റെക്കോർഡ്! 🏆",
  nudge: "ആർക്കെങ്കിലും ഇതിലും നന്നായി ചെയ്യാനാകുമോ? വെല്ലുവിളിക്കുക.",
  cta: "വെല്ലുവിളിക്കുക",
  again: "വീണ്ടും ശ്രമിക്കുക",
  via: "വെല്ലുവിളി അയയ്ക്കുക:",
  copy: "പകർത്തുക",
  copied: "പകർത്തി!",
};

// ไทย (th.brainura.app), 17.12.2026
const TH: Strings = {
  done: "เสร็จแล้ว!",
  record: "สถิติใหม่ของคุณ! 🏆",
  nudge: "คิดว่าเพื่อนทำได้ดีกว่านี้ไหม? ส่งคำท้าไปเลย",
  cta: "ท้าเพื่อน",
  again: "เล่นอีกครั้ง",
  via: "ส่งคำท้าทาง:",
  copy: "คัดลอก",
  copied: "คัดลอกแล้ว!",
};

// 한국어 (ko.brainura.app), 17.12.2026
const KO: Strings = {
  done: "완료!",
  record: "개인 최고 기록! 🏆",
  nudge: "친구가 이길 수 있을까요? 도전장을 보내 보세요.",
  cta: "친구에게 도전하기",
  again: "다시 하기",
  via: "도전장 보내기:",
  copy: "복사",
  copied: "복사했어요!",
};

const PA: Strings = {
  done: "ਹੋ ਗਿਆ!",
  record: "ਨਵਾਂ ਨਿੱਜੀ ਰਿਕਾਰਡ! 🏆",
  nudge: "ਕੀ ਕੋਈ ਇਸ ਤੋਂ ਵਧੀਆ ਕਰ ਸਕਦਾ ਹੈ? ਚੁਣੌਤੀ ਦਿਓ।",
  cta: "ਚੁਣੌਤੀ ਦਿਓ",
  again: "ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ",
  via: "ਚੁਣੌਤੀ ਭੇਜੋ:",
  copy: "ਕਾਪੀ ਕਰੋ",
  copied: "ਕਾਪੀ ਹੋ ਗਿਆ!",
};

const KM: Strings = {
  done: "រួចរាល់!",
  record: "កំណត់ត្រាផ្ទាល់ខ្លួនថ្មី! 🏆",
  nudge: "តើមាននរណាអាចធ្វើបានល្អជាងនេះទេ? ប្រជែងពួកគេ។",
  cta: "ប្រជែងមិត្ត",
  again: "ព្យាយាមម្ដងទៀត",
  via: "ផ្ញើការប្រជែងតាម៖",
  copy: "ចម្លង",
  copied: "បានចម្លង!",
};

const KY: Strings = {
  done: "Бүттү!",
  record: "Жаңы жеке рекорд! 🏆",
  nudge: "Бирөө мындан жакшы жасай алат деп ойлойсузбу? Чакырыңыз.",
  cta: "Чакыруу",
  again: "Кайра",
  via: "Чакырууну жөнөтүү:",
  copy: "Көчүрүү",
  copied: "Көчүрүлдү!",
};

const AZ: Strings = {
  done: "Hazırdır!",
  record: "Yeni şəxsi rekord! 🏆",
  nudge: "Bunu daha yaxşı edə biləcək tanışınız var? Onu yarışa çağırın.",
  cta: "Yarışa çağır",
  again: "Yenidən cəhd et",
  via: "Çağırışı göndərin:",
  copy: "Kopyala",
  copied: "Kopyalandı!",
};

const BE: Strings = {
  done: "Гатова!",
  record: "Новы асабісты рэкорд! 🏆",
  nudge: "Думаеш, нехта зможа лепш? Кінь выклік.",
  cta: "Кінуць выклік",
  again: "Яшчэ раз",
  via: "Даслаць выклік:",
  copy: "Скапіяваць",
  copied: "Скапіявана!",
};
const UZ: Strings = {
  done: "Tayyor!",
  record: "Yangi shaxsiy rekord! 🏆",
  nudge: "Bundan yaxshiroq natija ko‘rsata oladigan tanishingiz bormi? Unga bellashuv yuboring.",
  cta: "Bellashuvga chaqirish",
  again: "Yana urinish",
  via: "Bellashuvni yuborish:",
  copy: "Nusxalash",
  copied: "Nusxalandi!",
};

const KK: Strings = {
  done: "Дайын!",
  record: "Жаңа жеке рекорд! 🏆",
  nudge: "Біреу бұдан жақсы жасайды деп ойлайсыз ба? Сынға шақырыңыз.",
  cta: "Сынға шақыру",
  again: "Қайтадан",
  via: "Шақыруды жіберу:",
  copy: "Көшіру",
  copied: "Көшірілді!",
};

// 繁體中文（zh.brainura.app，2026-12-17）
const ZH: Strings = {
  done: "完成！",
  record: "個人新紀錄！🏆",
  nudge: "覺得朋友能贏你嗎？把挑戰傳給他。",
  cta: "挑戰朋友",
  again: "再玩一次",
  via: "傳送挑戰：",
  copy: "複製",
  copied: "已複製！",
};

// 简体中文（zhs.brainura.app，2026-12-17）
const ZHS: Strings = {
  done: "完成！",
  record: "个人新纪录！🏆",
  nudge: "觉得朋友能赢你吗？把挑战发给他。",
  cta: "挑战朋友",
  again: "再玩一次",
  via: "发送挑战：",
  copy: "复制",
  copied: "已复制！",
};

const IS: Strings = {
  done: "Lokið!",
  record: "Nýtt persónulegt met! 🏆",
  nudge: "Heldurðu að einhver geti gert betur? Skoraðu á vin.",
  cta: "Skora á",
  again: "Reyna aftur",
  via: "Sendu áskorunina:",
  copy: "Afrita",
  copied: "Afritað!",
};

const HY: Strings = {
  done: "Պատրաստ է։",
  record: "Նոր անձնական ռեկորդ։ 🏆",
  nudge: "Ունե՞ք ծանոթ, որը կարող է ավելի լավ անել։ Կանչեք նրան մրցման։",
  cta: "Կանչել մրցման",
  again: "Փորձել նորից",
  via: "Ուղարկեք մարտահրավերը՝",
  copy: "Պատճենել",
  copied: "Պատճենված է։",
};

const KA: Strings = {
  done: "მზადაა!",
  record: "ახალი პირადი რეკორდი! 🏆",
  nudge: "იცნობთ ვინმეს, ვინც ამას უკეთ გააკეთებს? გამოიწვიეთ.",
  cta: "გამოწვევა",
  again: "თავიდან ცდა",
  via: "გაგზავნეთ გამოწვევა:",
  copy: "კოპირება",
  copied: "დაკოპირდა!",
};

const SW: Strings = {
  done: "Tayari!",
  record: "Rekodi mpya binafsi! 🏆",
  nudge: "Unamjua mtu anayeweza kufanya vizuri zaidi? Mpe changamoto.",
  cta: "Toa changamoto",
  again: "Jaribu tena",
  via: "Tuma changamoto kupitia:",
  copy: "Nakili",
  copied: "Imenakiliwa!",
};

const SQ: Strings = {
  done: "U krye!",
  record: "Rekord i ri personal! 🏆",
  nudge: "Njihni dikë që mund ta bëjë më mirë? Sfidojeni.",
  cta: "Sfido",
  again: "Provo përsëri",
  via: "Dërgoni sfidën:",
  copy: "Kopjo",
  copied: "U kopjua!",
};

const AF: Strings = {
  done: "Klaar!",
  record: "Nuwe persoonlike rekord! 🏆",
  nudge: "Dink jy iemand kan dit beter doen? Daag 'n vriend uit.",
  cta: "Daag uit",
  again: "Probeer weer",
  via: "Stuur die uitdaging:",
  copy: "Kopieer",
  copied: "Gekopieer!",
};
const GL: Strings = {
  done: "Feito!",
  record: "Nova marca persoal! 🏆",
  nudge: "Pensas que alguén pode superalo? Lánzalle o reto.",
  cta: "Retar",
  again: "Volver tentar",
  via: "Envía o reto por:",
  copy: "Copiar",
  copied: "Copiado!",
};

const MN: Strings = {
  done: "Боллоо!",
  record: "Хувийн шинэ дээд амжилт! 🏆",
  nudge: "Хэн нэгэн үүнээс илүү хийж чадна гэж бодож байна уу? Урь.",
  cta: "Урих",
  again: "Дахин",
  via: "Урилга илгээх:",
  copy: "Хуулах",
  copied: "Хуулагдлаа!",
};

const EU: Strings = {
  done: "Eginda!",
  record: "Marka pertsonal berria! 🏆",
  nudge: "Norbaitek hobeto egingo duela uste duzu? Bota erronka lagun bati.",
  cta: "Bota erronka",
  again: "Saiatu berriro",
  via: "Bidali erronka:",
  copy: "Kopiatu",
  copied: "Kopiatuta!",
};

const SI: Strings = {
  done: "අවසන්!",
  record: "ඔබේ නව වාර්තාවක්! 🏆",
  nudge: "මිතුරෙකුට මෙය පරදවන්න පුළුවන් යැයි සිතෙනවාද? අභියෝගය යවන්න.",
  cta: "මිතුරෙකුට අභියෝග කරන්න",
  again: "නැවත ක්‍රීඩා කරන්න",
  via: "අභියෝගය යවන්න:",
  copy: "පිටපත් කරන්න",
  copied: "පිටපත් විය!",
};

const AM: Strings = {
  done: "ተጠናቋል!",
  record: "አዲስ የግል ክብረ ወሰን! 🏆",
  nudge: "ከዚህ የተሻለ የሚሠራ ሰው ያውቃሉ? ጓደኛዎን ይጋብዙ።",
  cta: "ጓደኛ ይፈትኑ",
  again: "እንደገና ይሞክሩ",
  via: "ግብዣውን ይላኩ፦",
  copy: "ይቅዱ",
  copied: "ተቀድቷል!",
};

const ZU: Strings = {
  done: "Uqedile!",
  record: "Irekhodi lakho elisha! 🏆",
  nudge: "Ukhona omaziyo ongenza kangcono? Mphonsele inselelo.",
  cta: "Phonsa inselelo",
  again: "Zama futhi",
  via: "Thumela inselelo:",
  copy: "Kopisha",
  copied: "Kukopishiwe!",
};

// ລາວ (27.12.2026)
const LO: Strings = {
  done: "ແລ້ວໆ!",
  record: "ສະຖິຕິໃໝ່ຂອງທ່ານ! 🏆",
  nudge: "ຄິດວ່າໝູ່ເຮັດໄດ້ດີກວ່ານີ້ບໍ່? ສົ່ງຄຳທ້າໄປເລີຍ.",
  cta: "ທ້າໝູ່",
  again: "ຫຼິ້ນອີກຄັ້ງ",
  via: "ສົ່ງຄຳທ້າທາງ:",
  copy: "ສຳເນົາ",
  copied: "ສຳເນົາແລ້ວ!",
};

const RM: Strings = {
  done: "Finì!",
  record: "Nov record persunal! 🏆",
  nudge: "Enconuschas insatgi ch'è meglier? Sfida ina amia u in ami.",
  cta: "Sfidar",
  again: "Anc ina giada",
  via: "Trametter la sfida:",
  copy: "Copiar",
  copied: "Copià!",
};

const STRINGS: Record<Locale, Strings> = { en: EN, am: AM, ru: RU, uk: UK, de: DE, es: ES, pt: PT, qa: EN, it: IT, fr: FR, pl: PL, nl: NL , ja: JA, tr: TR, cs: CS, sv: SV, ro: RO, hu: HU, el: EL, id: ID, vi: VI, da: DA, nb: NB, fi: FI, sk: SK, hr: HR, bg: BG, sr: SR, sl: SL, lt: LT, lv: LV, et: ET, ms: MS, ar: AR, fil: FIL, ca: CA, he: HE, fa: FA, ur: UR, hi: HI, mr: MR, ne: NE, bn: BN, ta: TA, te: TE, gu: GU, kn: KN, ml: ML, th: TH, ko: KO, pa: PA, km: KM, ky: KY, my: MY, az: AZ, be: BE, uz: UZ, kk: KK, tg: TG, zh: ZH, zhs: ZHS, is: IS, hy: HY, ka: KA, sw: SW, sq: SQ, af: AF, rm: RM, mk: MK, zu: ZU, mn: MN, eu: EU, gl: GL, si: SI, lo: LO };

export interface ShareResultProps {
  lang: Locale;
  /** Ключ игры для аналитики и utm_campaign (`card-match`). */
  game: string;
  /** Название игры на языке страницы — на карточке-картинке. */
  gameName: string;
  /** Результат одной строкой: «15 ходов · 32 с». */
  stat: string;
  /** Личный рекорд побит — маскот с кубком и плашка «Новый рекорд». */
  record: boolean;
  /** Текст для друга без ссылки: «Все пары найдены за 15 ходов. Сможешь быстрее?» */
  shareText: string;
  /** Короткий вызов на картинке: «Сможешь быстрее?» */
  challenge: string;
  onAgain: () => void;
}

const CONFETTI = ["#667EEA", "#764BA2", "#F6C445", "#FF6B8B", "#3DDC84", "#4A90E2"];

function shareUrl(game: string, medium: string): string {
  const u = new URL(location.href);
  u.search = "";
  u.hash = "";
  u.searchParams.set("utm_source", "share");
  u.searchParams.set("utm_medium", medium);
  u.searchParams.set("utm_campaign", game);
  return u.toString();
}

function track(method: string, game: string) {
  (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "share", {
    method,
    content_type: "game_result",
    item_id: game,
  });
}

/** Картинка-карточка 1080×1080 для системного «Поделиться». */
async function renderCard(p: ShareResultProps, mascotSrc: string): Promise<File | null> {
  try {
    const S = 1080;
    const c = document.createElement("canvas");
    c.width = S;
    c.height = S;
    const g = c.getContext("2d");
    if (!g) return null;
    const bg = g.createLinearGradient(0, 0, S, S);
    bg.addColorStop(0, "#667EEA");
    bg.addColorStop(1, "#764BA2");
    g.fillStyle = bg;
    g.fillRect(0, 0, S, S);
    // мягкие круги фона
    g.fillStyle = "rgba(255,255,255,0.08)";
    g.beginPath(); g.arc(940, 140, 220, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(120, 980, 260, 0, Math.PI * 2); g.fill();
    // конфетти
    for (let i = 0; i < 60; i++) {
      g.fillStyle = CONFETTI[i % CONFETTI.length];
      g.globalAlpha = 0.85;
      g.save();
      g.translate((i * 197) % S, (i * 89) % 380 + 20);
      g.rotate(i);
      g.fillRect(-9, -4, 18, 8);
      g.restore();
    }
    g.globalAlpha = 1;
    const img = new Image();
    img.src = mascotSrc;
    await img.decode();
    const h = 400;
    const w = (img.width / img.height) * h;
    g.drawImage(img, (S - w) / 2, 120, w, h);
    const font = getComputedStyle(document.body).fontFamily || "sans-serif";
    g.textAlign = "center";
    // RTL-страница (ar): холст вне документа по умолчанию слева направо — смешанный текст перевернулся бы.
    if (document.documentElement.dir === "rtl") g.direction = "rtl";
    g.fillStyle = "rgba(255,255,255,0.85)";
    g.font = `700 52px ${font}`;
    g.fillText(p.gameName, S / 2, 600);
    g.fillStyle = "#FFFFFF";
    let size = 112;
    g.font = `800 ${size}px ${font}`;
    while (g.measureText(p.stat).width > S - 120 && size > 56) {
      size -= 6;
      g.font = `800 ${size}px ${font}`;
    }
    g.fillText(p.stat, S / 2, 730);
    g.font = `800 64px ${font}`;
    g.fillStyle = "#F6C445";
    g.fillText(p.challenge, S / 2, 850);
    g.fillStyle = "rgba(255,255,255,0.8)";
    g.font = `700 40px ${font}`;
    g.fillText("brainura.app", S / 2, 1010);
    const blob = await new Promise<Blob | null>((r) => c.toBlob(r, "image/png"));
    return blob ? new File([blob], `brainura-${p.game}.png`, { type: "image/png" }) : null;
  } catch {
    return null; // нет картинки — поделимся текстом
  }
}

export function ShareResult(p: ShareResultProps) {
  const tx = STRINGS[p.lang];
  const box = useRef<HTMLDivElement>(null);
  const [panel, setPanel] = useState(false);
  const [copied, setCopied] = useState(false);
  const mascot = p.record ? "/mascot/res_record.webp" : "/mascot/res_cheer.webp";

  useEffect(() => {
    box.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, []);

  const share = async () => {
    const mobile = typeof matchMedia !== "undefined" && matchMedia("(pointer: coarse)").matches;
    if (mobile && navigator.share) {
      const url = shareUrl(p.game, "native");
      const file = await renderCard(p, mascot);
      try {
        if (file && navigator.canShare?.({ files: [file] })) {
          await navigator.share({ files: [file], text: `${p.shareText} ${url}` });
        } else {
          await navigator.share({ text: p.shareText, url });
        }
        track("native", p.game);
        return;
      } catch (e) {
        if ((e as Error).name === "AbortError") return; // человек закрыл окно — ничего не делаем
      }
    }
    setPanel(true);
  };

  const open = (method: string, href: string) => {
    track(method, p.game);
    window.open(href, "_blank", "noopener");
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${p.shareText} ${shareUrl(p.game, "copy")}`);
      setCopied(true);
      track("copy", p.game);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* буфер недоступен — ссылки выше остаются */
    }
  };
  const enc = (m: string) => encodeURIComponent(shareUrl(p.game, m));
  const txt = encodeURIComponent(p.shareText);

  return (
    <div
      ref={box}
      className="share-pop relative mt-5 overflow-hidden rounded-3xl border border-[var(--color-gradient-purple-start)]/30 bg-gradient-to-br from-[#EEF1FF] via-white to-[#F6EEFF] p-5 shadow-xl sm:p-6"
    >
      {/* конфетти */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {Array.from({ length: 18 }, (_, i) => (
          <span
            key={i}
            className="confetti-bit absolute top-0 block h-2.5 w-1.5 rounded-sm"
            style={{
              left: `${(i * 53) % 100}%`,
              background: CONFETTI[i % CONFETTI.length],
              animationDelay: `${(i % 6) * 0.12}s`,
              animationDuration: `${1.6 + (i % 5) * 0.25}s`,
            }}
          />
        ))}
      </div>

      <div className="relative flex items-center gap-4 sm:gap-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={mascot} alt="" width={120} height={120} className="mascot-bounce h-24 w-24 shrink-0 object-contain sm:h-32 sm:w-32" />
        <div className="min-w-0">
          <p className="text-sm font-bold uppercase tracking-wide text-[var(--color-gradient-purple-end)]">{p.record ? tx.record : tx.done}</p>
          <p className="text-gradient mt-1 text-3xl font-black leading-tight sm:text-4xl">{p.stat}</p>
          <p className="mt-2 text-sm leading-snug text-[var(--color-text-secondary)]">{tx.nudge}</p>
        </div>
      </div>

      <div className="relative mt-5 flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          onClick={share}
          className="cta-glow btn-gradient inline-flex flex-1 items-center justify-center gap-2 rounded-2xl px-6 py-4 text-lg font-extrabold text-white shadow-lg transition hover:scale-[1.02] active:scale-[0.98]"
        >
          <Share2 className="h-5 w-5" aria-hidden="true" />
          {tx.cta}
        </button>
        <button
          type="button"
          onClick={p.onAgain}
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[var(--color-border)] bg-white px-5 py-4 text-base font-bold text-[var(--color-text)] transition hover:bg-[var(--color-surface)]"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          {tx.again}
        </button>
      </div>

      {panel && (
        <div className="relative mt-4 rounded-2xl bg-white/80 p-3">
          <p className="text-xs font-semibold text-[var(--color-text-secondary)]">{tx.via}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" onClick={() => open("telegram", `https://t.me/share/url?url=${enc("telegram")}&text=${txt}`)} className="share-chip bg-[#229ED9]">
              <Send className="h-4 w-4" aria-hidden="true" /> Telegram
            </button>
            <button type="button" onClick={() => open("whatsapp", `https://wa.me/?text=${txt}%20${enc("whatsapp")}`)} className="share-chip bg-[#25D366]">
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
            </button>
            <button type="button" onClick={() => open("x", `https://x.com/intent/post?text=${txt}&url=${enc("x")}`)} className="share-chip bg-black">
              X
            </button>
            <button type="button" onClick={copy} className="share-chip bg-[var(--color-text)]">
              {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
              {copied ? tx.copied : tx.copy}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
