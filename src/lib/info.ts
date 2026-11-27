import type { Pair } from "@/i18n/lang";

/** Customer info pages — from the highlights «ДОСТАВКА» and «ОБМІН» (@diamoda_shop_) and the bio.
 *  Size table = standard conversion, to be confirmed by the shop (docs/STATUS.md). */
export interface InfoPage {
  title: Pair;
  lead: Pair;
  blocks: { h: Pair; p: Pair[] }[];
  table?: { head: Pair[]; rows: string[][]; note: Pair };
}

export const INFO: Record<string, InfoPage> = {
  "how-to-order": {
    title: ["Як замовити", "Jak zamówić"],
    lead: ["Оформлення займає хвилину, а оплату ви здійснюєте за реквізитами — без онлайн-платежів на сайті.", "Zamówienie zajmuje minutę, a płacisz przelewem — bez płatności online na stronie."],
    blocks: [
      { h: ["01 — Кошик", "01 — Koszyk"], p: [["Оберіть модель, колір і розмір та додайте в кошик. Сумніваєтесь із розміром — напишіть нам у Direct, підберемо.", "Wybierz model, kolor i rozmiar i dodaj do koszyka. Nie wiesz, jaki rozmiar — napisz w Direct, dobierzemy."]] },
      { h: ["02 — Оформлення", "02 — Zamówienie"], p: [["Вкажіть імʼя, телефон, де вам зручно спілкуватися, і спосіб доставки: InPost, GLS або самовивіз у Вроцлаві.", "Podaj imię, telefon, gdzie wygodnie się kontaktować, oraz sposób dostawy: InPost, GLS lub odbiór we Wrocławiu."]] },
      { h: ["03 — Підтвердження й оплата", "03 — Potwierdzenie i płatność"], p: [["Ми підтвердимо наявність і надішлемо реквізити для оплати.", "Potwierdzimy dostępność i wyślemy dane do płatności."]] },
      { h: ["04 — Відправка", "04 — Wysyłka"], p: [["Відправляємо в день оплати. Моделі з позначкою «Ціна в Direct» замовляйте прямо в Instagram Direct.", "Wysyłamy w dniu opłaty. Modele z oznaczeniem „Cena w Direct” zamawiaj bezpośrednio w Instagram Direct."]] },
    ],
  },
  delivery: {
    title: ["Доставка та оплата", "Dostawa i płatność"],
    lead: ["Відправка в день оплати. При оформленні до 14:30 з понеділка по пʼятницю — отримаєте замовлення наступного дня.", "Wysyłka w dniu opłaty. Zamówienie złożone do 14:30 od poniedziałku do piątku — otrzymasz następnego dnia."],
    blocks: [
      {
        h: ["Польща — InPost", "Polska — InPost"],
        p: [
          ["Доставляємо курʼєрською фірмою InPost у пачкомат. Також можна замовити доставку курʼєром додому.", "Dostarczamy firmą kurierską InPost do paczkomatu. Można też zamówić kuriera do domu."],
          ["Середній час очікування — 1–2 робочі дні.", "Średni czas oczekiwania — 1–2 dni robocze."],
        ],
      },
      {
        h: ["Європа — GLS", "Europa — GLS"],
        p: [
          ["Якщо ви живете в Європі — при замовленні вкажіть свою країну, і ми зорієнтуємо по вартості доставки.", "Jeśli mieszkasz w Europie — przy zamówieniu podaj kraj, a podamy koszt dostawy."],
          ["Закордонні посилки доставляє курʼєр GLS прямо на адресу. Орієнтовний час — до 5 робочих днів.", "Paczki zagraniczne dostarcza kurier GLS prosto pod adres. Orientacyjny czas — do 5 dni roboczych."],
        ],
      },
      { h: ["Самовивіз", "Odbiór osobisty"], p: [["Самовивіз у Вроцлаві — час і місце узгодимо в повідомленнях.", "Odbiór osobisty we Wrocławiu — czas i miejsce ustalimy w wiadomościach."]] },
      { h: ["Оплата", "Płatność"], p: [["Після підтвердження замовлення надсилаємо реквізити для оплати. Онлайн-оплати на сайті немає.", "Po potwierdzeniu zamówienia wysyłamy dane do płatności. Na stronie nie ma płatności online."]] },
    ],
  },
  exchange: {
    title: ["Обмін", "Wymiana"],
    lead: ["Не підійшов розмір? Не проблема — у нашому магазині діє система обміну.", "Rozmiar nie pasuje? Żaden problem — w naszym sklepie działa system wymiany."],
    blocks: [
      {
        h: ["Обмін можливий, якщо:", "Wymiana jest możliwa, jeśli:"],
        p: [
          ["товар не підійшов за розміром;", "rzecz nie pasuje rozmiarem;"],
          ["товар не ношений і не пошкоджений;", "rzecz nie była noszona i nie jest uszkodzona;"],
          ["збережені внутрішня упаковка товару та етикетка;", "zachowane jest wewnętrzne opakowanie i metka;"],
          ["рішення про обмін прийнято в той самий день після отримання посилки.", "decyzja o wymianie zapadła tego samego dnia po otrzymaniu paczki."],
        ],
      },
      { h: ["Оплата обміну", "Koszt wymiany"], p: [["Вартість доставки при обміні клієнт оплачує самостійно. Інші питання вирішуються в індивідуальному порядку.", "Koszt wysyłki przy wymianie pokrywa klientka. Inne kwestie rozwiązujemy indywidualnie."]] },
    ],
  },
  sizes: {
    title: ["Розміри", "Rozmiary"],
    lead: ["Багато моделей мають універсальний розмір (One size) — зазвичай він підходить на S–L. Точні заміри конкретної речі надішлемо в Direct.", "Wiele modeli ma rozmiar uniwersalny (One size) — zwykle pasuje na S–L. Dokładne wymiary rzeczy wyślemy w Direct."],
    blocks: [
      { h: ["Як обрати", "Jak wybrać"], p: [["Орієнтуйтесь на свій звичний розмір. Межові «S (S–L)», «M (L–XXL)» в описі означають, на які розміри сідає модель.", "Kieruj się swoim zwykłym rozmiarem. Zapis „S (S–L)”, „M (L–XXL)” w opisie oznacza, na jakie rozmiary pasuje model."]] },
    ],
    table: {
      head: [["Міжнародний", "Międzynarodowy"], ["EU / PL", "EU / PL"], ["UA", "UA"], ["Джинси", "Jeansy"]],
      rows: [
        ["XS", "34", "40–42", "25–26"],
        ["S", "36", "42–44", "27"],
        ["M", "38", "44–46", "28"],
        ["L", "40", "46–48", "29–30"],
        ["XL", "42", "48–50", "31"],
        ["XXL", "44", "50–52", "32"],
      ],
      note: ["Таблиця орієнтовна. Не впевнені — напишіть зріст і звичний розмір у Direct.", "Tabela orientacyjna. Nie jesteś pewna — napisz wzrost i zwykły rozmiar w Direct."],
    },
  },
  contacts: {
    title: ["Контакти", "Kontakt"],
    lead: ["Замовлення, розміри, наявність — найшвидше відповідаємо в Instagram Direct.", "Zamówienia, rozmiary, dostępność — najszybciej odpowiadamy w Instagram Direct."],
    blocks: [
      { h: ["Instagram", "Instagram"], p: [["@diamoda_shop_ — щодня живий огляд нових речей у сторіс і reels.", "@diamoda_shop_ — codziennie przymiarki nowości w stories i reelsach."]] },
      { h: ["Вроцлав", "Wrocław"], p: [["Самовивіз у Вроцлаві за домовленістю.", "Odbiór osobisty we Wrocławiu po wcześniejszym umówieniu."]] },
      { h: ["TikTok", "TikTok"], p: [["@diamoda_shop_ — ще більше живого огляду.", "@diamoda_shop_ — jeszcze więcej przymiarek na żywo."]] },
    ],
  },
};
