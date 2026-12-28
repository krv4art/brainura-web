// Тексты страницы поддержки по языкам. Вёрстка — src/components/support-view.tsx, одна на все языки.
// Адрес на языке — SUPPORT_SLUGS (src/lib/i18n.ts). Язык без записи здесь ведёт на английскую поддержку.
//
// 🔒 Факты сверены с приложением 13.11.2026: аккаунтов нет (вход анонимный); «Восстановить покупки» —
// на экране Premium (premium_screen.dart), не в настройках; сброс — Настройки → «Опасная зона» →
// «Сбросить все данные»; удаление серверных данных — письмом «Data Deletion Request», 30 дней
// (PRIVACY_POLICY.md §7.3). Названия кнопок в ответах — как в интерфейсе приложения на этом языке.

import type { Locale } from "@/lib/i18n";

export const SUPPORT_EMAIL = "krv4art.dev@gmail.com";

export interface Support {
  meta: { title: string; description: string };
  /** H1: до и акцент (градиент). */
  h1: { before: string; accent: string };
  lead: string;
  email: { title: string; body: string };
  faqTitle: string;
  items: { q: string; a: string }[];
}

const EN: Support = {
  meta: { title: "Support", description: "Get help with Brainura. Contact us by email or read the FAQ." },
  h1: { before: "We're here to ", accent: "help" },
  lead: "Most answers are below. If you can't find what you need, drop us an email and we'll get back within one business day.",
  email: { title: "Email support", body: "Reach us anytime at the address below — we read every message." },
  faqTitle: "Frequently asked questions",
  items: [
    {
      q: "How do I cancel my subscription?",
      a: "Subscriptions are managed by the App Store (iOS) and Google Play (Android). On iPhone: Settings → your name → Subscriptions → Brainura → Cancel Subscription. On Android: Google Play → profile icon → Payments & subscriptions → Subscriptions → Brainura → Cancel subscription. Your Premium access stays until the end of the current billing period.",
    },
    {
      q: "I purchased premium but it's not active in the app.",
      a: `Open the Premium screen in Brainura and tap Restore Purchases. If that doesn't help, force-quit the app and reopen it. Still no luck? Email ${SUPPORT_EMAIL} with your purchase receipt and we'll look into it within 24 hours.`,
    },
    {
      q: "Can I sync progress between iPhone and Android?",
      a: "Not yet. Brainura has no accounts, so progress stays on the device where you earned it. Subscriptions are bought through Apple or Google, so a purchase on one platform does not carry over to the other automatically.",
    },
    {
      q: "What happens to my data if I uninstall?",
      a: `Uninstalling removes everything stored on your device. To wipe your progress without uninstalling, open Settings → Danger Zone → Reset All Data. If you also want the data synced to our servers deleted, email ${SUPPORT_EMAIL} with the subject "Data Deletion Request" and we'll delete it within 30 days. Brainura has no accounts, so include your in-app nickname, if you set one, to help us find your data.`,
    },
    {
      q: "How do I request a refund?",
      a: "Refunds for subscriptions are handled by Apple/Google directly: reportaproblem.apple.com (iOS) or play.google.com/store/account (Android). They typically approve refunds for unused billing periods. We do not process refunds for App Store / Play Store purchases.",
    },
    {
      q: "Is Brainura suitable for older adults / dementia support?",
      a: "Brainura is a wellness product, not a medical device. It is not intended to diagnose, treat, or cure any cognitive condition. If you have concerns about cognitive decline, please consult a qualified healthcare professional.",
    },
  ],
};

// ru и uk: одобрено владельцем 13.11.2026 по docs/growth/seo/l10n/audit_support_ru_uk.md (репо приложения).
// Вопрос про Premium — безлично: пол пользователя неизвестен. Тема письма — по-английски (как в политике).
const RU: Support = {
  meta: { title: "Поддержка", description: "Помощь по Brainura: напишите нам на почту или найдите ответ в частых вопросах." },
  h1: { before: "Мы здесь, чтобы ", accent: "помочь" },
  lead: "Ответы на большинство вопросов — ниже. Если не нашли нужного, напишите нам — ответим в течение одного рабочего дня.",
  email: { title: "Поддержка по почте", body: "Пишите в любое время на адрес ниже — мы читаем каждое письмо." },
  faqTitle: "Частые вопросы",
  items: [
    {
      q: "Как отменить подписку?",
      a: "Подписками управляют App Store (iOS) и Google Play (Android). На iPhone: Настройки → ваше имя → Подписки → Brainura → Отменить подписку. На Android: Google Play → значок профиля → Платежи и подписки → Подписки → Brainura → Отменить подписку. Доступ к Premium сохранится до конца оплаченного периода.",
    },
    {
      q: "Premium куплен, но в приложении не активен.",
      a: `Откройте в Brainura экран Premium и нажмите «Восстановить покупки». Если не помогло, полностью закройте приложение и откройте снова. Всё ещё не работает? Напишите на ${SUPPORT_EMAIL} и приложите чек о покупке — разберёмся в течение 24 часов.`,
    },
    {
      q: "Можно ли перенести прогресс между iPhone и Android?",
      a: "Пока нет. В Brainura нет аккаунтов, поэтому прогресс остаётся на том устройстве, где вы его заработали. Подписки покупаются через Apple или Google, поэтому покупка на одной платформе не переносится на другую автоматически.",
    },
    {
      q: "Что будет с моими данными, если удалить приложение?",
      a: `При удалении приложения стирается всё, что хранится на устройстве. Чтобы стереть прогресс, не удаляя приложение, откройте Настройки → «Опасная зона» → «Сбросить все данные». Если нужно удалить и данные, синхронизированные с нашим сервером, напишите на ${SUPPORT_EMAIL} с темой «Data Deletion Request» — удалим в течение 30 дней. Аккаунтов в Brainura нет, поэтому укажите свой ник в приложении, если вы его задавали: так мы найдём ваши данные.`,
    },
    {
      q: "Как вернуть деньги?",
      a: "Возвраты за подписку оформляют сами Apple и Google: reportaproblem.apple.com (iOS) или play.google.com/store/account (Android). Обычно они одобряют возврат за неиспользованный период. Сами мы возвраты за покупки в App Store и Google Play не проводим.",
    },
    {
      q: "Подходит ли Brainura пожилым людям и при деменции?",
      a: "Brainura — приложение для тренировки и хорошего самочувствия, а не медицинское изделие. Оно не предназначено для диагностики, лечения или излечения каких-либо когнитивных нарушений. Если вас беспокоит ухудшение памяти или мышления, обратитесь к врачу.",
    },
  ],
};

const UK: Support = {
  meta: { title: "Підтримка", description: "Допомога з Brainura: напишіть нам на пошту або знайдіть відповідь у частих запитаннях." },
  h1: { before: "Ми тут, щоб ", accent: "допомогти" },
  lead: "Відповіді на більшість запитань — нижче. Якщо не знайшли потрібного, напишіть нам — відповімо протягом одного робочого дня.",
  email: { title: "Підтримка поштою", body: "Пишіть будь-коли на адресу нижче — ми читаємо кожен лист." },
  faqTitle: "Часті запитання",
  items: [
    {
      q: "Як скасувати підписку?",
      a: "Підписками керують App Store (iOS) і Google Play (Android). На iPhone: Параметри → ваше ім’я → Підписки → Brainura → Скасувати підписку. На Android: Google Play → значок профілю → Платежі й підписки → Підписки → Brainura → Скасувати підписку. Доступ до Premium збережеться до кінця оплаченого періоду.",
    },
    {
      q: "Premium придбано, але в застосунку він не активний.",
      a: `Відкрийте в Brainura екран Premium і натисніть «Відновити покупки». Якщо не допомогло, повністю закрийте застосунок і відкрийте знову. Досі не працює? Напишіть на ${SUPPORT_EMAIL} і додайте чек про покупку — розберемося протягом 24 годин.`,
    },
    {
      q: "Чи можна перенести прогрес між iPhone і Android?",
      a: "Поки ні. У Brainura немає акаунтів, тому прогрес залишається на тому пристрої, де ви його заробили. Підписки купуються через Apple або Google, тож покупка на одній платформі не переноситься на іншу автоматично.",
    },
    {
      q: "Що буде з моїми даними, якщо видалити застосунок?",
      a: `Під час видалення застосунку стирається все, що зберігається на пристрої. Щоб стерти прогрес, не видаляючи застосунок, відкрийте Налаштування → «Небезпечна зона» → «Скинути всі дані». Якщо потрібно видалити й дані, синхронізовані з нашим сервером, напишіть на ${SUPPORT_EMAIL} з темою «Data Deletion Request» — видалимо протягом 30 днів. Акаунтів у Brainura немає, тож укажіть свій нік у застосунку, якщо ви його задавали: так ми знайдемо ваші дані.`,
    },
    {
      q: "Як повернути кошти?",
      a: "Повернення коштів за підписку оформлюють самі Apple і Google: reportaproblem.apple.com (iOS) або play.google.com/store/account (Android). Зазвичай вони схвалюють повернення за невикористаний період. Самі ми повернення за покупки в App Store і Google Play не проводимо.",
    },
    {
      q: "Чи підходить Brainura літнім людям і при деменції?",
      a: "Brainura — застосунок для тренування й гарного самопочуття, а не медичний виріб. Він не призначений для діагностики, лікування чи зцілення будь-яких когнітивних порушень. Якщо вас турбує погіршення пам’яті чи мислення, зверніться до лікаря.",
    },
  ],
};

// de: 29.11.2026, Schaltflächen wie in der deutschen App („Käufe wiederherstellen“, „Gefahrenzone“).
const DE: Support = {
  meta: { title: "Hilfe", description: "Hilfe zu Brainura: Schreiben Sie uns eine E-Mail oder finden Sie die Antwort in den häufigen Fragen." },
  h1: { before: "Wir sind für Sie ", accent: "da" },
  lead: "Die meisten Antworten finden Sie unten. Wenn nicht, schreiben Sie uns – wir antworten innerhalb eines Werktags.",
  email: { title: "Hilfe per E-Mail", body: "Schreiben Sie uns jederzeit an die Adresse unten – wir lesen jede Nachricht." },
  faqTitle: "Häufige Fragen",
  items: [
    {
      q: "Wie kündige ich mein Abo?",
      a: "Abos werden über den App Store (iOS) und Google Play (Android) verwaltet. Auf dem iPhone: Einstellungen → Ihr Name → Abonnements → Brainura → Abo kündigen. Auf Android: Google Play → Profilsymbol → Zahlungen & Abos → Abos → Brainura → Abo kündigen. Premium bleibt bis zum Ende des bezahlten Zeitraums aktiv.",
    },
    {
      q: "Ich habe Premium gekauft, aber in der App ist es nicht aktiv.",
      a: `Öffnen Sie in Brainura den Premium-Bildschirm und tippen Sie auf „Käufe wiederherstellen“. Hilft das nicht, schließen Sie die App vollständig und öffnen Sie sie erneut. Klappt es immer noch nicht? Schreiben Sie an ${SUPPORT_EMAIL} und hängen Sie den Kaufbeleg an – wir kümmern uns innerhalb von 24 Stunden darum.`,
    },
    {
      q: "Kann ich meinen Fortschritt zwischen iPhone und Android übertragen?",
      a: "Noch nicht. Brainura hat keine Konten, daher bleibt Ihr Fortschritt auf dem Gerät, auf dem Sie ihn erspielt haben. Abos werden über Apple oder Google gekauft, ein Kauf auf einer Plattform wird also nicht automatisch auf die andere übertragen.",
    },
    {
      q: "Was passiert mit meinen Daten, wenn ich die App lösche?",
      a: `Beim Deinstallieren wird alles gelöscht, was auf dem Gerät gespeichert ist. Um den Fortschritt zu löschen, ohne die App zu entfernen, öffnen Sie Einstellungen → „Gefahrenzone“ → „Fortschritt auf diesem Gerät zurücksetzen“. Sollen auch die mit unserem Server synchronisierten Daten gelöscht werden, schreiben Sie an ${SUPPORT_EMAIL} mit dem Betreff „Data Deletion Request“ – wir löschen sie innerhalb von 30 Tagen. Da Brainura keine Konten hat, nennen Sie bitte Ihren Spitznamen in der App, falls Sie einen festgelegt haben: So finden wir Ihre Daten.`,
    },
    {
      q: "Wie bekomme ich mein Geld zurück?",
      a: "Erstattungen für Abos wickeln Apple und Google selbst ab: reportaproblem.apple.com (iOS) oder play.google.com/store/account (Android). In der Regel erstatten sie nicht genutzte Abrechnungszeiträume. Wir selbst können Käufe im App Store und bei Google Play nicht erstatten.",
    },
    {
      q: "Ist Brainura für ältere Menschen oder bei Demenz geeignet?",
      a: "Brainura ist eine App für Training und Wohlbefinden, kein Medizinprodukt. Sie ist nicht dafür gedacht, kognitive Erkrankungen zu erkennen, zu behandeln oder zu heilen. Wenn Sie sich Sorgen um Ihr Gedächtnis oder Denkvermögen machen, wenden Sie sich bitte an eine Ärztin oder einen Arzt.",
    },
  ],
};

// es: 30.11.2026, botones como en la app en español («Restaurar compras», «Zona de peligro»).
const ES: Support = {
  meta: { title: "Ayuda", description: "Ayuda de Brainura: escríbenos por correo o encuentra la respuesta en las preguntas frecuentes." },
  h1: { before: "Estamos aquí para ", accent: "ayudarte" },
  lead: "La mayoría de las respuestas están abajo. Si no encuentras la tuya, escríbenos: respondemos en un día laborable.",
  email: { title: "Ayuda por correo", body: "Escríbenos cuando quieras a la dirección de abajo: leemos todos los mensajes." },
  faqTitle: "Preguntas frecuentes",
  items: [
    {
      q: "¿Cómo cancelo mi suscripción?",
      a: "Las suscripciones se gestionan en el App Store (iOS) y en Google Play (Android). En el iPhone: Ajustes → tu nombre → Suscripciones → Brainura → Cancelar suscripción. En Android: Google Play → icono del perfil → Pagos y suscripciones → Suscripciones → Brainura → Cancelar suscripción. Premium sigue activo hasta el final del periodo pagado.",
    },
    {
      q: "Compré Premium, pero en la app no aparece activo.",
      a: `Abre en Brainura la pantalla de Premium y toca «Restaurar compras». Si no funciona, cierra la app por completo y vuelve a abrirla. ¿Sigue sin funcionar? Escribe a ${SUPPORT_EMAIL} y adjunta el recibo de la compra: lo resolvemos en 24 horas.`,
    },
    {
      q: "¿Puedo pasar mi progreso del iPhone a Android?",
      a: "Todavía no. Brainura no tiene cuentas, así que tu progreso se queda en el dispositivo donde lo conseguiste. Las suscripciones se compran a través de Apple o de Google, por lo que una compra en una plataforma no se traslada sola a la otra.",
    },
    {
      q: "¿Qué pasa con mis datos si borro la app?",
      a: `Al desinstalarla se borra todo lo que estaba guardado en el dispositivo. Para borrar el progreso sin quitar la app, abre Ajustes → «Zona de peligro» → «Reiniciar el progreso en este dispositivo». Si quieres borrar también los datos sincronizados con nuestro servidor, escribe a ${SUPPORT_EMAIL} con el asunto «Data Deletion Request»: los eliminamos en un plazo de 30 días. Como Brainura no tiene cuentas, indica tu apodo en la app si pusiste uno: así encontramos tus datos.`,
    },
    {
      q: "¿Cómo pido un reembolso?",
      a: "Los reembolsos de las suscripciones los gestionan Apple y Google: reportaproblem.apple.com (iOS) o play.google.com/store/account (Android). Por lo general devuelven los periodos de facturación no usados. Nosotros no podemos reembolsar compras del App Store ni de Google Play.",
    },
    {
      q: "¿Brainura sirve para personas mayores o con demencia?",
      a: "Brainura es una app de entrenamiento y bienestar, no un producto sanitario. No está pensada para detectar, tratar ni curar enfermedades cognitivas. Si te preocupa tu memoria o tu forma de pensar, consulta con un médico.",
    },
  ],
};

// pt: 30.11.2026, botões como no app em português («Restaurar compras», «Zona de perigo»).
const PT: Support = {
  meta: { title: "Ajuda", description: "Ajuda do Brainura: escreva para nós por e-mail ou encontre a resposta nas perguntas frequentes." },
  h1: { before: "Estamos aqui para ", accent: "ajudar" },
  lead: "A maioria das respostas está abaixo. Se não encontrar a sua, escreva para nós: respondemos em um dia útil.",
  email: { title: "Ajuda por e-mail", body: "Escreva quando quiser para o endereço abaixo: lemos todas as mensagens." },
  faqTitle: "Perguntas frequentes",
  items: [
    {
      q: "Como cancelo a assinatura?",
      a: "As assinaturas são gerenciadas na App Store (iOS) e no Google Play (Android). No iPhone: Ajustes → seu nome → Assinaturas → Brainura → Cancelar assinatura. No Android: Google Play → ícone do perfil → Pagamentos e assinaturas → Assinaturas → Brainura → Cancelar assinatura. O Premium continua ativo até o fim do período pago.",
    },
    {
      q: "Comprei o Premium, mas ele não aparece ativo no app.",
      a: `Abra a tela do Premium no Brainura e toque em “Restaurar compras”. Se não funcionar, feche o app por completo e abra de novo. Continua sem funcionar? Escreva para ${SUPPORT_EMAIL} e anexe o recibo da compra: resolvemos em 24 horas.`,
    },
    {
      q: "Posso passar meu progresso do iPhone para o Android?",
      a: "Ainda não. O Brainura não tem contas, então seu progresso fica no aparelho em que você o conquistou. As assinaturas são compradas pela Apple ou pelo Google, por isso uma compra numa plataforma não passa sozinha para a outra.",
    },
    {
      q: "O que acontece com meus dados se eu apagar o app?",
      a: `Ao desinstalar, tudo o que estava salvo no aparelho é apagado. Para apagar o progresso sem remover o app, abra Ajustes → “Zona de perigo” → “Redefinir progresso neste dispositivo”. Se quiser apagar também os dados sincronizados com o nosso servidor, escreva para ${SUPPORT_EMAIL} com o assunto “Data Deletion Request”: excluímos tudo em até 30 dias. Como o Brainura não tem contas, informe seu apelido no app, se tiver criado um: assim encontramos seus dados.`,
    },
    {
      q: "Como peço reembolso?",
      a: "Os reembolsos de assinaturas são feitos pela Apple e pelo Google: reportaproblem.apple.com (iOS) ou play.google.com/store/account (Android). Em geral, eles devolvem os períodos de cobrança não usados. Nós não conseguimos reembolsar compras da App Store nem do Google Play.",
    },
    {
      q: "O Brainura serve para idosos ou pessoas com demência?",
      a: "O Brainura é um app de treino e bem-estar, não um dispositivo médico. Ele não foi feito para detectar, tratar ou curar doenças cognitivas. Se você está preocupado com sua memória ou com seu raciocínio, procure um médico.",
    },
  ],
};

// it: 30.11.2026, pulsanti come nell'app italiana («Ripristina acquisti», «Zona pericolosa»).
const IT: Support = {
  meta: { title: "Assistenza", description: "Assistenza Brainura: scrivici un'e-mail o trova la risposta nelle domande frequenti." },
  h1: { before: "Siamo qui per ", accent: "aiutarti" },
  lead: "La maggior parte delle risposte è qui sotto. Se non la trovi, scrivici: rispondiamo entro un giorno lavorativo.",
  email: { title: "Assistenza via e-mail", body: "Scrivici quando vuoi all'indirizzo qui sotto: leggiamo ogni messaggio." },
  faqTitle: "Domande frequenti",
  items: [
    {
      q: "Come annullo l'abbonamento?",
      a: "Gli abbonamenti si gestiscono tramite App Store (iOS) e Google Play (Android). Su iPhone: Impostazioni → il tuo nome → Abbonamenti → Brainura → Annulla abbonamento. Su Android: Google Play → icona del profilo → Pagamenti e abbonamenti → Abbonamenti → Brainura → Annulla abbonamento. Premium resta attivo fino alla fine del periodo pagato.",
    },
    {
      q: "Ho acquistato Premium, ma nell'app non è attivo.",
      a: `In Brainura apri la schermata Premium e tocca «Ripristina acquisti». Se non basta, chiudi completamente l'app e riaprila. Ancora niente? Scrivi a ${SUPPORT_EMAIL} allegando la ricevuta d'acquisto: ce ne occupiamo entro 24 ore.`,
    },
    {
      q: "Posso trasferire i progressi tra iPhone e Android?",
      a: "Non ancora. Brainura non ha account, quindi i progressi restano sul dispositivo su cui li hai ottenuti. Gli abbonamenti si acquistano tramite Apple o Google, quindi un acquisto su una piattaforma non passa automaticamente all'altra.",
    },
    {
      q: "Cosa succede ai miei dati se elimino l'app?",
      a: `Disinstallando l'app si cancella tutto ciò che è salvato sul dispositivo. Per cancellare i progressi senza rimuovere l'app, apri Impostazioni → «Zona pericolosa» → «Reimposta i progressi su questo dispositivo». Se vuoi eliminare anche i dati sincronizzati con il nostro server, scrivi a ${SUPPORT_EMAIL} con oggetto «Data Deletion Request»: li eliminiamo entro 30 giorni. Poiché Brainura non ha account, indica il tuo nickname nell'app, se ne hai impostato uno: così troviamo i tuoi dati.`,
    },
    {
      q: "Come ottengo un rimborso?",
      a: "I rimborsi degli abbonamenti li gestiscono direttamente Apple e Google: reportaproblem.apple.com (iOS) oppure play.google.com/store/account (Android). Di solito rimborsano i periodi di fatturazione non utilizzati. Noi non possiamo rimborsare acquisti fatti su App Store o Google Play.",
    },
    {
      q: "Brainura è adatta agli anziani o in caso di demenza?",
      a: "Brainura è un'app di allenamento e benessere, non un dispositivo medico. Non è pensata per riconoscere, trattare o curare disturbi cognitivi. Se ti preoccupano la tua memoria o le tue capacità di pensiero, rivolgiti a un medico.",
    },
  ],
};

// fr: 02.12.2026, boutons comme dans l'application française.
const FR: Support = {
  meta: { title: "Aide", description: "Aide Brainura : écrivez-nous un e-mail ou trouvez la réponse dans les questions fréquentes." },
  h1: { before: "Nous sommes là pour ", accent: "vous aider" },
  lead: "La plupart des réponses se trouvent ci-dessous. Sinon, écrivez-nous : nous répondons sous un jour ouvré.",
  email: { title: "Assistance par e-mail", body: "Écrivez-nous quand vous voulez à l'adresse ci-dessous : nous lisons chaque message." },
  faqTitle: "Questions fréquentes",
  items: [
    {
      q: "Comment résilier mon abonnement ?",
      a: "Les abonnements se gèrent dans l'App Store (iOS) et Google Play (Android). Sur iPhone : Réglages → votre nom → Abonnements → Brainura → Annuler l'abonnement. Sur Android : Google Play → icône du profil → Paiements et abonnements → Abonnements → Brainura → Résilier l'abonnement. Premium reste actif jusqu'à la fin de la période payée.",
    },
    {
      q: "J'ai acheté Premium, mais il n'est pas actif dans l'application.",
      a: `Dans Brainura, ouvrez l'écran Premium et touchez « Restaurer les achats ». Si cela ne suffit pas, fermez complètement l'application et rouvrez-la. Toujours rien ? Écrivez à ${SUPPORT_EMAIL} en joignant le reçu d'achat : nous traitons la demande sous 24 heures.`,
    },
    {
      q: "Puis-je transférer ma progression entre iPhone et Android ?",
      a: "Pas encore. Brainura n'a pas de comptes, donc la progression reste sur l'appareil où vous l'avez obtenue. Les abonnements s'achètent via Apple ou Google : un achat sur une plateforme ne passe donc pas automatiquement sur l'autre.",
    },
    {
      q: "Que deviennent mes données si je supprime l'application ?",
      a: `Désinstaller l'application efface tout ce qui est enregistré sur l'appareil. Pour effacer votre progression sans supprimer l'application, ouvrez Paramètres → « Zone dangereuse » → « Réinitialiser la progression sur cet appareil ». Pour supprimer aussi les données synchronisées avec notre serveur, écrivez à ${SUPPORT_EMAIL} avec l'objet « Data Deletion Request » : nous les supprimons sous 30 jours. Comme Brainura n'a pas de comptes, indiquez votre pseudo dans l'application si vous en avez choisi un : c'est ainsi que nous retrouvons vos données.`,
    },
    {
      q: "Comment obtenir un remboursement ?",
      a: "Les remboursements d'abonnements sont gérés directement par Apple et Google : reportaproblem.apple.com (iOS) ou play.google.com/store/account (Android). En général, ils remboursent les périodes de facturation non utilisées. Nous ne pouvons pas rembourser nous-mêmes un achat fait sur l'App Store ou Google Play.",
    },
    {
      q: "Brainura convient-elle aux personnes âgées ou en cas de démence ?",
      a: "Brainura est une application d'entraînement et de bien-être, pas un dispositif médical. Elle n'est pas conçue pour détecter, traiter ou soigner des troubles cognitifs. Si votre mémoire ou vos capacités de réflexion vous inquiètent, parlez-en à un médecin.",
    },
  ],
};

// pl: 02.12.2026, przyciski jak w polskiej aplikacji („Przywróć zakupy”, „Strefa zagrożenia”).
const PL: Support = {
  meta: { title: "Pomoc", description: "Pomoc Brainura: napisz do nas e-mail albo znajdź odpowiedź w najczęstszych pytaniach." },
  h1: { before: "Jesteśmy tu, żeby ", accent: "pomóc" },
  lead: "Większość odpowiedzi znajdziesz poniżej. Jeśli nie ma tej, której szukasz, napisz do nas — odpowiadamy w ciągu jednego dnia roboczego.",
  email: { title: "Pomoc przez e-mail", body: "Napisz do nas kiedy chcesz na adres poniżej — czytamy każdą wiadomość." },
  faqTitle: "Najczęstsze pytania",
  items: [
    {
      q: "Jak anulować subskrypcję?",
      a: "Subskrypcjami zarządza się w App Store (iOS) i Google Play (Android). Na iPhonie: Ustawienia → twoje imię → Subskrypcje → Brainura → Anuluj subskrypcję. Na Androidzie: Google Play → ikona profilu → Płatności i subskrypcje → Subskrypcje → Brainura → Anuluj subskrypcję. Premium działa do końca opłaconego okresu.",
    },
    {
      q: "Premium jest opłacone, ale w aplikacji nie działa.",
      a: `W Brainura otwórz ekran Premium i stuknij „Przywróć zakupy”. Jeśli to nie pomoże, całkowicie zamknij aplikację i otwórz ją ponownie. Nadal nic? Napisz na ${SUPPORT_EMAIL} i dołącz potwierdzenie zakupu — zajmiemy się tym w ciągu 24 godzin.`,
    },
    {
      q: "Czy mogę przenieść postępy między iPhone'em a Androidem?",
      a: "Jeszcze nie. Brainura nie ma kont, więc postępy zostają na urządzeniu, na którym powstały. Subskrypcje kupuje się przez Apple albo Google, więc zakup na jednej platformie nie przechodzi automatycznie na drugą.",
    },
    {
      q: "Co się stanie z moimi danymi, jeśli usunę aplikację?",
      a: `Odinstalowanie aplikacji usuwa wszystko, co jest zapisane na urządzeniu. Żeby skasować postępy bez usuwania aplikacji, otwórz Ustawienia → „Strefa zagrożenia” → „Zresetuj postęp na tym urządzeniu”. Jeśli chcesz usunąć także dane zsynchronizowane z naszym serwerem, napisz na ${SUPPORT_EMAIL} z tematem „Data Deletion Request” — usuniemy je w ciągu 30 dni. Brainura nie ma kont, więc podaj swój nick z aplikacji, jeśli jest ustawiony — po nim znajdziemy twoje dane.`,
    },
    {
      q: "Jak dostać zwrot pieniędzy?",
      a: "Zwroty za subskrypcje obsługują bezpośrednio Apple i Google: reportaproblem.apple.com (iOS) albo play.google.com/store/account (Android). Zwykle zwracają niewykorzystane okresy rozliczeniowe. Sami nie możemy zwrócić pieniędzy za zakupy w App Store ani Google Play.",
    },
    {
      q: "Czy Brainura nadaje się dla seniorów albo przy demencji?",
      a: "Brainura to aplikacja treningowa i rozrywkowa, a nie wyrób medyczny. Nie służy do rozpoznawania, leczenia ani łagodzenia zaburzeń poznawczych. Jeśli niepokoi cię twoja pamięć albo myślenie, porozmawiaj z lekarzem.",
    },
  ],
};

// nl: 02.12.2026, knoppen zoals in de Nederlandse app (‘Aankopen herstellen’, ‘Gevarenzone’).
const NL: Support = {
  meta: { title: "Hulp", description: "Hulp bij Brainura: stuur ons een e-mail of vind het antwoord in de veelgestelde vragen." },
  h1: { before: "We helpen je ", accent: "graag" },
  lead: "De meeste antwoorden staan hieronder. Staat het jouwe er niet bij, mail ons dan: we antwoorden binnen één werkdag.",
  email: { title: "Hulp per e-mail", body: "Mail ons wanneer je wilt op het adres hieronder: we lezen elk bericht." },
  faqTitle: "Veelgestelde vragen",
  items: [
    {
      q: "Hoe zeg ik mijn abonnement op?",
      a: "Abonnementen beheer je in de App Store (iOS) en Google Play (Android). Op de iPhone: Instellingen → je naam → Abonnementen → Brainura → Annuleer abonnement. Op Android: Google Play → profielicoon → Betalingen en abonnementen → Abonnementen → Brainura → Abonnement opzeggen. Premium blijft actief tot het einde van de betaalde periode.",
    },
    {
      q: "Ik heb Premium gekocht, maar in de app werkt het niet.",
      a: `Open in Brainura het Premium-scherm en tik op ‘Aankopen herstellen’. Helpt dat niet, sluit de app dan helemaal af en open hem opnieuw. Nog steeds niets? Mail naar ${SUPPORT_EMAIL} met het aankoopbewijs erbij: we regelen het binnen 24 uur.`,
    },
    {
      q: "Kan ik mijn voortgang overzetten tussen iPhone en Android?",
      a: "Nog niet. Brainura heeft geen accounts, dus je voortgang blijft op het apparaat waarop je hem hebt opgebouwd. Abonnementen koop je via Apple of Google, dus een aankoop op het ene platform gaat niet automatisch mee naar het andere.",
    },
    {
      q: "Wat gebeurt er met mijn gegevens als ik de app verwijder?",
      a: `Als je de app verwijdert, wordt alles gewist wat op het apparaat staat. Wil je je voortgang wissen zonder de app te verwijderen, open dan Instellingen → ‘Gevarenzone’ → ‘Voortgang op dit apparaat resetten’. Wil je ook de gegevens verwijderen die met onze server zijn gesynchroniseerd, mail dan naar ${SUPPORT_EMAIL} met als onderwerp ‘Data Deletion Request’: we verwijderen ze binnen 30 dagen. Omdat Brainura geen accounts heeft, vermeld je je bijnaam uit de app, als je er een hebt ingesteld: zo vinden we je gegevens.`,
    },
    {
      q: "Hoe krijg ik mijn geld terug?",
      a: "Terugbetalingen van abonnementen regelen Apple en Google zelf: reportaproblem.apple.com (iOS) of play.google.com/store/account (Android). Meestal betalen ze ongebruikte factuurperiodes terug. Wij kunnen aankopen via de App Store of Google Play niet zelf terugbetalen.",
    },
    {
      q: "Is Brainura geschikt voor ouderen of bij dementie?",
      a: "Brainura is een app voor training en ontspanning, geen medisch hulpmiddel. De app is niet bedoeld om cognitieve stoornissen op te sporen, te behandelen of te genezen. Maak je je zorgen over je geheugen of denkvermogen, bespreek het dan met je huisarts.",
    },
  ],
};

const JA: Support = {
  meta: { title: "サポート", description: "Brainura のサポート。メールでのお問い合わせと、よくある質問への回答。サブスクリプションの解約、購入の復元、返金、データの削除について。" },
  h1: { before: "お困りのことは", accent: "お気軽に" },
  lead: "ほとんどの答えは下にあります。見つからない場合はメールでご連絡ください。1営業日以内にお返事します。",
  email: { title: "メールでのお問い合わせ", body: "下のアドレスにいつでもメールをお送りください。すべてのメッセージに目を通しています。" },
  faqTitle: "よくある質問",
  items: [
    {
      q: "サブスクリプションを解約するには？",
      a: "サブスクリプションは App Store（iOS）と Google Play（Android）で管理します。iPhone では「設定」→ 自分の名前 →「サブスクリプション」→ Brainura →「サブスクリプションをキャンセルする」。Android では Google Play → プロフィールアイコン →「お支払いと定期購入」→「定期購入」→ Brainura →「定期購入を解約」。プレミアムは支払い済みの期間が終わるまで使えます。",
    },
    {
      q: "プレミアムを購入したのに、アプリで有効になりません。",
      a: `Brainura のプレミアム画面を開き、「購入を復元」をタップしてください。それでも直らない場合は、アプリを完全に終了してから開き直してください。まだ解決しなければ、購入の明細を添えて ${SUPPORT_EMAIL} までご連絡ください。24時間以内に対応します。`,
    },
    {
      q: "iPhone と Android の間で進捗を移せますか？",
      a: "まだできません。Brainura にはアカウントがないため、進捗は記録した端末に残ります。サブスクリプションは Apple または Google を通じて購入するので、一方で購入しても、もう一方には自動では引き継がれません。",
    },
    {
      q: "アプリを削除すると、データはどうなりますか？",
      a: `アプリを削除すると、端末に保存されたデータはすべて消えます。アプリを削除せずに進捗を消したい場合は、「設定」→「危険な操作」→「この端末の進捗をリセット」を開いてください。サーバーと同期されたデータも削除したい場合は、件名を「Data Deletion Request」として ${SUPPORT_EMAIL} にメールをお送りください。30日以内に削除します。Brainura にはアカウントがないので、アプリでニックネームを設定している場合はそれも書き添えてください。データを探す手がかりになります。`,
    },
    {
      q: "返金を受けるには？",
      a: "サブスクリプションの返金は Apple と Google が直接扱います。reportaproblem.apple.com（iOS）または play.google.com/store/account（Android）から申請してください。多くの場合、使っていない請求期間分が返金されます。App Store や Google Play での購入を私たちが直接返金することはできません。",
    },
    {
      q: "Brainura は高齢の方や認知症の方に向いていますか？",
      a: "Brainura はトレーニングと気分転換のためのアプリで、医療機器ではありません。認知機能の障害を見つけたり、治療したりするためのものではありません。記憶力や考える力に不安がある場合は、かかりつけの医師にご相談ください。",
    },
  ],
};

const TR: Support = {
  meta: { title: "Destek", description: "Brainura desteği: bize e-posta gönder ya da cevabı sık sorulan sorularda bul. Abonelik iptali, satın alımları geri yükleme, iade ve veri silme." },
  h1: { before: "Yardım etmekten ", accent: "mutluluk duyarız" },
  lead: "Cevapların çoğu aşağıda. Seninkini bulamazsan bize e-posta gönder: bir iş günü içinde yanıtlarız.",
  email: { title: "E-postayla destek", body: "Aşağıdaki adrese istediğin zaman yaz: her mesajı okuyoruz." },
  faqTitle: "Sık sorulan sorular",
  items: [
    {
      q: "Aboneliğimi nasıl iptal ederim?",
      a: "Abonelikler App Store (iOS) ve Google Play (Android) üzerinden yönetilir. iPhone'da: Ayarlar → adın → Abonelikler → Brainura → Aboneliği İptal Et. Android'de: Google Play → profil simgesi → Ödemeler ve abonelikler → Abonelikler → Brainura → Aboneliği iptal et. Premium, ödenmiş dönemin sonuna kadar etkin kalır.",
    },
    {
      q: "Premium satın aldım ama uygulamada çalışmıyor.",
      a: `Brainura'da Premium ekranını aç ve “Satın Alımları Geri Yükle”ye dokun. İşe yaramazsa uygulamayı tamamen kapatıp yeniden aç. Hâlâ olmuyorsa satın alma makbuzuyla birlikte ${SUPPORT_EMAIL} adresine yaz: 24 saat içinde çözeriz.`,
    },
    {
      q: "İlerlememi iPhone ile Android arasında taşıyabilir miyim?",
      a: "Henüz değil. Brainura'da hesap olmadığı için ilerlemen, kazandığın cihazda kalır. Abonelikler Apple ya da Google üzerinden satın alındığından, bir platformdaki satın alma diğerine otomatik olarak geçmez.",
    },
    {
      q: "Uygulamayı silersem verilerime ne olur?",
      a: `Uygulamayı silmek, cihazda kayıtlı her şeyi siler. Uygulamayı silmeden ilerlemeni sıfırlamak istersen Ayarlar → “Tehlikeli Bölge” → “İlerlemeyi Sıfırla”yı aç. Sunucumuzla senkronize edilen verileri de silmek istersen ${SUPPORT_EMAIL} adresine “Data Deletion Request” konusuyla yaz: 30 gün içinde sileriz. Brainura'da hesap olmadığı için, uygulamada bir takma ad belirlediysen onu da yaz: verilerini bulmamıza yardımcı olur.`,
    },
    {
      q: "Paramı nasıl geri alırım?",
      a: "Abonelik iadelerini Apple ve Google kendisi yönetir: reportaproblem.apple.com (iOS) ya da play.google.com/store/account (Android). Genellikle kullanılmayan fatura dönemleri iade edilir. App Store veya Google Play üzerinden yapılan satın alımları biz doğrudan iade edemeyiz.",
    },
    {
      q: "Brainura yaşlılar ya da demans için uygun mu?",
      a: "Brainura bir antrenman ve eğlence uygulamasıdır, tıbbi cihaz değildir. Bilişsel bozuklukları tespit etmek, tedavi etmek ya da iyileştirmek için tasarlanmamıştır. Hafızan ya da düşünme becerilerin konusunda endişelerin varsa bir doktora danış.",
    },
  ],
};

const CS: Support = {
  meta: { title: "Podpora", description: "Podpora Brainura: napište nám e-mail nebo najděte odpověď v častých dotazech. Zrušení předplatného, obnovení nákupů, vrácení peněz a smazání dat." },
  h1: { before: "Rádi vám ", accent: "pomůžeme" },
  lead: "Většina odpovědí je níže. Pokud tu svou nenajdete, napište nám e-mail: odpovíme do jednoho pracovního dne.",
  email: { title: "Podpora e-mailem", body: "Napište nám kdykoli na adresu níže: čteme každou zprávu." },
  faqTitle: "Časté dotazy",
  items: [
    {
      q: "Jak zruším předplatné?",
      a: "Předplatné se spravuje v App Storu (iOS) a na Google Play (Android). Na iPhonu: Nastavení → vaše jméno → Předplatná → Brainura → Zrušit předplatné. Na Androidu: Google Play → ikona profilu → Platby a předplatná → Předplatná → Brainura → Zrušit předplatné. Premium zůstane aktivní do konce zaplaceného období.",
    },
    {
      q: "Premium mám zaplacené, ale v aplikaci nefunguje.",
      a: `Otevřete v Brainuře obrazovku Premium a klepněte na „Obnovit nákupy“. Pokud to nepomůže, aplikaci úplně zavřete a znovu otevřete. Stále nic? Napište na ${SUPPORT_EMAIL} a přiložte doklad o nákupu: vyřešíme to do 24 hodin.`,
    },
    {
      q: "Mohu přenést pokrok mezi iPhonem a Androidem?",
      a: "Zatím ne. Brainura nemá účty, takže pokrok zůstává v zařízení, na kterém vznikl. Předplatné se kupuje přes Apple nebo Google, takže nákup na jedné platformě se na druhou automaticky nepřenese.",
    },
    {
      q: "Co se stane s mými daty, když aplikaci smažu?",
      a: `Smazáním aplikace se smaže vše, co je uloženo v zařízení. Chcete-li vymazat pokrok bez smazání aplikace, otevřete Nastavení → „Nebezpečná zóna“ → „Resetovat pokrok“. Chcete-li smazat i data synchronizovaná s naším serverem, napište na ${SUPPORT_EMAIL} s předmětem „Data Deletion Request“: smažeme je do 30 dnů. Protože Brainura nemá účty, uveďte prosím přezdívku z aplikace, pokud ji máte nastavenou: pomůže nám vaše data najít.`,
    },
    {
      q: "Jak dostanu peníze zpět?",
      a: "Vrácení peněz za předplatné vyřizují přímo Apple a Google: reportaproblem.apple.com (iOS) nebo play.google.com/store/account (Android). Obvykle vracejí nevyužitá zúčtovací období. Nákupy přes App Store nebo Google Play sami vrátit nemůžeme.",
    },
    {
      q: "Je Brainura vhodná pro seniory nebo při demenci?",
      a: "Brainura je aplikace pro trénink a zábavu, ne zdravotnický prostředek. Není určena k odhalování, léčbě ani vyléčení kognitivních poruch. Pokud vás trápí paměť nebo myšlení, poraďte se se svým praktickým lékařem.",
    },
  ],
};

const SV: Support = {
  meta: { title: "Hjälp", description: "Hjälp med Brainura: mejla oss eller hitta svaret bland vanliga frågor. Avsluta prenumeration, återställa köp, återbetalning och radering av data." },
  h1: { before: "Vi hjälper ", accent: "gärna till" },
  lead: "De flesta svaren finns nedan. Hittar du inte ditt, mejla oss: vi svarar inom en arbetsdag.",
  email: { title: "Hjälp via mejl", body: "Skriv till adressen nedan när du vill: vi läser varje meddelande." },
  faqTitle: "Vanliga frågor",
  items: [
    {
      q: "Hur avslutar jag min prenumeration?",
      a: "Prenumerationer hanteras i App Store (iOS) och Google Play (Android). På iPhone: Inställningar → ditt namn → Prenumerationer → Brainura → Avsluta prenumeration. På Android: Google Play → profilikonen → Betalningar och prenumerationer → Prenumerationer → Brainura → Avsluta prenumeration. Premium fungerar till slutet av den betalda perioden.",
    },
    {
      q: "Jag har köpt Premium, men det fungerar inte i appen.",
      a: `Öppna Premium-skärmen i Brainura och tryck på ”Återställ köp”. Hjälper det inte, stäng appen helt och öppna den igen. Fortfarande inget? Mejla ${SUPPORT_EMAIL} och bifoga kvittot: vi löser det inom 24 timmar.`,
    },
    {
      q: "Kan jag flytta mina framsteg mellan iPhone och Android?",
      a: "Inte än. Brainura har inga konton, så framstegen stannar på enheten där du gjorde dem. Prenumerationer köps via Apple eller Google, så ett köp på en plattform följer inte automatiskt med till den andra.",
    },
    {
      q: "Vad händer med mina data om jag tar bort appen?",
      a: `Tar du bort appen raderas allt som finns sparat på enheten. Vill du nollställa framstegen utan att ta bort appen, öppna Inställningar → ”Riskzon” → ”Återställ framsteg”. Vill du också radera data som synkats med vår server, mejla ${SUPPORT_EMAIL} med ämnet ”Data Deletion Request”: vi raderar dem inom 30 dagar. Eftersom Brainura inte har konton, skriv gärna ditt smeknamn i appen om du har valt ett: då hittar vi dina data.`,
    },
    {
      q: "Hur får jag pengarna tillbaka?",
      a: "Återbetalningar av prenumerationer sköts av Apple och Google: reportaproblem.apple.com (iOS) eller play.google.com/store/account (Android). Oftast betalas oanvända faktureringsperioder tillbaka. Köp via App Store eller Google Play kan vi inte återbetala själva.",
    },
    {
      q: "Passar Brainura för äldre eller vid demens?",
      a: "Brainura är en app för träning och avkoppling, inte en medicinteknisk produkt. Den är inte avsedd att upptäcka, behandla eller bota kognitiva störningar. Är du orolig för ditt minne eller tänkande, prata med din vårdcentral.",
    },
  ],
};

const RO: Support = {
  meta: { title: "Ajutor", description: "Ajutor pentru Brainura: scrieți-ne un e-mail sau găsiți răspunsul la întrebările frecvente. Anularea abonamentului, restabilirea achizițiilor, rambursări." },
  h1: { before: "Vă ajutăm ", accent: "cu plăcere" },
  lead: "Majoritatea răspunsurilor sunt mai jos. Dacă nu îl găsiți pe al dumneavoastră, scrieți-ne un e-mail: răspundem într-o zi lucrătoare.",
  email: { title: "Ajutor prin e-mail", body: "Scrieți-ne oricând la adresa de mai jos: citim fiecare mesaj." },
  faqTitle: "Întrebări frecvente",
  items: [
    {
      q: "Cum îmi anulez abonamentul?",
      a: "Abonamentele se gestionează în App Store (iOS) și Google Play (Android). Pe iPhone: Configurări → numele dumneavoastră → Abonamente → Brainura → Anulați abonamentul. Pe Android: Google Play → pictograma profilului → Plăți și abonamente → Abonamente → Brainura → Anulați abonamentul. Premium rămâne activ până la sfârșitul perioadei plătite.",
    },
    {
      q: "Am cumpărat Premium, dar nu funcționează în aplicație.",
      a: `Deschideți ecranul Premium din Brainura și atingeți „Restabiliți achizițiile”. Dacă nu ajută, închideți complet aplicația și deschideți-o din nou. Tot nimic? Scrieți la ${SUPPORT_EMAIL} și atașați chitanța: rezolvăm în 24 de ore.`,
    },
    {
      q: "Pot muta progresul între iPhone și Android?",
      a: "Încă nu. Brainura nu are conturi, așa că progresul rămâne pe dispozitivul pe care l-ați făcut. Abonamentele se cumpără prin Apple sau Google, deci o achiziție pe o platformă nu se transferă automat pe cealaltă.",
    },
    {
      q: "Ce se întâmplă cu datele mele dacă șterg aplicația?",
      a: `Ștergerea aplicației șterge tot ce este salvat pe dispozitiv. Dacă vreți să ștergeți progresul fără să ștergeți aplicația, deschideți Setări → „Zonă periculoasă” → „Resetați progresul”. Dacă vreți să ștergeți și datele sincronizate cu serverul nostru, scrieți la ${SUPPORT_EMAIL} cu subiectul „Data Deletion Request”: le ștergem în 30 de zile. Pentru că Brainura nu are conturi, menționați porecla din aplicație, dacă ați setat una: ne ajută să vă găsim datele.`,
    },
    {
      q: "Cum îmi primesc banii înapoi?",
      a: "Rambursările pentru abonamente sunt gestionate direct de Apple și Google: reportaproblem.apple.com (iOS) sau play.google.com/store/account (Android). De obicei se rambursează perioadele de facturare nefolosite. Nu putem rambursa noi direct achizițiile din App Store sau Google Play.",
    },
    {
      q: "Este Brainura potrivită pentru vârstnici sau în caz de demență?",
      a: "Brainura este o aplicație de antrenament și relaxare, nu un dispozitiv medical. Nu este destinată depistării, tratării sau vindecării tulburărilor cognitive. Dacă vă îngrijorează memoria sau gândirea, discutați cu medicul de familie.",
    },
  ],
};

const HU: Support = {
  meta: { title: "Segítség", description: "Segítség a Brainurához: írjon nekünk e-mailt, vagy keresse a választ a gyakori kérdések között. Előfizetés lemondása, vásárlások visszaállítása, visszatérítés." },
  h1: { before: "Szívesen ", accent: "segítünk" },
  lead: "A legtöbb választ lent találja. Ha a sajátját nem, írjon nekünk e-mailt: egy munkanapon belül válaszolunk.",
  email: { title: "Segítség e-mailben", body: "Írjon nekünk bármikor az alábbi címre: minden levelet elolvasunk." },
  faqTitle: "Gyakori kérdések",
  items: [
    {
      q: "Hogyan mondhatom le az előfizetést?",
      a: "Az előfizetéseket az App Store (iOS) és a Google Play (Android) kezeli. iPhone-on: Beállítások → az Ön neve → Előfizetések → Brainura → Előfizetés lemondása. Androidon: Google Play → profilikon → Fizetések és előfizetések → Előfizetések → Brainura → Előfizetés lemondása. A Prémium a kifizetett időszak végéig aktív marad.",
    },
    {
      q: "Megvettem a Prémiumot, de nem működik az alkalmazásban.",
      a: `Nyissa meg a Brainura Prémium képernyőjét, és koppintson a „Vásárlások visszaállítása” gombra. Ha nem segít, zárja be teljesen az alkalmazást, és nyissa meg újra. Még mindig nem működik? Írjon a ${SUPPORT_EMAIL} címre, és csatolja a nyugtát: 24 órán belül megoldjuk.`,
    },
    {
      q: "Átvihetem a haladásomat iPhone és Android között?",
      a: "Egyelőre nem. A Brainurában nincsenek fiókok, ezért a haladás azon az eszközön marad, ahol elérte. Az előfizetést az Apple vagy a Google kezeli, így az egyik platformon vásárolt előfizetés nem kerül át automatikusan a másikra.",
    },
    {
      q: "Mi lesz az adataimmal, ha törlöm az alkalmazást?",
      a: `Az alkalmazás törlésével minden törlődik, ami az eszközön van. Ha a haladást az alkalmazás törlése nélkül szeretné törölni, nyissa meg a Beállítások → „Veszélyzóna” → „Haladás visszaállítása” pontot. Ha a szerverünkkel szinkronizált adatokat is törölni szeretné, írjon a ${SUPPORT_EMAIL} címre „Data Deletion Request” tárggyal: 30 napon belül töröljük őket. Mivel a Brainurában nincsenek fiókok, adja meg az alkalmazásban használt becenevét, ha beállított ilyet: így megtaláljuk az adatait.`,
    },
    {
      q: "Hogyan kaphatom vissza a pénzemet?",
      a: "Az előfizetések visszatérítését közvetlenül az Apple és a Google intézi: reportaproblem.apple.com (iOS) vagy play.google.com/store/account (Android). Általában a fel nem használt számlázási időszakok térülnek vissza. Az App Store-ban vagy a Google Playen történt vásárlást mi magunk nem tudjuk visszatéríteni.",
    },
    {
      q: "Alkalmas a Brainura időseknek vagy demencia esetén?",
      a: "A Brainura edző- és kikapcsolódó alkalmazás, nem orvostechnikai eszköz. Nem kognitív zavarok felismerésére, kezelésére vagy gyógyítására készült. Ha a memóriája vagy a gondolkodása miatt aggódik, beszéljen a háziorvosával.",
    },
  ],
};

const EL: Support = {
  meta: { title: "Βοήθεια", description: "Βοήθεια για το Brainura: γράψτε μας με email ή βρείτε την απάντηση στις συχνές ερωτήσεις. Ακύρωση συνδρομής, επαναφορά αγορών, επιστροφή χρημάτων." },
  h1: { before: "Είμαστε εδώ για να ", accent: "βοηθήσουμε" },
  lead: "Τις περισσότερες απαντήσεις θα τις βρείτε παρακάτω. Αν δεν βρείτε τη δική σας, γράψτε μας με email: απαντάμε μέσα σε μία εργάσιμη ημέρα.",
  email: { title: "Βοήθεια με email", body: "Γράψτε μας οποιαδήποτε στιγμή στη διεύθυνση παρακάτω: διαβάζουμε κάθε μήνυμα." },
  faqTitle: "Συχνές ερωτήσεις",
  items: [
    {
      q: "Πώς ακυρώνω τη συνδρομή;",
      a: "Τις συνδρομές τις διαχειρίζονται το App Store (iOS) και το Google Play (Android). Στο iPhone: Ρυθμίσεις → το όνομά σας → Συνδρομές → Brainura → Ακύρωση συνδρομής. Στο Android: Google Play → εικονίδιο προφίλ → Πληρωμές και συνδρομές → Συνδρομές → Brainura → Ακύρωση συνδρομής. Το Premium μένει ενεργό μέχρι το τέλος της περιόδου που έχει πληρωθεί.",
    },
    {
      q: "Αγόρασα το Premium, αλλά δεν λειτουργεί στην εφαρμογή.",
      a: `Ανοίξτε την οθόνη Premium στο Brainura και πατήστε «Επαναφορά αγορών». Αν δεν βοηθήσει, κλείστε εντελώς την εφαρμογή και ανοίξτε την ξανά. Ακόμη δεν λειτουργεί; Γράψτε στο ${SUPPORT_EMAIL} και επισυνάψτε την απόδειξη: θα το λύσουμε μέσα σε 24 ώρες.`,
    },
    {
      q: "Μπορώ να μεταφέρω την πρόοδό μου μεταξύ iPhone και Android;",
      a: "Προς το παρόν όχι. Στο Brainura δεν υπάρχουν λογαριασμοί, οπότε η πρόοδος μένει στη συσκευή όπου την κάνατε. Τη συνδρομή τη διαχειρίζεται η Apple ή η Google, έτσι μια συνδρομή που αγοράστηκε σε μία πλατφόρμα δεν μεταφέρεται αυτόματα στην άλλη.",
    },
    {
      q: "Τι γίνεται με τα δεδομένα μου αν διαγράψω την εφαρμογή;",
      a: `Με τη διαγραφή της εφαρμογής σβήνονται όλα όσα υπάρχουν στη συσκευή. Για να μηδενίσετε την πρόοδο χωρίς να διαγράψετε την εφαρμογή, ανοίξτε Ρυθμίσεις → «Επικίνδυνη ζώνη» → «Επαναφορά προόδου». Για να διαγραφούν και τα δεδομένα που συγχρονίστηκαν με τον διακομιστή μας, γράψτε στο ${SUPPORT_EMAIL} με θέμα «Data Deletion Request»: θα τα διαγράψουμε μέσα σε 30 ημέρες. Επειδή στο Brainura δεν υπάρχουν λογαριασμοί, αναφέρετε το ψευδώνυμο που χρησιμοποιείτε στην εφαρμογή, αν έχετε ορίσει: έτσι θα βρούμε τα δεδομένα σας.`,
    },
    {
      q: "Πώς παίρνω πίσω τα χρήματά μου;",
      a: "Τις επιστροφές χρημάτων για συνδρομές τις χειρίζονται απευθείας η Apple και η Google: reportaproblem.apple.com (iOS) ή play.google.com/store/account (Android). Συνήθως επιστρέφονται οι περίοδοι χρέωσης που δεν χρησιμοποιήθηκαν. Μια αγορά στο App Store ή στο Google Play δεν μπορούμε να την επιστρέψουμε εμείς.",
    },
    {
      q: "Είναι το Brainura κατάλληλο για ηλικιωμένους ή σε περίπτωση άνοιας;",
      a: "Το Brainura είναι εφαρμογή εξάσκησης και χαλάρωσης, όχι ιατροτεχνολογικό προϊόν. Δεν έχει σχεδιαστεί για να εντοπίζει, να θεραπεύει ή να γιατρεύει γνωστικές διαταραχές. Αν σας ανησυχεί η μνήμη ή η σκέψη σας, μιλήστε με τον γιατρό σας.",
    },
  ],
};

const ID: Support = {
  meta: { title: "Bantuan", description: "Bantuan Brainura: kirim email kepada kami atau temukan jawaban di pertanyaan umum. Membatalkan langganan, memulihkan pembelian, pengembalian dana." },
  h1: { before: "Kami siap ", accent: "membantu" },
  lead: "Sebagian besar jawaban ada di bawah. Jika jawaban Anda tidak ada, kirim email kepada kami: kami membalas dalam satu hari kerja.",
  email: { title: "Bantuan lewat email", body: "Kirim email kapan saja ke alamat di bawah ini: kami membaca setiap pesan." },
  faqTitle: "Pertanyaan umum",
  items: [
    {
      q: "Bagaimana cara membatalkan langganan?",
      a: "Langganan dikelola oleh App Store (iOS) dan Google Play (Android). Di iPhone: Pengaturan → nama Anda → Langganan → Brainura → Batalkan Langganan. Di Android: Google Play → ikon profil → Pembayaran & langganan → Langganan → Brainura → Batalkan langganan. Premium tetap aktif sampai akhir periode yang sudah dibayar.",
    },
    {
      q: "Saya sudah membeli Premium, tetapi tidak aktif di aplikasi.",
      a: `Buka layar Premium di Brainura dan ketuk «Pulihkan Pembelian». Jika tidak berhasil, tutup aplikasi sepenuhnya lalu buka lagi. Masih belum aktif? Kirim email ke ${SUPPORT_EMAIL} dan lampirkan bukti pembelian: kami akan menyelesaikannya dalam 24 jam.`,
    },
    {
      q: "Bisakah progres dipindahkan antara iPhone dan Android?",
      a: "Untuk saat ini belum. Brainura tidak memakai akun, jadi progres tersimpan di perangkat tempat Anda bermain. Langganan dikelola oleh Apple atau Google, sehingga langganan yang dibeli di satu platform tidak otomatis berpindah ke platform lain.",
    },
    {
      q: "Apa yang terjadi pada data saya jika aplikasi dihapus?",
      a: `Menghapus aplikasi akan menghapus semua yang tersimpan di perangkat. Untuk mengatur ulang progres tanpa menghapus aplikasi, buka Pengaturan → «Zona Berbahaya» → «Atur Ulang Progres di Perangkat Ini». Jika data yang tersinkron ke server kami juga ingin dihapus, kirim email ke ${SUPPORT_EMAIL} dengan subjek «Data Deletion Request»: kami akan menghapusnya dalam 30 hari. Brainura tidak memakai akun, jadi sebutkan nama panggilan Anda di aplikasi, jika pernah diatur: dengan begitu kami bisa menemukan data Anda.`,
    },
    {
      q: "Bagaimana cara mendapatkan pengembalian dana?",
      a: "Pengembalian dana langganan ditangani langsung oleh Apple dan Google: reportaproblem.apple.com (iOS) atau play.google.com/store/account (Android). Biasanya yang dikembalikan adalah periode tagihan yang belum terpakai. Pembelian di App Store atau Google Play tidak bisa kami kembalikan sendiri.",
    },
    {
      q: "Apakah Brainura cocok untuk lansia atau penderita demensia?",
      a: "Brainura adalah aplikasi latihan dan hiburan, bukan alat kesehatan. Aplikasi ini tidak dirancang untuk mendeteksi, mengobati, atau menyembuhkan gangguan kognitif. Jika Anda khawatir tentang daya ingat atau cara berpikir Anda, bicarakan dengan dokter.",
    },
  ],
};

const VI: Support = {
  meta: { title: "Hỗ trợ", description: "Hỗ trợ Brainura: gửi email cho chúng tôi hoặc tìm câu trả lời trong phần câu hỏi thường gặp. Hủy gói đăng ký, khôi phục giao dịch, hoàn tiền." },
  h1: { before: "Chúng tôi luôn sẵn sàng ", accent: "giúp bạn" },
  lead: "Phần lớn câu trả lời nằm ở bên dưới. Nếu không thấy câu trả lời bạn cần, hãy gửi email cho chúng tôi: chúng tôi trả lời trong vòng một ngày làm việc.",
  email: { title: "Hỗ trợ qua email", body: "Gửi email bất cứ lúc nào đến địa chỉ dưới đây: chúng tôi đọc mọi tin nhắn." },
  faqTitle: "Câu hỏi thường gặp",
  items: [
    {
      q: "Làm sao để hủy gói đăng ký?",
      a: "Gói đăng ký do App Store (iOS) và Google Play (Android) quản lý. Trên iPhone: Cài đặt → tên của bạn → Đăng ký → Brainura → Hủy đăng ký. Trên Android: Google Play → biểu tượng hồ sơ → Thanh toán và gói thuê bao → Gói thuê bao → Brainura → Hủy gói thuê bao. Premium vẫn dùng được đến hết kỳ đã thanh toán.",
    },
    {
      q: "Tôi đã mua Premium nhưng trong ứng dụng không thấy kích hoạt.",
      a: `Mở màn hình Premium trong Brainura và chạm “Khôi phục giao dịch”. Nếu không được, hãy đóng hẳn ứng dụng rồi mở lại. Vẫn chưa được? Gửi email đến ${SUPPORT_EMAIL} kèm biên lai mua hàng: chúng tôi sẽ xử lý trong vòng 24 giờ.`,
    },
    {
      q: "Có thể chuyển tiến độ giữa iPhone và Android không?",
      a: "Hiện tại thì chưa. Brainura không dùng tài khoản, nên tiến độ được lưu trên thiết bị bạn chơi. Gói đăng ký do Apple hoặc Google quản lý, vì vậy gói mua trên một nền tảng không tự động chuyển sang nền tảng kia.",
    },
    {
      q: "Dữ liệu của tôi sẽ ra sao nếu xóa ứng dụng?",
      a: `Xóa ứng dụng sẽ xóa mọi thứ được lưu trên thiết bị. Để đặt lại tiến độ mà không xóa ứng dụng, vào Cài đặt → “Vùng nguy hiểm” → “Đặt lại tiến độ trên thiết bị này”. Nếu bạn cũng muốn xóa dữ liệu đã đồng bộ lên máy chủ của chúng tôi, hãy gửi email đến ${SUPPORT_EMAIL} với tiêu đề “Data Deletion Request”: chúng tôi sẽ xóa trong vòng 30 ngày. Brainura không dùng tài khoản, nên hãy ghi biệt danh của bạn trong ứng dụng, nếu đã đặt: nhờ đó chúng tôi tìm được dữ liệu của bạn.`,
    },
    {
      q: "Làm sao để được hoàn tiền?",
      a: "Việc hoàn tiền gói đăng ký do Apple và Google trực tiếp xử lý: reportaproblem.apple.com (iOS) hoặc play.google.com/store/account (Android). Thường thì phần được hoàn là kỳ thanh toán chưa dùng. Chúng tôi không tự hoàn tiền được cho giao dịch trên App Store hay Google Play.",
    },
    {
      q: "Brainura có phù hợp với người cao tuổi hay người bị sa sút trí tuệ không?",
      a: "Brainura là ứng dụng luyện tập và giải trí, không phải thiết bị y tế. Ứng dụng không được thiết kế để phát hiện, điều trị hay chữa khỏi các rối loạn nhận thức. Nếu bạn lo lắng về trí nhớ hay khả năng suy nghĩ của mình, hãy nói chuyện với bác sĩ.",
    },
  ],
};

const DA: Support = {
  meta: { title: "Hjælp", description: "Hjælp til Brainura: skriv til os eller find svaret blandt de ofte stillede spørgsmål. Opsig abonnement, gendan køb, refusion og sletning af data." },
  h1: { before: "Vi hjælper ", accent: "gerne" },
  lead: "De fleste svar finder du nedenfor. Finder du ikke dit, så skriv til os: vi svarer inden for en arbejdsdag.",
  email: { title: "Hjælp på mail", body: "Skriv til adressen nedenfor, når det passer dig: vi læser hver eneste besked." },
  faqTitle: "Ofte stillede spørgsmål",
  items: [
    {
      q: "Hvordan opsiger jeg mit abonnement?",
      a: "Abonnementer administreres i App Store (iOS) og Google Play (Android). På iPhone: Indstillinger → dit navn → Abonnementer → Brainura → Annuller abonnement. På Android: Google Play → profilikonet → Betalinger og abonnementer → Abonnementer → Brainura → Opsig abonnement. Premium virker til udgangen af den betalte periode.",
    },
    {
      q: "Jeg har købt Premium, men det virker ikke i appen.",
      a: `Åbn Premium-skærmen i Brainura, og tryk på ”Gendan køb”. Hjælper det ikke, så luk appen helt, og åbn den igen. Stadig intet? Skriv til ${SUPPORT_EMAIL}, og vedhæft kvitteringen: vi løser det inden for 24 timer.`,
    },
    {
      q: "Kan jeg flytte mine fremskridt mellem iPhone og Android?",
      a: "Ikke endnu. Brainura har ingen konti, så fremskridtene bliver på den enhed, hvor du har spillet. Abonnementer købes gennem Apple eller Google, så et køb på den ene platform følger ikke automatisk med til den anden.",
    },
    {
      q: "Hvad sker der med mine data, hvis jeg sletter appen?",
      a: `Sletter du appen, forsvinder alt, hvad der er gemt på enheden. Vil du nulstille fremskridtene uden at slette appen, så åbn Indstillinger → ”Farezone” → ”Nulstil fremskridt”. Vil du også have slettet data, der er synkroniseret med vores server, så skriv til ${SUPPORT_EMAIL} med emnet ”Data Deletion Request”: vi sletter dem inden for 30 dage. Da Brainura ikke har konti, så skriv gerne dit kaldenavn i appen, hvis du har valgt et: så kan vi finde dine data.`,
    },
    {
      q: "Hvordan får jeg pengene tilbage?",
      a: "Refusion af abonnementer håndteres af Apple og Google: reportaproblem.apple.com (iOS) eller play.google.com/store/account (Android). Som regel refunderes ubrugte betalingsperioder. Køb i App Store eller Google Play kan vi ikke selv refundere.",
    },
    {
      q: "Er Brainura egnet til ældre eller ved demens?",
      a: "Brainura er en app til træning og afslapning, ikke medicinsk udstyr. Den er ikke beregnet til at opdage, behandle eller helbrede kognitive lidelser. Er du bekymret for din hukommelse eller tænkning, så tal med din læge.",
    },
  ],
};

const NB: Support = {
  meta: { title: "Hjelp", description: "Hjelp med Brainura: skriv til oss eller finn svaret blant de vanlige spørsmålene. Si opp abonnement, gjenopprett kjøp, refusjon og sletting av data." },
  h1: { before: "Vi hjelper ", accent: "gjerne" },
  lead: "De fleste svarene finner du nedenfor. Finner du ikke ditt, så skriv til oss: vi svarer innen én arbeidsdag.",
  email: { title: "Hjelp på e-post", body: "Skriv til adressen nedenfor når det passer deg: vi leser hver eneste melding." },
  faqTitle: "Ofte stilte spørsmål",
  items: [
    {
      q: "Hvordan sier jeg opp abonnementet?",
      a: "Abonnementer administreres i App Store (iOS) og Google Play (Android). På iPhone: Innstillinger → navnet ditt → Abonnementer → Brainura → Avslutt abonnement. På Android: Google Play → profilikonet → Betalinger og abonnementer → Abonnementer → Brainura → Avslutt abonnement. Premium virker ut den betalte perioden.",
    },
    {
      q: "Jeg har kjøpt Premium, men det virker ikke i appen.",
      a: `Åpne Premium-skjermen i Brainura, og trykk på «Gjenopprett kjøp». Hjelper ikke det, så lukk appen helt og åpne den igjen. Fortsatt ingenting? Skriv til ${SUPPORT_EMAIL} og legg ved kvitteringen: vi løser det innen 24 timer.`,
    },
    {
      q: "Kan jeg flytte fremgangen min mellom iPhone og Android?",
      a: "Ikke ennå. Brainura har ingen kontoer, så fremgangen blir værende på enheten der du har spilt. Abonnementer kjøpes gjennom Apple eller Google, så et kjøp på den ene plattformen følger ikke automatisk med til den andre.",
    },
    {
      q: "Hva skjer med dataene mine hvis jeg sletter appen?",
      a: `Sletter du appen, forsvinner alt som er lagret på enheten. Vil du nullstille fremgangen uten å slette appen, så åpne Innstillinger → «Faresone» → «Tilbakestill fremgang». Vil du også at data som er synkronisert med serveren vår, skal slettes, så skriv til ${SUPPORT_EMAIL} med emnet «Data Deletion Request»: vi sletter dem innen 30 dager. Siden Brainura ikke har kontoer, kan du gjerne oppgi kallenavnet ditt i appen hvis du har valgt et: da finner vi dataene dine.`,
    },
    {
      q: "Hvordan får jeg pengene tilbake?",
      a: "Refusjon av abonnementer håndteres av Apple og Google: reportaproblem.apple.com (iOS) eller play.google.com/store/account (Android). Som regel refunderes ubrukte betalingsperioder. Kjøp i App Store eller Google Play kan vi ikke refundere selv.",
    },
    {
      q: "Passer Brainura for eldre eller ved demens?",
      a: "Brainura er en app for trening og avkobling, ikke medisinsk utstyr. Den er ikke laget for å oppdage, behandle eller kurere kognitive lidelser. Er du bekymret for hukommelsen eller tenkningen din, så snakk med legen din.",
    },
  ],
};

const FI: Support = {
  meta: { title: "Tuki", description: "Brainuran tuki: kirjoita meille tai löydä vastaus usein kysytyistä kysymyksistä. Tilauksen peruminen, ostojen palautus, hyvitykset ja tietojen poistaminen." },
  h1: { before: "Autamme ", accent: "mielellämme" },
  lead: "Useimmat vastaukset löytyvät alta. Jos omaasi ei löydy, kirjoita meille: vastaamme yhden arkipäivän kuluessa.",
  email: { title: "Tuki sähköpostitse", body: "Kirjoita alla olevaan osoitteeseen milloin vain: luemme jokaisen viestin." },
  faqTitle: "Usein kysyttyä",
  items: [
    {
      q: "Miten perun tilauksen?",
      a: "Tilauksia hallitaan App Storessa (iOS) ja Google Playssa (Android). iPhonessa: Asetukset → oma nimesi → Tilaukset → Brainura → Kumoa tilaus. Androidissa: Google Play → profiilikuvake → Maksut ja tilaukset → Tilaukset → Brainura → Peru tilaus. Premium toimii maksetun jakson loppuun.",
    },
    {
      q: "Ostin Premiumin, mutta se ei toimi sovelluksessa.",
      a: `Avaa Brainuran Premium-näkymä ja napauta ”Palauta ostot”. Jos se ei auta, sulje sovellus kokonaan ja avaa se uudelleen. Eikö vieläkään? Kirjoita osoitteeseen ${SUPPORT_EMAIL} ja liitä kuitti mukaan: ratkaisemme asian 24 tunnin kuluessa.`,
    },
    {
      q: "Voinko siirtää edistymiseni iPhonen ja Androidin välillä?",
      a: "Ei vielä. Brainurassa ei ole tilejä, joten edistyminen pysyy laitteessa, jolla pelasit. Tilaukset ostetaan Applen tai Googlen kautta, joten toisella alustalla tehty osto ei siirry automaattisesti toiselle.",
    },
    {
      q: "Mitä tiedoilleni tapahtuu, jos poistan sovelluksen?",
      a: `Kun poistat sovelluksen, kaikki laitteeseen tallennettu katoaa. Jos haluat nollata edistymisen poistamatta sovellusta, avaa Asetukset → ”Vaaravyöhyke” → ”Nollaa edistyminen”. Jos haluat poistaa myös palvelimellemme synkronoidut tiedot, kirjoita osoitteeseen ${SUPPORT_EMAIL} aiheella ”Data Deletion Request”: poistamme ne 30 päivän kuluessa. Koska Brainurassa ei ole tilejä, kerro mieluiten sovelluksessa käyttämäsi nimimerkki, jos olet valinnut sellaisen: silloin löydämme tietosi.`,
    },
    {
      q: "Miten saan rahani takaisin?",
      a: "Tilausten hyvitykset hoitavat Apple ja Google: reportaproblem.apple.com (iOS) tai play.google.com/store/account (Android). Yleensä käyttämättömät maksujaksot hyvitetään. App Storen tai Google Playn ostoja emme voi hyvittää itse.",
    },
    {
      q: "Sopiiko Brainura ikäihmisille tai muistisairauteen?",
      a: "Brainura on harjoittelu- ja ajanvietesovellus, ei lääkinnällinen laite. Sitä ei ole tehty kognitiivisten sairauksien tunnistamiseen, hoitoon tai parantamiseen. Jos olet huolissasi muististasi tai ajattelustasi, keskustele lääkärin kanssa.",
    },
  ],
};

const SK: Support = {
  meta: { title: "Podpora", description: "Podpora Brainura: napíšte nám e-mail alebo nájdite odpoveď v častých otázkach. Zrušenie predplatného, obnovenie nákupov, vrátenie peňazí a vymazanie dát." },
  h1: { before: "Radi vám ", accent: "pomôžeme" },
  lead: "Väčšina odpovedí je nižšie. Ak tu tú svoju nenájdete, napíšte nám e-mail: odpovieme do jedného pracovného dňa.",
  email: { title: "Podpora e-mailom", body: "Napíšte nám kedykoľvek na adresu nižšie: čítame každú správu." },
  faqTitle: "Časté otázky",
  items: [
    {
      q: "Ako zruším predplatné?",
      a: "Predplatné sa spravuje v App Store (iOS) a na Google Play (Android). Na iPhone: Nastavenia → vaše meno → Predplatné → Brainura → Zrušiť predplatné. Na Androide: Google Play → ikona profilu → Platby a predplatné → Predplatné → Brainura → Zrušiť predplatné. Premium zostane aktívne do konca zaplateného obdobia.",
    },
    {
      q: "Premium mám zaplatené, ale v aplikácii nefunguje.",
      a: `Otvorte v Brainure obrazovku Premium a ťuknite na „Obnoviť nákupy“. Ak to nepomôže, aplikáciu úplne zatvorte a znova otvorte. Stále nič? Napíšte na ${SUPPORT_EMAIL} a priložte doklad o nákupe: vyriešime to do 24 hodín.`,
    },
    {
      q: "Môžem preniesť pokrok medzi iPhonom a Androidom?",
      a: "Zatiaľ nie. Brainura nemá účty, takže pokrok zostáva v zariadení, na ktorom vznikol. Predplatné sa kupuje cez Apple alebo Google, takže nákup na jednej platforme sa na druhú automaticky neprenesie.",
    },
    {
      q: "Čo sa stane s mojimi dátami, keď aplikáciu vymažem?",
      a: `Vymazaním aplikácie sa vymaže všetko, čo je uložené v zariadení. Ak chcete vymazať pokrok bez vymazania aplikácie, otvorte Nastavenia → „Nebezpečná zóna“ → „Resetovať pokrok“. Ak chcete vymazať aj dáta synchronizované s naším serverom, napíšte na ${SUPPORT_EMAIL} s predmetom „Data Deletion Request“: vymažeme ich do 30 dní. Keďže Brainura nemá účty, uveďte, prosím, prezývku z aplikácie, ak ju máte nastavenú: pomôže nám vaše dáta nájsť.`,
    },
    {
      q: "Ako dostanem peniaze späť?",
      a: "Vrátenie peňazí za predplatné vybavujú priamo Apple a Google: reportaproblem.apple.com (iOS) alebo play.google.com/store/account (Android). Zvyčajne vracajú nevyužité zúčtovacie obdobia. Nákupy cez App Store alebo Google Play sami vrátiť nemôžeme.",
    },
    {
      q: "Je Brainura vhodná pre seniorov alebo pri demencii?",
      a: "Brainura je aplikácia na tréning a zábavu, nie zdravotnícka pomôcka. Nie je určená na odhaľovanie, liečbu ani vyliečenie kognitívnych porúch. Ak vás trápi pamäť alebo myslenie, poraďte sa so svojím všeobecným lekárom.",
    },
  ],
};

const HR: Support = {
  meta: { title: "Podrška", description: "Podrška Brainura: pišite nam e-poštom ili pronađite odgovor u čestim pitanjima. Otkazivanje pretplate, vraćanje kupnji, povrat novca i brisanje podataka." },
  h1: { before: "Rado ćemo vam ", accent: "pomoći" },
  lead: "Većina odgovora nalazi se u nastavku. Ako ovdje ne pronađete svoj, pišite nam e-poštom: odgovaramo u roku od jednog radnog dana.",
  email: { title: "Podrška e-poštom", body: "Pišite nam bilo kada na adresu u nastavku: čitamo svaku poruku." },
  faqTitle: "Česta pitanja",
  items: [
    {
      q: "Kako otkazati pretplatu?",
      a: "Pretplatom se upravlja u App Storeu (iOS) i na Google Playu (Android). Na iPhoneu: Postavke → vaše ime → Pretplate → Brainura → Otkaži pretplatu. Na Androidu: Google Play → ikona profila → Plaćanja i pretplate → Pretplate → Brainura → Otkaži pretplatu. Premium ostaje aktivan do kraja plaćenog razdoblja.",
    },
    {
      q: "Premium je plaćen, ali u aplikaciji ne radi.",
      a: `Otvorite u Brainuri zaslon Premium i dodirnite „Vrati kupnje“. Ako to ne pomogne, potpuno zatvorite aplikaciju i ponovno je otvorite. I dalje ništa? Pišite na ${SUPPORT_EMAIL} i priložite potvrdu o kupnji: riješit ćemo to u roku od 24 sata.`,
    },
    {
      q: "Mogu li prenijeti napredak između iPhonea i Androida?",
      a: "Zasad ne. Brainura nema račune, pa napredak ostaje na uređaju na kojem je nastao. Pretplata se kupuje preko Applea ili Googlea, pa se kupnja na jednoj platformi ne prenosi automatski na drugu.",
    },
    {
      q: "Što se događa s mojim podacima kad izbrišem aplikaciju?",
      a: `Brisanjem aplikacije briše se sve što je spremljeno na uređaju. Ako želite izbrisati napredak bez brisanja aplikacije, otvorite Postavke → „Opasna zona“ → „Poništi napredak“. Ako želite izbrisati i podatke sinkronizirane s našim poslužiteljem, pišite na ${SUPPORT_EMAIL} s predmetom „Data Deletion Request“: izbrisat ćemo ih u roku od 30 dana. Budući da Brainura nema račune, navedite nadimak iz aplikacije ako ga imate: pomoći će nam pronaći vaše podatke.`,
    },
    {
      q: "Kako dobiti povrat novca?",
      a: "Povrat novca za pretplate rješavaju izravno Apple i Google: reportaproblem.apple.com (iOS) ili play.google.com/store/account (Android). Obično vraćaju neiskorištena obračunska razdoblja. Kupnje preko App Storea ili Google Playa ne možemo sami vratiti.",
    },
    {
      q: "Je li Brainura prikladna za starije osobe ili kod demencije?",
      a: "Brainura je aplikacija za vježbu i zabavu, a ne medicinsko pomagalo. Nije namijenjena otkrivanju, liječenju ni izlječenju kognitivnih poremećaja. Ako vas brine pamćenje ili razmišljanje, posavjetujte se sa svojim liječnikom obiteljske medicine.",
    },
  ],
};

const BG: Support = {
  meta: { title: "Поддръжка", description: "Поддръжка на Brainura: пишете ни по имейл или вижте честите въпроси. Отказ от абонамент, възстановяване на покупки, връщане на пари и изтриване на данни." },
  h1: { before: "С радост ще ви ", accent: "помогнем" },
  lead: "Повечето отговори са по-долу. Ако не намерите своя, пишете ни по имейл: отговаряме до един работен ден.",
  email: { title: "Поддръжка по имейл", body: "Пишете ни по всяко време на адреса по-долу: четем всяко съобщение." },
  faqTitle: "Често задавани въпроси",
  items: [
    {
      q: "Как да откажа абонамента?",
      a: "Абонаментът се управлява в App Store (iOS) и в Google Play (Android). На iPhone: Настройки → вашето име → Абонаменти → Brainura → Отказ от абонамента. На Android: Google Play → иконата на профила → Плащания и абонаменти → Абонаменти → Brainura → Отказ от абонамента. Premium остава активен до края на платения период.",
    },
    {
      q: "Premium е платен, но в приложението не работи.",
      a: `Отворете в Brainura екрана Premium и докоснете „Възстанови покупките“. Ако това не помогне, затворете приложението напълно и го отворете отново. Пак нищо? Пишете на ${SUPPORT_EMAIL} и приложете потвърждението за покупката: ще го решим до 24 часа.`,
    },
    {
      q: "Мога ли да прехвърля напредъка между iPhone и Android?",
      a: "Засега не. Brainura няма акаунти, затова напредъкът остава на устройството, на което е постигнат. Абонаментът се купува чрез Apple или Google, така че покупка на едната платформа не се прехвърля автоматично на другата.",
    },
    {
      q: "Какво става с данните ми, когато изтрия приложението?",
      a: `С изтриването на приложението се изтрива всичко, запазено на устройството. Ако искате да изтриете напредъка, без да триете приложението, отворете Настройки → „Опасна зона“ → „Нулиране на напредъка“. Ако искате да изтриете и данните, синхронизирани с нашия сървър, пишете на ${SUPPORT_EMAIL} с тема „Data Deletion Request“: ще ги изтрием до 30 дни. Тъй като Brainura няма акаунти, посочете псевдонима си от приложението, ако имате такъв: така ще намерим данните ви.`,
    },
    {
      q: "Как да си върна парите?",
      a: "Връщането на пари за абонаменти се решава пряко от Apple и Google: reportaproblem.apple.com (iOS) или play.google.com/store/account (Android). Обикновено връщат неизползваните периоди на таксуване. Покупки през App Store или Google Play не можем да възстановим сами.",
    },
    {
      q: "Подходяща ли е Brainura за възрастни хора или при деменция?",
      a: "Brainura е приложение за упражнения и забавление, а не медицинско изделие. Не е предназначена за откриване, лечение или излекуване на когнитивни нарушения. Ако ви тревожи паметта или мисленето, консултирайте се с личния си лекар.",
    },
  ],
};
const TG: Support = {
  meta: { title: "Дастгирӣ", description: "Дастгирии Brainura: ба мо нависед ё саволҳои маъмулро бинед. Бекор кардани обуна, барқарор кардани харидҳо, баргардонидани пул ва нест кардани маълумот." },
  h1: { before: "Бо хурсандӣ ба шумо ", accent: "кӯмак мекунем" },
  lead: "Аксари ҷавобҳо дар поён ҳастанд. Агар ҷавоби худро наёбед, ба почтаи электронӣ нависед: дар давоми як рӯзи корӣ ҷавоб медиҳем.",
  email: { title: "Дастгирӣ тавассути почта", body: "Ҳар вақт ба суроғаи поён нависед: мо ҳар паёмро мехонем." },
  faqTitle: "Саволҳои маъмул",
  items: [
    {
      q: "Чӣ тавр обунаро бекор кунам?",
      a: "Обуна дар App Store (iOS) ва Google Play (Android) идора мешавад. Дар iPhone: Танзимот → номи шумо → Обунаҳо → Brainura → Бекор кардани обуна. Дар Android: Google Play → нишонаи профил → Пардохтҳо ва обунаҳо → Обунаҳо → Brainura → Бекор кардани обуна. Premium то охири давраи пардохтшуда фаъол мемонад.",
    },
    {
      q: "Premium пардохт шудааст, вале дар барнома кор намекунад.",
      a: `Дар Brainura экрани Premium-ро кушоед ва «Барқарор кардани харидҳо»-ро пахш кунед. Агар кӯмак накунад, барномаро пурра пӯшед ва аз нав кушоед. Боз ҳам натиҷа нест? Ба ${SUPPORT_EMAIL} нависед ва тасдиқи харидро замима кунед: дар давоми 24 соат ҳал мекунем.`,
    },
    {
      q: "Оё пешрафтро байни iPhone ва Android интиқол додан мумкин аст?",
      a: "Ҳоло не. Brainura аккаунт надорад, бинобар ин пешрафт дар ҳамон дастгоҳе мемонад, ки дар он ба даст омадааст. Обуна тавассути Apple ё Google харида мешавад, бинобар ин харид дар як платформа ба дигараш худкор намегузарад.",
    },
    {
      q: "Вақте ки барномаро нест мекунам, бо маълумоти ман чӣ мешавад?",
      a: `Бо нест кардани барнома ҳама чизе, ки дар дастгоҳ нигоҳ дошта шудааст, нест мешавад. Агар хоҳед пешрафтро бе нест кардани барнома тоза кунед, Танзимот → «Минтақаи хатарнок» → «Аз нав танзим кардани пешрафт»-ро кушоед. Агар маълумоти бо сервери мо ҳамоҳангшударо низ нест кардан хоҳед, ба ${SUPPORT_EMAIL} бо мавзӯи «Data Deletion Request» нависед: дар давоми 30 рӯз нест мекунем. Азбаски Brainura аккаунт надорад, лақаби худро дар барнома, агар дошта бошед, нишон диҳед: ҳамин тавр маълумоти шуморо меёбем.`,
    },
    {
      q: "Чӣ тавр пулро баргардонам?",
      a: "Баргардонидани пул барои обунаҳоро бевосита Apple ва Google ҳал мекунанд: reportaproblem.apple.com (iOS) ё play.google.com/store/account (Android). Одатан давраҳои истифоданашудаи пардохтро бармегардонанд. Харидҳоро тавассути App Store ё Google Play мо худамон баргардонида наметавонем.",
    },
    {
      q: "Оё Brainura барои одамони калонсол ё ҳангоми деменсия мувофиқ аст?",
      a: "Brainura барномаи машқ ва вақтхушӣ аст, на асбоби тиббӣ. Он барои муайян, табобат ё шифо додани вайроншавиҳои когнитивӣ пешбинӣ нашудааст. Агар хотира ё тафаккуратон шуморо ташвиш диҳад, бо духтури худ маслиҳат кунед.",
    },
  ],
};

const MN: Support = {
  meta: { title: "Тусламж", description: "Brainura-гийн тусламж: бидэнд и-мэйл бичих эсвэл түгээмэл асуултыг харна уу. Захиалга цуцлах, худалдан авалт сэргээх, мөнгө буцаах, өгөгдөл устгах." },
  h1: { before: "Бид танд баяртайгаар ", accent: "туслана" },
  lead: "Ихэнх хариулт доор байна. Хариултаа олохгүй бол и-мэйл бичнэ үү: нэг ажлын өдрийн дотор хариулна.",
  email: { title: "И-мэйлээр тусламж", body: "Доорх хаяг руу хүссэн үедээ бичээрэй: бид захидал бүрийг уншдаг." },
  faqTitle: "Түгээмэл асуултууд",
  items: [
    {
      q: "Захиалгаа хэрхэн цуцлах вэ?",
      a: "Захиалгыг App Store (iOS) болон Google Play (Android) удирддаг. iPhone дээр: Тохиргоо → таны нэр → Захиалгууд → Brainura → Захиалга цуцлах. Android дээр: Google Play → профайлын дүрс → Төлбөр ба захиалга → Захиалгууд → Brainura → Захиалга цуцлах. Premium төлсөн хугацааны эцэс хүртэл идэвхтэй хэвээр байна.",
    },
    {
      q: "Premium-ийн төлбөр төлсөн ч апп дээр ажиллахгүй байна.",
      a: `Brainura-д Premium дэлгэцийг нээгээд «Худалдан авалт сэргээх»-ийг дарна уу. Тус болохгүй бол аппыг бүрэн хаагаад дахин нээнэ үү. Одоо ч болохгүй байна уу? ${SUPPORT_EMAIL} хаяг руу худалдан авалтын баримтаа хавсаргаж бичээрэй: 24 цагийн дотор шийднэ.`,
    },
    {
      q: "Явцаа iPhone болон Android хооронд шилжүүлж болох уу?",
      a: "Одоогоор болохгүй. Brainura бүртгэлгүй тул явц хийгдсэн төхөөрөмж дээрээ үлддэг. Захиалгыг Apple эсвэл Google-ээр худалдаж авдаг тул нэг платформ дээрх худалдан авалт нөгөөд автоматаар шилжихгүй.",
    },
    {
      q: "Аппыг устгавал миний өгөгдөл юу болох вэ?",
      a: `Аппыг устгахад төхөөрөмж дээр хадгалагдсан бүх зүйл устна. Аппыг устгалгүйгээр явцаа арилгах бол Тохиргоо → «Аюултай бүс» → «Явцыг дахин тохируулах»-ыг нээнэ үү. Манай сервертэй синк хийгдсэн өгөгдлийг мөн устгуулах бол ${SUPPORT_EMAIL} хаяг руу «Data Deletion Request» гарчигтай бичээрэй: 30 хоногийн дотор устгана. Brainura бүртгэлгүй тул апп дахь хочоо, хэрэв байгаа бол, бичээрэй: ингэж таны өгөгдлийг олно.`,
    },
    {
      q: "Мөнгөө хэрхэн буцаах вэ?",
      a: "Захиалгын мөнгө буцаалтыг Apple болон Google шууд шийддэг: reportaproblem.apple.com (iOS) эсвэл play.google.com/store/account (Android). Ихэвчлэн ашиглаагүй төлбөрийн хугацааг буцаадаг. App Store эсвэл Google Play-ээр хийсэн худалдан авалтын мөнгийг бид өөрсдөө буцааж чадахгүй.",
    },
    {
      q: "Brainura настай хүмүүст эсвэл сэтгэц хомсдолын үед тохирох уу?",
      a: "Brainura бол дасгал, чөлөөт цагийн апп бөгөөд эмнэлгийн хэрэгсэл биш. Энэ нь танин мэдэхүйн эмгэгийг оношлох, эмчлэх, эдгээх зориулалтгүй. Санах ой эсвэл сэтгэлгээ тань санаа зовоож байвал эмчтэйгээ зөвлөлдөөрэй.",
    },
  ],
};

const SR: Support = {
  meta: { title: "Подршка", description: "Подршка Brainura: пишите нам мејлом или погледајте честа питања. Отказивање претплате, враћање куповина, повраћај новца и брисање података." },
  h1: { before: "Радо ћемо вам ", accent: "помоћи" },
  lead: "Већина одговора је испод. Ако не нађете свој, пишите нам мејлом: одговарамо у року од једног радног дана.",
  email: { title: "Подршка мејлом", body: "Пишите нам у било које време на адресу испод: читамо сваку поруку." },
  faqTitle: "Честа питања",
  items: [
    {
      q: "Како да откажем претплату?",
      a: "Претплатом се управља у App Store-у (iOS) и на Google Play-у (Android). На iPhone-у: Подешавања → ваше име → Претплате → Brainura → Откажи претплату. На Android-у: Google Play → икона профила → Плаћања и претплате → Претплате → Brainura → Откажи претплату. Premium остаје активан до краја плаћеног периода.",
    },
    {
      q: "Premium је плаћен, али у апликацији не ради.",
      a: `Отворите у Brainura екран Premium и додирните „Врати куповине“. Ако то не помогне, потпуно затворите апликацију и поново је отворите. И даље ништа? Пишите на ${SUPPORT_EMAIL} и приложите потврду куповине: решићемо то у року од 24 сата.`,
    },
    {
      q: "Могу ли да пренесем напредак између iPhone-а и Android-а?",
      a: "За сада не. Brainura нема налоге, па напредак остаје на уређају на ком је остварен. Претплата се купује преко Apple-а или Google-а, тако да се куповина на једној платформи не преноси аутоматски на другу.",
    },
    {
      q: "Шта се дешава са мојим подацима кад обришем апликацију?",
      a: `Брисањем апликације брише се све што је сачувано на уређају. Ако желите да обришете напредак, а да не бришете апликацију, отворите Подешавања → „Опасна зона“ → „Ресетуј напредак“. Ако желите да обришете и податке синхронизоване са нашим сервером, пишите на ${SUPPORT_EMAIL} са насловом „Data Deletion Request“: обрисаћемо их у року од 30 дана. Пошто Brainura нема налоге, наведите свој надимак из апликације ако га имате: тако ћемо пронаћи ваше податке.`,
    },
    {
      q: "Како да вратим новац?",
      a: "О повраћају новца за претплате одлучују директно Apple и Google: reportaproblem.apple.com (iOS) или play.google.com/store/account (Android). Обично враћају неискоришћене обрачунске периоде. Куповине преко App Store-а или Google Play-а не можемо сами да рефундирамо.",
    },
    {
      q: "Да ли је Brainura погодна за старије особе или код деменције?",
      a: "Brainura је апликација за вежбање и забаву, а не медицинско средство. Није намењена откривању, лечењу или излечењу когнитивних поремећаја. Ако вас брине памћење или размишљање, посаветујте се са својим лекаром.",
    },
  ],
};
const SL: Support = {
  meta: { title: "Podpora", description: "Podpora Brainura: piši nam po e-pošti ali poglej pogosta vprašanja. Preklic naročnine, obnovitev nakupov, vračilo denarja in izbris podatkov." },
  h1: { before: "Z veseljem ti ", accent: "pomagamo" },
  lead: "Večina odgovorov je spodaj. Če svojega ne najdeš, nam piši po e-pošti: odgovorimo v enem delovnem dnevu.",
  email: { title: "Podpora po e-pošti", body: "Piši nam kadar koli na spodnji naslov: preberemo vsako sporočilo." },
  faqTitle: "Pogosta vprašanja",
  items: [
    {
      q: "Kako prekličem naročnino?",
      a: "Naročnino upravljaš v trgovini App Store (iOS) in v Google Play (Android). Na iPhonu: Nastavitve → tvoje ime → Naročnine → Brainura → Prekliči naročnino. Na Androidu: Google Play → ikona profila → Plačila in naročnine → Naročnine → Brainura → Prekliči naročnino. Premium ostane aktiven do konca plačanega obdobja.",
    },
    {
      q: "Premium je plačan, a v aplikaciji ne deluje.",
      a: `V Brainuri odpri zaslon Premium in tapni »Obnovi nakupe«. Če to ne pomaga, aplikacijo popolnoma zapri in jo znova odpri. Še vedno nič? Piši na ${SUPPORT_EMAIL} in priloži potrdilo o nakupu: težavo rešimo v 24 urah.`,
    },
    {
      q: "Ali lahko napredek prenesem med iPhonom in Androidom?",
      a: "Za zdaj ne. Brainura nima računov, zato napredek ostane v napravi, kjer je nastal. Naročnina se kupi prek Appla ali Googla, zato se nakup na eni platformi ne prenese samodejno na drugo.",
    },
    {
      q: "Kaj se zgodi z mojimi podatki, ko izbrišem aplikacijo?",
      a: `Z izbrisom aplikacije se izbriše vse, kar je shranjeno v napravi. Če želiš izbrisati napredek in obdržati aplikacijo, odpri Nastavitve → »Nevarno območje« → »Ponastavi napredek«. Če želiš izbrisati tudi podatke, sinhronizirane z našim strežnikom, piši na ${SUPPORT_EMAIL} z zadevo »Data Deletion Request«: izbrišemo jih v 30 dneh. Ker Brainura nima računov, navedi svoj vzdevek iz aplikacije, če ga imaš: tako bomo našli tvoje podatke.`,
    },
    {
      q: "Kako dobim denar nazaj?",
      a: "O vračilu denarja za naročnine odločata neposredno Apple in Google: reportaproblem.apple.com (iOS) ali play.google.com/store/account (Android). Običajno vrneta neizkoriščena obračunska obdobja. Nakupov prek trgovine App Store ali Google Play sami ne moremo vrniti.",
    },
    {
      q: "Ali je Brainura primerna za starejše ali pri demenci?",
      a: "Brainura je aplikacija za vadbo in zabavo, ne medicinski pripomoček. Ni namenjena odkrivanju, zdravljenju ali ozdravljenju kognitivnih motenj. Če te skrbita spomin ali razmišljanje, se posvetuj s svojim zdravnikom.",
    },
  ],
};
const LT: Support = {
  meta: { title: "Pagalba", description: "Brainura pagalba: parašykite mums el. paštu arba peržiūrėkite dažnus klausimus. Prenumeratos atšaukimas, pirkinių atkūrimas ir duomenų ištrynimas." },
  h1: { before: "Mielai jums ", accent: "padėsime" },
  lead: "Dauguma atsakymų – žemiau. Jei savojo nerandate, parašykite mums el. paštu: atsakome per vieną darbo dieną.",
  email: { title: "Pagalba el. paštu", body: "Rašykite mums bet kada žemiau nurodytu adresu: perskaitome kiekvieną laišką." },
  faqTitle: "Dažni klausimai",
  items: [
    {
      q: "Kaip atšaukti prenumeratą?",
      a: "Prenumeratą valdote „App Store“ (iOS) ir „Google Play“ (Android). „iPhone“: Nustatymai → jūsų vardas → Prenumeratos → Brainura → Atšaukti prenumeratą. „Android“: „Google Play“ → profilio piktograma → Mokėjimai ir prenumeratos → Prenumeratos → Brainura → Atšaukti prenumeratą. Premium lieka aktyvus iki apmokėto laikotarpio pabaigos.",
    },
    {
      q: "Premium apmokėtas, bet programėlėje neveikia.",
      a: `Programėlėje Brainura atidarykite Premium ekraną ir bakstelėkite „Atkurti pirkinius“. Jei nepadeda, visiškai uždarykite programėlę ir atidarykite iš naujo. Vis tiek nieko? Parašykite adresu ${SUPPORT_EMAIL} ir pridėkite pirkimo kvitą: problemą išspręsime per 24 valandas.`,
    },
    {
      q: "Ar galima perkelti pažangą tarp „iPhone“ ir „Android“?",
      a: "Kol kas ne. Brainura neturi paskyrų, todėl pažanga lieka tame įrenginyje, kuriame ji sukaupta. Prenumerata perkama per „Apple“ arba „Google“, todėl pirkinys vienoje platformoje automatiškai į kitą neperkeliamas.",
    },
    {
      q: "Kas nutinka mano duomenims, kai ištrinu programėlę?",
      a: `Ištrynus programėlę, ištrinama viskas, kas saugoma įrenginyje. Jei norite ištrinti pažangą, bet palikti programėlę, atidarykite Nustatymai → „Pavojinga zona“ → „Išvalyti pažangą“. Jei norite ištrinti ir su mūsų serveriu sinchronizuotus duomenis, parašykite adresu ${SUPPORT_EMAIL} su tema „Data Deletion Request“: ištrinsime juos per 30 dienų. Kadangi Brainura neturi paskyrų, nurodykite savo slapyvardį programėlėje, jei jį turite: taip rasime jūsų duomenis.`,
    },
    {
      q: "Kaip susigrąžinti pinigus?",
      a: "Dėl pinigų už prenumeratas grąžinimo sprendžia tiesiogiai „Apple“ ir „Google“: reportaproblem.apple.com (iOS) arba play.google.com/store/account (Android). Paprastai grąžinami nepanaudoti atsiskaitymo laikotarpiai. Pirkinių per „App Store“ ar „Google Play“ patys grąžinti negalime.",
    },
    {
      q: "Ar Brainura tinka vyresnio amžiaus žmonėms arba sergant demencija?",
      a: "Brainura – programėlė pratyboms ir pramogai, ne medicinos priemonė. Ji nėra skirta kognityviniams sutrikimams nustatyti, gydyti ar išgydyti. Jei jums kelia nerimą atmintis ar mąstymas, pasitarkite su gydytoju.",
    },
  ],
};
const LV: Support = {
  meta: { title: "Atbalsts", description: "Brainura atbalsts: rakstiet mums e-pastu vai skatiet biežākos jautājumus. Abonementa atcelšana, pirkumu atjaunošana un datu dzēšana." },
  h1: { before: "Mēs labprāt ", accent: "palīdzēsim" },
  lead: "Lielākā daļa atbilžu ir zemāk. Ja savu neatrodat, rakstiet mums e-pastu: atbildam vienas darba dienas laikā.",
  email: { title: "Atbalsts pa e-pastu", body: "Rakstiet mums jebkurā laikā uz zemāk norādīto adresi: mēs izlasām katru vēstuli." },
  faqTitle: "Biežāk uzdotie jautājumi",
  items: [
    {
      q: "Kā atcelt abonementu?",
      a: "Abonementu pārvaldāt App Store (iOS) un Google Play (Android). iPhone: Iestatījumi → jūsu vārds → Abonementi → Brainura → Atcelt abonementu. Android: Google Play → profila ikona → Maksājumi un abonementi → Abonementi → Brainura → Atcelt abonementu. Premium paliek aktīvs līdz apmaksātā perioda beigām.",
    },
    {
      q: "Premium ir apmaksāts, bet lietotnē nedarbojas.",
      a: `Lietotnē Brainura atveriet Premium ekrānu un pieskarieties «Atjaunot pirkumus». Ja tas nepalīdz, pilnībā aizveriet lietotni un atveriet no jauna. Joprojām nekas? Rakstiet uz ${SUPPORT_EMAIL} un pievienojiet pirkuma čeku: problēmu atrisināsim 24 stundu laikā.`,
    },
    {
      q: "Vai progresu var pārnest starp iPhone un Android?",
      a: "Pagaidām nē. Brainura nav kontu, tāpēc progress paliek ierīcē, kurā tas uzkrāts. Abonements tiek pirkts caur Apple vai Google, tāpēc pirkums vienā platformā automātiski uz otru netiek pārnests.",
    },
    {
      q: "Kas notiek ar maniem datiem, ja izdzēšu lietotni?",
      a: `Izdzēšot lietotni, tiek izdzēsts viss, kas glabājas ierīcē. Ja vēlaties izdzēst progresu, bet paturēt lietotni, atveriet Iestatījumi → «Bīstamā zona» → «Notīrīt progresu». Ja vēlaties izdzēst arī ar mūsu serveri sinhronizētos datus, rakstiet uz ${SUPPORT_EMAIL} ar tematu «Data Deletion Request»: izdzēsīsim tos 30 dienu laikā. Tā kā Brainura nav kontu, norādiet savu segvārdu lietotnē, ja tāds ir: tā atradīsim jūsu datus.`,
    },
    {
      q: "Kā atgūt naudu?",
      a: "Par naudas atmaksu par abonementiem lemj tieši Apple un Google: reportaproblem.apple.com (iOS) vai play.google.com/store/account (Android). Parasti atmaksā neizmantotos norēķinu periodus. Pirkumus, kas veikti App Store vai Google Play, mēs paši atmaksāt nevaram.",
    },
    {
      q: "Vai Brainura der vecāka gadagājuma cilvēkiem vai demences gadījumā?",
      a: "Brainura ir lietotne treniņiem un izklaidei, nevis medicīnisks līdzeklis. Tā nav paredzēta kognitīvo traucējumu diagnosticēšanai, ārstēšanai vai izārstēšanai. Ja jūs uztrauc atmiņa vai domāšana, konsultējieties ar ārstu.",
    },
  ],
};
const ET: Support = {
  meta: { title: "Tugi", description: "Brainura tugi: kirjuta meile e-kirja või vaata korduma kippuvaid küsimusi. Tellimuse tühistamine, ostude taastamine ja andmete kustutamine." },
  h1: { before: "Aitame ", accent: "hea meelega" },
  lead: "Enamik vastuseid on allpool. Kui oma vastust ei leia, kirjuta meile e-kirja: vastame ühe tööpäeva jooksul.",
  email: { title: "Tugi e-posti teel", body: "Kirjuta meile igal ajal allolevale aadressile: loeme iga kirja läbi." },
  faqTitle: "Korduma kippuvad küsimused",
  items: [
    {
      q: "Kuidas tellimust tühistada?",
      a: "Tellimust haldad App Store'is (iOS) ja Google Plays (Android). iPhone: Seaded → sinu nimi → Tellimused → Brainura → Tühista tellimus. Android: Google Play → profiiliikoon → Maksed ja tellimused → Tellimused → Brainura → Tühista tellimus. Premium jääb aktiivseks makstud perioodi lõpuni.",
    },
    {
      q: "Premium on makstud, aga rakenduses ei tööta.",
      a: `Ava rakenduses Brainura Premiumi ekraan ja puuduta „Taasta ostud“. Kui see ei aita, sulge rakendus täielikult ja ava uuesti. Ikka ei tööta? Kirjuta aadressile ${SUPPORT_EMAIL} ja lisa ostukviitung: lahendame probleemi 24 tunni jooksul.`,
    },
    {
      q: "Kas arengut saab üle kanda iPhone'i ja Androidi vahel?",
      a: "Praegu mitte. Brainuras pole kontosid, seega jääb areng seadmesse, kus see on kogunenud. Tellimus ostetakse Apple'i või Google'i kaudu, nii et ost ühel platvormil ei kandu teisele automaatselt üle.",
    },
    {
      q: "Mis saab minu andmetest, kui rakenduse kustutan?",
      a: `Rakenduse kustutamisel kustub kõik, mis on seadmes salvestatud. Kui tahad kustutada arengu, aga rakenduse alles jätta, ava Seaded → „Ohutsoon“ → „Lähtesta areng“. Kui tahad kustutada ka meie serveriga sünkroonitud andmed, kirjuta aadressile ${SUPPORT_EMAIL} teemaga „Data Deletion Request“: kustutame need 30 päeva jooksul. Kuna Brainuras pole kontosid, lisa oma rakenduses kasutatav hüüdnimi, kui see on olemas: nii leiame sinu andmed.`,
    },
    {
      q: "Kuidas raha tagasi saada?",
      a: "Tellimuste raha tagastamise üle otsustavad otse Apple ja Google: reportaproblem.apple.com (iOS) või play.google.com/store/account (Android). Tavaliselt tagastatakse kasutamata arveldusperioodid. App Store'is või Google Plays tehtud oste me ise tagastada ei saa.",
    },
    {
      q: "Kas Brainura sobib eakatele või dementsuse korral?",
      a: "Brainura on rakendus treenimiseks ja meelelahutuseks, mitte meditsiiniline vahend. See ei ole mõeldud kognitiivsete häirete diagnoosimiseks, raviks ega väljaravimiseks. Kui mälu või mõtlemine teeb muret, pea nõu arstiga.",
    },
  ],
};
const MS: Support = {
  meta: { title: "Sokongan", description: "Sokongan Brainura: hantar e-mel kepada kami atau lihat soalan lazim. Membatalkan langganan, memulihkan pembelian dan memadam data." },
  h1: { before: "Kami sedia ", accent: "membantu" },
  lead: "Kebanyakan jawapan ada di bawah. Jika anda tidak menemui jawapan, hantar e-mel kepada kami: kami membalas dalam satu hari bekerja.",
  email: { title: "Sokongan melalui e-mel", body: "Tulis kepada kami pada bila-bila masa di alamat di bawah: kami membaca setiap mesej." },
  faqTitle: "Soalan lazim",
  items: [
    {
      q: "Bagaimana membatalkan langganan?",
      a: "Langganan diurus dalam App Store (iOS) dan Google Play (Android). iPhone: Tetapan → nama anda → Langganan → Brainura → Batalkan Langganan. Android: Google Play → ikon profil → Pembayaran & langganan → Langganan → Brainura → Batalkan langganan. Premium kekal aktif hingga akhir tempoh yang telah dibayar.",
    },
    {
      q: "Premium sudah dibayar tetapi tidak berfungsi dalam aplikasi.",
      a: `Buka skrin Premium dalam aplikasi Brainura dan sentuh “Pulihkan pembelian”. Jika tidak berjaya, tutup aplikasi sepenuhnya dan buka semula. Masih tidak berfungsi? Tulis ke ${SUPPORT_EMAIL} dan lampirkan resit pembelian: kami akan selesaikan dalam 24 jam.`,
    },
    {
      q: "Bolehkah kemajuan dipindahkan antara iPhone dan Android?",
      a: "Belum lagi. Brainura tiada akaun, jadi kemajuan kekal pada peranti tempat ia dikumpul. Langganan dibeli melalui Apple atau Google, jadi pembelian pada satu platform tidak dipindahkan ke platform lain secara automatik.",
    },
    {
      q: "Apa berlaku kepada data saya jika saya memadam aplikasi?",
      a: `Apabila aplikasi dipadam, semua yang disimpan pada peranti turut dipadam. Jika anda mahu memadam kemajuan tetapi mengekalkan aplikasi, buka Tetapan → “Zon bahaya” → “Tetapkan semula kemajuan”. Jika anda juga mahu memadam data yang disegerakkan dengan pelayan kami, tulis ke ${SUPPORT_EMAIL} dengan subjek “Data Deletion Request”: kami akan memadamnya dalam 30 hari. Oleh kerana Brainura tiada akaun, sertakan nama samaran yang anda guna dalam aplikasi jika ada: dengan itu kami dapat mencari data anda.`,
    },
    {
      q: "Bagaimana mendapatkan bayaran balik?",
      a: "Bayaran balik langganan diputuskan terus oleh Apple dan Google: reportaproblem.apple.com (iOS) atau play.google.com/store/account (Android). Biasanya tempoh bil yang belum digunakan dikembalikan. Kami sendiri tidak dapat membayar balik pembelian yang dibuat di App Store atau Google Play.",
    },
    {
      q: "Sesuaikah Brainura untuk warga emas atau penghidap demensia?",
      a: "Brainura ialah aplikasi untuk latihan dan hiburan, bukan alat perubatan. Ia tidak bertujuan untuk mendiagnosis, merawat atau menyembuhkan gangguan kognitif. Jika ingatan atau pemikiran merisaukan anda, berbincanglah dengan doktor.",
    },
  ],
};
// العربية (05.12.2026): أسماء الأزرار كما في واجهة التطبيق بالعربية (settings.json / premium.json):
// «استعادة المشتريات»، «منطقة الخطر»، «إعادة ضبط التقدم». مسارات المتاجر — كما تظهر بالعربية في iOS و Google Play.
const AR: Support = {
  meta: { title: "الدعم", description: "دعم Brainura: راسلنا بالبريد الإلكتروني أو اقرأ الأسئلة الشائعة. إلغاء الاشتراك، واستعادة المشتريات، وحذف البيانات." },
  h1: { before: "نحن هنا ", accent: "لمساعدتك" },
  lead: "ستجد معظم الإجابات أدناه. وإن لم تجد ما تبحث عنه فراسلنا بالبريد الإلكتروني، ونردّ خلال يوم عمل واحد.",
  email: { title: "الدعم عبر البريد الإلكتروني", body: "راسلنا في أي وقت على العنوان أدناه، فنحن نقرأ كل رسالة." },
  faqTitle: "أسئلة شائعة",
  items: [
    {
      q: "كيف ألغي الاشتراك؟",
      a: "يُدار الاشتراك في App Store (iOS) و Google Play (Android). على iPhone: الإعدادات ← اسمك ← الاشتراكات ← Brainura ← إلغاء الاشتراك. على Android: Google Play ← رمز الملف الشخصي ← الدفعات والاشتراكات ← الاشتراكات ← Brainura ← إلغاء الاشتراك. يبقى Premium فعّالًا حتى نهاية الفترة المدفوعة.",
    },
    {
      q: "دفعت مقابل Premium لكنه لا يعمل في التطبيق.",
      a: `افتح شاشة Premium في تطبيق Brainura واضغط «استعادة المشتريات». إن لم ينجح ذلك فأغلق التطبيق تمامًا وافتحه من جديد. ما زال لا يعمل؟ راسلنا على ${SUPPORT_EMAIL} وأرفق إيصال الشراء، وسنحل المشكلة خلال 24 ساعة.`,
    },
    {
      q: "هل يمكن نقل التقدّم بين iPhone و Android؟",
      a: "ليس بعد. لا توجد حسابات في Brainura، لذلك يبقى التقدّم على الجهاز الذي جمعته عليه. والاشتراك يُشترى عبر Apple أو Google، فلا ينتقل الشراء من منصة إلى أخرى تلقائيًا.",
    },
    {
      q: "ماذا يحدث لبياناتي إذا حذفت التطبيق؟",
      a: `عند حذف التطبيق يُحذف كل ما حُفظ على الجهاز. وإن أردت مسح التقدّم مع إبقاء التطبيق فافتح الإعدادات ← «منطقة الخطر» ← «إعادة ضبط التقدم». وإن أردت أيضًا حذف البيانات المتزامنة مع خادمنا فراسلنا على ${SUPPORT_EMAIL} بعنوان «Data Deletion Request»، وسنحذفها خلال 30 يومًا. ولأن Brainura بلا حسابات، اذكر الاسم المستعار الذي تستخدمه في التطبيق إن وُجد، فبه نجد بياناتك.`,
    },
    {
      q: "كيف أسترد أموالي؟",
      a: "تقرّر Apple و Google استرداد مبلغ الاشتراك مباشرة: reportaproblem.apple.com (iOS) أو play.google.com/store/account (Android). عادةً يُستردّ مبلغ الفترة غير المستخدمة. لا يمكننا نحن استرداد مشتريات تمت في App Store أو Google Play.",
    },
    {
      q: "هل يناسب Brainura كبار السن أو المصابين بالخرف؟",
      a: "Brainura تطبيق للتدريب والتسلية، وليس أداة طبية. ولا يهدف إلى تشخيص الاضطرابات المعرفية أو علاجها أو الشفاء منها. إذا كانت ذاكرتك أو تفكيرك يقلقانك فتحدّث مع الطبيب.",
    },
  ],
};

// Filipino (05.12.2026): mga button gaya ng sa app (premium.json / settings.json): «I-restore ang mga binili»,
// «Delikadong bahagi», «I-reset ang pag-unlad». Walang Filipino ang iOS — Ingles ang mga pangalan sa iPhone.
const FIL: Support = {
  meta: { title: "Tulong", description: "Tulong sa Brainura: mag-email sa amin o tingnan ang mga madalas itanong. Pag-cancel ng subscription, pag-restore ng binili at pagbura ng datos." },
  h1: { before: "Nandito kami para ", accent: "tumulong" },
  lead: "Nasa ibaba ang karamihan sa mga sagot. Kung wala roon ang hinahanap mo, mag-email sa amin: sumasagot kami sa loob ng isang araw ng trabaho.",
  email: { title: "Tulong sa email", body: "Sumulat sa amin anumang oras sa address sa ibaba: binabasa namin ang bawat mensahe." },
  faqTitle: "Mga madalas itanong",
  items: [
    {
      q: "Paano i-cancel ang subscription?",
      a: "Ang subscription ay pinamamahalaan sa App Store (iOS) at Google Play (Android). iPhone: Settings → ang pangalan mo → Subscriptions → Brainura → Cancel Subscription. Android: Google Play → icon ng profile → Mga pagbabayad at subscription → Mga subscription → Brainura → Kanselahin ang subscription. Mananatiling aktibo ang Premium hanggang matapos ang bayad na panahon.",
    },
    {
      q: "Bayad na ang Premium pero hindi gumagana sa app.",
      a: `Buksan ang Premium screen sa Brainura app at pindutin ang “I-restore ang mga binili”. Kung hindi pa rin, isara nang buo ang app at buksan ulit. Ayaw pa rin? Sumulat sa ${SUPPORT_EMAIL} at ilakip ang resibo ng pagbili: aayusin namin ito sa loob ng 24 oras.`,
    },
    {
      q: "Puwede bang ilipat ang progress sa pagitan ng iPhone at Android?",
      a: "Hindi pa. Walang account ang Brainura, kaya nananatili ang progress sa device kung saan ito naipon. Binibili ang subscription sa Apple o Google, kaya hindi awtomatikong lumilipat sa kabilang platform ang biniling subscription.",
    },
    {
      q: "Ano ang mangyayari sa datos ko kapag binura ko ang app?",
      a: `Kapag binura ang app, mabubura rin ang lahat ng naka-save sa device. Kung gusto mong burahin ang progress pero panatilihin ang app, buksan ang Settings → “Delikadong bahagi” → “I-reset ang pag-unlad”. Kung gusto mo ring burahin ang datos na naka-sync sa server namin, sumulat sa ${SUPPORT_EMAIL} na may subject na “Data Deletion Request”: buburahin namin ito sa loob ng 30 araw. Dahil walang account ang Brainura, isama ang palayaw na ginamit mo sa app kung mayroon: sa ganoon, mahahanap namin ang datos mo.`,
    },
    {
      q: "Paano makakuha ng refund?",
      a: "Ang Apple at Google mismo ang nagpapasya sa refund ng subscription: reportaproblem.apple.com (iOS) o play.google.com/store/account (Android). Kadalasang ibinabalik ang hindi pa nagagamit na billing period. Hindi kami mismo makakapag-refund ng biniling ginawa sa App Store o Google Play.",
    },
    {
      q: "Angkop ba ang Brainura sa nakatatanda o sa may dementia?",
      a: "Ang Brainura ay app para sa pagsasanay at libangan, hindi medical device. Hindi ito para mag-diagnose, gumamot o magpagaling ng cognitive disorder. Kung nag-aalala ka sa memorya o pag-iisip, kumonsulta sa doktor.",
    },
  ],
};
// Català (05.12.2026): botons com a l'app (premium.json / settings.json): «Restaura les compres», «Zona de perill»,
// «Restableix el progrés». Rutes de les botigues tal com apareixen en català a iOS i Google Play.
const CA: Support = {
  meta: { title: "Ajuda", description: "Ajuda de Brainura: escriu-nos un correu o consulta les preguntes freqüents. Cancel·lar la subscripció, restaurar compres i esborrar dades." },
  h1: { before: "Som aquí per ", accent: "ajudar-te" },
  lead: "La majoria de respostes són a sota. Si no hi trobes la teva, escriu-nos un correu: responem en un dia laborable.",
  email: { title: "Ajuda per correu", body: "Escriu-nos quan vulguis a l'adreça de sota: llegim tots els missatges." },
  faqTitle: "Preguntes freqüents",
  items: [
    {
      q: "Com cancel·lo la subscripció?",
      a: "Les subscripcions es gestionen a l'App Store (iOS) i a Google Play (Android). iPhone: Configuració → el teu nom → Subscripcions → Brainura → Cancel·la la subscripció. Android: Google Play → icona del perfil → Pagaments i subscripcions → Subscripcions → Brainura → Cancel·la la subscripció. Premium continua actiu fins al final del període pagat.",
    },
    {
      q: "He pagat Premium però no funciona a l'app.",
      a: `Obre la pantalla Premium a l'app Brainura i toca «Restaura les compres». Si no funciona, tanca l'app del tot i torna-la a obrir. Encara no? Escriu a ${SUPPORT_EMAIL} i adjunta el rebut de la compra: ho resoldrem en 24 hores.`,
    },
    {
      q: "Puc passar el progrés entre iPhone i Android?",
      a: "Encara no. Brainura no té comptes, de manera que el progrés es queda al dispositiu on l'has acumulat. La subscripció es compra a través d'Apple o de Google, així que una compra en una plataforma no passa automàticament a l'altra.",
    },
    {
      q: "Què passa amb les meves dades si esborro l'app?",
      a: `Quan esborres l'app, també s'esborra tot el que estava desat al dispositiu. Si vols esborrar el progrés però conservar l'app, obre Configuració → «Zona de perill» → «Restableix el progrés». Si també vols esborrar les dades sincronitzades amb el nostre servidor, escriu a ${SUPPORT_EMAIL} amb l'assumpte «Data Deletion Request»: les esborrarem en 30 dies. Com que Brainura no té comptes, indica el sobrenom que fas servir a l'app, si en tens: així podrem trobar les teves dades.`,
    },
    {
      q: "Com aconsegueixo un reemborsament?",
      a: "Els reemborsaments de subscripcions els decideixen directament Apple i Google: reportaproblem.apple.com (iOS) o play.google.com/store/account (Android). Normalment es retorna el període de facturació no utilitzat. Nosaltres no podem reemborsar compres fetes a l'App Store o a Google Play.",
    },
    {
      q: "Brainura és adequada per a gent gran o per a persones amb demència?",
      a: "Brainura és una app d'entrenament i entreteniment, no un dispositiu mèdic. No serveix per diagnosticar, tractar ni curar trastorns cognitius. Si et preocupa la memòria o el pensament, parla-ne amb un metge.",
    },
  ],
};
// עברית (05.12.2026): שמות הכפתורים כמו באפליקציה (premium.json / settings.json): "שחזור רכישות", "אזור מסוכן",
// "איפוס ההתקדמות". נתיבי החנויות כפי שהם מופיעים בעברית ב-iOS וב-Google Play.
const HE: Support = {
  meta: { title: "תמיכה", description: "תמיכה ב-Brainura: אפשר לכתוב לנו במייל או לעיין בשאלות הנפוצות. ביטול מינוי, שחזור רכישות ומחיקת נתונים." },
  h1: { before: "אנחנו כאן ", accent: "לעזור" },
  lead: "רוב התשובות נמצאות למטה. אם התשובה שלך לא שם, כתבו לנו במייל: אנחנו עונים תוך יום עבודה.",
  email: { title: "תמיכה במייל", body: "אפשר לכתוב לנו בכל זמן לכתובת שלמטה: אנחנו קוראים כל הודעה." },
  faqTitle: "שאלות נפוצות",
  items: [
    {
      q: "איך מבטלים את המינוי?",
      a: "המינויים מנוהלים ב-App Store (iOS) וב-Google Play (Android). iPhone: הגדרות ← השם שלך ← מינויים ← Brainura ← ביטול המינוי. Android: Google Play ← סמל הפרופיל ← תשלומים ומינויים ← מינויים ← Brainura ← ביטול המינוי. Premium נשאר פעיל עד סוף התקופה ששולמה.",
    },
    {
      q: "שילמתי על Premium אבל הוא לא עובד באפליקציה.",
      a: `פותחים את מסך Premium באפליקציית Brainura ונוגעים ב"שחזור רכישות". אם זה לא עוזר, סוגרים את האפליקציה לגמרי ופותחים שוב. עדיין לא? כתבו ל-${SUPPORT_EMAIL} וצרפו את הקבלה על הרכישה: נסדר את זה תוך 24 שעות.`,
    },
    {
      q: "אפשר להעביר את ההתקדמות בין iPhone ל-Android?",
      a: "עדיין לא. ל-Brainura אין חשבונות, כך שההתקדמות נשארת במכשיר שבו נצברה. המינוי נקנה דרך Apple או Google, ולכן רכישה בפלטפורמה אחת לא עוברת אוטומטית לשנייה.",
    },
    {
      q: "מה קורה לנתונים שלי כשמוחקים את האפליקציה?",
      a: `כשמוחקים את האפליקציה, נמחק גם כל מה שנשמר במכשיר. כדי למחוק את ההתקדמות ולהשאיר את האפליקציה: הגדרות ← "אזור מסוכן" ← "איפוס ההתקדמות". כדי למחוק גם נתונים שסונכרנו לשרת שלנו, כתבו ל-${SUPPORT_EMAIL} עם הנושא "Data Deletion Request": נמחק אותם תוך 30 יום. מכיוון של-Brainura אין חשבונות, כדאי לציין את הכינוי שבו השתמשתם באפליקציה, אם יש: כך נמצא את הנתונים.`,
    },
    {
      q: "איך מקבלים החזר כספי?",
      a: "על החזרים של מינויים מחליטות Apple ו-Google ישירות: reportaproblem.apple.com (iOS) או play.google.com/store/account (Android). בדרך כלל מוחזרת תקופת החיוב שלא נוצלה. אנחנו עצמנו לא יכולים להחזיר כסף על רכישות ב-App Store או ב-Google Play.",
    },
    {
      q: "האם Brainura מתאימה למבוגרים או לאנשים עם דמנציה?",
      a: "Brainura היא אפליקציה לאימון ולהנאה, לא מכשיר רפואי. היא לא נועדה לאבחן, לטפל או לרפא הפרעות קוגניטיביות. אם הזיכרון או החשיבה מדאיגים אתכם, כדאי לדבר עם רופא.",
    },
  ],
};
// فارسی (05.12.2026): نام دکمه‌ها مثل اپلیکیشن (premium.json / settings.json): «بازیابی خریدها»، «منطقه‌ی خطر»،
// «بازنشانی پیشرفت». در ایران پرداخت از Google Play ممکن نیست — در پاسخ‌ها صادقانه گفته‌ایم.
const FA: Support = {
  meta: { title: "پشتیبانی", description: "پشتیبانی Brainura: به ما ایمیل بزنید یا پرسش‌های متداول را ببینید. لغو اشتراک، بازیابی خرید و حذف داده‌ها." },
  h1: { before: "ما اینجا هستیم تا ", accent: "کمک کنیم" },
  lead: "بیشتر پاسخ‌ها پایین‌تر است. اگر پاسختان را پیدا نکردید، به ما ایمیل بزنید: در یک روز کاری جواب می‌دهیم.",
  email: { title: "پشتیبانی با ایمیل", body: "هر وقت خواستید به نشانی زیر بنویسید: همه‌ی پیام‌ها را می‌خوانیم." },
  faqTitle: "پرسش‌های متداول",
  items: [
    {
      q: "اشتراک را چطور لغو کنم؟",
      a: "اشتراک‌ها در App Store (iOS) و Google Play (Android) مدیریت می‌شوند. iPhone: Settings ← نام شما ← Subscriptions ← Brainura ← Cancel Subscription. Android: Google Play ← تصویر نمایه ← پرداخت‌ها و اشتراک‌ها ← اشتراک‌ها ← Brainura ← لغو اشتراک. Premium تا پایان دوره‌ی پرداخت‌شده فعال می‌ماند.",
    },
    {
      q: "Premium را خریده‌ام ولی در اپلیکیشن کار نمی‌کند.",
      a: `صفحه‌ی Premium را در اپلیکیشن Brainura باز کنید و «بازیابی خریدها» را بزنید. اگر نشد، اپلیکیشن را کامل ببندید و دوباره باز کنید. باز هم کار نکرد؟ به ${SUPPORT_EMAIL} بنویسید و رسید خرید را ضمیمه کنید: ظرف 24 ساعت درستش می‌کنیم.`,
    },
    {
      q: "می‌شود پیشرفت را بین iPhone و Android منتقل کرد؟",
      a: "هنوز نه. Brainura حساب کاربری ندارد، پس پیشرفت روی دستگاهی می‌ماند که در آن جمع شده است. اشتراک از Apple یا Google خریده می‌شود و خرید روی یک پلتفرم خودکار به دیگری منتقل نمی‌شود.",
    },
    {
      q: "اگر اپلیکیشن را پاک کنم، داده‌هایم چه می‌شود؟",
      a: `با پاک کردن اپلیکیشن هر چه روی دستگاه ذخیره شده بود هم پاک می‌شود. اگر می‌خواهید پیشرفت را پاک کنید ولی اپلیکیشن بماند: تنظیمات ← «منطقه‌ی خطر» ← «بازنشانی پیشرفت». اگر می‌خواهید داده‌هایی که با سرور ما همگام شده‌اند هم پاک شوند، با موضوع «Data Deletion Request» به ${SUPPORT_EMAIL} بنویسید: ظرف 30 روز پاکشان می‌کنیم. چون Brainura حساب کاربری ندارد، اگر نام مستعاری در اپلیکیشن داشتید آن را هم بنویسید تا داده‌هایتان را پیدا کنیم.`,
    },
    {
      q: "چطور پولم را پس بگیرم؟",
      a: "درباره‌ی بازپرداخت اشتراک مستقیماً Apple و Google تصمیم می‌گیرند: reportaproblem.apple.com (iOS) یا play.google.com/store/account (Android). معمولاً دوره‌ی استفاده‌نشده بازپرداخت می‌شود. ما خودمان نمی‌توانیم خریدهای App Store یا Google Play را بازپرداخت کنیم.",
    },
    {
      q: "Brainura برای سالمندان یا افراد مبتلا به زوال عقل مناسب است؟",
      a: "Brainura اپلیکیشنی برای تمرین و سرگرمی است، نه وسیله‌ی پزشکی. برای تشخیص، درمان یا بهبود اختلال‌های شناختی ساخته نشده است. اگر حافظه یا فکرتان نگرانتان کرده، با پزشک صحبت کنید.",
    },
  ],
};
// اردو (05.12.2026): بٹنوں کے نام ایپ کی طرح (premium.json / settings.json): «خریداری بحال کریں»، «خطرناک علاقہ»، «پیش رفت ری سیٹ»۔
const UR: Support = {
  meta: { title: "مدد", description: "Brainura کی مدد: ہمیں ای میل کریں یا عام سوالات دیکھیں۔ سبسکرپشن منسوخ کرنا، خریداری بحال کرنا اور ڈیٹا حذف کرنا۔" },
  h1: { before: "ہم یہاں ہیں ", accent: "مدد کے لیے" },
  lead: "زیادہ تر جوابات نیچے ہیں۔ اگر جواب نہ ملے تو ہمیں ای میل کریں: ہم ایک کاروباری دن میں جواب دیتے ہیں۔",
  email: { title: "ای میل سے مدد", body: "جب چاہیں نیچے والے پتے پر لکھیں: ہم ہر پیغام پڑھتے ہیں۔" },
  faqTitle: "اکثر پوچھے جانے والے سوالات",
  items: [
    {
      q: "سبسکرپشن کیسے منسوخ کریں؟",
      a: "سبسکرپشنز App Store (iOS) اور Google Play (Android) میں سنبھالی جاتی ہیں۔ iPhone: Settings ← آپ کا نام ← Subscriptions ← Brainura ← Cancel Subscription۔ Android: Google Play ← پروفائل تصویر ← ادائیگیاں اور سبسکرپشنز ← سبسکرپشنز ← Brainura ← سبسکرپشن منسوخ کریں۔ پریمیم ادا شدہ مدت کے آخر تک چلتا رہتا ہے۔",
    },
    {
      q: "پریمیم خریدا لیکن ایپ میں کام نہیں کر رہا۔",
      a: `Brainura ایپ میں پریمیم کا صفحہ کھولیں اور «خریداری بحال کریں» دبائیں۔ اگر کام نہ بنے تو ایپ پوری طرح بند کر کے دوبارہ کھولیں۔ پھر بھی نہیں؟ ${SUPPORT_EMAIL} پر خریداری کی رسید کے ساتھ لکھیں: ہم 24 گھنٹے میں ٹھیک کر دیں گے۔`,
    },
    {
      q: "کیا iPhone اور Android کے درمیان پیش رفت منتقل ہو سکتی ہے؟",
      a: "ابھی نہیں۔ Brainura میں اکاؤنٹ نہیں، اس لیے پیش رفت اسی آلے پر رہتی ہے جہاں جمع ہوئی۔ سبسکرپشن Apple یا Google سے خریدی جاتی ہے اور ایک پلیٹ فارم کی خریداری خود بخود دوسرے پر نہیں جاتی۔",
    },
    {
      q: "ایپ ڈیلیٹ کرنے پر میرے ڈیٹا کا کیا ہوتا ہے؟",
      a: `ایپ ہٹانے سے آلے پر محفوظ سب کچھ بھی مٹ جاتا ہے۔ اگر پیش رفت مٹانی ہے مگر ایپ رکھنی ہے: سیٹنگز ← «خطرناک علاقہ» ← «پیش رفت ری سیٹ»۔ اگر ہمارے سرور سے ہم آہنگ ڈیٹا بھی حذف کروانا ہے تو «Data Deletion Request» کے عنوان سے ${SUPPORT_EMAIL} پر لکھیں: ہم 30 دن میں حذف کر دیں گے۔ چونکہ Brainura میں اکاؤنٹ نہیں، اگر ایپ میں آپ کا کوئی نک نیم تھا تو وہ بھی لکھیں تاکہ ڈیٹا ڈھونڈا جا سکے۔`,
    },
    {
      q: "رقم واپس کیسے ملے گی؟",
      a: "سبسکرپشن کی رقم واپسی کا فیصلہ براہِ راست Apple اور Google کرتے ہیں: reportaproblem.apple.com (iOS) یا play.google.com/store/account (Android)۔ عام طور پر غیر استعمال شدہ مدت کی رقم واپس ہو جاتی ہے۔ ہم خود App Store یا Google Play کی خریداری واپس نہیں کر سکتے۔",
    },
    {
      q: "کیا Brainura بزرگوں یا ڈیمنشیا کے مریضوں کے لیے موزوں ہے؟",
      a: "Brainura ورزش اور تفریح کی ایپ ہے، طبی آلہ نہیں۔ یہ ذہنی بیماریوں کی تشخیص، علاج یا بہتری کے لیے نہیں بنی۔ اگر یادداشت یا سوچ کے بارے میں فکر ہے تو ڈاکٹر سے بات کریں۔",
    },
  ],
};
// हिन्दी (05.12.2026): बटनों के नाम ऐप जैसे (premium.json / settings.json): «ख़रीदारी वापस पाएँ», «ख़तरे का क्षेत्र», «प्रगति रीसेट करें»।
const HI: Support = {
  meta: { title: "सहायता", description: "Brainura सहायता: हमें ईमेल करें या आम सवाल देखें। सदस्यता रद्द करना, ख़रीदारी वापस पाना और डेटा हटाना।" },
  h1: { before: "हम यहाँ हैं ", accent: "मदद के लिए" },
  lead: "ज़्यादातर जवाब नीचे हैं। जवाब न मिले तो हमें ईमेल करें: हम एक कामकाजी दिन में जवाब देते हैं।",
  email: { title: "ईमेल से सहायता", body: "जब चाहें नीचे दिए पते पर लिखें: हम हर संदेश पढ़ते हैं।" },
  faqTitle: "अक्सर पूछे जाने वाले सवाल",
  items: [
    {
      q: "सदस्यता कैसे रद्द करें?",
      a: "सदस्यताएँ App Store (iOS) और Google Play (Android) में संभाली जाती हैं। iPhone: Settings → आपका नाम → Subscriptions → Brainura → Cancel Subscription। Android: Google Play → प्रोफ़ाइल फ़ोटो → पेमेंट और सदस्यताएँ → सदस्यताएँ → Brainura → सदस्यता रद्द करें। Premium चुकाई गई अवधि के अंत तक चलता रहता है।",
    },
    {
      q: "Premium ख़रीदा, लेकिन ऐप में काम नहीं कर रहा।",
      a: `Brainura ऐप में Premium पेज खोलें और «ख़रीदारी वापस पाएँ» दबाएँ। काम न बने तो ऐप पूरी तरह बंद करके फिर खोलें। फिर भी नहीं? ${SUPPORT_EMAIL} पर ख़रीद की रसीद के साथ लिखें: हम 24 घंटे में ठीक कर देंगे।`,
    },
    {
      q: "क्या iPhone और Android के बीच प्रगति ले जा सकते हैं?",
      a: "अभी नहीं। Brainura में खाता नहीं है, इसलिए प्रगति उसी डिवाइस पर रहती है जहाँ जमा हुई। सदस्यता Apple या Google से ख़रीदी जाती है और एक प्लेटफ़ॉर्म की ख़रीद अपने आप दूसरे पर नहीं जाती।",
    },
    {
      q: "ऐप हटाने पर मेरे डेटा का क्या होता है?",
      a: `ऐप हटाने से डिवाइस पर सेव सब कुछ भी मिट जाता है। अगर प्रगति मिटानी है पर ऐप रखना है: सेटिंग → «ख़तरे का क्षेत्र» → «प्रगति रीसेट करें»। अगर हमारे सर्वर से सिंक हुआ डेटा भी हटवाना है तो «Data Deletion Request» विषय के साथ ${SUPPORT_EMAIL} पर लिखें: हम 30 दिन में हटा देंगे। Brainura में खाता नहीं है, इसलिए ऐप में आपका कोई निकनेम था तो वह भी लिखें ताकि डेटा ढूँढा जा सके।`,
    },
    {
      q: "पैसे वापस कैसे मिलेंगे?",
      a: "सदस्यता के पैसे वापस करने का फ़ैसला सीधे Apple और Google करते हैं: reportaproblem.apple.com (iOS) या play.google.com/store/account (Android)। आम तौर पर बिना इस्तेमाल हुई अवधि के पैसे लौट आते हैं। हम ख़ुद App Store या Google Play की ख़रीद वापस नहीं कर सकते।",
    },
    {
      q: "क्या Brainura बुज़ुर्गों या डिमेंशिया वाले लोगों के लिए सही है?",
      a: "Brainura कसरत और मनोरंजन का ऐप है, मेडिकल डिवाइस नहीं। यह संज्ञानात्मक विकारों की पहचान, इलाज या सुधार के लिए नहीं बना। याददाश्त या सोच को लेकर चिंता हो तो डॉक्टर से बात करें।",
    },
  ],
};
// मराठी (05.12.2026): बटणांची नावे ॲपप्रमाणे (premium.json / settings.json): «खरेदी पुनर्संचयित करा», «धोक्याचा विभाग», «प्रगती रीसेट करा».
const MR: Support = {
  meta: { title: "मदत", description: "Brainura मदत: आम्हाला ईमेल करा किंवा नेहमीचे प्रश्न पाहा. सदस्यता रद्द करणे, खरेदी पुनर्संचयित करणे आणि डेटा हटवणे." },
  h1: { before: "आम्ही इथे आहोत ", accent: "मदतीसाठी" },
  lead: "बहुतेक उत्तरे खाली आहेत. उत्तर न मिळाल्यास आम्हाला ईमेल करा: आम्ही एका कामकाजाच्या दिवसात उत्तर देतो.",
  email: { title: "ईमेलद्वारे मदत", body: "हवे तेव्हा खालील पत्त्यावर लिहा: आम्ही प्रत्येक संदेश वाचतो." },
  faqTitle: "नेहमी विचारले जाणारे प्रश्न",
  items: [
    {
      q: "सदस्यता कशी रद्द करावी?",
      a: "सदस्यता App Store (iOS) आणि Google Play (Android) मध्ये व्यवस्थापित होतात. iPhone: Settings → तुमचे नाव → Subscriptions → Brainura → Cancel Subscription. Android: Google Play → प्रोफाइल फोटो → पेमेंट आणि सदस्यता → सदस्यता → Brainura → सदस्यता रद्द करा. Premium भरलेल्या कालावधीच्या शेवटपर्यंत चालू राहते.",
    },
    {
      q: "Premium घेतले, पण ॲपमध्ये चालत नाही.",
      a: `Brainura ॲपमध्ये Premium पेज उघडा आणि «खरेदी पुनर्संचयित करा» दाबा. तरीही न झाल्यास ॲप पूर्ण बंद करून पुन्हा उघडा. अजूनही नाही? ${SUPPORT_EMAIL} वर खरेदीच्या पावतीसह लिहा: आम्ही 24 तासांत दुरुस्त करू.`,
    },
    {
      q: "iPhone आणि Android मध्ये प्रगती हलवता येते का?",
      a: "अजून नाही. Brainura मध्ये खाते नाही, त्यामुळे प्रगती ज्या डिव्हाइसवर जमा झाली तिथेच राहते. सदस्यता Apple किंवा Google कडून घेतली जाते आणि एका प्लॅटफॉर्मवरील खरेदी आपोआप दुसऱ्यावर जात नाही.",
    },
    {
      q: "ॲप काढल्यावर माझ्या डेटाचे काय होते?",
      a: `ॲप काढल्याने डिव्हाइसवर जतन केलेले सर्व काही मिटते. प्रगती मिटवायची पण ॲप ठेवायचे असल्यास: सेटिंग्ज → «धोक्याचा विभाग» → «प्रगती रीसेट करा». आमच्या सर्व्हरशी सिंक झालेला डेटाही हटवायचा असल्यास «Data Deletion Request» या विषयासह ${SUPPORT_EMAIL} वर लिहा: आम्ही 30 दिवसांत हटवू. Brainura मध्ये खाते नाही, म्हणून ॲपमध्ये तुमचे टोपणनाव असल्यास तेही लिहा, म्हणजे डेटा शोधता येईल.`,
    },
    {
      q: "पैसे परत कसे मिळतील?",
      a: "सदस्यतेचे पैसे परत करण्याचा निर्णय थेट Apple आणि Google घेतात: reportaproblem.apple.com (iOS) किंवा play.google.com/store/account (Android). सहसा न वापरलेल्या कालावधीचे पैसे परत मिळतात. आम्ही स्वतः App Store किंवा Google Play ची खरेदी परत करू शकत नाही.",
    },
    {
      q: "Brainura ज्येष्ठांसाठी किंवा स्मृतिभ्रंश असलेल्यांसाठी योग्य आहे का?",
      a: "Brainura हे व्यायाम आणि मनोरंजनाचे ॲप आहे, वैद्यकीय उपकरण नाही. ते बोधात्मक विकारांचे निदान, उपचार किंवा सुधारणा करण्यासाठी बनलेले नाही. स्मरणशक्ती किंवा विचारांबद्दल चिंता वाटल्यास डॉक्टरांशी बोला.",
    },
  ],
};
// नेपाली (06.12.2026): बटनका नाम एपजस्तै (premium.json / settings.json): «खरिद पुनर्स्थापना गर्नुहोस्», «जोखिम क्षेत्र», «प्रगति रिसेट गर्नुहोस्»।
const NE: Support = {
  meta: { title: "सहयोग", description: "Brainura सहयोग: हामीलाई इमेल गर्नुहोस् वा बारम्बार सोधिने प्रश्न हेर्नुहोस्। सदस्यता रद्द, खरिद पुनर्स्थापना र डेटा मेटाउने।" },
  h1: { before: "हामी यहाँ छौं ", accent: "सहयोगका लागि" },
  lead: "धेरैजसो उत्तर तल छन्। उत्तर नभेटिए हामीलाई इमेल गर्नुहोस्: हामी एक कार्यदिवसभित्र जवाफ दिन्छौं।",
  email: { title: "इमेलमार्फत सहयोग", body: "जुनसुकै बेला तलको ठेगानामा लेख्नुहोस्: हामी हरेक सन्देश पढ्छौं।" },
  faqTitle: "बारम्बार सोधिने प्रश्नहरू",
  items: [
    {
      q: "सदस्यता कसरी रद्द गर्ने?",
      a: "सदस्यताहरू App Store (iOS) र Google Play (Android) मा व्यवस्थापन हुन्छन्। iPhone: Settings → तपाईंको नाम → Subscriptions → Brainura → Cancel Subscription। Android: Google Play → प्रोफाइल फोटो → भुक्तानी र सदस्यता → सदस्यता → Brainura → सदस्यता रद्द गर्नुहोस्। Premium भुक्तानी गरिएको अवधिको अन्त्यसम्म चलिरहन्छ।",
    },
    {
      q: "Premium किनें, तर एपमा काम गरेन।",
      a: `Brainura एपमा Premium पृष्ठ खोल्नुहोस् र «खरिद पुनर्स्थापना गर्नुहोस्» थिच्नुहोस्। नभए एप पूरै बन्द गरेर फेरि खोल्नुहोस्। अझै भएन? ${SUPPORT_EMAIL} मा खरिदको रसिदसहित लेख्नुहोस्: हामी 24 घण्टाभित्र मिलाउँछौं।`,
    },
    {
      q: "के iPhone र Android बीच प्रगति सार्न सकिन्छ?",
      a: "अहिले सकिँदैन। Brainura मा खाता छैन, त्यसैले प्रगति जुन उपकरणमा जम्मा भयो त्यहीँ रहन्छ। सदस्यता Apple वा Google बाट किनिन्छ र एउटा प्लेटफर्मको खरिद आफैं अर्कोमा जाँदैन।",
    },
    {
      q: "एप हटाउँदा मेरो डेटाको के हुन्छ?",
      a: `एप हटाउँदा उपकरणमा सुरक्षित सबै कुरा पनि मेटिन्छ। प्रगति मेटाउने तर एप राख्ने हो भने: सेटिङ → «जोखिम क्षेत्र» → «प्रगति रिसेट गर्नुहोस्»। हाम्रो सर्भरसँग सिङ्क भएको डेटा पनि मेटाउनुपर्छ भने «Data Deletion Request» विषयसहित ${SUPPORT_EMAIL} मा लेख्नुहोस्: हामी 30 दिनभित्र मेटाउँछौं। Brainura मा खाता नभएकाले एपमा तपाईंको उपनाम थियो भने त्यो पनि लेख्नुहोस्, ताकि डेटा भेटियोस्।`,
    },
    {
      q: "पैसा कसरी फिर्ता पाइन्छ?",
      a: "सदस्यताको पैसा फिर्ताबारे निर्णय सिधै Apple र Google ले गर्छन्: reportaproblem.apple.com (iOS) वा play.google.com/store/account (Android)। सामान्यतया प्रयोग नभएको अवधिको पैसा फिर्ता हुन्छ। हामी आफैं App Store वा Google Play को खरिद फिर्ता गर्न सक्दैनौं।",
    },
    {
      q: "के Brainura ज्येष्ठ नागरिक वा डिमेन्सिया भएकाहरूका लागि उपयुक्त छ?",
      a: "Brainura व्यायाम र मनोरञ्जनको एप हो, चिकित्सा उपकरण होइन। यो संज्ञानात्मक विकारको निदान, उपचार वा सुधारका लागि बनेको होइन। स्मरण शक्ति वा सोचबारे चिन्ता छ भने चिकित्सकसँग कुरा गर्नुहोस्।",
    },
  ],
};
// বাংলা (06.12.2026): বোতামের নাম অ্যাপের মতো (premium.json / settings.json): «ক্রয় পুনরুদ্ধার করুন», «বিপজ্জনক এলাকা», «অগ্রগতি রিসেট»।
const BN: Support = {
  meta: { title: "সহায়তা", description: "Brainura সহায়তা: আমাদের ইমেল করুন বা সচরাচর জিজ্ঞাসা দেখুন। সাবস্ক্রিপশন বাতিল, ক্রয় পুনরুদ্ধার আর ডেটা মুছে ফেলা।" },
  h1: { before: "আমরা এখানে আছি ", accent: "সাহায্যের জন্য" },
  lead: "বেশিরভাগ উত্তর নিচে আছে। উত্তর না পেলে আমাদের ইমেল করুন: আমরা এক কর্মদিবসের মধ্যে উত্তর দিই।",
  email: { title: "ইমেলে সহায়তা", body: "যখন খুশি নিচের ঠিকানায় লিখুন: আমরা প্রতিটি বার্তা পড়ি।" },
  faqTitle: "সচরাচর জিজ্ঞাসা",
  items: [
    {
      q: "সাবস্ক্রিপশন কীভাবে বাতিল করব?",
      a: "সাবস্ক্রিপশন App Store (iOS) আর Google Play (Android)-এ পরিচালিত হয়। iPhone: Settings → আপনার নাম → Subscriptions → Brainura → Cancel Subscription। Android: Google Play → প্রোফাইল ছবি → পেমেন্ট ও সাবস্ক্রিপশন → সাবস্ক্রিপশন → Brainura → সাবস্ক্রিপশন বাতিল করুন। Premium পরিশোধিত মেয়াদের শেষ পর্যন্ত চালু থাকে।",
    },
    {
      q: "Premium কিনেছি, কিন্তু অ্যাপে কাজ করছে না।",
      a: `Brainura অ্যাপে Premium পেজ খুলুন আর «ক্রয় পুনরুদ্ধার করুন» চাপুন। না হলে অ্যাপ পুরোপুরি বন্ধ করে আবার খুলুন। এখনো না? ${SUPPORT_EMAIL}-এ কেনার রসিদসহ লিখুন: আমরা 24 ঘণ্টার মধ্যে ঠিক করে দেব।`,
    },
    {
      q: "iPhone আর Android-এর মধ্যে অগ্রগতি সরানো যায়?",
      a: "এখনো না। Brainura-তে অ্যাকাউন্ট নেই, তাই অগ্রগতি যে ডিভাইসে জমেছে সেখানেই থাকে। সাবস্ক্রিপশন Apple বা Google থেকে কেনা হয় আর এক প্ল্যাটফর্মের কেনা নিজে থেকে অন্যটিতে যায় না।",
    },
    {
      q: "অ্যাপ মুছলে আমার ডেটার কী হয়?",
      a: `অ্যাপ মুছলে ডিভাইসে সংরক্ষিত সবকিছুও মুছে যায়। অগ্রগতি মুছতে চান কিন্তু অ্যাপ রাখতে চান: সেটিংস → «বিপজ্জনক এলাকা» → «অগ্রগতি রিসেট»। আমাদের সার্ভারে সিঙ্ক হওয়া ডেটাও মুছতে চাইলে «Data Deletion Request» বিষয় দিয়ে ${SUPPORT_EMAIL}-এ লিখুন: আমরা 30 দিনের মধ্যে মুছে দেব। Brainura-তে অ্যাকাউন্ট নেই, তাই অ্যাপে আপনার কোনো ডাকনাম থাকলে সেটিও লিখুন, যাতে ডেটা খুঁজে পাওয়া যায়।`,
    },
    {
      q: "টাকা ফেরত কীভাবে পাব?",
      a: "সাবস্ক্রিপশনের টাকা ফেরতের সিদ্ধান্ত সরাসরি Apple আর Google নেয়: reportaproblem.apple.com (iOS) বা play.google.com/store/account (Android)। সাধারণত অব্যবহৃত মেয়াদের টাকা ফেরত হয়। আমরা নিজেরা App Store বা Google Play-এর কেনা ফেরত দিতে পারি না।",
    },
    {
      q: "Brainura কি বয়স্ক বা ডিমেনশিয়ায় আক্রান্তদের জন্য উপযুক্ত?",
      a: "Brainura ব্যায়াম আর বিনোদনের অ্যাপ, চিকিৎসা যন্ত্র নয়। এটি জ্ঞানীয় সমস্যার নির্ণয়, চিকিৎসা বা উন্নতির জন্য তৈরি নয়। স্মৃতি বা চিন্তা নিয়ে দুশ্চিন্তা থাকলে চিকিৎসকের সঙ্গে কথা বলুন।",
    },
  ],
};
// தமிழ் (06.12.2026): பொத்தான் பெயர்கள் செயலியில் உள்ளபடி (premium.json / settings.json): «வாங்கியவற்றை மீட்டெடு», «ஆபத்துப் பகுதி», «முன்னேற்றத்தை மீட்டமை».
const TA: Support = {
  meta: { title: "உதவி", description: "Brainura உதவி: எங்களுக்கு மின்னஞ்சல் அனுப்புங்கள் அல்லது அடிக்கடி கேட்கப்படும் கேள்விகளைப் பாருங்கள். சந்தா ரத்து, வாங்கியவற்றை மீட்டெடுத்தல், தரவு நீக்கம்." },
  h1: { before: "உதவத் ", accent: "தயார்" },
  lead: "பெரும்பாலான பதில்கள் கீழே உள்ளன. பதில் கிடைக்கவில்லை என்றால் எங்களுக்கு மின்னஞ்சல் அனுப்புங்கள்: ஒரு வேலை நாளுக்குள் பதிலளிக்கிறோம்.",
  email: { title: "மின்னஞ்சல் வழி உதவி", body: "எப்போது வேண்டுமானாலும் கீழே உள்ள முகவரிக்கு எழுதுங்கள்: ஒவ்வொரு செய்தியையும் படிக்கிறோம்." },
  faqTitle: "அடிக்கடி கேட்கப்படும் கேள்விகள்",
  items: [
    {
      q: "சந்தாவை எப்படி ரத்து செய்வது?",
      a: "சந்தாக்கள் App Store (iOS) மற்றும் Google Play (Android) வழியாக நிர்வகிக்கப்படுகின்றன. iPhone: Settings → உங்கள் பெயர் → Subscriptions → Brainura → Cancel Subscription. Android: Google Play → சுயவிவரப் படம் → பேமெண்ட்டுகளும் சந்தாக்களும் → சந்தாக்கள் → Brainura → சந்தாவை ரத்துசெய். பணம் செலுத்திய காலம் முடியும் வரை Premium இயங்கும்.",
    },
    {
      q: "Premium வாங்கினேன், ஆனால் செயலியில் வேலை செய்யவில்லை.",
      a: `Brainura செயலியில் Premium பக்கத்தைத் திறந்து «வாங்கியவற்றை மீட்டெடு» என்பதைத் தொடுங்கள். பலனில்லை என்றால் செயலியை முழுவதுமாக மூடி மீண்டும் திறவுங்கள். இன்னும் இல்லையா? வாங்கியதற்கான ரசீதுடன் ${SUPPORT_EMAIL}-க்கு எழுதுங்கள்: 24 மணி நேரத்துக்குள் சரிசெய்வோம்.`,
    },
    {
      q: "iPhone-க்கும் Android-க்கும் இடையே முன்னேற்றத்தை மாற்ற முடியுமா?",
      a: "இப்போதைக்கு இல்லை. Brainura-வில் கணக்குகள் இல்லை, எனவே முன்னேற்றம் அது சேர்ந்த சாதனத்திலேயே இருக்கும். சந்தா Apple அல்லது Google வழியாக வாங்கப்படுகிறது, ஒரு தளத்தில் வாங்கியது தானாக மற்றொன்றுக்குச் செல்லாது.",
    },
    {
      q: "செயலியை நீக்கினால் என் தரவுக்கு என்ன ஆகும்?",
      a: `செயலியை நீக்கினால் சாதனத்தில் சேமிக்கப்பட்ட அனைத்தும் நீங்கிவிடும். முன்னேற்றத்தை நீக்கிச் செயலியை வைத்திருக்க: அமைப்புகள் → «ஆபத்துப் பகுதி» → «முன்னேற்றத்தை மீட்டமை». எங்கள் சர்வருடன் ஒத்திசைக்கப்பட்ட தரவையும் நீக்க «Data Deletion Request» என்ற தலைப்புடன் ${SUPPORT_EMAIL}-க்கு எழுதுங்கள்: 30 நாட்களுக்குள் நீக்குவோம். Brainura-வில் கணக்குகள் இல்லை, எனவே செயலியில் உங்களுக்குப் புனைப்பெயர் இருந்தால் அதையும் குறிப்பிடுங்கள், தரவைக் கண்டுபிடிக்க அது உதவும்.`,
    },
    {
      q: "பணத்தைத் திரும்பப் பெறுவது எப்படி?",
      a: "சந்தாக்களுக்கான பணத்தைத் திரும்பத் தருவதை Apple, Google நேரடியாக முடிவு செய்கின்றன: reportaproblem.apple.com (iOS) அல்லது play.google.com/store/account (Android). பொதுவாகப் பயன்படுத்தாத காலத்துக்கான பணம் திரும்பக் கிடைக்கும். App Store அல்லது Google Play-இல் வாங்கியவற்றுக்கு நாங்களே பணம் திருப்பித் தர முடியாது.",
    },
    {
      q: "Brainura முதியவர்களுக்கு அல்லது டிமென்ஷியா உள்ளவர்களுக்கு ஏற்றதா?",
      a: "Brainura ஒரு பயிற்சி மற்றும் பொழுதுபோக்குச் செயலி, மருத்துவக் கருவி அல்ல. அறிவாற்றல் பிரச்சினைகளைக் கண்டறிய, குணப்படுத்த அல்லது மேம்படுத்த இது உருவாக்கப்படவில்லை. நினைவு அல்லது சிந்தனை பற்றிக் கவலை இருந்தால் மருத்துவரிடம் பேசுங்கள்.",
    },
  ],
};

// తెలుగు (06.12.2026): బటన్ పేర్లు యాప్‌లో ఉన్నట్లే (premium.json / settings.json): «కొనుగోళ్లను పునరుద్ధరించు», «ప్రమాదకర విభాగం», «పురోగతిని రీసెట్ చేయి».
const TE: Support = {
  meta: { title: "సహాయం", description: "Brainura సహాయం: మాకు ఈమెయిల్ పంపండి లేదా తరచుగా అడిగే ప్రశ్నలు చూడండి. సబ్‌స్క్రిప్షన్ రద్దు, కొనుగోళ్ల పునరుద్ధరణ, డేటా, రీఫండ్." },
  h1: { before: "సహాయం చేయడానికి ", accent: "సిద్ధం" },
  lead: "చాలా సమాధానాలు కింద ఉన్నాయి. మీకు కావలసింది దొరకకపోతే మాకు ఈమెయిల్ పంపండి: ఒక పని దినంలోపు జవాబిస్తాం.",
  email: { title: "ఈమెయిల్ ద్వారా సహాయం", body: "ఎప్పుడైనా కింది చిరునామాకు రాయండి: ప్రతి సందేశాన్నీ మేము చదువుతాం." },
  faqTitle: "తరచుగా అడిగే ప్రశ్నలు",
  items: [
    {
      q: "సబ్‌స్క్రిప్షన్‌ను ఎలా రద్దు చేయాలి?",
      a: "సబ్‌స్క్రిప్షన్‌లను App Store (iOS), Google Play (Android) నిర్వహిస్తాయి. iPhoneలో: Settings → మీ పేరు → Subscriptions → Brainura → Cancel Subscription. Androidలో: Google Play → ప్రొఫైల్ చిత్రం → పేమెంట్‌లు, సబ్‌స్క్రిప్షన్‌లు → సబ్‌స్క్రిప్షన్‌లు → Brainura → సబ్‌స్క్రిప్షన్‌ను రద్దు చేయండి. ప్రస్తుత బిల్లింగ్ వ్యవధి ముగిసే వరకు Premium అందుబాటులో ఉంటుంది.",
    },
    {
      q: "Premium కొన్నాను, కానీ యాప్‌లో పనిచేయడం లేదు.",
      a: `Brainura యాప్‌లో Premium స్క్రీన్‌ను తెరిచి «కొనుగోళ్లను పునరుద్ధరించు» నొక్కండి. ఫలితం లేకపోతే యాప్‌ను పూర్తిగా మూసి మళ్లీ తెరవండి. ఇంకా పనిచేయకపోతే కొనుగోలు రసీదుతో ${SUPPORT_EMAIL} కు రాయండి: 24 గంటల్లోపు పరిశీలిస్తాం.`,
    },
    {
      q: "iPhone, Android మధ్య పురోగతిని బదిలీ చేయవచ్చా?",
      a: "ప్రస్తుతానికి కుదరదు. Brainura యాప్‌లో ఖాతాలు లేవు, కాబట్టి పురోగతి అది సాధించిన పరికరంలోనే ఉంటుంది. సబ్‌స్క్రిప్షన్‌ను Apple లేదా Google ద్వారా కొంటారు, కాబట్టి ఒక ప్లాట్‌ఫామ్‌లో చేసిన కొనుగోలు మరో ప్లాట్‌ఫామ్‌కు ఆటోమేటిక్‌గా బదిలీ కాదు.",
    },
    {
      q: "యాప్‌ను తొలగిస్తే నా డేటా ఏమవుతుంది?",
      a: `యాప్‌ను తొలగిస్తే పరికరంలో సేవ్ అయిన ప్రతిదీ పోతుంది. యాప్‌ను ఉంచుకుని పురోగతిని మాత్రమే తొలగించడానికి: సెట్టింగ్‌లు → «ప్రమాదకర విభాగం» → «పురోగతిని రీసెట్ చేయి». మా సర్వర్‌లకు సింక్ అయిన డేటాను కూడా తొలగించాలంటే «Data Deletion Request» అనే విషయంతో ${SUPPORT_EMAIL} కు రాయండి: 30 రోజుల్లోపు తొలగిస్తాం. Brainura యాప్‌లో ఖాతాలు లేవు, కాబట్టి మీ డేటాను కనుగొనడానికి, మీరు పెట్టుకుని ఉంటే, యాప్‌లోని మీ నిక్‌నేమ్ కూడా రాయండి.`,
    },
    {
      q: "రీఫండ్ ఎలా పొందాలి?",
      a: "సబ్‌స్క్రిప్షన్ రీఫండ్‌లను Apple, Google నేరుగా నిర్ణయిస్తాయి: reportaproblem.apple.com (iOS) లేదా play.google.com/store/account (Android). సాధారణంగా వాడని వ్యవధికి రీఫండ్ ఆమోదిస్తారు. App Store / Google Play కొనుగోళ్లకు మేము స్వయంగా రీఫండ్ చేయలేము.",
    },
    {
      q: "Brainura వృద్ధులకు లేదా డిమెన్షియా ఉన్నవారికి తగినదేనా?",
      a: "Brainura శిక్షణ, వినోదం కోసం ఉన్న యాప్, వైద్య పరికరం కాదు. ఇది ఏ జ్ఞాన సంబంధ సమస్యనైనా నిర్ధారించడానికి, చికిత్స చేయడానికి లేదా నయం చేయడానికి ఉద్దేశించినది కాదు. జ్ఞాపకశక్తి లేదా ఆలోచనా సామర్థ్యం తగ్గుతోందని ఆందోళన ఉంటే అర్హత ఉన్న వైద్యుడిని సంప్రదించండి.",
    },
  ],
};

// ગુજરાતી (07.12.2026): બટનનાં નામ ઍપ પ્રમાણે (premium.json / settings.json). Флаг `gujaratiLocale` пока OFF — названия сверены с переводом ઍપ.
const GU: Support = {
  meta: { title: "મદદ", description: "Brainura મદદ: અમને ઇમેઇલ કરો અથવા વારંવાર પૂછાતા પ્રશ્નો જુઓ. સબ્સ્ક્રિપ્શન રદ કરવું, ખરીદી પુનઃસ્થાપિત કરવી, ડેટા અને રિફંડ." },
  h1: { before: "મદદ માટે ", accent: "તૈયાર" },
  lead: "મોટા ભાગના જવાબો નીચે છે. તમને જોઈતું ન મળે તો અમને ઇમેઇલ કરો: એક કામકાજી દિવસમાં જવાબ આપીએ છીએ.",
  email: { title: "ઇમેઇલથી મદદ", body: "ગમે ત્યારે નીચેના સરનામે લખો: દરેક સંદેશ અમે વાંચીએ છીએ." },
  faqTitle: "વારંવાર પૂછાતા પ્રશ્નો",
  items: [
    {
      q: "સબ્સ્ક્રિપ્શન કેવી રીતે રદ કરવું?",
      a: "સબ્સ્ક્રિપ્શન App Store (iOS) અને Google Play (Android) સંભાળે છે. iPhone પર: Settings → તમારું નામ → Subscriptions → Brainura → Cancel Subscription. Android પર: Google Play → પ્રોફાઇલ ફોટો → ચુકવણી અને સબ્સ્ક્રિપ્શન → સબ્સ્ક્રિપ્શન → Brainura → સબ્સ્ક્રિપ્શન રદ કરો. ચાલુ બિલિંગ સમયગાળો પૂરો થાય ત્યાં સુધી Premium મળતું રહે છે.",
    },
    {
      q: "મેં Premium ખરીદ્યું, પણ ઍપમાં ચાલતું નથી.",
      a: `Brainura ઍપમાં Premium સ્ક્રીન ખોલો અને “ખરીદી પુનઃસ્થાપિત કરો” ટૅપ કરો. તેનાથી ન થાય તો ઍપ પૂરી બંધ કરીને ફરી ખોલો. પછી પણ ન ચાલે તો ખરીદીની રસીદ સાથે ${SUPPORT_EMAIL} પર લખો: 24 કલાકમાં તપાસીશું.`,
    },
    {
      q: "શું iPhone અને Android વચ્ચે પ્રગતિ ખસેડી શકાય?",
      a: "હાલ નહીં. Brainura ઍપમાં એકાઉન્ટ નથી, તેથી પ્રગતિ જે ઉપકરણ પર થઈ ત્યાં જ રહે છે. સબ્સ્ક્રિપ્શન Apple અથવા Google મારફતે ખરીદાય છે, તેથી એક પ્લૅટફૉર્મ પરની ખરીદી બીજા પર આપોઆપ જતી નથી.",
    },
    {
      q: "ઍપ ડિલીટ કરું તો મારા ડેટાનું શું થાય?",
      a: `ઍપ ડિલીટ કરવાથી ઉપકરણમાં સચવાયેલું બધું ભૂંસાઈ જાય છે. ઍપ રાખીને ફક્ત પ્રગતિ ભૂંસવી હોય તો: સેટિંગ → “જોખમી વિભાગ” → “પ્રગતિ રીસેટ કરો”. અમારા સર્વર સાથે સિંક થયેલો ડેટા પણ ભૂંસવો હોય તો “Data Deletion Request” વિષય સાથે ${SUPPORT_EMAIL} પર લખો: 30 દિવસમાં ભૂંસી નાખીશું. Brainura ઍપમાં એકાઉન્ટ નથી, તેથી તમારો ડેટા શોધવા માટે ઍપમાંનું તમારું ઉપનામ પણ લખો, જો રાખ્યું હોય તો.`,
    },
    {
      q: "રિફંડ કેવી રીતે મળે?",
      a: "સબ્સ્ક્રિપ્શનના રિફંડ Apple અને Google સીધા નક્કી કરે છે: reportaproblem.apple.com (iOS) અથવા play.google.com/store/account (Android). સામાન્ય રીતે ન વપરાયેલા સમયગાળાનું રિફંડ મંજૂર થાય છે. App Store / Google Play પરની ખરીદીનું રિફંડ અમે જાતે કરી શકતા નથી.",
    },
    {
      q: "શું Brainura વડીલો કે ડિમેન્શિયા ધરાવતા લોકો માટે યોગ્ય છે?",
      a: "Brainura તાલીમ અને મનોરંજન માટેની ઍપ છે, તબીબી સાધન નથી. તે કોઈ પણ જ્ઞાનાત્મક સમસ્યાનું નિદાન, સારવાર કે ઉપચાર કરવા માટે નથી. યાદશક્તિ કે વિચારશક્તિ ઘટતી હોવાની ચિંતા હોય તો લાયક ડૉક્ટરની સલાહ લો.",
    },
  ],
};

// ಕನ್ನಡ (07.12.2026): ಬಟನ್ ಹೆಸರುಗಳು ಆ್ಯಪ್‌ನಂತೆ (premium.json / settings.json). Флаг `kannadaLocale` пока OFF — названия сверены с переводом приложения.
const KN: Support = {
  meta: { title: "ಸಹಾಯ", description: "Brainura ಸಹಾಯ: ನಮಗೆ ಇಮೇಲ್ ಮಾಡಿ ಅಥವಾ ಪದೇ ಪದೇ ಕೇಳುವ ಪ್ರಶ್ನೆಗಳನ್ನು ನೋಡಿ. ಚಂದಾದಾರಿಕೆ ರದ್ದು, ಖರೀದಿ ಮರುಸ್ಥಾಪನೆ, ದತ್ತಾಂಶ ಮತ್ತು ಮರುಪಾವತಿ." },
  h1: { before: "ಸಹಾಯಕ್ಕೆ ", accent: "ಸಿದ್ಧ" },
  lead: "ಹೆಚ್ಚಿನ ಉತ್ತರಗಳು ಕೆಳಗಿವೆ. ನಿಮಗೆ ಬೇಕಾದದ್ದು ಸಿಗದಿದ್ದರೆ ನಮಗೆ ಇಮೇಲ್ ಮಾಡಿ: ಒಂದು ಕೆಲಸದ ದಿನದೊಳಗೆ ಉತ್ತರಿಸುತ್ತೇವೆ.",
  email: { title: "ಇಮೇಲ್ ಮೂಲಕ ಸಹಾಯ", body: "ಯಾವಾಗ ಬೇಕಾದರೂ ಕೆಳಗಿನ ವಿಳಾಸಕ್ಕೆ ಬರೆಯಿರಿ: ಪ್ರತಿ ಸಂದೇಶವನ್ನು ನಾವು ಓದುತ್ತೇವೆ." },
  faqTitle: "ಪದೇ ಪದೇ ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು",
  items: [
    {
      q: "ಚಂದಾದಾರಿಕೆಯನ್ನು ರದ್ದು ಮಾಡುವುದು ಹೇಗೆ?",
      a: "ಚಂದಾದಾರಿಕೆಗಳನ್ನು App Store (iOS) ಮತ್ತು Google Play (Android) ನಿರ್ವಹಿಸುತ್ತವೆ. iPhone ನಲ್ಲಿ: Settings → ನಿಮ್ಮ ಹೆಸರು → Subscriptions → Brainura → Cancel Subscription. Android ನಲ್ಲಿ: Google Play → ಪ್ರೊಫೈಲ್ ಚಿತ್ರ → ಪಾವತಿಗಳು ಮತ್ತು ಚಂದಾದಾರಿಕೆಗಳು → ಚಂದಾದಾರಿಕೆಗಳು → Brainura → ಚಂದಾದಾರಿಕೆ ರದ್ದುಮಾಡಿ. ಈಗಿನ ಬಿಲ್ಲಿಂಗ್ ಅವಧಿ ಮುಗಿಯುವವರೆಗೆ Premium ಸಿಗುತ್ತಲೇ ಇರುತ್ತದೆ.",
    },
    {
      q: "Premium ಖರೀದಿಸಿದ್ದೇನೆ, ಆದರೆ ಆ್ಯಪ್‌ನಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತಿಲ್ಲ.",
      a: `Brainura ಆ್ಯಪ್‌ನಲ್ಲಿ Premium ಪರದೆ ತೆರೆದು “ಖರೀದಿಗಳನ್ನು ಮರುಸ್ಥಾಪಿಸಿ” ಒತ್ತಿ. ಅದರಿಂದ ಆಗದಿದ್ದರೆ ಆ್ಯಪ್ ಅನ್ನು ಪೂರ್ತಿಯಾಗಿ ಮುಚ್ಚಿ ಮತ್ತೆ ತೆರೆಯಿರಿ. ಆಗಲೂ ಆಗದಿದ್ದರೆ ಖರೀದಿಯ ರಸೀದಿಯೊಂದಿಗೆ ಈ ವಿಳಾಸಕ್ಕೆ ಬರೆಯಿರಿ: ${SUPPORT_EMAIL}. 24 ಗಂಟೆಯೊಳಗೆ ಪರಿಶೀಲಿಸುತ್ತೇವೆ.`,
    },
    {
      q: "iPhone ಮತ್ತು Android ನಡುವೆ ಪ್ರಗತಿಯನ್ನು ವರ್ಗಾಯಿಸಬಹುದೇ?",
      a: "ಸದ್ಯಕ್ಕೆ ಇಲ್ಲ. Brainura ಆ್ಯಪ್‌ನಲ್ಲಿ ಖಾತೆಗಳಿಲ್ಲ, ಆದ್ದರಿಂದ ಪ್ರಗತಿ ಅದು ಆದ ಸಾಧನದಲ್ಲೇ ಉಳಿಯುತ್ತದೆ. ಚಂದಾದಾರಿಕೆಯನ್ನು Apple ಅಥವಾ Google ಮೂಲಕ ಖರೀದಿಸಲಾಗುತ್ತದೆ, ಆದ್ದರಿಂದ ಒಂದು ವೇದಿಕೆಯಲ್ಲಿನ ಖರೀದಿ ಇನ್ನೊಂದಕ್ಕೆ ತಾನಾಗಿ ಹೋಗುವುದಿಲ್ಲ.",
    },
    {
      q: "ಆ್ಯಪ್ ಅಳಿಸಿದರೆ ನನ್ನ ದತ್ತಾಂಶಕ್ಕೆ ಏನಾಗುತ್ತದೆ?",
      a: `ಆ್ಯಪ್ ಅಳಿಸಿದರೆ ಸಾಧನದಲ್ಲಿ ಉಳಿಸಿದ ಎಲ್ಲವೂ ಅಳಿಸಿಹೋಗುತ್ತದೆ. ಆ್ಯಪ್ ಇಟ್ಟುಕೊಂಡು ಪ್ರಗತಿಯನ್ನು ಮಾತ್ರ ಅಳಿಸಬೇಕಿದ್ದರೆ: ಸೆಟ್ಟಿಂಗ್‌ಗಳು → “ಅಪಾಯ ವಲಯ” → “ಪ್ರಗತಿ ಮರುಹೊಂದಿಸಿ”. ನಮ್ಮ ಸರ್ವರ್‌ನೊಂದಿಗೆ ಸಿಂಕ್ ಆದ ದತ್ತಾಂಶವನ್ನೂ ಅಳಿಸಬೇಕಿದ್ದರೆ “Data Deletion Request” ವಿಷಯದೊಂದಿಗೆ ಈ ವಿಳಾಸಕ್ಕೆ ಬರೆಯಿರಿ: ${SUPPORT_EMAIL}. 30 ದಿನಗಳೊಳಗೆ ಅಳಿಸುತ್ತೇವೆ. Brainura ಆ್ಯಪ್‌ನಲ್ಲಿ ಖಾತೆಗಳಿಲ್ಲ, ಆದ್ದರಿಂದ ನಿಮ್ಮ ದತ್ತಾಂಶ ಹುಡುಕಲು ಆ್ಯಪ್‌ನಲ್ಲಿನ ನಿಮ್ಮ ಅಡ್ಡಹೆಸರನ್ನೂ ಬರೆಯಿರಿ, ಇಟ್ಟಿದ್ದರೆ.`,
    },
    {
      q: "ಮರುಪಾವತಿ ಹೇಗೆ ಸಿಗುತ್ತದೆ?",
      a: "ಚಂದಾದಾರಿಕೆಯ ಮರುಪಾವತಿಯನ್ನು Apple ಮತ್ತು Google ನೇರವಾಗಿ ನಿರ್ಧರಿಸುತ್ತವೆ: reportaproblem.apple.com (iOS) ಅಥವಾ play.google.com/store/account (Android). ಸಾಮಾನ್ಯವಾಗಿ ಬಳಸದ ಅವಧಿಯ ಮರುಪಾವತಿ ಮಂಜೂರಾಗುತ್ತದೆ. App Store / Google Play ಖರೀದಿಗಳ ಮರುಪಾವತಿಯನ್ನು ನಾವೇ ಮಾಡಲು ಸಾಧ್ಯವಿಲ್ಲ.",
    },
    {
      q: "Brainura ಹಿರಿಯರಿಗೆ ಅಥವಾ ಡಿಮೆನ್ಶಿಯಾ ಇರುವವರಿಗೆ ಸೂಕ್ತವೇ?",
      a: "Brainura ತರಬೇತಿ ಮತ್ತು ಮನರಂಜನೆಗಾಗಿ ಇರುವ ಆ್ಯಪ್, ವೈದ್ಯಕೀಯ ಸಾಧನವಲ್ಲ. ಯಾವುದೇ ಅರಿವಿನ ಸಮಸ್ಯೆಯ ರೋಗನಿರ್ಣಯ, ಚಿಕಿತ್ಸೆ ಅಥವಾ ಗುಣಪಡಿಸುವಿಕೆಗೆ ಇದು ಉದ್ದೇಶಿಸಿಲ್ಲ. ನೆನಪು ಅಥವಾ ಯೋಚನಾಶಕ್ತಿ ಕುಗ್ಗುತ್ತಿದೆ ಎಂಬ ಚಿಂತೆ ಇದ್ದರೆ ಅರ್ಹ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    },
  ],
};
// မြန်မာ (17.12.2026): Google Play / iPhone မီနူးအမည်များ — မြန်မာ Android/iOS အတိုင်း။
const MY: Support = {
  meta: { title: "အကူအညီ", description: "Brainura အကူအညီ: email ပို့ပါ သို့မဟုတ် မေးလေ့ရှိသော မေးခွန်းများကို ဖတ်ပါ။ စာရင်းသွင်းမှု ပယ်ဖျက်ခြင်း၊ ဝယ်ယူမှု ပြန်ယူခြင်း၊ ဒေတာ နှင့် ငွေပြန်အမ်းခြင်း။" },
  h1: { before: "ကူညီဖို့ ", accent: "အဆင်သင့်ပါ" },
  lead: "အဖြေ အများစုကို အောက်မှာ တွေ့နိုင်ပါတယ်။ လိုချင်တာ မတွေ့ရင် email ပို့ပါ: အလုပ်ရက် တစ်ရက်အတွင်း ပြန်ဖြေပါမယ်။",
  email: { title: "Email ဖြင့် အကူအညီ", body: "အောက်က လိပ်စာကို အချိန်မရွေး ရေးပို့ပါ: စာတိုင်းကို ဖတ်ပါတယ်။" },
  faqTitle: "မေးလေ့ရှိသော မေးခွန်းများ",
  items: [
    {
      q: "စာရင်းသွင်းမှုကို ဘယ်လို ပယ်ဖျက်မလဲ။",
      a: "စာရင်းသွင်းမှုကို App Store (iOS) နှင့် Google Play (Android) က စီမံပါတယ်။ iPhone မှာ: Settings → ကိုယ့်နာမည် → Subscriptions → Brainura → Cancel Subscription။ Android မှာ: Google Play → ပရိုဖိုင် ပုံ → ငွေပေးချေမှုနှင့် စာရင်းသွင်းမှုများ → စာရင်းသွင်းမှုများ → Brainura → စာရင်းသွင်းမှု ပယ်ဖျက်ရန်။ Premium ကို လက်ရှိ ငွေပေးကာလ ကုန်တဲ့အထိ ဆက်သုံးနိုင်ပါတယ်။",
    },
    {
      q: "Premium ဝယ်ပြီးပေမယ့် အက်ပ်ထဲမှာ မဖွင့်ပေးသေးပါ။",
      a: `Brainura ထဲက Premium စာမျက်နှာကို ဖွင့်ပြီး «ဝယ်ယူမှုများ ပြန်ယူရန်» ကို နှိပ်ပါ။ မရသေးရင် အက်ပ်ကို အပြီးပိတ်ပြီး ပြန်ဖွင့်ပါ။ ဒါတောင် မရရင် ဝယ်ယူမှု ပြေစာနဲ့အတူ ${SUPPORT_EMAIL} ကို email ပို့ပါ: 24 နာရီအတွင်း စစ်ဆေးပေးပါမယ်။`,
    },
    {
      q: "iPhone နဲ့ Android ကြား တိုးတက်မှုကို ချိတ်ဆက်လို့ ရလား။",
      a: "အခုထိ မရသေးပါ။ Brainura မှာ အကောင့် မရှိလို့ တိုးတက်မှုက ကစားခဲ့တဲ့ စက်ထဲမှာပဲ ကျန်ပါတယ်။ စာရင်းသွင်းမှုကို Apple သို့မဟုတ် Google ကနေ ဝယ်တာမို့ ပလက်ဖောင်း တစ်ခုမှာ ဝယ်ထားတာ နောက်တစ်ခုဆီ အလိုအလျောက် မရောက်ပါ။",
    },
    {
      q: "အက်ပ်ကို ဖျက်လိုက်ရင် ဒေတာ ဘာဖြစ်မလဲ။",
      a: `အက်ပ်ကို ဖျက်ရင် စက်ထဲမှာ သိမ်းထားတာ အားလုံး ပျက်သွားပါတယ်။ အက်ပ်ကို မဖျက်ဘဲ တိုးတက်မှုကို ရှင်းချင်ရင် ဆက်တင်များ → အန္တရာယ်ရှိ ဇုန် → ဒေတာ အားလုံး ပြန်စရန် ကို ဖွင့်ပါ။ ဆာဗာပေါ် ချိတ်ဆက်ထားတဲ့ ဒေတာကိုပါ ဖျက်ချင်ရင် ခေါင်းစဉ် "Data Deletion Request" နဲ့ ${SUPPORT_EMAIL} ကို email ပို့ပါ: ရက် 30 အတွင်း ဖျက်ပေးပါမယ်။ Brainura မှာ အကောင့် မရှိလို့ ဒေတာ ရှာနိုင်အောင် အက်ပ်ထဲက နာမည်ပြောင် (သတ်မှတ်ထားရင်) ကို ထည့်ရေးပါ။`,
    },
    {
      q: "ငွေပြန်အမ်းဖို့ ဘယ်လို တောင်းဆိုမလဲ။",
      a: "စာရင်းသွင်းမှု ငွေပြန်အမ်းခြင်းကို Apple/Google က တိုက်ရိုက် ဆောင်ရွက်ပါတယ်: reportaproblem.apple.com (iOS) သို့မဟုတ် play.google.com/store/account (Android)။ မသုံးရသေးတဲ့ ငွေပေးကာလအတွက် များသောအားဖြင့် ပြန်အမ်းပေးကြပါတယ်။ App Store / Play Store ဝယ်ယူမှုတွေအတွက် ငွေပြန်အမ်းခြင်းကို ကျွန်ုပ်တို့ကိုယ်တိုင် မလုပ်ပေးနိုင်ပါ။",
    },
    {
      q: "Brainura က သက်ကြီးရွယ်အိုတွေ / dementia ရှိသူတွေအတွက် သင့်တော်လား။",
      a: "Brainura က ကျန်းမာရေး ဆေးပစ္စည်း မဟုတ်ဘဲ ကိုယ်စိတ် ကျန်းမာရေးအတွက် ထုတ်ကုန်တစ်ခုပါ။ အသိဉာဏ် ရောဂါ တစ်ခုခုကို ရှာဖွေဖို့၊ ကုသဖို့ သို့မဟုတ် ပျောက်ကင်းစေဖို့ မရည်ရွယ်ပါ။ မှတ်ဉာဏ် ကျဆင်းမှုအတွက် စိုးရိမ်ရင် အရည်အချင်းရှိ ဆရာဝန်နဲ့ တိုင်ပင်ပါ။",
    },
  ],
};

const ML: Support = {
  meta: { title: "സഹായം", description: "Brainura സഹായം: ഞങ്ങൾക്ക് ഇമെയിൽ അയയ്ക്കുക അല്ലെങ്കിൽ പതിവ് ചോദ്യങ്ങൾ നോക്കുക. സബ്സ്ക്രിപ്ഷൻ റദ്ദാക്കൽ, വാങ്ങലുകൾ പുനഃസ്ഥാപിക്കൽ, ഡാറ്റ, റീഫണ്ട്." },
  h1: { before: "സഹായിക്കാൻ ", accent: "ഞങ്ങൾ തയ്യാർ" },
  lead: "മിക്ക ഉത്തരങ്ങളും താഴെയുണ്ട്. വേണ്ടത് കിട്ടിയില്ലെങ്കിൽ ഞങ്ങൾക്ക് ഇമെയിൽ അയയ്ക്കുക: ഒരു പ്രവൃത്തിദിവസത്തിനകം മറുപടി നൽകും.",
  email: { title: "ഇമെയിൽ വഴി സഹായം", body: "എപ്പോൾ വേണമെങ്കിലും താഴെയുള്ള വിലാസത്തിൽ എഴുതുക: ഓരോ സന്ദേശവും ഞങ്ങൾ വായിക്കുന്നു." },
  faqTitle: "പതിവ് ചോദ്യങ്ങൾ",
  items: [
    {
      q: "സബ്സ്ക്രിപ്ഷൻ എങ്ങനെ റദ്ദാക്കാം?",
      a: "സബ്സ്ക്രിപ്ഷനുകൾ കൈകാര്യം ചെയ്യുന്നത് App Store (iOS), Google Play (Android) എന്നിവയാണ്. iPhone-ൽ: Settings → നിങ്ങളുടെ പേര് → Subscriptions → Brainura → Cancel Subscription. Android-ൽ: Google Play → പ്രൊഫൈൽ ചിത്രം → പേയ്മെന്റുകളും സബ്സ്ക്രിപ്ഷനുകളും → സബ്സ്ക്രിപ്ഷനുകൾ → Brainura → സബ്സ്ക്രിപ്ഷൻ റദ്ദാക്കുക. നിലവിലെ ബില്ലിംഗ് കാലയളവ് തീരുന്നതുവരെ Premium തുടർന്നും ലഭിക്കും.",
    },
    {
      q: "Premium വാങ്ങി, പക്ഷേ ആപ്പിൽ അത് പ്രവർത്തിക്കുന്നില്ല.",
      a: `Brainura ആപ്പിൽ Premium സ്ക്രീൻ തുറന്ന് “വാങ്ങലുകൾ പുനഃസ്ഥാപിക്കുക” അമർത്തുക. അത് ഫലിച്ചില്ലെങ്കിൽ ആപ്പ് പൂർണ്ണമായി അടച്ച് വീണ്ടും തുറക്കുക. എന്നിട്ടും ശരിയായില്ലെങ്കിൽ വാങ്ങലിന്റെ രസീത് സഹിതം ഈ വിലാസത്തിൽ എഴുതുക: ${SUPPORT_EMAIL}. 24 മണിക്കൂറിനകം പരിശോധിക്കും.`,
    },
    {
      q: "iPhone-നും Android-നും ഇടയിൽ പുരോഗതി മാറ്റാനാകുമോ?",
      a: "ഇപ്പോൾ ഇല്ല. Brainura ആപ്പിൽ അക്കൗണ്ടുകളില്ല, അതുകൊണ്ട് പുരോഗതി അത് ഉണ്ടായ ഉപകരണത്തിൽത്തന്നെ നിൽക്കും. സബ്സ്ക്രിപ്ഷൻ Apple അല്ലെങ്കിൽ Google വഴിയാണ് വാങ്ങുന്നത്, അതിനാൽ ഒരു പ്ലാറ്റ്ഫോമിലെ വാങ്ങൽ മറ്റൊന്നിലേക്ക് തനിയെ മാറില്ല.",
    },
    {
      q: "ആപ്പ് ഇല്ലാതാക്കിയാൽ എന്റെ ഡാറ്റയ്ക്ക് എന്തു സംഭവിക്കും?",
      a: `ആപ്പ് ഇല്ലാതാക്കിയാൽ ഉപകരണത്തിൽ സൂക്ഷിച്ചതെല്ലാം മായും. ആപ്പ് നിലനിർത്തി പുരോഗതി മാത്രം മായ്ക്കാൻ: ക്രമീകരണങ്ങൾ → “അപകട മേഖല” → “ഈ ഉപകരണത്തിലെ പുരോഗതി പുനഃസജ്ജമാക്കുക”. ഞങ്ങളുടെ സെർവറുമായി സിങ്ക് ചെയ്ത ഡാറ്റയും ഇല്ലാതാക്കണമെങ്കിൽ “Data Deletion Request” എന്ന വിഷയത്തോടെ ഈ വിലാസത്തിൽ എഴുതുക: ${SUPPORT_EMAIL}. 30 ദിവസത്തിനകം ഇല്ലാതാക്കും. Brainura ആപ്പിൽ അക്കൗണ്ടുകളില്ല, അതിനാൽ നിങ്ങളുടെ ഡാറ്റ കണ്ടെത്താൻ ആപ്പിലെ വിളിപ്പേര്, വച്ചിട്ടുണ്ടെങ്കിൽ, അതും എഴുതുക.`,
    },
    {
      q: "റീഫണ്ട് എങ്ങനെ കിട്ടും?",
      a: "സബ്സ്ക്രിപ്ഷൻ റീഫണ്ടുകൾ തീരുമാനിക്കുന്നത് Apple-ഉം Google-ഉം നേരിട്ടാണ്: reportaproblem.apple.com (iOS) അല്ലെങ്കിൽ play.google.com/store/account (Android). സാധാരണയായി ഉപയോഗിക്കാത്ത കാലയളവിന് റീഫണ്ട് അനുവദിക്കാറുണ്ട്. App Store / Google Play വാങ്ങലുകൾക്ക് ഞങ്ങൾക്ക് നേരിട്ട് റീഫണ്ട് നൽകാനാവില്ല.",
    },
    {
      q: "Brainura പ്രായമായവർക്കോ ഡിമെൻഷ്യ ഉള്ളവർക്കോ അനുയോജ്യമാണോ?",
      a: "Brainura പരിശീലനത്തിനും വിനോദത്തിനുമുള്ള ആപ്പാണ്, മെഡിക്കൽ ഉപകരണമല്ല. ഏതെങ്കിലും കോഗ്നിറ്റീവ് പ്രശ്നം കണ്ടെത്താനോ ചികിത്സിക്കാനോ ഭേദമാക്കാനോ ഇത് ഉദ്ദേശിച്ചിട്ടില്ല. ഓർമ്മയോ ചിന്താശേഷിയോ കുറയുന്നു എന്ന ആശങ്കയുണ്ടെങ്കിൽ യോഗ്യനായ ഡോക്ടറെ കാണുക.",
    },
  ],
};

const TH: Support = {
  meta: { title: "ช่วยเหลือ", description: "ฝ่ายช่วยเหลือ Brainura: ส่งอีเมลถึงเราหรือดูคำถามที่พบบ่อย การยกเลิกสมัครสมาชิก การกู้คืนการซื้อ ข้อมูลของคุณ และการขอคืนเงิน" },
  h1: { before: "เรา", accent: "พร้อมช่วย" },
  lead: "คำตอบส่วนใหญ่อยู่ด้านล่าง ถ้าไม่เจอสิ่งที่ต้องการ ส่งอีเมลถึงเราได้เลย เราจะตอบภายในหนึ่งวันทำการ",
  email: { title: "ติดต่อทางอีเมล", body: "เขียนมาที่อีเมลด้านล่างได้ทุกเมื่อ เราอ่านทุกข้อความ" },
  faqTitle: "คำถามที่พบบ่อย",
  items: [
    {
      q: "ยกเลิกการสมัครสมาชิกได้อย่างไร?",
      a: "การสมัครสมาชิกจัดการผ่าน App Store (iOS) และ Google Play (Android) บน iPhone: การตั้งค่า → ชื่อของคุณ → การสมัครรับ → Brainura → ยกเลิกการสมัครรับ บน Android: Google Play → รูปโปรไฟล์ → การชำระเงินและการสมัครใช้บริการ → การสมัครใช้บริการ → Brainura → ยกเลิกการสมัครใช้บริการ คุณยังใช้ Premium ได้จนจบรอบบิลปัจจุบัน",
    },
    {
      q: "ซื้อ Premium แล้ว แต่ในแอปยังไม่ทำงาน",
      a: `เปิดหน้าจอ Premium ในแอป Brainura แล้วแตะ “กู้คืนการซื้อ” ถ้ายังไม่ได้ ให้ปิดแอปให้สนิทแล้วเปิดใหม่ ถ้ายังไม่ได้อีก ส่งใบเสร็จการซื้อมาที่ ${SUPPORT_EMAIL} เราจะตรวจสอบภายใน 24 ชั่วโมง`,
    },
    {
      q: "ย้ายความคืบหน้าระหว่าง iPhone กับ Android ได้ไหม?",
      a: "ตอนนี้ยังไม่ได้ Brainura ไม่มีบัญชีผู้ใช้ ความคืบหน้าจึงอยู่บนอุปกรณ์ที่คุณเล่น การสมัครสมาชิกซื้อผ่าน Apple หรือ Google ดังนั้นการซื้อบนแพลตฟอร์มหนึ่งจะไม่ย้ายไปอีกแพลตฟอร์มโดยอัตโนมัติ",
    },
    {
      q: "ถ้าลบแอป ข้อมูลของฉันจะเป็นอย่างไร?",
      a: `เมื่อลบแอป ทุกอย่างที่เก็บไว้ในอุปกรณ์จะหายไป ถ้าอยากเก็บแอปไว้แต่ล้างแค่ความคืบหน้า: การตั้งค่า → “โซนอันตราย” → “รีเซ็ตความคืบหน้าบนอุปกรณ์นี้” ถ้าต้องการลบข้อมูลที่ซิงก์กับเซิร์ฟเวอร์ของเราด้วย ส่งอีเมลหัวข้อ “Data Deletion Request” มาที่ ${SUPPORT_EMAIL} เราจะลบภายใน 30 วัน Brainura ไม่มีบัญชีผู้ใช้ จึงช่วยใส่ชื่อเล่นในแอปของคุณมาด้วย (ถ้าตั้งไว้) เพื่อให้เราหาข้อมูลของคุณเจอ`,
    },
    {
      q: "ขอคืนเงินได้อย่างไร?",
      a: "การคืนเงินค่าสมัครสมาชิกพิจารณาโดย Apple และ Google โดยตรง: reportaproblem.apple.com (iOS) หรือ play.google.com/store/account (Android) โดยทั่วไปมักคืนเงินให้สำหรับช่วงเวลาที่ยังไม่ได้ใช้ เราไม่สามารถคืนเงินค่าซื้อผ่าน App Store หรือ Google Play ได้เอง",
    },
    {
      q: "Brainura เหมาะกับผู้สูงอายุหรือผู้มีภาวะสมองเสื่อมไหม?",
      a: "Brainura เป็นแอปสำหรับฝึกและความบันเทิง ไม่ใช่อุปกรณ์ทางการแพทย์ แอปไม่ได้ออกแบบมาเพื่อวินิจฉัย บำบัด หรือรักษาปัญหาด้านการรู้คิดใด ๆ ถ้ากังวลว่าความจำหรือการคิดของคุณเปลี่ยนไป ควรปรึกษาแพทย์",
    },
  ],
};

const KO: Support = {
  meta: { title: "도움말", description: "Brainura 고객 지원: 이메일을 보내거나 자주 묻는 질문을 확인하세요. 구독 취소, 구매 복원, 기기 간 진행 상황, 데이터 삭제, 환불까지." },
  h1: { before: "언제든 ", accent: "도와드릴게요" },
  lead: "대부분의 답은 아래에 있어요. 원하는 답이 없으면 이메일을 보내 주세요. 영업일 기준 하루 안에 답장해요.",
  email: { title: "이메일 문의", body: "언제든 아래 주소로 보내 주세요. 모든 메시지를 직접 읽어요." },
  faqTitle: "자주 묻는 질문",
  items: [
    {
      q: "구독은 어떻게 취소해요?",
      a: "구독은 App Store(iOS)와 Google Play(Android)에서 관리해요. iPhone: 설정 → 내 이름 → 구독 → Brainura → 구독 취소. Android: Google Play → 프로필 사진 → 결제 및 정기 결제 → 정기 결제 → Brainura → 정기 결제 취소. 현재 결제 기간이 끝날 때까지는 Premium을 계속 쓸 수 있어요.",
    },
    {
      q: "Premium을 샀는데 앱에서 적용되지 않아요.",
      a: `Brainura 앱에서 Premium 화면을 열고 “구매 복원”을 누르세요. 그래도 안 되면 앱을 완전히 종료했다가 다시 여세요. 그래도 해결되지 않으면 구매 영수증을 첨부해 ${SUPPORT_EMAIL}로 보내 주세요. 24시간 안에 확인할게요.`,
    },
    {
      q: "iPhone과 Android 사이에 진행 상황을 옮길 수 있어요?",
      a: "지금은 안 돼요. Brainura에는 계정이 없어서 진행 상황은 기록한 기기에 남아요. 구독은 Apple이나 Google을 통해 구매하므로, 한쪽에서 산 것이 다른 쪽으로 자동으로 옮겨지지 않아요.",
    },
    {
      q: "앱을 삭제하면 내 데이터는 어떻게 돼요?",
      a: `앱을 삭제하면 기기에 저장된 모든 것이 지워져요. 앱은 그대로 두고 진행 상황만 지우려면: 설정 → “위험 구역” → “이 기기의 진행 상황 초기화”. 서버와 동기화된 데이터까지 지우려면 제목을 “Data Deletion Request”로 해서 ${SUPPORT_EMAIL}로 보내 주세요. 30일 안에 삭제해요. Brainura에는 계정이 없으니 데이터를 찾을 수 있도록 앱에서 쓰는 닉네임이 있다면 함께 적어 주세요.`,
    },
    {
      q: "환불은 어떻게 받아요?",
      a: "구독 환불은 Apple과 Google이 직접 결정해요: reportaproblem.apple.com(iOS) 또는 play.google.com/store/account(Android). 사용하지 않은 기간은 보통 환불돼요. App Store나 Google Play 구매는 저희가 직접 환불할 수 없어요.",
    },
    {
      q: "Brainura는 어르신이나 치매가 있는 분께 맞나요?",
      a: "Brainura는 훈련과 즐거움을 위한 앱이며 의료 기기가 아니에요. 어떤 인지 문제도 진단하거나 치료하도록 만들어지지 않았어요. 기억력이나 사고력이 달라진 것 같아 걱정된다면 의사와 상담하세요.",
    },
  ],
};

const PA: Support = {
  meta: { title: "ਮਦਦ", description: "Brainura ਮਦਦ: ਸਾਨੂੰ ਈਮੇਲ ਕਰੋ ਜਾਂ ਆਮ ਸਵਾਲ ਵੇਖੋ। ਗਾਹਕੀ ਰੱਦ ਕਰਨਾ, ਖ਼ਰੀਦਾਂ ਬਹਾਲ ਕਰਨਾ, ਡਾਟਾ ਅਤੇ ਰਿਫ਼ੰਡ।" },
  h1: { before: "ਅਸੀਂ ", accent: "ਮਦਦ ਲਈ ਹਾਜ਼ਰ ਹਾਂ" },
  lead: "ਜ਼ਿਆਦਾਤਰ ਜਵਾਬ ਹੇਠਾਂ ਹਨ। ਜੋ ਚਾਹੀਦਾ ਹੈ ਉਹ ਨਾ ਮਿਲੇ ਤਾਂ ਸਾਨੂੰ ਈਮੇਲ ਕਰੋ: ਇੱਕ ਕੰਮਕਾਜੀ ਦਿਨ ਵਿੱਚ ਜਵਾਬ ਦਿੰਦੇ ਹਾਂ।",
  email: { title: "ਈਮੇਲ ਰਾਹੀਂ ਮਦਦ", body: "ਕਿਸੇ ਵੀ ਵੇਲੇ ਹੇਠਲੇ ਪਤੇ ਉੱਤੇ ਲਿਖੋ: ਹਰ ਸੁਨੇਹਾ ਅਸੀਂ ਪੜ੍ਹਦੇ ਹਾਂ।" },
  faqTitle: "ਆਮ ਪੁੱਛੇ ਜਾਂਦੇ ਸਵਾਲ",
  items: [
    {
      q: "ਗਾਹਕੀ ਕਿਵੇਂ ਰੱਦ ਕਰੀਏ?",
      a: "ਗਾਹਕੀਆਂ App Store (iOS) ਅਤੇ Google Play (Android) ਸੰਭਾਲਦੇ ਹਨ। iPhone ਉੱਤੇ: Settings → ਤੁਹਾਡਾ ਨਾਂ → Subscriptions → Brainura → Cancel Subscription। Android ਉੱਤੇ: Google Play → ਪ੍ਰੋਫ਼ਾਈਲ ਤਸਵੀਰ → ਭੁਗਤਾਨ ਅਤੇ ਗਾਹਕੀਆਂ → ਗਾਹਕੀਆਂ → Brainura → ਗਾਹਕੀ ਰੱਦ ਕਰੋ। ਮੌਜੂਦਾ ਬਿਲਿੰਗ ਮਿਆਦ ਖ਼ਤਮ ਹੋਣ ਤੱਕ Premium ਮਿਲਦਾ ਰਹੇਗਾ।",
    },
    {
      q: "Premium ਖ਼ਰੀਦਿਆ, ਪਰ ਐਪ ਵਿੱਚ ਚੱਲ ਨਹੀਂ ਰਿਹਾ।",
      a: `Brainura ਐਪ ਵਿੱਚ Premium ਸਕਰੀਨ ਖੋਲ੍ਹੋ ਅਤੇ “ਖ਼ਰੀਦਾਂ ਮੁੜ-ਬਹਾਲ ਕਰੋ” ਦਬਾਓ। ਜੇ ਗੱਲ ਨਾ ਬਣੇ ਤਾਂ ਐਪ ਪੂਰੀ ਤਰ੍ਹਾਂ ਬੰਦ ਕਰਕੇ ਮੁੜ ਖੋਲ੍ਹੋ। ਫਿਰ ਵੀ ਨਾ ਹੋਵੇ ਤਾਂ ਖ਼ਰੀਦ ਦੀ ਰਸੀਦ ਸਮੇਤ ਇਸ ਪਤੇ ਉੱਤੇ ਲਿਖੋ: ${SUPPORT_EMAIL}। 24 ਘੰਟਿਆਂ ਵਿੱਚ ਜਾਂਚ ਕਰਾਂਗੇ।`,
    },
    {
      q: "ਕੀ iPhone ਅਤੇ Android ਵਿਚਕਾਰ ਤਰੱਕੀ ਲਿਜਾਈ ਜਾ ਸਕਦੀ ਹੈ?",
      a: "ਹਾਲੇ ਨਹੀਂ। Brainura ਐਪ ਵਿੱਚ ਖਾਤੇ ਨਹੀਂ ਹਨ, ਇਸ ਲਈ ਤਰੱਕੀ ਉਸੇ ਡਿਵਾਈਸ ਉੱਤੇ ਰਹਿੰਦੀ ਹੈ ਜਿੱਥੇ ਹੋਈ। ਗਾਹਕੀ Apple ਜਾਂ Google ਰਾਹੀਂ ਖ਼ਰੀਦੀ ਜਾਂਦੀ ਹੈ, ਇਸ ਲਈ ਇੱਕ ਪਲੇਟਫ਼ਾਰਮ ਦੀ ਖ਼ਰੀਦ ਦੂਜੇ ਉੱਤੇ ਆਪਣੇ-ਆਪ ਨਹੀਂ ਜਾਂਦੀ।",
    },
    {
      q: "ਐਪ ਹਟਾਉਣ ਨਾਲ ਮੇਰੇ ਡਾਟੇ ਦਾ ਕੀ ਹੁੰਦਾ ਹੈ?",
      a: `ਐਪ ਹਟਾਉਣ ਨਾਲ ਡਿਵਾਈਸ ਉੱਤੇ ਸੰਭਾਲਿਆ ਸਭ ਕੁਝ ਮਿਟ ਜਾਂਦਾ ਹੈ। ਐਪ ਰੱਖ ਕੇ ਸਿਰਫ਼ ਤਰੱਕੀ ਮਿਟਾਉਣੀ ਹੋਵੇ ਤਾਂ: ਸੈਟਿੰਗਾਂ → “ਖ਼ਤਰੇ ਵਾਲਾ ਹਿੱਸਾ” → “ਤਰੱਕੀ ਰੀਸੈੱਟ ਕਰੋ”। ਸਾਡੇ ਸਰਵਰ ਨਾਲ ਸਿੰਕ ਹੋਇਆ ਡਾਟਾ ਵੀ ਮਿਟਾਉਣਾ ਹੋਵੇ ਤਾਂ “Data Deletion Request” ਵਿਸ਼ੇ ਨਾਲ ਇਸ ਪਤੇ ਉੱਤੇ ਲਿਖੋ: ${SUPPORT_EMAIL}। 30 ਦਿਨਾਂ ਵਿੱਚ ਮਿਟਾ ਦਿਆਂਗੇ। Brainura ਐਪ ਵਿੱਚ ਖਾਤੇ ਨਹੀਂ ਹਨ, ਇਸ ਲਈ ਤੁਹਾਡਾ ਡਾਟਾ ਲੱਭਣ ਲਈ ਐਪ ਵਾਲਾ ਉਪਨਾਮ ਵੀ ਲਿਖੋ, ਜੇ ਰੱਖਿਆ ਹੋਵੇ।`,
    },
    {
      q: "ਰਿਫ਼ੰਡ ਕਿਵੇਂ ਮਿਲਦਾ ਹੈ?",
      a: "ਗਾਹਕੀ ਦੇ ਰਿਫ਼ੰਡ ਦਾ ਫ਼ੈਸਲਾ Apple ਅਤੇ Google ਸਿੱਧਾ ਕਰਦੇ ਹਨ: reportaproblem.apple.com (iOS) ਜਾਂ play.google.com/store/account (Android)। ਆਮ ਤੌਰ ਤੇ ਨਾ ਵਰਤੀ ਮਿਆਦ ਦਾ ਰਿਫ਼ੰਡ ਮਨਜ਼ੂਰ ਹੋ ਜਾਂਦਾ ਹੈ। App Store / Google Play ਦੀਆਂ ਖ਼ਰੀਦਾਂ ਦਾ ਰਿਫ਼ੰਡ ਅਸੀਂ ਖ਼ੁਦ ਨਹੀਂ ਕਰ ਸਕਦੇ।",
    },
    {
      q: "ਕੀ Brainura ਬਜ਼ੁਰਗਾਂ ਜਾਂ ਡਿਮੈਂਸ਼ੀਆ ਵਾਲਿਆਂ ਲਈ ਠੀਕ ਹੈ?",
      a: "Brainura ਅਭਿਆਸ ਅਤੇ ਮਨੋਰੰਜਨ ਲਈ ਐਪ ਹੈ, ਮੈਡੀਕਲ ਉਪਕਰਨ ਨਹੀਂ। ਇਹ ਕਿਸੇ ਬੋਧਾਤਮਕ ਸਮੱਸਿਆ ਦੀ ਪਛਾਣ, ਇਲਾਜ ਜਾਂ ਠੀਕ ਕਰਨ ਲਈ ਨਹੀਂ ਬਣੀ। ਯਾਦਦਾਸ਼ਤ ਜਾਂ ਸੋਚ ਘਟਣ ਦੀ ਚਿੰਤਾ ਹੋਵੇ ਤਾਂ ਕਿਸੇ ਯੋਗ ਡਾਕਟਰ ਨਾਲ ਗੱਲ ਕਰੋ।",
    },
  ],
};

// ខ្មែរ (17.12.2026): ឈ្មោះប៊ូតុងដូចក្នុងកម្មវិធី (premium.json / settings.json)។ Флаг `khmerLocale` пока OFF.
const KM: Support = {
  meta: { title: "ជំនួយ", description: "ជំនួយ Brainura៖ សរសេរមកយើងតាមអ៊ីមែល ឬមើលសំណួរដែលសួរញឹកញាប់។ ការបោះបង់ការជាវ ការស្ដារការទិញ ទិន្នន័យ និងការសងប្រាក់វិញ។" },
  h1: { before: "យើងរួចរាល់", accent: "ជួយអ្នក" },
  lead: "ចម្លើយភាគច្រើននៅខាងក្រោម។ បើរកមិនឃើញអ្វីដែលអ្នកត្រូវការ សូមសរសេរមកយើង៖ យើងឆ្លើយក្នុងរយៈពេលមួយថ្ងៃធ្វើការ។",
  email: { title: "ជំនួយតាមអ៊ីមែល", body: "សរសេរមកអាសយដ្ឋានខាងក្រោមនៅពេលណាក៏បាន៖ យើងអានរាល់សារ។" },
  faqTitle: "សំណួរដែលសួរញឹកញាប់",
  items: [
    {
      q: "តើបោះបង់ការជាវយ៉ាងដូចម្ដេច?",
      a: "ការជាវត្រូវបានគ្រប់គ្រងដោយ App Store (iOS) និង Google Play (Android)។ នៅលើ iPhone៖ Settings → ឈ្មោះរបស់អ្នក → Subscriptions → Brainura → Cancel Subscription។ នៅលើ Android៖ Google Play → រូបប្រវត្តិរូប → ការទូទាត់ និងការជាវ → ការជាវ → Brainura → បោះបង់ការជាវ។ Premium នៅតែប្រើបានរហូតដល់ចុងរយៈពេលបង់ប្រាក់បច្ចុប្បន្ន។",
    },
    {
      q: "ខ្ញុំបានទិញ Premium ប៉ុន្តែវាមិនដំណើរការក្នុងកម្មវិធីទេ។",
      a: `ក្នុងកម្មវិធី Brainura សូមបើកអេក្រង់ Premium ហើយចុច «ស្ដារការទិញឡើងវិញ»។ បើនៅតែមិនបាន សូមបិទកម្មវិធីទាំងស្រុង រួចបើកវាម្ដងទៀត។ បើនៅតែមិនដំណើរការ សូមសរសេរមក ${SUPPORT_EMAIL} ជាមួយបង្កាន់ដៃនៃការទិញ។ យើងនឹងពិនិត្យក្នុងរយៈពេល 24 ម៉ោង។`,
    },
    {
      q: "តើអាចផ្ទេរវឌ្ឍនភាពរវាង iPhone និង Android បានទេ?",
      a: "មិនទាន់បានទេ។ កម្មវិធី Brainura មិនមានគណនី ដូច្នេះវឌ្ឍនភាពនៅលើឧបករណ៍ដែលអ្នកលេង។ ការជាវត្រូវទិញតាម Apple ឬ Google ដូច្នេះការទិញលើប្រព័ន្ធមួយមិនផ្ទេរទៅប្រព័ន្ធមួយទៀតដោយស្វ័យប្រវត្តិទេ។",
    },
    {
      q: "តើទិន្នន័យរបស់ខ្ញុំទៅណា បើខ្ញុំលុបកម្មវិធី?",
      a: `ការលុបកម្មវិធីលុបអ្វីៗទាំងអស់ដែលរក្សាទុកលើឧបករណ៍។ បើចង់ទុកកម្មវិធី ហើយលុបតែវឌ្ឍនភាព៖ ការកំណត់ → «តំបន់គ្រោះថ្នាក់» → «កំណត់វឌ្ឍនភាពឡើងវិញ»។ បើចង់លុបទិន្នន័យដែលបានធ្វើសមកាលកម្មជាមួយម៉ាស៊ីនមេរបស់យើងផងដែរ សូមសរសេរមក ${SUPPORT_EMAIL} ដោយដាក់ប្រធានបទ «Data Deletion Request»។ យើងនឹងលុបវាក្នុងរយៈពេល 30 ថ្ងៃ។ កម្មវិធី Brainura មិនមានគណនី ដូច្នេះសូមសរសេរឈ្មោះហៅក្រៅរបស់អ្នកក្នុងកម្មវិធីផង បើអ្នកបានដាក់ ដើម្បីឱ្យយើងរកទិន្នន័យឃើញ។`,
    },
    {
      q: "តើទទួលបានការសងប្រាក់វិញយ៉ាងដូចម្ដេច?",
      a: "ការសងប្រាក់វិញសម្រាប់ការជាវ ត្រូវបានសម្រេចដោយ Apple និង Google ផ្ទាល់៖ reportaproblem.apple.com (iOS) ឬ play.google.com/store/account (Android)។ ជាធម្មតា ការសងប្រាក់សម្រាប់រយៈពេលដែលមិនទាន់ប្រើត្រូវបានអនុម័ត។ យើងមិនអាចសងប្រាក់វិញដោយខ្លួនឯងសម្រាប់ការទិញតាម App Store / Google Play បានទេ។",
    },
    {
      q: "តើ Brainura សមរម្យសម្រាប់មនុស្សចាស់ ឬអ្នកមានជំងឺវង្វេងទេ?",
      a: "Brainura ជាកម្មវិធីសម្រាប់ហ្វឹកហាត់ និងកម្សាន្ត មិនមែនជាឧបករណ៍វេជ្ជសាស្ត្រទេ។ វាមិនត្រូវបានបង្កើតឡើងដើម្បីធ្វើរោគវិនិច្ឆ័យ ព្យាបាល ឬបំបាត់បញ្ហាការយល់ដឹងណាមួយទេ។ បើអ្នកបារម្ភថាការចងចាំ ឬការគិតកំពុងធ្លាក់ចុះ សូមពិគ្រោះជាមួយគ្រូពេទ្យដែលមានជំនាញ។",
    },
  ],
};

const KY: Support = {
  meta: { title: "Жардам", description: "Brainura колдоо кызматы: e-mail же көп берилүүчү суроолор. Жазылууну жокко чыгаруу, сатып алууларды калыбына келтирүү, акчаны кайтаруу, маалыматты өчүрүү." },
  h1: { before: "Сизге кубаныч менен ", accent: "жардам беребиз" },
  lead: "Жооптордун көбү төмөндө. Өзүңүздүкүн таппасаңыз, бизге e-mail аркылуу жазыңыз: бир иш күнүнүн ичинде жооп беребиз.",
  email: { title: "E-mail аркылуу колдоо", body: "Төмөнкү дарекке каалаган убакта жазыңыз: ар бир катты окуйбуз." },
  faqTitle: "Көп берилүүчү суроолор",
  items: [
    {
      q: "Жазылууну кантип жокко чыгарам?",
      a: "Жазылуу App Store (iOS) жана Google Play (Android) аркылуу башкарылат. iPhone түзмөгүндө: Жөндөөлөр → атыңыз → Жазылуулар → Brainura → Жазылууну жокко чыгаруу. Android түзмөгүндө: Google Play → профилдин сүрөтчөсү → Төлөмдөр жана жазылуулар → Жазылуулар → Brainura → Жазылууну жокко чыгаруу. Premium төлөнгөн мөөнөттүн аягына чейин иштей берет.",
    },
    {
      q: "Premium төлөндү, бирок колдонмодо иштебей жатат.",
      a: `Brainura колдонмосунда Premium экранын ачып, «Сатып алууларды калыбына келтирүү» баскычын басыңыз. Жардам бербесе, колдонмону толугу менен жаап, кайра ачыңыз. Дагы эле иштебейби? ${SUPPORT_EMAIL} дарегине жазып, сатып алуунун тастыктамасын тиркеңиз: 24 сааттын ичинде чечебиз.`,
    },
    {
      q: "Прогрессти iPhone жана Android түзмөктөрүнүн ортосунда которсо болобу?",
      a: "Азырынча жок. Brainura колдонмосунда аккаунт жок, ошондуктан прогресс ал жетишилген түзмөктө калат. Жазылуу Apple же Google аркылуу сатылып алынат, андыктан бир платформадагы сатып алуу экинчисине автоматтык түрдө өтпөйт.",
    },
    {
      q: "Колдонмону өчүргөндө маалыматтарым эмне болот?",
      a: `Колдонмону өчүргөндө түзмөктө сакталган нерселердин баары өчөт. Колдонмону өчүрбөй эле прогрессти тазалагыңыз келсе, Жөндөөлөр → «Коркунучтуу аймак» → «Прогрессти тазалоо» бөлүмүн ачыңыз. Биздин серверге синхрондолгон маалыматтарды да өчүрүүнү кааласаңыз, ${SUPPORT_EMAIL} дарегине «Data Deletion Request» деген тема менен жазыңыз: 30 күндүн ичинде өчүрөбүз. Brainura колдонмосунда аккаунт болбогондуктан, колдонмодогу лакап атыңыз болсо, аны көрсөтүңүз: ошентип маалыматтарыңызды табабыз.`,
    },
    {
      q: "Акчамды кантип кайтарып алам?",
      a: "Жазылуулар үчүн акчаны кайтарууну түздөн-түз Apple жана Google чечет: reportaproblem.apple.com (iOS) же play.google.com/store/account (Android). Адатта колдонулбаган төлөм мезгилдерин кайтарышат. App Store же Google Play аркылуу жасалган сатып алууларды өзүбүз кайтара албайбыз.",
    },
    {
      q: "Brainura улгайган адамдарга же деменцияда ылайыктуубу?",
      a: "Brainura — көнүгүү жана көңүл ачуу үчүн колдонмо, медициналык буюм эмес. Ал когнитивдик бузулууларды аныктоо, дарылоо же айыктыруу үчүн арналган эмес. Эс тутумуңуз же ой жүгүртүүңүз тынчсыздандырса, үй-бүлөлүк дарыгериңизге кайрылыңыз.",
    },
  ],
};

const AZ: Support = {
  meta: { title: "Dəstək", description: "Brainura dəstəyi: e-poçt yazın və ya cavabı suallarda tapın. Abunəni ləğv etmək, alışları bərpa etmək, pulun qaytarılması və məlumatların silinməsi." },
  h1: { before: "Kömək etməyə ", accent: "hazırıq" },
  lead: "Cavabların çoxu aşağıdadır. Öz sualınızın cavabını tapmasanız, bizə e-poçt yazın: bir iş günü ərzində cavab veririk.",
  email: { title: "E-poçt ilə dəstək", body: "İstənilən vaxt aşağıdakı ünvana yazın: hər məktubu oxuyuruq." },
  faqTitle: "Tez-tez verilən suallar",
  items: [
    {
      q: "Abunəni necə ləğv edim?",
      a: "Abunə App Store (iOS) və Google Play (Android) vasitəsilə idarə olunur. iPhone-da: Ayarlar → adınız → Abunələr → Brainura → Abunəni ləğv et. Android-də: Google Play → profil ikonu → Ödənişlər və abunələr → Abunələr → Brainura → Abunəni ləğv et. Premium ödənilmiş dövrün sonuna qədər aktiv qalır.",
    },
    {
      q: "Premium üçün ödəmişəm, amma tətbiqdə işləmir.",
      a: `Brainura tətbiqində Premium ekranını açın və «Alışları bərpa et» düyməsinə toxunun. Kömək etməsə, tətbiqi tam bağlayıb yenidən açın. Yenə alınmır? ${SUPPORT_EMAIL} ünvanına yazın və alış qəbzini əlavə edin: 24 saat ərzində həll edəcəyik.`,
    },
    {
      q: "İrəliləyişi iPhone və Android arasında köçürmək olar?",
      a: "Hələlik yox. Brainura tətbiqində hesab olmadığı üçün irəliləyiş yarandığı cihazda qalır. Abunə Apple və ya Google vasitəsilə alınır, ona görə də bir platformada alınan abunə avtomatik olaraq digərinə keçmir.",
    },
    {
      q: "Tətbiqi silsəm, məlumatlarım nə olacaq?",
      a: `Tətbiqi silməklə cihazda saxlanılan hər şey silinir. Tətbiqi silmədən irəliləyişi sıfırlamaq üçün Ayarlar → «Təhlükəli zona» → «İnkişafı sıfırla» bölməsini açın. Serverimizlə sinxronlaşdırılmış məlumatları da silmək üçün ${SUPPORT_EMAIL} ünvanına «Data Deletion Request» mövzusu ilə yazın: 30 gün ərzində siləcəyik. Brainura tətbiqində hesab olmadığı üçün tətbiqdəki ləqəbinizi (əgər qoymusunuzsa) göstərin: bu, məlumatlarınızı tapmağa kömək edəcək.`,
    },
    {
      q: "Pulumu necə geri qaytara bilərəm?",
      a: "Abunə pulunun qaytarılması ilə birbaşa Apple və Google məşğul olur: reportaproblem.apple.com (iOS) və ya play.google.com/store/account (Android). Adətən istifadə olunmamış ödəniş dövrlərini qaytarırlar. App Store və ya Google Play vasitəsilə edilən alışları özümüz qaytara bilmirik.",
    },
    {
      q: "Brainura yaşlılar üçün və ya demensiya zamanı uyğundurmu?",
      a: "Brainura məşq və əyləncə tətbiqidir, tibbi vasitə deyil. Koqnitiv pozuntuları aşkar etmək, müalicə etmək və ya sağaltmaq üçün nəzərdə tutulmayıb. Yaddaşınız və ya düşüncəniz sizi narahat edirsə, həkiminizlə məsləhətləşin.",
    },
  ],
};

// Беларуская (be.brainura.app), 18.12.2026. Назвы кнопак — з беларускага перакладу праграмы.
const BE: Support = {
  meta: { title: "Падтрымка", description: "Падтрымка Brainura: напішы нам на пошту або паглядзі частыя пытанні. Адмена падпіскі, аднаўленне пакупак, вяртанне грошай і выдаленне дадзеных." },
  h1: { before: "Мы радыя ", accent: "дапамагчы" },
  lead: "Большасць адказаў — ніжэй. Калі не знойдзеш свой, напішы нам на пошту: адказваем на працягу аднаго працоўнага дня.",
  email: { title: "Падтрымка па пошце", body: "Пішы нам у любы час на адрас ніжэй: мы чытаем кожны ліст." },
  faqTitle: "Частыя пытанні",
  items: [
    {
      q: "Як адмяніць падпіску?",
      a: "Падпіскай кіруюць App Store (iOS) і Google Play (Android). На iPhone: Settings → тваё імя → Subscriptions → Brainura → Cancel Subscription. На Android: Google Play → значок профілю → «Плацяжы і падпіскі» → «Падпіскі» → Brainura → «Адмяніць падпіску». Premium застаецца актыўным да канца аплачанага перыяду.",
    },
    {
      q: "Premium аплачаны, але ў праграме не працуе.",
      a: `Адкрый у Brainura экран Premium і націсні «Аднавіць пакупкі». Калі не дапамагло, цалкам закрый праграму і адкрый зноў. Па-ранейшаму нічога? Напішы на ${SUPPORT_EMAIL} і дадай пацвярджэнне пакупкі — вырашым на працягу 24 гадзін.`,
    },
    {
      q: "Ці можна перанесці прагрэс паміж iPhone і Android?",
      a: "Пакуль не. У Brainura няма акаўнтаў, таму прагрэс застаецца на прыладзе, дзе ён набыты. Падпіска купляецца праз Apple або Google, таму пакупка на адной платформе не пераносіцца аўтаматычна на іншую.",
    },
    {
      q: "Што будзе з маімі дадзенымі, калі я выдалю праграму?",
      a: `Пры выдаленні праграмы сціраецца ўсё, што захавана на прыладзе. Каб скінуць прагрэс, не выдаляючы праграму, адкрый «Налады» → «Небяспечная зона» → «Скінуць прагрэс». Каб выдаліць і дадзеныя, сінхранізаваныя з нашым серверам, напішы на ${SUPPORT_EMAIL} з тэмай «Data Deletion Request» — выдалім на працягу 30 дзён. У Brainura няма акаўнтаў, таму пазнач свой нік у праграме, калі ён ёсць: так мы знойдзем твае дадзеныя.`,
    },
    {
      q: "Як вярнуць грошы?",
      a: "Пра вяртанне грошай за падпіскі вырашаюць непасрэдна Apple і Google: reportaproblem.apple.com (iOS) або play.google.com/store/account (Android). Звычайна яны вяртаюць невыкарыстаныя перыяды. Самі вярнуць грошы за пакупкі праз App Store ці Google Play мы не можам.",
    },
    {
      q: "Ці падыходзіць Brainura пажылым людзям або пры дэменцыі?",
      a: "Brainura — праграма для трэніровак і забавы, а не медыцынскі сродак. Яна не прызначана для выяўлення ці лячэння кагнітыўных парушэнняў. Калі цябе турбуюць памяць або мысленне, парайся з урачом.",
    },
  ],
};

// O‘zbekcha (uz.brainura.app), 18.12.2026. Ilovadagi tugma va sozlama nomlari uz/*.json bilan bir xil.
const UZ: Support = {
  meta: { title: "Yordam", description: "Brainura yordami: bizga e-mail yozing yoki ko‘p beriladigan savollarni ko‘ring. Obunani bekor qilish, xaridlarni tiklash va ma’lumotlarni o‘chirish." },
  h1: { before: "Sizga ", accent: "yordam beramiz" },
  lead: "Ko‘p javoblar quyida. O‘zingiznikini topmasangiz, bizga e-mail yozing: bir ish kuni ichida javob beramiz.",
  email: { title: "E-mail orqali yordam", body: "Istalgan vaqtda quyidagi manzilga yozing: har bir xatni o‘qiymiz." },
  faqTitle: "Ko‘p beriladigan savollar",
  items: [
    {
      q: "Obunani qanday bekor qilaman?",
      a: "Obunalar App Store (iOS) va Google Play (Android) orqali boshqariladi. iPhone: Sozlamalar → ismingiz → Obunalar → Brainura → Obunani bekor qilish. Android: Google Play → profil belgisi → To‘lovlar va obunalar → Obunalar → Brainura → Obunani bekor qilish. Premium to‘langan davr oxirigacha ishlayveradi.",
    },
    {
      q: "Premium uchun to‘ladim, lekin ilovada ishlamayapti.",
      a: `Brainura ilovasida Premium ekranini oching va «Xaridlarni tiklash» tugmasini bosing. Yordam bermasa, ilovani butunlay yopib, qayta oching. Baribir ishlamasa, ${SUPPORT_EMAIL} manziliga yozing va xarid kvitansiyasini ilova qiling: 24 soat ichida hal qilamiz.`,
    },
    {
      q: "Natijalarni iPhone va Android o‘rtasida ko‘chirsa bo‘ladimi?",
      a: "Hozircha yo‘q. Brainura ilovasida hisoblar yo‘q, shuning uchun natijalar ular to‘plangan qurilmada qoladi. Obuna Apple yoki Google orqali sotib olinadi, shu sababli bir platformadagi xarid boshqasiga avtomatik o‘tmaydi.",
    },
    {
      q: "Ilovani o‘chirsam, ma’lumotlarim nima bo‘ladi?",
      a: `Ilovani o‘chirsangiz, qurilmada saqlangan hamma narsa ham o‘chadi. Natijalarni o‘chirib, ilovani qoldirmoqchi bo‘lsangiz, Sozlamalar → «Xavfli hudud» → «Natijalarni tozalash» bo‘limini oching. Serverimizga sinxronlangan ma’lumotlarni ham o‘chirmoqchi bo‘lsangiz, ${SUPPORT_EMAIL} manziliga «Data Deletion Request» mavzusi bilan yozing: ularni 30 kun ichida o‘chiramiz. Brainura ilovasida hisoblar yo‘qligi uchun ilovadagi taxallusingizni (bo‘lsa) ko‘rsating — shunda ma’lumotlaringizni topa olamiz.`,
    },
    {
      q: "Pulni qanday qaytarib olsam bo‘ladi?",
      a: "Obuna uchun pulni qaytarish haqida Apple va Google o‘zlari qaror qiladi: reportaproblem.apple.com (iOS) yoki play.google.com/store/account (Android). Odatda foydalanilmagan to‘lov davri qaytariladi. Biz App Store yoki Google Play orqali qilingan xaridlar uchun pulni qaytara olmaymiz.",
    },
    {
      q: "Brainura keksalar yoki demensiyasi bor odamlar uchun mos keladimi?",
      a: "Brainura — mashq va ko‘ngilochar ilova, tibbiy vosita emas. U kognitiv buzilishlarni aniqlash, davolash yoki tuzatish uchun emas. Xotirangiz yoki fikrlashingiz sizni xavotirga solsa, shifokor bilan gaplashing.",
    },
  ],
};

const KK: Support = {
  meta: { title: "Көмек", description: "Brainura көмегі: бізге хат жазыңыз немесе жиі сұрақтарды қараңыз. Жазылымнан бас тарту, сатып алуды қалпына келтіру, ақшаны қайтару, деректерді жою." },
  h1: { before: "Сізге қуана ", accent: "көмектесеміз" },
  lead: "Жауаптардың көбі төменде. Өз сұрағыңыздың жауабын таппасаңыз, бізге электрондық пошта арқылы жазыңыз: бір жұмыс күні ішінде жауап береміз.",
  email: { title: "Электрондық пошта арқылы көмек", body: "Төмендегі мекенжайға кез келген уақытта жазыңыз: әр хатты оқимыз." },
  faqTitle: "Жиі қойылатын сұрақтар",
  items: [
    {
      q: "Жазылымнан қалай бас тартамын?",
      a: "Жазылым App Store (iOS) және Google Play (Android) арқылы басқарылады. iPhone-да: Параметрлер → атыңыз → Жазылымдар → Brainura → Жазылымнан бас тарту. Android-та: Google Play → профиль белгішесі → Төлемдер және жазылымдар → Жазылымдар → Brainura → Жазылымнан бас тарту. Premium төленген кезеңнің соңына дейін жұмыс істей береді.",
    },
    {
      q: "Premium төленді, бірақ қосымшада жұмыс істемейді.",
      a: `Brainura-да Premium экранын ашып, «Сатып алуларды қалпына келтіру» батырмасын басыңыз. Көмектеспесе, қосымшаны толық жауып, қайта ашыңыз. Бәрібір болмаса, ${SUPPORT_EMAIL} мекенжайына жазып, сатып алу туралы растауды тіркеңіз: 24 сағат ішінде шешеміз.`,
    },
    {
      q: "Прогресті iPhone мен Android арасында көшіруге бола ма?",
      a: "Әзірге жоқ. Brainura-да аккаунт жоқ, сондықтан прогресс ол жиналған құрылғыда қалады. Жазылым Apple немесе Google арқылы сатып алынады, сондықтан бір платформадағы сатып алу екіншісіне өздігінен ауыспайды.",
    },
    {
      q: "Қосымшаны жойсам, деректерім не болады?",
      a: `Қосымшаны жойғанда құрылғыда сақталғанның бәрі жойылады. Қосымшаны жоймай прогресті өшіргіңіз келсе, Параметрлер → «Қауіпті аймақ» → «Прогресті тазалау» бөлімін ашыңыз. Біздің серверге синхрондалған деректерді де жойғыңыз келсе, ${SUPPORT_EMAIL} мекенжайына «Data Deletion Request» тақырыбымен жазыңыз: 30 күн ішінде жоямыз. Brainura-да аккаунт жоқ болғандықтан, қосымшадағы лақап атыңыз болса, соны көрсетіңіз: деректеріңізді солай табамыз.`,
    },
    {
      q: "Ақшамды қалай қайтарамын?",
      a: "Жазылым үшін ақшаны қайтаруды Apple мен Google өздері шешеді: reportaproblem.apple.com (iOS) немесе play.google.com/store/account (Android). Әдетте пайдаланылмаған төлем кезеңдерін қайтарады. App Store немесе Google Play арқылы жасалған сатып алуларды өзіміз қайтара алмаймыз.",
    },
    {
      q: "Brainura егде адамдарға немесе деменция кезінде жарай ма?",
      a: "Brainura — жаттығу мен көңіл көтеруге арналған қосымша, медициналық құрал емес. Ол когнитивтік бұзылыстарды анықтауға, емдеуге немесе жазуға арналмаған. Есте сақтауыңыз немесе ойлауыңыз алаңдатса, өз дәрігеріңізге қаралыңыз.",
    },
  ],
};

const ZH: Support = {
  meta: { title: "說明", description: "Brainura 客服：寄電子郵件給我們，或查看常見問題。取消訂閱、恢復購買、跨裝置進度、資料刪除與退款，都在這裡。" },
  h1: { before: "我們隨時", accent: "為你服務" },
  lead: "大部分答案都在下方。找不到需要的資訊，就寄信給我們：一個工作天內回覆。",
  email: { title: "電子郵件客服", body: "隨時寫信到下方地址，每封信我們都會親自閱讀。" },
  faqTitle: "常見問題",
  items: [
    { q: "怎麼取消訂閱？", a: "訂閱由 App Store（iOS）和 Google Play（Android）管理。iPhone：設定 → 你的名字 → 訂閱項目 → Brainura → 取消訂閱。Android：Google Play → 個人資料相片 → 付款和訂閱 → 訂閱 → Brainura → 取消訂閱。目前的計費週期結束前，你仍可使用 Premium。" },
    { q: "買了 Premium，但 App 裡沒有生效。", a: `在 Brainura App 打開 Premium 畫面，點「恢復購買」。如果沒用，請完全關閉 App 再重新開啟。仍然不行的話，請附上購買收據寄到 ${SUPPORT_EMAIL}，我們會在 24 小時內處理。` },
    { q: "可以在 iPhone 和 Android 之間轉移進度嗎？", a: "目前不行。Brainura 沒有帳號，進度留在你玩的那台裝置上。訂閱透過 Apple 或 Google 購買，所以在一個平台的購買不會自動轉到另一個平台。" },
    { q: "刪除 App 後，我的資料會怎樣？", a: `刪除 App 會清除裝置上儲存的所有內容。如果想保留 App、只清除進度：設定 →「危險區」→「重設此裝置上的進度」。如果也要刪除同步到我們伺服器的資料，請以「Data Deletion Request」為主旨寄信到 ${SUPPORT_EMAIL}，我們會在 30 天內刪除。Brainura 沒有帳號，所以如果你在 App 裡設了暱稱，請一併寫上，方便我們找到你的資料。` },
    { q: "怎麼申請退款？", a: "訂閱退款由 Apple 和 Google 直接處理：reportaproblem.apple.com（iOS）或 play.google.com/store/account（Android）。未使用的期間通常可以退款。App Store 和 Google Play 的購買，我們無法直接退款。" },
    { q: "Brainura 適合長輩或失智症患者嗎？", a: "Brainura 是訓練與娛樂用的 App，不是醫療器材，並非設計用來診斷或治療任何認知問題。如果擔心記憶力或思考能力出現變化，請諮詢醫師。" },
  ],
};

const ZHS: Support = {
  meta: { title: "帮助", description: "Brainura 客服：给我们发邮件，或查看常见问题。取消订阅、恢复购买、跨设备进度、数据删除和退款，都在这里。" },
  h1: { before: "我们随时", accent: "为你服务" },
  lead: "大部分答案都在下面。找不到需要的信息，就给我们发邮件：一个工作日内回复。",
  email: { title: "邮件客服", body: "随时发邮件到下面的地址，每封邮件我们都会亲自阅读。" },
  faqTitle: "常见问题",
  items: [
    { q: "怎么取消订阅？", a: "订阅由 App Store（iOS）和 Google Play（Android）管理。iPhone：设置 → 你的名字 → 订阅 → Brainura → 取消订阅。Android：Google Play → 个人资料照片 → 付款和订阅 → 订阅 → Brainura → 取消订阅。当前计费周期结束前，你仍可使用 Premium。" },
    { q: "买了 Premium，但 App 里没有生效。", a: `在 Brainura App 打开 Premium 页面，点“恢复购买”。如果没用，请彻底关闭 App 再重新打开。还是不行的话，请附上购买凭证发到 ${SUPPORT_EMAIL}，我们会在 24 小时内处理。` },
    { q: "可以在 iPhone 和 Android 之间转移进度吗？", a: "目前不行。Brainura 没有账号，进度保存在你玩的那台设备上。订阅通过 Apple 或 Google 购买，所以在一个平台上的购买不会自动转到另一个平台。" },
    { q: "删除 App 后，我的数据会怎样？", a: `删除 App 会清除设备上保存的所有内容。如果想保留 App、只清除进度：设置 →“危险区域”→“重置此设备上的进度”。如果也要删除同步到我们服务器的数据，请以“Data Deletion Request”为主题发邮件到 ${SUPPORT_EMAIL}，我们会在 30 天内删除。Brainura 没有账号，如果你在 App 里设置了昵称，请一并写上，方便我们找到你的数据。` },
    { q: "怎么申请退款？", a: "订阅退款由 Apple 和 Google 直接处理：reportaproblem.apple.com（iOS）或 play.google.com/store/account（Android）。未使用的期间通常可以退款。App Store 和 Google Play 的购买，我们无法直接退款。" },
    { q: "Brainura 适合老年人或认知障碍患者吗？", a: "Brainura 是训练和娱乐用的 App，不是医疗器械，并非用来诊断或治疗任何认知问题。如果担心记忆力或思维能力出现变化，请咨询医生。" },
  ],
};

const IS: Support = {
  meta: { title: "Hjálp", description: "Hjálp við Brainura: skrifaðu okkur eða finndu svarið í algengum spurningum. Uppsögn áskriftar, endurheimt kaupa, endurgreiðsla og eyðing gagna." },
  h1: { before: "Við hjálpum ", accent: "gjarnan" },
  lead: "Flest svör finnurðu hér fyrir neðan. Ef þitt er ekki þar, skrifaðu okkur: við svörum innan eins virks dags.",
  email: { title: "Hjálp í tölvupósti", body: "Skrifaðu á netfangið hér fyrir neðan þegar þér hentar: við lesum hvert einasta skeyti." },
  faqTitle: "Algengar spurningar",
  items: [
    {
      q: "Hvernig segi ég upp áskriftinni?",
      a: "Áskriftum er stjórnað í App Store (iOS) og Google Play (Android). Á iPhone: Stillingar → nafnið þitt → Áskriftir → Brainura → Hætta við áskrift. Á Android: Google Play → prófíltáknið → Greiðslur og áskriftir → Áskriftir → Brainura → Segja upp áskrift. Premium virkar til loka greidda tímabilsins.",
    },
    {
      q: "Ég keypti Premium en það virkar ekki í appinu.",
      a: `Opnaðu Premium-skjáinn í Brainura og pikkaðu á „Endurheimta kaup“. Ef það dugar ekki skaltu loka appinu alveg og opna það aftur. Enn ekkert? Skrifaðu á ${SUPPORT_EMAIL} og láttu kvittunina fylgja: við leysum málið innan sólarhrings.`,
    },
    {
      q: "Get ég flutt framvinduna mína milli iPhone og Android?",
      a: "Ekki enn. Brainura er ekki með notendaaðganga, svo framvindan helst á tækinu þar sem þú spilaðir. Áskriftir eru keyptar í gegnum Apple eða Google, svo kaup á öðrum vettvanginum flytjast ekki sjálfkrafa yfir á hinn.",
    },
    {
      q: "Hvað verður um gögnin mín ef ég eyði appinu?",
      a: `Ef þú eyðir appinu hverfur allt sem er vistað á tækinu. Ef þú vilt endurstilla framvinduna án þess að eyða appinu skaltu opna Stillingar → „Hættusvæði“ → „Endurstilla framvindu“. Ef þú vilt líka láta eyða gögnum sem eru samstillt við netþjóninn okkar skaltu skrifa á ${SUPPORT_EMAIL} með efnislínunni „Data Deletion Request“: við eyðum þeim innan 30 daga. Þar sem Brainura er ekki með notendaaðganga er gott að nefna gælunafnið þitt í appinu, ef þú valdir það: þá getum við fundið gögnin þín.`,
    },
    {
      q: "Hvernig fæ ég endurgreitt?",
      a: "Apple og Google sjá um endurgreiðslur áskrifta: reportaproblem.apple.com (iOS) eða play.google.com/store/account (Android). Yfirleitt eru ónotuð greiðslutímabil endurgreidd. Kaup í App Store eða Google Play getum við ekki endurgreitt sjálf.",
    },
    {
      q: "Hentar Brainura eldra fólki eða við heilabilun?",
      a: "Brainura er app til þjálfunar og slökunar, ekki lækningatæki. Það er ekki ætlað til að greina, meðhöndla eða lækna hugræna sjúkdóma. Ef þú hefur áhyggjur af minni þínu eða hugsun skaltu ræða við lækninn þinn.",
    },
  ],
};

const HY: Support = {
  meta: { title: "Աջակցություն", description: "Brainura-ի աջակցություն. գրեք էլ. փոստով կամ գտեք պատասխանը հարցերում։ Բաժանորդագրության չեղարկում, գնումների վերականգնում, գումարի վերադարձ և տվյալների ջնջում։" },
  h1: { before: "Պատրաստ ենք ", accent: "օգնել" },
  lead: "Պատասխանների մեծ մասը ներքևում է։ Եթե ձեր հարցի պատասխանը չգտնեք, գրեք մեզ էլ. փոստով. պատասխանում ենք մեկ աշխատանքային օրվա ընթացքում։",
  email: { title: "Աջակցություն էլ. փոստով", body: "Գրեք ցանկացած ժամի ստորև նշված հասցեով. կարդում ենք յուրաքանչյուր նամակ։" },
  faqTitle: "Հաճախ տրվող հարցեր",
  items: [
    {
      q: "Ինչպե՞ս չեղարկել բաժանորդագրությունը",
      a: "Բաժանորդագրությունը կառավարվում է App Store-ի (iOS) և Google Play-ի (Android) միջոցով։ iPhone-ում՝ Կարգավորումներ → ձեր անունը → Բաժանորդագրություններ → Brainura → Չեղարկել բաժանորդագրությունը։ Android-ում՝ Google Play → պրոֆիլի պատկերակ → Վճարումներ և բաժանորդագրություններ → Բաժանորդագրություններ → Brainura → Չեղարկել։ Premium-ը ակտիվ է մնում մինչև վճարված ժամանակաշրջանի ավարտը։",
    },
    {
      q: "Վճարել եմ Premium-ի համար, բայց հավելվածում չի աշխատում",
      a: `Բացեք Brainura հավելվածի Premium էկրանը և հպեք «Վերականգնել գնումները»։ Եթե չօգնի, ամբողջությամբ փակեք հավելվածը և նորից բացեք։ Դեռ չի՞ ստացվում։ Գրեք ${SUPPORT_EMAIL} հասցեով և կցեք գնման անդորրագիրը. կլուծենք 24 ժամվա ընթացքում։`,
    },
    {
      q: "Կարելի՞ է առաջընթացը փոխանցել iPhone-ի և Android-ի միջև",
      a: "Առայժմ ոչ։ Brainura հավելվածում հաշիվ չկա, ուստի առաջընթացը մնում է այն սարքում, որտեղ ստեղծվել է։ Բաժանորդագրությունը գնվում է Apple-ի կամ Google-ի միջոցով, ուստի մի հարթակում գնվածն ինքնաբերաբար չի անցնում մյուսին։",
    },
    {
      q: "Ի՞նչ կլինի իմ տվյալների հետ, եթե ջնջեմ հավելվածը",
      a: `Հավելվածը ջնջելով՝ ջնջվում է այն ամենը, ինչ պահված է սարքում։ Առանց ջնջելու առաջընթացը զրոյացնելու համար բացեք Կարգավորումներ → «Վտանգավոր գոտի» → «Զրոյացնել առաջընթացը»։ Եթե ուզում եք ջնջել նաև մեր սերվերի հետ համաժամեցված տվյալները, գրեք ${SUPPORT_EMAIL} հասցեով «Data Deletion Request» թեմայով. կջնջենք 30 օրվա ընթացքում։ Brainura հավելվածում հաշիվ չկա, ուստի նշեք ձեր մականունը հավելվածում (եթե սահմանել եք). դա կօգնի գտնել ձեր տվյալները։`,
    },
    {
      q: "Ինչպե՞ս վերադարձնել գումարը",
      a: "Բաժանորդագրության գումարի վերադարձով զբաղվում են անմիջապես Apple-ը և Google-ը՝ reportaproblem.apple.com (iOS) կամ play.google.com/store/account (Android)։ Սովորաբար վերադարձնում են չօգտագործված վճարային ժամանակաշրջանները։ App Store-ի կամ Google Play-ի միջոցով կատարված գնումները մենք ինքներս չենք կարող վերադարձնել։",
    },
    {
      q: "Brainura-ն հարմա՞ր է տարեցների համար կամ դեմենցիայի դեպքում",
      a: "Brainura-ն մարզման և զվարճանքի հավելված է, ոչ թե բժշկական միջոց։ Այն նախատեսված չէ կոգնիտիվ խանգարումներ հայտնաբերելու, բուժելու կամ կանխելու համար։ Եթե ձեր հիշողությունը կամ մտածողությունը ձեզ անհանգստացնում են, խորհրդակցեք ձեր բժշկի հետ։",
    },
  ],
};

const KA: Support = {
  meta: { title: "მხარდაჭერა", description: "Brainura-ს მხარდაჭერა: მოგვწერეთ ელფოსტით ან იპოვეთ პასუხი კითხვებში. გამოწერის გაუქმება, შენაძენების აღდგენა, თანხის დაბრუნება და მონაცემების წაშლა." },
  h1: { before: "მზად ვართ ", accent: "დაგეხმაროთ" },
  lead: "პასუხების უმეტესობა ქვემოთაა. თუ თქვენს კითხვაზე პასუხს ვერ იპოვით, მოგვწერეთ ელფოსტით: ერთი სამუშაო დღის განმავლობაში გპასუხობთ.",
  email: { title: "მხარდაჭერა ელფოსტით", body: "მოგვწერეთ ნებისმიერ დროს ქვემოთ მითითებულ მისამართზე: ყოველ წერილს ვკითხულობთ." },
  faqTitle: "ხშირად დასმული კითხვები",
  items: [
    {
      q: "როგორ გავაუქმო გამოწერა?",
      a: "გამოწერა App Store-ით (iOS) და Google Play-ით (Android) იმართება. iPhone-ზე: პარამეტრები → თქვენი სახელი → გამოწერები → Brainura → გამოწერის გაუქმება. Android-ზე: Google Play → პროფილის ხატულა → გადახდები და გამოწერები → გამოწერები → Brainura → გაუქმება. Premium აქტიური რჩება გადახდილი პერიოდის ბოლომდე.",
    },
    {
      q: "Premium-ში გადავიხადე, მაგრამ აპში არ მუშაობს.",
      a: `გახსენით Brainura-ს აპის Premium ეკრანი და შეეხეთ „შენაძენების აღდგენას“. თუ არ დაგეხმარათ, აპი მთლიანად დახურეთ და ხელახლა გახსენით. მაინც არ გამოდის? მოგვწერეთ ${SUPPORT_EMAIL}-ზე და მიამაგრეთ შენაძენის ქვითარი: 24 საათში მოვაგვარებთ.`,
    },
    {
      q: "შეიძლება პროგრესის გადატანა iPhone-სა და Android-ს შორის?",
      a: "ჯერჯერობით არა. Brainura-ს აპში ანგარიში არ არის, ამიტომ პროგრესი იმ მოწყობილობაზე რჩება, სადაც შეიქმნა. გამოწერა Apple-ით ან Google-ით იყიდება, ამიტომ ერთ პლატფორმაზე ნაყიდი ავტომატურად მეორეზე არ გადადის.",
    },
    {
      q: "რა მოუვა ჩემს მონაცემებს, თუ აპს წავშლი?",
      a: `აპის წაშლით იშლება ყველაფერი, რაც მოწყობილობაზეა შენახული. წაშლის გარეშე პროგრესის განულებისთვის გახსენით პარამეტრები → „საშიში ზონა“ → „პროგრესის განულება“. თუ ჩვენს სერვერთან სინქრონიზებული მონაცემების წაშლაც გინდათ, მოგვწერეთ ${SUPPORT_EMAIL}-ზე თემით „Data Deletion Request“: 30 დღეში წავშლით. Brainura-ს აპში ანგარიში არ არის, ამიტომ მიუთითეთ თქვენი მეტსახელი აპში (თუ დააყენეთ): ეს თქვენი მონაცემების პოვნაში დაგვეხმარება.`,
    },
    {
      q: "როგორ დავიბრუნო თანხა?",
      a: "გამოწერის თანხის დაბრუნებას უშუალოდ Apple და Google აგვარებენ: reportaproblem.apple.com (iOS) ან play.google.com/store/account (Android). ჩვეულებრივ აბრუნებენ გამოუყენებელ საგადახდო პერიოდებს. App Store-ით ან Google Play-ით გაკეთებულ შენაძენებს თავად ვერ დავაბრუნებთ.",
    },
    {
      q: "გამოდგება თუ არა Brainura ხანდაზმულებისთვის ან დემენციის დროს?",
      a: "Brainura ვარჯიშისა და გართობის აპია და არა სამედიცინო საშუალება. ის არ არის განკუთვნილი კოგნიტური დარღვევების აღმოსაჩენად, სამკურნალოდ ან თავიდან ასაცილებლად. თუ თქვენი მეხსიერება ან აზროვნება გაწუხებთ, ექიმს გაესაუბრეთ.",
    },
  ],
};

// Kiswahili: programu bado haiko kwa Kiswahili — majina ya menyu yanatajwa kama yanavyoonekana kwenye programu (Kiingereza).
const SW: Support = {
  meta: { title: "Msaada", description: "Msaada wa Brainura: tuandikie barua pepe au upate jibu kwenye maswali. Kusitisha usajili, kurejesha ununuzi, kurudishiwa pesa na kufuta data." },
  h1: { before: "Tuko tayari ", accent: "kukusaidia" },
  lead: "Majibu mengi yako hapa chini. Usipopata jibu la swali lako, tuandikie barua pepe: tunajibu ndani ya siku moja ya kazi.",
  email: { title: "Msaada kwa barua pepe", body: "Tuandikie wakati wowote kwenye anwani iliyo hapa chini: tunasoma kila ujumbe." },
  faqTitle: "Maswali yanayoulizwa mara kwa mara",
  items: [
    {
      q: "Ninasitishaje usajili wangu?",
      a: "Usajili unasimamiwa kupitia App Store (iOS) na Google Play (Android). Kwenye iPhone: Mipangilio → jina lako → Usajili → Brainura → Sitisha usajili. Kwenye Android: Google Play → ikoni ya wasifu → Malipo na usajili → Usajili → Brainura → Sitisha. Premium inaendelea kufanya kazi hadi mwisho wa kipindi ulicholipia.",
    },
    {
      q: "Nimelipia Premium, lakini haifanyi kazi kwenye programu.",
      a: `Fungua skrini ya Premium kwenye programu ya Brainura na ugusa «Restore Purchases» (Rejesha ununuzi). Isiposaidia, funga programu kabisa kisha uifungue tena. Bado haifanyi kazi? Tuandikie kwenye ${SUPPORT_EMAIL} na uambatishe risiti ya ununuzi: tutalitatua ndani ya saa 24.`,
    },
    {
      q: "Ninaweza kuhamisha maendeleo kati ya iPhone na Android?",
      a: "Bado hapana. Programu ya Brainura haina akaunti, kwa hiyo maendeleo yanabaki kwenye kifaa yalipoundwa. Usajili unanunuliwa kupitia Apple au Google, kwa hiyo usajili ulionunuliwa kwenye jukwaa moja hauhamii jingine wenyewe.",
    },
    {
      q: "Data yangu itakuwaje nikifuta programu?",
      a: `Kufuta programu kunafuta kila kitu kilichohifadhiwa kwenye kifaa. Ili kufuta maendeleo bila kuondoa programu, fungua Settings → «Danger Zone» → «Reset All Data». Ukitaka pia data iliyosawazishwa na seva yetu ifutwe, tuandikie kwenye ${SUPPORT_EMAIL} ukiweka kichwa «Data Deletion Request»: tutaifuta ndani ya siku 30. Programu ya Brainura haina akaunti, kwa hiyo taja jina lako la utani kwenye programu (kama uliliweka): hilo litatusaidia kupata data yako.`,
    },
    {
      q: "Ninarudishiwaje pesa?",
      a: "Kurudishiwa pesa za usajili kunashughulikiwa moja kwa moja na Apple na Google: reportaproblem.apple.com (iOS) au play.google.com/store/account (Android). Kwa kawaida wanarudisha vipindi vya malipo ambavyo havijatumika. Hatuwezi sisi wenyewe kurudisha ununuzi uliofanywa kupitia App Store au Google Play.",
    },
    {
      q: "Je, Brainura inafaa kwa wazee au kwa watu wenye shida ya akili (dementia)?",
      a: "Brainura ni programu ya mazoezi na burudani, si kifaa cha kitabibu. Haikukusudiwa kugundua, kutibu wala kuzuia matatizo ya utambuzi. Kama kumbukumbu au fikra zako zinakutia wasiwasi, zungumza na daktari wako.",
    },
  ],
};

const SQ: Support = {
  meta: { title: "Ndihmë", description: "Ndihma e Brainura: na shkruani me email ose gjeni përgjigjen te pyetjet. Anulimi i abonimit, rikthimi i blerjeve, rimbursimi dhe fshirja e të dhënave." },
  h1: { before: "Jemi këtu ", accent: "për t'ju ndihmuar" },
  lead: "Shumica e përgjigjeve janë më poshtë. Nëse nuk e gjeni përgjigjen e pyetjes suaj, na shkruani me email: përgjigjemi brenda një dite pune.",
  email: { title: "Ndihmë me email", body: "Na shkruani në çdo kohë në adresën më poshtë: e lexojmë çdo mesazh." },
  faqTitle: "Pyetje të shpeshta",
  items: [
    {
      q: "Si ta anuloj abonimin?",
      a: "Abonimi menaxhohet përmes App Store (iOS) dhe Google Play (Android). Në iPhone: Cilësimet → emri juaj → Abonimet → Brainura → Anulo abonimin. Në Android: Google Play → ikona e profilit → Pagesat dhe abonimet → Abonimet → Brainura → Anulo abonimin. Premium mbetet aktiv deri në fund të periudhës së paguar.",
    },
    {
      q: "Pagova për Premium, por në aplikacion nuk funksionon.",
      a: `Hapni ekranin Premium në aplikacionin Brainura dhe prekni «Rikthe blerjet». Nëse nuk ndihmon, mbylleni plotësisht aplikacionin dhe hapeni përsëri. Ende nuk funksionon? Shkruani në ${SUPPORT_EMAIL} dhe bashkëngjitni faturën e blerjes: do ta zgjidhim brenda 24 orësh.`,
    },
    {
      q: "A mund ta kaloj përparimin mes iPhone dhe Android?",
      a: "Ende jo. Meqë aplikacioni Brainura nuk ka llogari, përparimi mbetet në pajisjen ku u krijua. Abonimi blihet përmes Apple ose Google, prandaj një abonim i blerë në një platformë nuk kalon automatikisht në tjetrën.",
    },
    {
      q: "Çfarë ndodh me të dhënat e mia nëse e fshij aplikacionin?",
      a: `Fshirja e aplikacionit fshin gjithçka që ruhet në pajisje. Për ta rivendosur përparimin pa e fshirë aplikacionin, hapni Cilësimet → «Zona e rrezikut» → «Rivendos përparimin». Për të fshirë edhe të dhënat e sinkronizuara me serverin tonë, shkruani në ${SUPPORT_EMAIL} me subjektin «Data Deletion Request»: do t'i fshijmë brenda 30 ditëve. Meqë aplikacioni Brainura nuk ka llogari, shënoni pseudonimin tuaj në aplikacion (nëse keni vendosur një): na ndihmon t'i gjejmë të dhënat tuaja.`,
    },
    {
      q: "Si t'i marr paratë mbrapsht?",
      a: "Rimbursimin e abonimeve e trajtojnë drejtpërdrejt Apple dhe Google: reportaproblem.apple.com (iOS) ose play.google.com/store/account (Android). Zakonisht rimbursojnë periudhat e papërdorura të pagesës. Blerjet e bëra përmes App Store ose Google Play nuk mund t'i rimbursojmë vetë.",
    },
    {
      q: "A është Brainura e përshtatshme për të moshuarit ose në rast demence?",
      a: "Brainura është aplikacion stërvitjeje dhe argëtimi, jo mjet mjekësor. Nuk është menduar për të zbuluar, trajtuar ose kuruar çrregullime konjitive. Nëse kujtesa ose të menduarit ju shqetësojnë, konsultohuni me mjekun tuaj.",
    },
  ],
};

const AF: Support = {
  meta: { title: "Hulp", description: "Hulp met Brainura: skryf vir ons of kry die antwoord in die algemene vrae. Intekening kanselleer, aankope herstel, terugbetaling en data uitvee." },
  h1: { before: "Ons help ", accent: "graag" },
  lead: "Die meeste antwoorde kry jy hieronder. As joune nie daar is nie, skryf vir ons: ons antwoord binne een werksdag.",
  email: { title: "Hulp per e-pos", body: "Skryf na die adres hieronder wanneer dit jou pas: ons lees elke boodskap." },
  faqTitle: "Algemene vrae",
  items: [
    {
      q: "Hoe kanselleer ek my intekening?",
      a: "Intekenings word in die App Store (iOS) en Google Play (Android) bestuur. Op 'n iPhone: Instellings → jou naam → Intekeninge → Brainura → Kanselleer intekening. Op Android: Google Play → profielikoon → Betalings en intekeninge → Intekeninge → Brainura → Kanselleer intekening. Premium werk tot aan die einde van die betaalde tydperk.",
    },
    {
      q: "Ek het Premium gekoop, maar dit werk nie in die app nie.",
      a: `Maak die Premium-skerm in Brainura oop en tik op “Herstel aankope”. As dit nie help nie, maak die app heeltemal toe en maak dit weer oop. Steeds niks? Skryf na ${SUPPORT_EMAIL} en heg die kwitansie aan: ons los dit binne 24 uur op.`,
    },
    {
      q: "Kan ek my vordering tussen iPhone en Android oordra?",
      a: "Nog nie. Brainura het nie gebruikersrekeninge nie, dus bly jou vordering op die toestel waarop jy gespeel het. Intekenings word deur Apple of Google gekoop, so 'n aankoop op die een platform word nie outomaties na die ander oorgedra nie.",
    },
    {
      q: "Wat gebeur met my data as ek die app uitvee?",
      a: `As jy die app uitvee, verdwyn alles wat op die toestel gestoor is. As jy jou vordering wil terugstel sonder om die app uit te vee, maak Instellings → “Gevaarsone” → “Stel vordering terug” oop. As jy ook data wat met ons bediener gesinkroniseer is, wil laat uitvee, skryf na ${SUPPORT_EMAIL} met die onderwerp “Data Deletion Request”: ons vee dit binne 30 dae uit. Omdat Brainura nie gebruikersrekeninge het nie, help dit om jou skuilnaam in die app te noem as jy een gekies het: dan kan ons jou data vind.`,
    },
    {
      q: "Hoe kry ek my geld terug?",
      a: "Apple en Google hanteer terugbetalings vir intekenings: reportaproblem.apple.com (iOS) of play.google.com/store/account (Android). Gewoonlik word ongebruikte betaaltydperke terugbetaal. Aankope in die App Store of Google Play kan ons nie self terugbetaal nie.",
    },
    {
      q: "Is Brainura geskik vir ouer mense of by demensie?",
      a: "Brainura is 'n app vir oefening en ontspanning, nie 'n mediese toestel nie. Dit is nie bedoel om kognitiewe siektes te diagnoseer, te behandel of te genees nie. As jy bekommerd is oor jou geheue of denke, praat met jou dokter.",
    },
  ],
};
// Galego (27.12.2026): botóns coma na app (premium.json / settings.json): «Restaurar compras», «Zona de perigo»,
// «Reiniciar o progreso». iOS non está en galego, así que as rutas da App Store van tal como as ve quen ten o iPhone en castelán.
const GL: Support = {
  meta: { title: "Axuda", description: "Axuda de Brainura: escríbenos un correo ou consulta as preguntas frecuentes. Cancelar a subscrición, restaurar compras e borrar datos." },
  h1: { before: "Estamos aquí para ", accent: "axudarche" },
  lead: "A maioría das respostas están abaixo. Se non atopas a túa, escríbenos un correo: respondemos nun día laborable.",
  email: { title: "Axuda por correo", body: "Escríbenos cando queiras ao enderezo de abaixo: lemos todas as mensaxes." },
  faqTitle: "Preguntas frecuentes",
  items: [
    {
      q: "Como cancelo a subscrición?",
      a: "As subscricións xestiónanse na App Store (iOS) e en Google Play (Android). iPhone (o sistema non está en galego; en castelán): Ajustes → o teu nome → Suscripciones → Brainura → Cancelar suscripción. Android: Google Play → icona do perfil → Pagamentos e subscricións → Subscricións → Brainura → Cancelar subscrición. Premium segue activo ata o final do período pagado.",
    },
    {
      q: "Paguei Premium pero non funciona na aplicación.",
      a: `Abre a pantalla Premium na aplicación Brainura e toca «Restaurar compras». Se non funciona, pecha a aplicación de todo e vólvea abrir. Aínda non? Escribe a ${SUPPORT_EMAIL} e achega o recibo da compra: resolverémolo en 24 horas.`,
    },
    {
      q: "Podo pasar o progreso entre iPhone e Android?",
      a: "Aínda non. Brainura non ten contas, así que o progreso queda no dispositivo onde o acumulaches. A subscrición cómprase a través de Apple ou de Google, polo que unha compra nunha plataforma non pasa automaticamente á outra.",
    },
    {
      q: "Que pasa cos meus datos se borro a aplicación?",
      a: `Ao borrar a aplicación, bórrase tamén todo o que estaba gardado no dispositivo. Se queres borrar o progreso pero conservar a aplicación, abre Configuración → «Zona de perigo» → «Reiniciar o progreso». Se tamén queres borrar os datos sincronizados co noso servidor, escribe a ${SUPPORT_EMAIL} co asunto «Data Deletion Request»: borrarémolos en 30 días. Como Brainura non ten contas, indica o alcume que usas na aplicación, se tes un: así poderemos atopar os teus datos.`,
    },
    {
      q: "Como consigo un reembolso?",
      a: "Os reembolsos de subscricións decídenos directamente Apple e Google: reportaproblem.apple.com (iOS) ou play.google.com/store/account (Android). Normalmente devólvese o período de facturación non utilizado. Nós non podemos reembolsar compras feitas na App Store ou en Google Play.",
    },
    {
      q: "Brainura é axeitada para persoas maiores ou con demencia?",
      a: "Brainura é unha aplicación de adestramento e entretemento, non un dispositivo médico. Non serve para diagnosticar, tratar nin curar trastornos cognitivos. Se che preocupa a memoria ou o pensamento, fálao cun médico.",
    },
  ],
};

const MK: Support = {
  meta: { title: "Поддршка", description: "Поддршка за Brainura: пишете ни по е-пошта или погледнете ги честите прашања. Откажување претплата, враќање купувања, враќање пари и бришење податоци." },
  h1: { before: "Со задоволство ќе ви ", accent: "помогнеме" },
  lead: "Повеќето одговори се подолу. Ако не го најдете својот, пишете ни по е-пошта: одговараме во рок од еден работен ден.",
  email: { title: "Поддршка по е-пошта", body: "Пишете ни во секое време на адресата подолу: ја читаме секоја порака." },
  faqTitle: "Најчесто поставувани прашања",
  items: [
    {
      q: "Како да ја откажам претплатата?",
      a: "Претплатата се управува во App Store (iOS) и во Google Play (Android). На iPhone: Поставки → вашето име → Претплати → Brainura → Откажи претплата. На Android: Google Play → иконата на профилот → Плаќања и претплати → Претплати → Brainura → Откажи претплата. Premium останува активен до крајот на платениот период.",
    },
    {
      q: "Premium е платен, но во апликацијата не работи.",
      a: `Во Brainura отворете го екранот Premium и допрете „Врати ги купувањата“. Ако тоа не помогне, целосно затворете ја апликацијата и отворете ја повторно. Пак ништо? Пишете на ${SUPPORT_EMAIL} и приложете ја потврдата за купувањето: ќе го решиме во рок од 24 часа.`,
    },
    {
      q: "Може ли да го пренесам напредокот меѓу iPhone и Android?",
      a: "Засега не. Brainura нема сметки, затоа напредокот останува на уредот на кој е постигнат. Претплатата се купува преку Apple или Google, па купување на едната платформа не се пренесува автоматски на другата.",
    },
    {
      q: "Што се случува со моите податоци кога ќе ја избришам апликацијата?",
      a: `Со бришењето на апликацијата се брише сè што е зачувано на уредот. Ако сакате да го избришете напредокот без да ја бришете апликацијата, отворете Поставки → „Опасна зона“ → „Ресетирај напредок“. Ако сакате да ги избришете и податоците синхронизирани со нашиот сервер, пишете на ${SUPPORT_EMAIL} со наслов „Data Deletion Request“: ќе ги избришеме во рок од 30 дена. Бидејќи Brainura нема сметки, наведете го вашиот прекар од апликацијата, ако имате: така ќе ги најдеме вашите податоци.`,
    },
    {
      q: "Како да ги добијам парите назад?",
      a: "За враќање пари за претплати одлучуваат директно Apple и Google: reportaproblem.apple.com (iOS) или play.google.com/store/account (Android). Обично ги враќаат неискористените периоди на наплата. Купувања преку App Store или Google Play не можеме самите да ги вратиме.",
    },
    {
      q: "Дали Brainura е соодветна за постари луѓе или при деменција?",
      a: "Brainura е апликација за вежбање и забава, а не медицинско помагало. Не е наменета за откривање, лекување или излекување когнитивни нарушувања. Ако ве загрижува меморијата или размислувањето, обратете се кај вашиот матичен лекар.",
    },
  ],
};

const EU: Support = {
  meta: { title: "Laguntza", description: "Brainuraren laguntza: idatzi iezaguzu edo begiratu ohiko galderak. Harpidetza bertan behera uztea, erosketak leheneratzea eta datuak ezabatzea." },
  h1: { before: "Hemen gaude ", accent: "laguntzeko" },
  lead: "Erantzun gehienak behean dituzu. Zurea aurkitzen ez baduzu, idatzi iezaguzu: lanegun bateko epean erantzuten dugu.",
  email: { title: "Laguntza posta bidez", body: "Idatzi beheko helbidera nahi duzunean: mezu guztiak irakurtzen ditugu." },
  faqTitle: "Ohiko galderak",
  items: [
    {
      q: "Nola utzi dezaket bertan behera harpidetza?",
      a: "Harpidetzak App Store (iOS) eta Google Play (Android) dendetan kudeatzen dira. iPhone: Ezarpenak → zure izena → Harpidetzak → Brainura → Utzi harpidetza. Android: Google Play → profilaren ikonoa → Ordainketak eta harpidetzak → Harpidetzak → Brainura → Utzi harpidetza. Premium aktibo egongo da ordaindutako aldia amaitu arte.",
    },
    {
      q: "Premium erosi dut, baina ez dabil aplikazioan.",
      a: `Ireki Premium pantaila Brainura aplikazioan eta sakatu «Leheneratu erosketak». Horrek ez badu konpontzen, itxi aplikazioa guztiz eta ireki berriro. Oraindik ez? Idatzi ${SUPPORT_EMAIL} helbidera eta erantsi erosketaren ordainagiria: 24 orduko epean konponduko dugu.`,
    },
    {
      q: "Pasa dezaket aurrerapena iPhone eta Android artean?",
      a: "Oraingoz ez. Brainurak ez du erabiltzaile-konturik; beraz, aurrerapena jokatu duzun gailuan geratzen da. Harpidetzak Apple edo Google bidez erosten dira, eta plataforma batean egindako erosketa ez da automatikoki bestera pasatzen.",
    },
    {
      q: "Zer gertatzen da nire datuekin aplikazioa ezabatzen badut?",
      a: `Aplikazioa ezabatzean, gailuan gordetako guztia ere desagertzen da. Aurrerapena bakarrik ezabatu nahi baduzu, aplikazioa kendu gabe, ireki Ezarpenak → «Arrisku-eremua» → «Berrezarri aurrerapena». Gure zerbitzariarekin sinkronizatutako datuak ere ezabatzea nahi baduzu, idatzi ${SUPPORT_EMAIL} helbidera, «Data Deletion Request» gaiarekin: 30 eguneko epean ezabatuko ditugu. Brainurak konturik ez duenez, adierazi aplikazioan erabiltzen duzun goitizena, baldin badaukazu: horrela aurkituko ditugu zure datuak.`,
    },
    {
      q: "Nola eskura dezaket diru-itzulketa?",
      a: "Harpidetzen diru-itzulketak Applek eta Googlek kudeatzen dituzte zuzenean: reportaproblem.apple.com (iOS) edo play.google.com/store/account (Android). Normalean, erabili gabeko ordainketa-aldia itzultzen da. Guk ezin dugu App Store edo Google Play dendetan egindako erosketen dirua itzuli.",
    },
    {
      q: "Egokia al da Brainura adinekoentzat edo dementzia dutenentzat?",
      a: "Brainura entrenatzeko eta entretenitzeko aplikazioa da, ez gailu medikoa. Ez du balio narriadura kognitiboa diagnostikatzeko, tratatzeko edo sendatzeko. Zure memoriak edo pentsamenduak kezkatzen bazaitu, hitz egin medikuarekin.",
    },
  ],
};

// si (27.12.2026): сингальского интерфейса в приложении нет — кнопки названы по-английски, как их видит человек.
const SI: Support = {
  meta: { title: "සහාය", description: "Brainura සහාය: අපට විද්‍යුත් තැපෑලක් එවන්න, නැතහොත් නිතර අසන ප්‍රශ්න බලන්න. දායකත්වය අවලංගු කිරීම, මිලදී ගැනීම් යළි ලබාගැනීම, දත්ත සහ මුදල් ආපසු." },
  h1: { before: "අපි ඔබට ", accent: "උදව් කරන්න සූදානම්" },
  lead: "බොහෝ පිළිතුරු පහතින් ඇත. අවශ්‍ය දේ හමු නොවුණොත් අපට ලියන්න: එක් වැඩ කරන දිනයක් ඇතුළත පිළිතුරු දෙන්නෙමු.",
  email: { title: "විද්‍යුත් තැපෑලෙන් සහාය", body: "ඕනෑම වේලාවක පහත ලිපිනයට ලියන්න: අපි සෑම පණිවිඩයක්ම කියවමු." },
  faqTitle: "නිතර අසන ප්‍රශ්න",
  items: [
    {
      q: "දායකත්වය අවලංගු කරන්නේ කොහොමද?",
      a: "දායකත්ව කළමනාකරණය කරන්නේ App Store (iOS) සහ Google Play (Android) මගිනි. iPhone: Settings → ඔබේ නම → Subscriptions → Brainura → Cancel Subscription. Android: Google Play → පැතිකඩ රූපය → Payments & subscriptions → Subscriptions → Brainura → Cancel subscription. ගෙවූ කාලය අවසන් වන තෙක් Premium දිගටම ක්‍රියා කරයි.",
    },
    {
      q: "Premium මිලදී ගත්තත් යෙදුමේ ක්‍රියාත්මක නැත. කුමක් කළ යුතුද?",
      a: `Brainura යෙදුමේ Premium තිරය විවෘත කර “Restore Purchases” ඔබන්න. එයින් විසඳුණේ නැත්නම්, යෙදුම සම්පූර්ණයෙන් වසා නැවත විවෘත කරන්න. තවමත් නොහැකිද? මිලදී ගැනීමේ රිසිට්පත සමඟ ${SUPPORT_EMAIL} වෙත ලියන්න: පැය 24ක් ඇතුළත අපි පරීක්ෂා කරන්නෙමු.`,
    },
    {
      q: "iPhone සහ Android අතර ප්‍රගතිය ගෙනයා හැකිද?",
      a: "තවම නොහැක. Brainura යෙදුමේ ගිණුම් නැති නිසා, ප්‍රගතිය පවතින්නේ ඔබ ක්‍රීඩා කළ උපාංගයේය. දායකත්ව මිලදී ගන්නේ Apple හෝ Google හරහාය. එබැවින් එක් පද්ධතියක මිලදී ගැනීමක් අනෙකට ස්වයංක්‍රීයව මාරු නොවේ.",
    },
    {
      q: "යෙදුම මකා දැමුවොත් මගේ දත්තවලට කුමක් වේද?",
      a: `යෙදුම මකා දැමූ විට උපාංගයේ ගබඩා කළ සියල්ල ඉවත් වේ. යෙදුම තබාගෙන ප්‍රගතිය පමණක් මකන්න: Settings → Danger Zone → Reset All Data. අපේ සේවාදායක වෙත සමමුහුර්ත වූ දත්තද මැකීමට, “Data Deletion Request” යන මාතෘකාව යොදා ${SUPPORT_EMAIL} වෙත ලියන්න: දින 30ක් ඇතුළත ඒවා මකා දමන්නෙමු. ගිණුම් නැති නිසා, යෙදුමේ අන්වර්ථ නාමයක් යොදා ඇත්නම් එයත් සඳහන් කරන්න. එවිට ඔබේ දත්ත සොයාගැනීම පහසුය.`,
    },
    {
      q: "මුදල් ආපසු ඉල්ලන්නේ කොහොමද?",
      a: "දායකත්ව සඳහා මුදල් ආපසු දීම තීරණය කරන්නේ Apple සහ Google විසින්මය: reportaproblem.apple.com (iOS) හෝ play.google.com/store/account (Android). භාවිත නොකළ කාලය සඳහා ඔවුන් සාමාන්‍යයෙන් මුදල් ආපසු දෙයි. App Store / Google Play මිලදී ගැනීම් සඳහා අපට සෘජුව මුදල් ආපසු දිය නොහැක.",
    },
    {
      q: "වයස්ගත අයට හෝ ඩිමෙන්ශියාව ඇති අයට Brainura සුදුසුද?",
      a: "Brainura යනු පුහුණුව සහ විනෝදය සඳහා වූ යෙදුමකි, වෛද්‍ය උපකරණයක් නොවේ. එය කිසිදු සංජානන තත්ත්වයක් හඳුනාගැනීමට, ප්‍රතිකාර කිරීමට හෝ සුව කිරීමට නිර්මාණය කර නැත. මතකයේ හෝ සිතීමේ වෙනසක් ගැන ඔබට කනස්සල්ලක් ඇත්නම්, සුදුසුකම් ලත් වෛද්‍යවරයෙකු හමුවන්න.",
    },
    {
      q: "යෙදුම සිංහලෙන් තිබේද?",
      a: "තවම නැත. වෙබ් අඩවිය සිංහලෙන් තිබුණත්, යෙදුමේ අතුරුමුහුණත දැනට සිංහලෙන් නැති අතර සිංහල දුරකථනයක එය ඉංග්‍රීසියෙන් විවෘත වේ. සංඛ්‍යා, කාඩ්පත් සහ හැඩ මත පදනම් වූ ක්‍රීඩාවලට භාෂා දැනුමක් අවශ්‍ය නොවන තරම්ය.",
    },
  ],
};

const AM: Support = {
  meta: { title: "እርዳታ", description: "የBrainura እርዳታ፦ ይጻፉልን ወይም መልሱን ከተደጋጋሚ ጥያቄዎች ያግኙ። የደንበኝነት ምዝገባን መሰረዝ፣ ግዢን መመለስ፣ ገንዘብ ማስመለስ እና መረጃን ማጥፋት።" },
  h1: { before: "ለመርዳት ", accent: "ዝግጁ ነን" },
  lead: "አብዛኞቹን መልሶች ከታች ያገኛሉ። የእርስዎ ጥያቄ ከሌለ ይጻፉልን፤ በአንድ የሥራ ቀን ውስጥ እንመልሳለን።",
  email: { title: "እርዳታ በኢሜይል", body: "ሲመችዎ ከታች ባለው አድራሻ ይጻፉልን፤ እያንዳንዱን መልእክት እናነባለን።" },
  faqTitle: "ተደጋግመው የሚጠየቁ ጥያቄዎች",
  items: [
    {
      q: "የደንበኝነት ምዝገባዬን እንዴት እሰርዛለሁ?",
      a: "የደንበኝነት ምዝገባዎች የሚተዳደሩት በApp Store (iOS) እና በGoogle Play (Android) ነው። በiPhone ላይ፦ የስልኩ ቅንብሮች → ስምዎ → Subscriptions → Brainura → Cancel Subscription። በAndroid ላይ፦ Google Play → የመገለጫ ምልክት → Payments & subscriptions → Subscriptions → Brainura → Cancel subscription። Premium የተከፈለበት ጊዜ እስኪያበቃ ድረስ ይሠራል።",
    },
    {
      q: "Premium ገዝቻለሁ፣ ግን በመተግበሪያው ውስጥ አይሠራም።",
      a: `በBrainura ውስጥ የPremium ገጹን ይክፈቱ እና «Restore purchases» የሚለውን ይንኩ። ካልሠራ መተግበሪያውን ሙሉ በሙሉ ዘግተው እንደገና ይክፈቱት። አሁንም ካልሠራ ደረሰኙን አያይዘው ወደ ${SUPPORT_EMAIL} ይጻፉ፤ በ24 ሰዓት ውስጥ እንፈታዋለን።`,
    },
    {
      q: "ውጤቴን ከiPhone ወደ Android ማዛወር እችላለሁ?",
      a: "ለጊዜው አይቻልም። Brainura የተጠቃሚ መለያ ስለሌለው ውጤትዎ በተጫወቱበት መሣሪያ ላይ ይቀመጣል። የደንበኝነት ምዝገባዎች የሚገዙት በApple ወይም በGoogle በኩል ስለሆነ በአንዱ የተገዛው በራሱ ወደ ሌላው አይተላለፍም።",
    },
    {
      q: "መተግበሪያውን ካጠፋሁ መረጃዬ ምን ይሆናል?",
      a: `መተግበሪያውን ሲያጠፉ በመሣሪያው ላይ የተቀመጠው ሁሉ ይጠፋል። መተግበሪያውን ሳያጠፉ ውጤትዎን ከዜሮ ለመጀመር Settings → «Danger Zone» → «Reset Progress» የሚለውን ይክፈቱ። ከአገልጋያችን ጋር የተመሳሰለ መረጃም እንዲጠፋ ከፈለጉ «Data Deletion Request» በሚል ርዕስ ወደ ${SUPPORT_EMAIL} ይጻፉ፤ በ30 ቀናት ውስጥ እናጠፋዋለን። Brainura የተጠቃሚ መለያ ስለሌለው፣ በመተግበሪያው ውስጥ ቅጽል ስም መርጠው ከሆነ ይጥቀሱት፤ መረጃዎን ለማግኘት ይረዳናል።`,
    },
    {
      q: "ገንዘቤን እንዴት ማስመለስ እችላለሁ?",
      a: "ገንዘብ የማስመለስ ጥያቄዎችን የሚያስተናግዱት Apple እና Google ናቸው፦ reportaproblem.apple.com (iOS) ወይም play.google.com/store/account (Android)። ብዙውን ጊዜ ያልተጠቀሙበት ጊዜ ክፍያ ይመለሳል። በApp Store ወይም በGoogle Play የተፈጸመ ግዢን እኛ ራሳችን መመለስ አንችልም።",
    },
    {
      q: "Brainura ለአረጋውያን ወይም የመርሳት ችግር ላለባቸው ሰዎች ይሆናል?",
      a: "Brainura የልምምድ እና የመዝናኛ መተግበሪያ እንጂ የሕክምና መሣሪያ አይደለም። የአእምሮ ሕመሞችን ለመመርመር፣ ለማከም ወይም ለመፈወስ የታሰበ አይደለም። ስለ ማስታወስ ወይም ስለ አስተሳሰብዎ የሚያሳስብዎ ነገር ካለ ሐኪም ያማክሩ።",
    },
  ],
};

// isiZulu: в приложении языка нет — пункты меню приложения названы по-английски, как их увидит пользователь.
const ZU: Support = {
  meta: { title: "Usizo", description: "Usizo lwe-Brainura: sibhalele i-imeyili noma uthole impendulo emibuzweni. Ukukhansela okubhaliselwe, ukubuyisela okuthengiwe, imali nokusula idatha." },
  h1: { before: "Silapha ", accent: "ukuze sikusize" },
  lead: "Izimpendulo eziningi zingezansi. Uma ungayitholi eyakho, sibhalele i-imeyili: siphendula phakathi nosuku olulodwa lomsebenzi.",
  email: { title: "Usizo nge-imeyili", body: "Sibhalele noma nini kuleli kheli elingezansi: sifunda yonke imiyalezo." },
  faqTitle: "Imibuzo evame ukubuzwa",
  items: [
    {
      q: "Ngikukhansela kanjani okubhaliselwe?",
      a: "Okubhaliselwe kuphathwa ku-App Store (iOS) naku-Google Play (Android). Ku-iPhone: Settings → igama lakho → Subscriptions → Brainura → Cancel Subscription. Ku-Android: Google Play → isithonjana sephrofayela → Payments & subscriptions → Subscriptions → Brainura → Cancel. I-Premium iyaqhubeka isebenza kuze kuphele isikhathi osikhokhele.",
    },
    {
      q: "Ngikhokhele i-Premium, kodwa ayisebenzi kuhlelo lokusebenza.",
      a: `Vula isikrini se-Premium ku-Brainura bese uthepha u-“Restore Purchases” (buyisela okuthengiwe). Uma kungasizi, vala uhlelo lokusebenza ngokuphelele bese uluvula futhi. Namanje ayisebenzi? Bhalela ku-${SUPPORT_EMAIL} unamathisele irisidi: sizokuxazulula phakathi namahora angu-24.`,
    },
    {
      q: "Ngingayidlulisa inqubekelaphambili yami phakathi kwe-iPhone ne-Android?",
      a: "Okwamanje cha. I-Brainura ayinawo ama-akhawunti, ngakho inqubekelaphambili ihlala kudivayisi odlale kuyo. Okubhaliselwe kuthengwa nge-Apple noma nge-Google, ngakho okuthengwe kwenye inkundla akudluleli ngokuzenzakalela kwenye.",
    },
    {
      q: "Kwenzekani ngedatha yami uma ngisusa uhlelo lokusebenza?",
      a: `Ukususa uhlelo lokusebenza kususa konke okulondolozwe kudivayisi. Uma ufuna ukusula inqubekelaphambili ngaphandle kokususa uhlelo lokusebenza, vula u-Settings → “Danger Zone” → “Reset All Data”. Uma ufuna kusulwe nedatha evunyelaniswe neseva yethu, bhalela ku-${SUPPORT_EMAIL} ngesihloko esithi “Data Deletion Request”: siyoyisula phakathi nezinsuku ezingu-30. Njengoba i-Brainura ingenawo ama-akhawunti, sitshele isidlaliso osisebenzisa kuhlelo lokusebenza (uma usikhethile): kusisiza sithole idatha yakho.`,
    },
    {
      q: "Ngiyithola kanjani imali yami emuva?",
      a: "Ukubuyiselwa kwemali yokubhaliselwe kwenziwa yi-Apple ne-Google ngqo: reportaproblem.apple.com (iOS) noma play.google.com/store/account (Android). Ngokuvamile babuyisela imali yezikhathi ezingakasetshenziswa. Okuthengwe ku-App Store noma ku-Google Play asikwazi thina ukukubuyisela imali.",
    },
    {
      q: "Ingabe i-Brainura ibafanele abantu abadala asebekhulile noma abane-dementia?",
      a: "I-Brainura iwuhlelo lokuzijwayeza nokuzijabulisa, ayilona ithuluzi lezokwelapha. Ayenzelwanga ukuxilonga, ukwelapha noma ukuvimbela izinkinga zengqondo. Uma ukhathazekile ngenkumbulo noma ngendlela ocabanga ngayo, khuluma nodokotela wakho.",
    },
  ],
};

// ລາວ (27.12.2026). Лаосского нет ни в приложении, ни в iOS — названия кнопок и пунктов меню даны по-английски, как их видит человек.
const LO: Support = {
  meta: { title: "ຊ່ວຍເຫຼືອ", description: "ຝ່າຍຊ່ວຍເຫຼືອ Brainura: ສົ່ງອີເມວຫາພວກເຮົາ ຫຼື ເບິ່ງຄຳຖາມທີ່ພົບເລື້ອຍ: ການຍົກເລີກການສະໝັກໃຊ້, ການກູ້ຄືນການຊື້, ຂໍ້ມູນຂອງທ່ານ ແລະ ການຂໍເງິນຄືນ." },
  h1: { before: "ພວກເຮົາ", accent: "ພ້ອມຊ່ວຍ" },
  lead: "ຄຳຕອບສ່ວນຫຼາຍຢູ່ຂ້າງລຸ່ມ. ຖ້າບໍ່ພົບສິ່ງທີ່ຕ້ອງການ ສົ່ງອີເມວຫາພວກເຮົາໄດ້ເລີຍ: ພວກເຮົາຈະຕອບພາຍໃນໜຶ່ງມື້ເຮັດວຽກ.",
  email: { title: "ຕິດຕໍ່ທາງອີເມວ", body: "ຂຽນມາທີ່ອີເມວຂ້າງລຸ່ມໄດ້ທຸກເວລາ. ພວກເຮົາອ່ານທຸກຂໍ້ຄວາມ." },
  faqTitle: "ຄຳຖາມທີ່ພົບເລື້ອຍ",
  items: [
    {
      q: "ຍົກເລີກການສະໝັກໃຊ້ໄດ້ແນວໃດ?",
      a: "ການສະໝັກໃຊ້ຈັດການຜ່ານ App Store (iOS) ແລະ Google Play (Android). ໃນ iPhone: Settings → ຊື່ຂອງທ່ານ → Subscriptions → Brainura → Cancel Subscription. ໃນ Android: Google Play → ຮູບໂປຣໄຟລ໌ → Payments & subscriptions → Subscriptions → Brainura → Cancel subscription. ທ່ານຍັງໃຊ້ Premium ໄດ້ຈົນຈົບໄລຍະທີ່ຈ່າຍແລ້ວ.",
    },
    {
      q: "ຊື້ Premium ແລ້ວ ແຕ່ໃນແອັບຍັງບໍ່ເຮັດວຽກ",
      a: `ເປີດໜ້າ Premium ໃນແອັບ Brainura ແລ້ວແຕະ “Restore Purchases”. ຖ້າຍັງບໍ່ໄດ້ ໃຫ້ປິດແອັບໃຫ້ສະໜິດແລ້ວເປີດໃໝ່. ຖ້າຍັງບໍ່ໄດ້ອີກ ສົ່ງໃບບິນການຊື້ມາທີ່ ${SUPPORT_EMAIL} ພວກເຮົາຈະກວດສອບພາຍໃນ 24 ຊົ່ວໂມງ.`,
    },
    {
      q: "ຍ້າຍຄວາມຄືບໜ້າລະຫວ່າງ iPhone ກັບ Android ໄດ້ບໍ່?",
      a: "ຕອນນີ້ຍັງບໍ່ໄດ້. Brainura ບໍ່ມີບັນຊີຜູ້ໃຊ້ ຄວາມຄືບໜ້າຈຶ່ງຢູ່ໃນອຸປະກອນທີ່ທ່ານຫຼິ້ນ. ການສະໝັກໃຊ້ຊື້ຜ່ານ Apple ຫຼື Google ດັ່ງນັ້ນ ການຊື້ໃນລະບົບໜຶ່ງຈະບໍ່ຍ້າຍໄປອີກລະບົບໂດຍອັດຕະໂນມັດ.",
    },
    {
      q: "ຖ້າລຶບແອັບ ຂໍ້ມູນຂອງຂ້ອຍຈະເປັນແນວໃດ?",
      a: `ເມື່ອລຶບແອັບ ທຸກຢ່າງທີ່ເກັບໄວ້ໃນອຸປະກອນຈະຫາຍໄປ. ຖ້າຢາກເກັບແອັບໄວ້ແຕ່ລ້າງພຽງຄວາມຄືບໜ້າ: Settings → “Danger Zone” → “Reset Progress on This Device”. ຖ້າຕ້ອງການລຶບຂໍ້ມູນທີ່ຊິງກັບເຊີບເວີຂອງພວກເຮົານຳ ສົ່ງອີເມວຫົວຂໍ້ “Data Deletion Request” ມາທີ່ ${SUPPORT_EMAIL} ພວກເຮົາຈະລຶບພາຍໃນ 30 ມື້. Brainura ບໍ່ມີບັນຊີຜູ້ໃຊ້ ກະລຸນາໃສ່ຊື່ຫຼິ້ນໃນແອັບຂອງທ່ານມານຳ (ຖ້າຕັ້ງໄວ້) ເພື່ອໃຫ້ພວກເຮົາຊອກຫາຂໍ້ມູນຂອງທ່ານພົບ.`,
    },
    {
      q: "ຂໍເງິນຄືນໄດ້ແນວໃດ?",
      a: "ການຄືນເງິນຄ່າສະໝັກໃຊ້ພິຈາລະນາໂດຍ Apple ແລະ Google ໂດຍກົງ: reportaproblem.apple.com (iOS) ຫຼື play.google.com/store/account (Android). ໂດຍທົ່ວໄປມັກຄືນເງິນໃຫ້ສຳລັບໄລຍະທີ່ຍັງບໍ່ໄດ້ໃຊ້. ພວກເຮົາບໍ່ສາມາດຄືນເງິນການຊື້ຜ່ານ App Store ຫຼື Google Play ໄດ້ເອງ.",
    },
    {
      q: "Brainura ເໝາະກັບຜູ້ສູງອາຍຸ ຫຼື ຜູ້ມີພາວະສະໝອງເສື່ອມບໍ່?",
      a: "Brainura ເປັນແອັບສຳລັບຝຶກ ແລະ ຄວາມບັນເທີງ ບໍ່ແມ່ນອຸປະກອນທາງການແພດ. ມັນບໍ່ໄດ້ອອກແບບມາເພື່ອວິນິດໄສ, ບຳບັດ ຫຼື ປິ່ນປົວບັນຫາດ້ານຄວາມຈຳ ຫຼື ການຄິດໃດໆ. ຖ້າກັງວົນວ່າຄວາມຈຳ ຫຼື ການຄິດຂອງທ່ານປ່ຽນໄປ ຄວນປຶກສາທ່ານໝໍ.",
    },
  ],
};

// rm: 27.12.2026. L'app n'ha anc nagina interfatscha rumantscha: ils nums dals menus stattan perquai per tudestg (telefonins en Svizra).
const RM: Support = {
  meta: { title: "Agid", description: "Agid per Brainura: scriva a nus u chatta la resposta en las dumondas frequentas. Disdir l'abunament, restaurar cumpras, restituziuns e stizzar datas." },
  h1: { before: "Nus ta gidain ", accent: "gugent" },
  lead: "Las bleras respostas chattas ti qua sutvart. Sche la tia manca, scriva a nus: nus respundain entaifer in di da lavur.",
  email: { title: "Agid per e-mail", body: "Scriva a l'adressa sutvart cura che ti vuls: nus legiain mintga messadi." },
  faqTitle: "Dumondas frequentas",
  items: [
    {
      q: "Co disdi jau mes abunament?",
      a: "Abunaments vegnan administrads en l'App Store (iOS) ed en Google Play (Android). Sin l'iPhone: Einstellungen → tes num → Abonnements → Brainura → Abo kündigen. Sin Android: Google Play → icona dal profil → Zahlungen und Abos → Abos → Brainura → Abo kündigen. Premium funcziuna fin a la fin da la perioda pajada.",
    },
    {
      q: "Jau hai cumprà Premium, ma el na funcziuna betg en l'app.",
      a: `Avra la pagina Premium en Brainura e tscherna «Käufe wiederherstellen» (restaurar cumpras). Sche quai na gida betg, serra l'app dal tut ed avra ella da nov. Anc adina nagut? Scriva a ${SUPPORT_EMAIL} ed agiuntescha la quittanza: nus schliain il problem entaifer 24 uras.`,
    },
    {
      q: "Datti l'app era per rumantsch?",
      a: "Anc betg. Questa pagina d'internet è per rumantsch, l'app sezza datti en passa 40 autras linguas, tranter auter per tudestg, talian e franzos. La lingua pos ti midar en las preferenzas da l'app.",
    },
    {
      q: "Poss jau transferir mes progress tranter iPhone ed Android?",
      a: "Anc betg. Brainura n'ha nagins contos d'utilisaders: tes progress resta pia sin l'apparat, sin il qual ti has giugà. Abunaments vegnan cumprads tras Apple u Google, uschia ch'ina cumpra sin ina plattafurma na vegn betg surpigliada automaticamain sin l'autra.",
    },
    {
      q: "Tge capita cun mias datas, sch'ins stizza l'app?",
      a: `Sche ti stizzas l'app, svanescha tut quai ch'è memorisà sin l'apparat. Sche ti vuls mo cumenzar da nov, avra Einstellungen → «Gefahrenzone» → «Fortschritt zurücksetzen». Sche ti vuls era laschar stizzar datas ch'èn vegnidas sincronisadas cun noss server, scriva a ${SUPPORT_EMAIL} cun il tema «Data Deletion Request»: nus stizzain ellas entaifer 30 dis. Perquai che Brainura n'ha nagins contos, ans gida tes surnum en l'app, sche ti has tschernì in: uschia pudain nus chattar tias datas.`,
    },
    {
      q: "Co survegn jau enavos mes daners?",
      a: "Restituziuns per abunaments tractan Apple e Google: reportaproblem.apple.com (iOS) u play.google.com/store/account (Android). Per ordinari vegnan restituids ils daners per periodas pajadas che n'èn betg vegnidas duvradas. Cumpras en l'App Store u en Google Play na pudain nus betg restituir sezs.",
    },
    {
      q: "È Brainura adattà per persunas pli veglias u cun demenza?",
      a: "Brainura è in'app per exercitar e sa divertir, betg in instrument medicinal. Ella n'è betg fatga per diagnostitgar, tractar u guarir malsognas cognitivas. Sche tia memoria u tes patratg ta fan quitads, discurra cun tia media u tes medi.",
    },
  ],
};

export const SUPPORT: Partial<Record<Locale, Support>> = { en: EN, am: AM, ru: RU, uk: UK, de: DE, es: ES, pt: PT, qa: EN, it: IT, fr: FR, pl: PL, nl: NL, ja: JA, tr: TR, cs: CS, sv: SV, ro: RO, hu: HU, el: EL, id: ID, vi: VI, da: DA, nb: NB, fi: FI, sk: SK, hr: HR, bg: BG, sr: SR, sl: SL, lt: LT, lv: LV, et: ET, ms: MS, ar: AR, fil: FIL, ca: CA, he: HE, fa: FA, ur: UR, hi: HI, mr: MR, ne: NE, bn: BN, ta: TA, te: TE, gu: GU, kn: KN, ml: ML, th: TH, ko: KO, pa: PA, km: KM, ky: KY, my: MY, az: AZ, be: BE, uz: UZ, kk: KK, tg: TG, zh: ZH, zhs: ZHS, is: IS, hy: HY, ka: KA, sw: SW, sq: SQ, af: AF, rm: RM, mk: MK, zu: ZU, mn: MN, eu: EU, gl: GL, si: SI, lo: LO };

export function supportFor(lang: Locale): Support | undefined {
  return SUPPORT[lang];
}
