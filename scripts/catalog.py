"""DIAMODA catalogue — every fact comes from the captions of @diamoda_shop_ Instagram posts
(research/ig.json). Photos = the post's carousel images (research/raw/<code>_<i>.jpg).
`price` in zł exactly as written in the post; None = the post has no price → «Ціна в Direct».
Colour photos: "CODE" = all photos of the post, "CODE:0,2" = chosen ones in that order.
Run: ~/Desktop/nudes/research/.venv/bin/python -I scripts/build.py
"""

H = dict(
    black="#111111", milk="#efe8dc", white="#f7f5f2", choco="#4a2e22", mocha="#8a6c58", beige="#cbb59a",
    capp="#b08d72", pink="#f2a7c3", hotpink="#e0508c", burgundy="#5e1420", grey="#8f8f8f", graphite="#4a4c51",
    caramel="#a0582c", plum="#4b1f33", lemon="#e6df8a", coral="#e0473a", navy="#1d2233", khaki="#6b6a4a",
    red="#c62a2a", denim="#8fa9c6", darkdenim="#2b3550",
)

def c(uk, pl, hexkey, *photos):
    return {"name": [uk, pl], "hex": H[hexkey], "photos": list(photos)}

BLACK = lambda *p: c("Чорний", "Czarny", "black", *p)
CHOCO = lambda *p: c("Шоколад", "Czekoladowy", "choco", *p)
MILK = lambda *p: c("Молочний", "Mleczny", "milk", *p)
BEIGE = lambda *p: c("Бежевий", "Beżowy", "beige", *p)
PINK = lambda *p: c("Рожевий", "Różowy", "pink", *p)
GREY = lambda *p: c("Сірий", "Szary", "grey", *p)

ONE = ["One size"]
SML = ["S", "M", "L"]
SMLXL = ["S", "M", "L", "XL"]

P = []
def add(slug, cat, name, price, sizes, colours, lead, details, src, new=False, best=False, also=()):
    P.append(dict(slug=slug, category=cat, also=list(also), name=name, price=price, sizes=sizes, colours=colours,
                  lead=lead, details=details, source=src, isNew=new, bestseller=best))

# ───────────── Верхній одяг ─────────────
add("puffer-fur-hood", "outerwear", ["Пуфер з хутряним капюшоном", "Puffer z futrzanym kapturem"], 375, ["S (S–L)", "M (M–XL)"],
    [CHOCO("DSOEBImiCHF")],
    ["Найбажаніша модель серед пуферів у нашому асортименті.", "Najbardziej pożądany model wśród naszych pufferów."],
    [["Розмір S підходить на S–L, M — на M–XL", "Rozmiar S pasuje na S–L, M — na M–XL"],
     ["Обʼємний капюшон з хутром", "Obszerny kaptur z futerkiem"]],
    "DSOEBImiCHF", best=True)
add("puffer-long", "outerwear", ["Подовжений пуфер", "Długi puffer"], 390, ["S", "M"],
    [BLACK("DRNwLxRCJZC")],
    ["Подовжена модель для тих, хто любить, щоб було тепло і при цьому гарно.", "Wydłużony model dla tych, które lubią ciepło i styl jednocześnie."],
    [["Капюшон, що закриває шию", "Kaptur osłaniający szyję"], ["Вільний обʼємний крій", "Luźny, obszerny krój"]],
    "DRNwLxRCJZC")
add("puffer-black", "outerwear", ["Зимовий пуфер", "Zimowy puffer"], None, ["S (S–L)", "M (L–XXL)"],
    [BLACK("DRSO12oiEt5")],
    ["Пуфер у базовому чорному кольорі — зручний, стильний і теплий.", "Puffer w klasycznej czerni — wygodny, stylowy i ciepły."],
    [["Розмір S підходить на S–L, M — на L–XXL", "Rozmiar S pasuje na S–L, M — na L–XXL"], ["Капюшон і обʼємні рукави", "Kaptur i obszerne rękawy"]],
    "DRSO12oiEt5")
add("puffer-graphite", "outerwear", ["Графітовий пуфер", "Grafitowy puffer"], 350, ["S", "M"],
    [c("Графіт", "Grafitowy", "graphite", "DRNvMJ-CK9L")],
    ["Обʼємний, стильний та дуже теплий пуфер.", "Obszerny, stylowy i bardzo ciepły puffer."],
    [["Розміри S, M від виробника — підходять до XXL", "Rozmiary S, M od producenta — pasują do XXL"], ["Капюшон", "Kaptur"]],
    "DRNvMJ-CK9L")
add("puffer-bio", "outerwear", ["Пуфер з біопухом", "Puffer z biopuchem"], 350, ["S (XS–M)", "M (M–XL)"],
    [BLACK("DQ9dnOjiJOP")],
    ["Пуфер на біопуху з водовідштовхувальної тканини.", "Puffer z wypełnieniem biopuch z wodoodpornej tkaniny."],
    [["Наповнення — біопух", "Wypełnienie — biopuch"], ["Тканина водовідштовхувальна", "Tkanina wodoodporna"], ["Капюшон з хутряною опушкою", "Kaptur z futrzanym wykończeniem"]],
    "DQ9dnOjiJOP")
add("wrap-jacket", "outerwear", ["Зимова куртка на запах з поясом", "Zimowa kurtka kopertowa z paskiem"], 270, SML,
    [c("Темно-синій", "Granatowy", "navy", "DR2Yi8GCEZO"), c("Сливовий", "Śliwkowy", "plum", "DRkZqEFiILv")],
    ["Куртка на запах із поясом, який підкреслює талію.", "Kurtka kopertowa z paskiem podkreślającym talię."],
    [["Пояс у комплекті", "Pasek w zestawie"], ["Стьобаний обʼємний силует", "Pikowana, obszerna sylwetka"]],
    "DR2Yi8GCEZO")
add("fur-collar-jacket", "outerwear", ["Шоколадна куртка з хутром", "Czekoladowa kurtka z futerkiem"], 220, ["M", "L", "XL", "XXL"],
    [CHOCO("DRIhovxCHlF")],
    ["Доповнить образ і зігріє у холод.", "Dopełni stylizację i ogrzeje w chłodne dni."],
    [["Великий хутряний комір", "Duży futrzany kołnierz"], ["Стьобана тканина з блиском", "Pikowana tkanina z połyskiem"]],
    "DRIhovxCHlF", best=True)
add("suede-jacket", "outerwear", ["Замшева куртка з підкладкою", "Zamszowa kurtka z podszewką"], 195, ONE,
    [c("Бежевий", "Beżowy", "beige", "DQMqZp0CGBc"), BLACK("DQcRAkdCMCs"), c("Карамель", "Karmelowy", "caramel", "DQev7HwCKhK")],
    ["Неймовірний хіт продажів — мʼякий та приємний на дотик замш.", "Hit sprzedaży — miękki i przyjemny w dotyku zamsz."],
    [["Осіння модель на підкладці", "Jesienny model z podszewką"], ["Оверсайз з коміром", "Oversize z kołnierzem"]],
    "DQMqZp0CGBc", best=True)
add("parka-fur", "outerwear", ["Парка з хутром", "Parka z futrem"], None, ONE,
    [BLACK("Df7inRWiIMt")],
    ["Парка, яка виглядає на мільйон: розкішне обʼємне хутро та ідеальна посадка.", "Parka, która wygląda na milion: obszerne futro i idealny krój."],
    [["Тепла", "Ciepła"], ["Розкішне пухнасте хутро", "Luksusowe puszyste futro"]],
    "Df7inRWiIMt", new=True)
add("white-fur-coat", "outerwear", ["Біла шубка", "Białe futerko"], None, ONE,
    [c("Білий", "Biały", "white", "Df6mblfiEUm:0,1,2")],
    ["Розкішна, пухнаста та неймовірно стильна.", "Luksusowe, puszyste i niezwykle stylowe."],
    [["Вкорочена модель з широким коміром", "Krótki model z szerokim kołnierzem"]],
    "Df6mblfiEUm", new=True)
add("leather-jacket-waist", "outerwear", ["Шкірянка з акцентом на талії", "Kurtka skórzana z akcentem w talii"], None, ONE,
    [BLACK("DegwaEviKGU")],
    ["Та сама шкірянка, яка робить навіть найпростіший образ дорогим.", "Ta kurtka sprawi, że najprostsza stylizacja wygląda drogo."],
    [["Акцент на талії", "Akcent w talii"], ["Обʼємні рукави", "Obszerne rękawy"], ["Пасує до джинсів, спідниць і суконь", "Pasuje do jeansów, spódnic i sukienek"]],
    "DegwaEviKGU", new=True)
add("grey-biker", "outerwear", ["Сіра косуха", "Szara ramoneska"], None, ONE,
    [GREY("DWb5qfCiII6")],
    ["База, яка завжди виглядає дорого і впевнено.", "Baza, która zawsze wygląda drogo i pewnie."],
    [["Ефект потертої шкіри", "Efekt przecieranej skóry"], ["Пасує до джинсів, костюмів і суконь", "Pasuje do jeansów, kompletów i sukienek"]],
    "DWb5qfCiII6")
add("black-bomber", "outerwear", ["Чорний бомбер", "Czarny bomber"], 195, ONE,
    [BLACK("DV0gvWWiHD3")],
    ["База, яка ніколи не підведе — на прохолодні ранки та вечори.", "Baza, która nigdy nie zawiedzie — na chłodne poranki i wieczory."],
    [["Легкий і зручний", "Lekki i wygodny"], ["Пасує до джинсів, костюмів і суконь", "Pasuje do jeansów, dresów i sukienek"]],
    "DV0gvWWiHD3")

# ───────────── Піджаки та жилети ─────────────
add("blazer", "jackets", ["Піджак", "Marynarka"], 160, ["S", "M", "L"],
    [BLACK("DO1ROtTiNnf"), CHOCO("DO1l_vsiHg7", "DPCg6nJiJ7U:0,1,2")],
    ["Стриманий, стильний і нічого зайвого — на побачення, в офіс чи на прогулянку.", "Stonowana, stylowa, bez zbędnych detali — na randkę, do biura i na spacer."],
    [["Розміри S–L", "Rozmiary S–L"], ["Чорний і шоколадний", "Czarny i czekoladowy"]],
    "DO1ROtTiNnf", best=True)
add("vest-cropped", "jackets", ["Укорочена жилетка", "Krótka kamizelka"], None, ONE,
    [CHOCO("DWOMEFqiLU5"), BLACK("DWeWgzsCNQt:0,1,2")],
    ["Елемент, який додає «вау» навіть базовому луку.", "Element, który dodaje „wow” nawet bazowej stylizacji."],
    [["Укорочений фасон підкреслює талію", "Krótki fason podkreśla talię"], ["Легка — ідеальна на весну", "Lekka — idealna na wiosnę"]],
    "DWOMEFqiLU5")
add("vest-long", "jackets", ["Подовжена жилетка на затяжках", "Długa kamizelka ze ściągaczem"], None, ONE,
    [c("Білий", "Biały", "white", "DWUWSqPCEgq"), BLACK("DV6aTy7CNBr")],
    ["Затяжка на талії дозволяє регулювати посадку — вільно або по фігурі.", "Ściągacz w talii pozwala regulować krój — luźno albo dopasowanie."],
    [["Регулюй посадку під себе", "Regulujesz krój pod siebie"], ["Пасує до джинсів і спортивних костюмів", "Pasuje do jeansów i dresów"]],
    "DWUWSqPCEgq", best=True)

# ───────────── Костюми ─────────────
add("warm-suit-waist", "suits", ["Утеплений костюм з резинкою на талії", "Ocieplany dres z gumką w talii"], 185, SMLXL,
    [PINK("DQerOzyCPK_"), BLACK("DQ5B8DUiCDB"), CHOCO("DQcVvYxiPXu")],
    ["Підкреслить силует і зігріє краще, ніж твій колишній.", "Podkreśli sylwetkę i ogrzeje lepiej niż twój były."],
    [["Утеплений", "Ocieplany"], ["Резинка на талії", "Gumka w talii"], ["Куліски на штанах", "Ściągacze w nogawkach"]],
    "DQerOzyCPK_", best=True)
add("suit-whatever", "suits", ["Утеплений костюм Whatever", "Ocieplany dres Whatever"], 195, SMLXL,
    [CHOCO("DQ6OMeviIQq"), BLACK("DQcdFXGiMbH")],
    ["Трендовий фасон із утепленням — носитимеш щодня.", "Modny fason z ociepleniem — będziesz go nosić codziennie."],
    [["Турецька якість", "Turecka jakość"], ["Кофта на коміру-стійці з блискавкою", "Bluza ze stójką na suwak"]],
    "DQ6OMeviIQq")
add("fleece-suit-beige", "suits", ["Костюм на флісі", "Dres na polarze"], 195, SMLXL,
    [BEIGE("DQcMsIPCJE4")],
    ["Неймовірно гарний та теплий — готовий образ на кожен день.", "Piękny i ciepły — gotowa stylizacja na co dzień."],
    [["Фліс усередині", "Polar w środku"], ["Штани на кулісках", "Spodnie ze ściągaczami"]],
    "DQcMsIPCJE4")
add("fleece-suit-club", "suits", ["Костюм на флісі Le Club", "Dres na polarze Le Club"], 220, SML,
    [MILK("DR0SYHriOug"), BLACK("DR2XxO8iPRi")],
    ["Спортивний костюм, у якому виглядаєш розкішно та дорого.", "Dres, w którym wyglądasz luksusowo i drogo."],
    [["Фліс усередині", "Polar w środku"], ["Вишивка на грудях", "Haft na piersi"]],
    "DR0SYHriOug")
add("fleece-suit-apres", "suits", ["Костюм на флісі Après", "Dres na polarze Après"], 220, SML,
    [BLACK("DSDc0I0iGX3")],
    ["Спортивний костюм на флісі з написом Après Course.", "Dres na polarze z napisem Après Course."],
    [["Фліс усередині", "Polar w środku"], ["Кофта з коміром на блискавці", "Bluza z kołnierzem na suwak"]],
    "DSDc0I0iGX3")
add("warm-suit-palazzo", "suits", ["Утеплений костюм з палацо", "Ocieplany dres z palazzo"], 210, SML,
    [MILK("DSDYGeaiFYb")],
    ["Повністю утеплений: укорочена кофтинка та штани палацо.", "W pełni ocieplany: krótka bluza i spodnie palazzo."],
    [["Штани можна затягнути кулісами — як джогери", "Spodnie można ściągnąć — jak joggery"], ["Вишивка на кофті", "Haft na bluzie"]],
    "DSDYGeaiFYb")
add("knit-three-belt", "suits", ["Вʼязаний костюм-трійка з кардиганом", "Dziany komplet trzyczęściowy z kardiganem"], 210, ONE,
    [c("Мокко", "Mokka", "mocha", "DQ5BET3CHL8"), CHOCO("DQcCKv1CHe9"), GREY("DPy0cI9iET5")],
    ["Топ, штани та кардиган з поясом — тепло, комфортно і стильно.", "Top, spodnie i kardigan z paskiem — ciepło, wygodnie i stylowo."],
    [["Три речі в комплекті", "Trzy rzeczy w zestawie"], ["Кардиган з поясом", "Kardigan z paskiem"], ["Три кольори", "Trzy kolory"]],
    "DQ5BET3CHL8", best=True)
add("knit-zip-suit", "suits", ["Вʼязаний костюм на блискавці", "Dziany komplet na suwak"], 185, ONE,
    [MILK("DQMfyy-iJzG"), BLACK("DP_v0kGiGB3"), CHOCO("DP9KyEUiBjR")],
    ["Теплий вʼязаний костюм — тренд цієї осені.", "Ciepły dziany komplet — trend tej jesieni."],
    [["Оверсайз — підійде від S до XXL", "Oversize — pasuje od S do XXL"], ["Кофта з капюшоном на блискавці", "Bluza z kapturem na suwak"]],
    "DQMfyy-iJzG")
add("slit-sweater-suit", "suits", ["Костюм із розрізом на светрі", "Komplet z rozcięciem na swetrze"], 160, ONE,
    [MILK("DO1bd42iKig"), c("Бордо", "Bordowy", "burgundy", "DP3LQBdCERy")],
    ["Вибуховий костюм: розріз на светрі та утягуючий пояс на штанах.", "Wybuchowy komplet: rozcięcie na swetrze i modelujący pas w spodniach."],
    [["Довгий светр з розрізом", "Długi sweter z rozcięciem"], ["Утягуючий пояс на штанах", "Modelujący pas w spodniach"]],
    "DO1bd42iKig")
add("knit-zip-grey", "suits", ["Трикотажний костюм", "Komplet dzianinowy"], 180, ONE,
    [c("Світло-сірий", "Jasnoszary", "milk", "DO1oKEmiDYS")],
    ["Зручний, вишуканий і неймовірно приємний на дотик.", "Wygodny, elegancki i niezwykle przyjemny w dotyku."],
    [["Кофта на блискавці з коміром", "Bluza na suwak z kołnierzem"], ["Широкі штани", "Szerokie spodnie"]],
    "DO1oKEmiDYS")
add("polo-skirt-set", "suits", ["Костюм поло + спідниця", "Komplet polo + spódnica"], 140, ONE,
    [BLACK("DPByB-ziPAV"), BEIGE("DPCeCX-iNV8"), c("Капучино", "Cappuccino", "capp", "DSaWx_eCJ7u"), CHOCO("DSab1X1CA5P")],
    ["Найчастіший запит у нашому Direct — реально круто сідає як на S, так і на L.", "Najczęstsze pytanie w naszym Direct — świetnie leży zarówno na S, jak i na L."],
    [["Поло та спідниця з контрастним краєм", "Polo i spódnica z kontrastowym brzegiem"], ["Чотири кольори", "Cztery kolory"]],
    "DPByB-ziPAV", best=True, also=["dresses"])
add("knit-blouse-skirt", "suits", ["Комплект блузка + спідниця", "Komplet bluzka + spódnica"], 180, ONE,
    [BEIGE("DSNoWILiKLH"), BLACK("DSNvf4QCOZC")],
    ["Вишуканий комплект з якісного трикотажу.", "Elegancki komplet z wysokiej jakości dzianiny."],
    [["Блузка з баскою і ґудзиками", "Bluzka z baskinką i guzikami"], ["Довга спідниця", "Długa spódnica"]],
    "DSNoWILiKLH", also=["dresses"])
add("cardigan-skirt-set", "suits", ["Комплект кофтинка + спідничка", "Komplet sweterek + spódniczka"], 165, ONE,
    [BLACK("DSabDl6CN6M")],
    ["Елегантний комплект з якісного турецького трикотажу.", "Elegancki komplet z tureckiej dzianiny."],
    [["Контрастні рюші", "Kontrastowe falbanki"], ["Як виглядати дорого і не переплачувати", "Jak wyglądać drogo i nie przepłacać"]],
    "DSabDl6CN6M", also=["dresses"])
add("three-piece-skirt", "suits", ["Костюм-трійка зі спідницею та кардиганом", "Komplet ze spódnicą i kardiganem"], 170, ONE,
    [BLACK("DPDei22CJC9"), CHOCO("DPCfeesiGqb")],
    ["Кофтинка зі спідницею + довгий кардиган.", "Bluzka ze spódnicą + długi kardigan."],
    [["Три речі в комплекті", "Trzy rzeczy w zestawie"], ["Чорний і шоколадний", "Czarny i czekoladowy"]],
    "DPDei22CJC9")
add("velour-three", "suits", ["Велюровий костюм-трійка", "Welurowy komplet trzyczęściowy"], 180, ["XS–S", "M–L"],
    [CHOCO("DV1JHZQCGDU"), BLACK("DVtVZdLiCBb")],
    ["Мʼякий велюр красиво лягає по фігурі — комфорт, який виглядає розкішно.", "Miękki welur pięknie układa się na sylwetce — komfort, który wygląda luksusowo."],
    [["Кофта, топ і штани", "Bluza, top i spodnie"], ["Носіть разом або окремо", "Noś razem lub osobno"]],
    "DV1JHZQCGDU")
add("velour-bandeau", "suits", ["Велюровий костюм з топом бандо", "Welurowy komplet z topem bandeau"], 220, ["XS–S", "M–L"],
    [c("Лимонний", "Cytrynowy", "lemon", "DVqZLhGCE6c")],
    ["Кофта на блискавці з кантом, топ бандо та штани на кнопках по боках.", "Bluza na suwak z lamówką, top bandeau i spodnie z napami po bokach."],
    [["Кофта вкорочена", "Krótka bluza"], ["Топ на резинці", "Top na gumce"], ["Штани на кнопках", "Spodnie z napami"]],
    "DVqZLhGCE6c")
add("velour-barbie", "suits", ["Велюровий костюм Barbie", "Welurowy dres Barbie"], None, ["XS–M", "M–L"],
    [PINK("DVoKyCwjJrX")],
    ["Рожевий настрій, який неможливо не помітити.", "Różowy nastrój, którego nie da się przeoczyć."],
    [["Мʼякий велюр", "Miękki welur"], ["Кофта з капюшоном", "Bluza z kapturem"]],
    "DVoKyCwjJrX", best=True)
add("total-pink", "suits", ["Костюм Total pink", "Komplet Total pink"], None, ONE,
    [PINK("DV6GmHdCKQE")],
    ["Мʼякий і легкий — від ранкової кави до вечірніх прогулянок.", "Miękki i lekki — od porannej kawy po wieczorne spacery."],
    [["Топ, кофта і штани", "Top, bluza i spodnie"]],
    "DV6GmHdCKQE")
add("velour-hood-black", "suits", ["Велюровий костюм з капюшоном", "Welurowy dres z kapturem"], 150, ["XS–M", "M–L"],
    [BLACK("DUiWarfCLeO")],
    ["Широкі штани та вкорочена кофта на блискавці.", "Szerokie spodnie i krótka bluza na suwak."],
    [["Вільний капюшон", "Luźny kaptur"], ["Манжети з прорізом для пальця", "Mankiety z otworem na kciuk"]],
    "DUiWarfCLeO")
add("coral-suit", "suits", ["Кораловий костюм", "Koralowy komplet"], 145, ["XS–M", "L–XXL"],
    [c("Кораловий", "Koralowy", "coral", "DVu_Gn_CANX")],
    ["Опущені плечі підкреслюють лінію шиї, а колір додає свіжості.", "Opuszczone ramiona podkreślają linię szyi, a kolor dodaje świeżości."],
    [["Опущені плечі", "Opuszczone ramiona"], ["Широкі штани", "Szerokie spodnie"]],
    "DVu_Gn_CANX")
add("knit-premium", "suits", ["Трикотажний костюм преміум", "Komplet dzianinowy premium"], 180, ONE,
    [BLACK("DVhC4R7CN0F")],
    ["Готовий образ на кожен день — стиль і комфорт водночас.", "Gotowa stylizacja na co dzień — styl i komfort."],
    [["Кофтинка з подвійним замком", "Bluzka z podwójnym suwakiem"], ["Штани на резинці", "Spodnie na gumce"]],
    "DVhC4R7CN0F")
add("sequin-suit", "suits", ["Брючний костюм з блискітками", "Komplet ze spodniami z cekinami"], 220, ONE,
    [BLACK("DR2VO1OCE3Y")],
    ["Святковий костюм на зимові свята, вечірки чи корпоратив.", "Świąteczny komplet na zimowe święta, imprezy i firmowe wyjścia."],
    [["Універсальний розмір S–L", "Rozmiar uniwersalny S–L"], ["Піджак і штани", "Marynarka i spodnie"]],
    "DR2VO1OCE3Y")

# ───────────── Светри та кардигани ─────────────
add("zip-sweater", "knit", ["Светр на замку з широким коміром", "Sweter na suwak z szerokim kołnierzem"], 120, ONE,
    [MILK("DO1Uj62iJp6"), CHOCO("DPCK3OdCHAX"), BLACK("DP_zeYJiDnK:6,5,0")],
    ["Кофтинка, яку всі шукають цієї осені — тепла, комфортна та вишукана.", "Sweterek, którego wszystkie szukają tej jesieni — ciepły i elegancki."],
    [["Вкорочений фасон", "Krótki fason"], ["Широкий комірець", "Szeroki kołnierz"], ["Три кольори", "Trzy kolory"]],
    "DO1Uj62iJp6", best=True)
add("warm-sweater", "knit", ["Теплий светр", "Ciepły sweter"], 130, ONE,
    [c("Бордо", "Bordowy", "burgundy", "DPCiDNYCLzZ"), BEIGE("DPCgkdliC3S")],
    ["Базова річ на осінь і яскравий акцент у гардеробі.", "Baza na jesień i wyrazisty akcent w szafie."],
    [["Оверсайз", "Oversize"], ["Бордовий і бежевий", "Bordowy i beżowy"]],
    "DPCiDNYCLzZ")
add("fluffy-cardigan", "knit", ["Пухнастий кардиган", "Puszysty kardigan"], 160, ONE,
    [MILK("DP3RBzlCK2y")],
    ["Холодними сірими днями зігріє та додасть яскравості образу.", "W chłodne dni ogrzeje i doda stylizacji blasku."],
    [["Довга модель", "Długi model"]],
    "DP3RBzlCK2y")
add("distressed-sweater", "knit", ["Светр з ефектом потертості", "Sweter z efektem przetarcia"], None, ONE,
    [GREY("DgIgc74iHmH")],
    ["Для тих, хто любить небанальні речі та хоче виділятися.", "Dla tych, które lubią nieoczywiste rzeczy."],
    [["Ефект вінтажного деніму", "Efekt vintage denimu"], ["Декоративні прорізи", "Dekoracyjne rozcięcia"], ["Oversize", "Oversize"]],
    "DgIgc74iHmH", new=True)
add("lace-sweater", "knit", ["Oversize-светр з мереживом", "Sweter oversize z koronką"], None, ONE,
    [BLACK("Df5CojZiLPw")],
    ["Базова річ, яка зовсім не нудна.", "Bazowa rzecz, która wcale nie jest nudna."],
    [["Мереживні вставки", "Koronkowe wstawki"], ["Пасує до спідниць, шортів і високих чобіт", "Pasuje do spódnic, szortów i wysokich kozaków"]],
    "Df5CojZiLPw", new=True)
add("dress-cardigan", "knit", ["Комплект плаття з кардиганом", "Komplet sukienka z kardiganem"], 190, ONE,
    [MILK("DQpfZD0CIxW"), BLACK("DPy6JfBCFxX"), CHOCO("DQMiDlxCOOu")],
    ["Стильний та вишуканий готовий образ.", "Stylowa i elegancka gotowa stylizacja."],
    [["Сукня-майка і довгий кардиган", "Sukienka bez rękawów i długi kardigan"], ["Розріз на сукні", "Rozcięcie na sukience"]],
    "DQpfZD0CIxW", best=True, also=["dresses"])

# ───────────── Сорочки ─────────────
add("plaid-shirt", "shirts", ["Сорочка в клітинку", "Koszula w kratę"], 120, SML,
    [c("Рожева", "Różowa", "pink", "DOzCrJUiC_X"), c("Сіра", "Szara", "grey", "DOzK8MGiIgt"), c("Капучино", "Cappuccino", "capp", "DPB-mcWCAok")],
    ["Наш бестселер — розлітаються дуже швидко.", "Nasz bestseller — znikają bardzo szybko."],
    [["Оверсайз", "Oversize"], ["Розміри S–L", "Rozmiary S–L"]],
    "DPD_CgGiGxd", best=True)
add("crystal-shirt", "shirts", ["Сорочка в клітинку з камінчиками", "Koszula w kratę z kryształkami"], None, ["S", "M", "L", "XL"],
    [c("Шоколад", "Czekoladowa", "choco", "DWZFnhsCD-T"), c("Рожево-синя", "Różowo-niebieska", "hotpink", "DW34ECrCChW"), c("Чорно-біла", "Czarno-biała", "black", "DW_bxk3CI5R")],
    ["Камінчики красиво переливаються на світлі.", "Kryształki pięknie mienią się w świetle."],
    [["Носи вільно або під пояс", "Noś luźno albo z paskiem"], ["Підійде на розміри S–XL", "Pasuje na S–XL"]],
    "DWZFnhsCD-T", best=True)
add("lace-shirt", "shirts", ["Фланелева сорочка з мереживом", "Flanelowa koszula z koronką"], None, ONE,
    [c("Шоколад", "Czekoladowa", "choco", "DW60C4DCOpc"), c("Чорно-біла", "Czarno-biała", "black", "DWa5y50iOZc"), c("Рожева", "Różowa", "hotpink", "DZe9NR2iPBE")],
    ["Мереживо на рукавчиках та спинці робить її ще ніжнішою.", "Koronka na rękawach i plecach dodaje jej delikatności."],
    [["Фланель, Туреччина", "Flanela, Turcja"], ["Універсальний розмір 42–46, обхват грудей до 120 см", "Rozmiar uniwersalny 42–46, obwód biustu do 120 cm"], ["Поясок у комплекті", "Pasek w zestawie"]],
    "DZe9NR2iPBE")
add("transformer-shirt", "shirts", ["Сорочка-трансформер 3 в 1", "Koszula transformer 3 w 1"], None, ONE,
    [c("Сіро-рожева", "Szaro-różowa", "pink", "DW8UTTviNrF"), c("Шоколадна", "Czekoladowa", "choco", "DV4BqSzCLEJ"), c("Синьо-шоколадна", "Niebiesko-czekoladowa", "navy", "DZINTFriGRg")],
    ["Звичайна сорочка, сорочка з розрізами або жилетка — одна річ, безліч образів.", "Klasyczna koszula, koszula z rozcięciami albo kamizelka — jedna rzecz, wiele stylizacji."],
    [["Рукави відстібаються", "Odpinane rękawy"], ["Універсальний розмір", "Rozmiar uniwersalny"]],
    "DW8UTTviNrF")
add("sequin-shirt", "shirts", ["Сорочка з блискітками під пояс", "Koszula z brokatem pod pasek"], 145, ONE,
    [c("Рожева клітинка", "Różowa krata", "pink", "DVqaOCtiNDT")],
    ["Хіт сезону з акцентною кишенькою — вільно або приталено.", "Hit sezonu z akcentową kieszonką — luźno albo dopasowana."],
    [["Пояс у комплекті", "Pasek w zestawie"], ["Три кольори в наявності", "Trzy kolory dostępne"]],
    "DVqaOCtiNDT")
add("oversize-shirt", "shirts", ["Базова сорочка оверсайз", "Bazowa koszula oversize"], 120, SML,
    [c("Коричнева клітинка", "Brązowa krata", "mocha", "DVW2GH_iKMf"), c("Беж-клітинка", "Beżowa krata", "beige", "DVBwtLkiCMA")],
    ["Подовжена, з класичним коміром — впишеться у будь-який гардероб.", "Wydłużona, z klasycznym kołnierzem — pasuje do każdej szafy."],
    [["Застібка на ґудзики", "Zapięcie na guziki"], ["Розміри S, M, L", "Rozmiary S, M, L"]],
    "DVW2GH_iKMf")
add("shirt-sweatshirt", "shirts", ["Світшот з імітацією сорочки", "Bluza z imitacją koszuli"], 125, ["XS–M", "L–XXL"],
    [c("Чорний / клітинка", "Czarny / krata", "black", "DVtuevliMvj", "DVmCJaljL1m"), c("Графіт / рожева клітинка", "Grafit / różowa krata", "graphite", "DV0wWU0iBTh")],
    ["Стиль класичної сорочки та затишок улюбленої кофти.", "Styl klasycznej koszuli i wygoda ulubionej bluzy."],
    [["Фланель 100% котон", "Flanela 100% bawełna"], ["Розміри XS–M, L–XXL", "Rozmiary XS–M, L–XXL"]],
    "DVtuevliMvj")
add("pleat-back-shirt", "shirts", ["Біла сорочка з плісе", "Biała koszula z plisą"], 140, ["S", "M", "L"],
    [c("Білий", "Biały", "white", "DO1TqS2CAcw")],
    ["Ззаду тканина зібрана у вишукане плісе з подовженням.", "Z tyłu tkanina zebrana w elegancką plisę z wydłużeniem."],
    [["Пасує до джинсів і легінсів", "Pasuje do jeansów i legginsów"]],
    "DO1TqS2CAcw")

# ───────────── Сукні та спідниці ─────────────
add("jumpsuit-dress", "dresses", ["Сукня-комбінезон", "Sukienka-kombinezon"], 145, ONE,
    [BLACK("DRNvlPziCuq"), CHOCO("DRcCyeYCKfa")],
    ["Гаряча новинка і бестселер: стильно і сексуально.", "Gorąca nowość i bestseller: stylowo i seksownie."],
    [["Пояс із пряжкою", "Pasek z klamrą"], ["Золоті ґудзики", "Złote guziki"]],
    "DRNvlPziCuq", best=True)
add("wrap-dress", "dresses", ["Сукня на запах", "Sukienka kopertowa"], 150, ONE,
    [CHOCO("DR2WMhWiFhP")],
    ["Вишуканий образ на будь-яку вечірку чи свято.", "Elegancka stylizacja na każdą imprezę."],
    [["Драпірування і зав'язка", "Drapowanie i wiązanie"]],
    "DR2WMhWiFhP")
add("sequin-romper", "dresses", ["Комбінезон з паєтками", "Kombinezon z cekinami"], None, ONE,
    [BLACK("DRe6LleCJey")],
    ["Святковий варіант на новорічні свята, корпоративи та вечірки.", "Świąteczna opcja na sylwestra, firmowe imprezy i wieczory."],
    [["Глибокий V-виріз", "Głęboki dekolt V"]],
    "DRe6LleCJey")
add("pleated-skort", "dresses", ["Спідниця плісе з шортами", "Spódnica plisowana z szortami"], 140, SMLXL,
    [BLACK("DR2ZWjniM7m")],
    ["Додасть образу елегантності та комфорту.", "Doda stylizacji elegancji i wygody."],
    [["Шорти під спідницею", "Szorty pod spódnicą"], ["Пояс із пряжкою", "Pasek z klamrą"]],
    "DR2ZWjniM7m")
add("leather-skort", "dresses", ["Шкіряна спідниця-шорти", "Skórzana spódnico-spodenki"], 130, SMLXL,
    [CHOCO("DR2MoLtCBif", "Df7jVy8CORv:3,1"), BLACK("Df7jVy8CORv:2,0")],
    ["Той самий трендовий фасон у шоколадному та чорному.", "Modny fason w czekoladzie i czerni."],
    [["Екошкіра", "Ekoskóra"], ["Пояс у комплекті", "Pasek w zestawie"]],
    "DR2MoLtCBif", best=True)
add("plaid-dress", "dresses", ["Сукня в клітинку", "Sukienka w kratę"], 160, ["XS", "S", "M"],
    [c("Сіра клітинка", "Szara krata", "graphite", "DVqWEd1iGaQ:0,1,2", "DWEq1zLCN6r")],
    ["Підкреслює фігуру — для модного міського образу.", "Podkreśla figurę — do miejskiej stylizacji."],
    [["Пасує до лоферів, чобіт або підборів", "Pasuje do mokasynów, kozaków i szpilek"], ["Кількість обмежена", "Ilość ograniczona"]],
    "DVqWEd1iGaQ")
add("old-money-dress", "dresses", ["Сукня Old Money", "Sukienka Old Money"], None, ONE,
    [BLACK("DYHSWjkCJQu", "DWlPno8CPoG")],
    ["Неймовірно жіночна та елегантна, гарно підкреслює лінію талії.", "Niezwykle kobieca i elegancka, podkreśla talię."],
    [["Білий плісований поділ", "Biały plisowany dół"]],
    "DYHSWjkCJQu")
add("cloud-dress", "dresses", ["Плаття-хмаринка", "Sukienka-chmurka"], None, ["S/M", "M/L"],
    [c("Білий", "Biały", "white", "DZfAU0dCBA2")],
    ["Легке, ніжне та вишукане — обʼємні елементи роблять силует невагомим.", "Lekka i zwiewna — obszerne elementy dodają lekkości."],
    [["Кольори: білий, чорний, блакитний, бежевий", "Kolory: biały, czarny, błękitny, beżowy"]],
    "DZfAU0dCBA2")
add("ruffle-dress", "dresses", ["Сукня з контрастними воланами", "Sukienka z kontrastowymi falbanami"], 130, ["XS", "S", "M", "L"],
    [BLACK("DUYLRsuCP22")],
    ["Сукня, що підкорює з першого погляду.", "Sukienka, która zachwyca od pierwszego wejrzenia."],
    [["Білий кант на воланах", "Biała lamówka na falbanach"]],
    "DUYLRsuCP22")
add("long-skort", "dresses", ["Подовжена спідниця з шортами", "Długa spódnica z szortami"], None, ["42–44", "46–48"],
    [BLACK("DZfCrB1CMf8")],
    ["Гарно поєднується як із кросівками, так і з босоніжками.", "Pasuje zarówno do sneakersów, jak i sandałów."],
    [["Мікродайвінг", "Mikrodajwing"], ["Високий розріз", "Wysokie rozcięcie"]],
    "DZfCrB1CMf8")

# ───────────── Лонгсліви, корсети ─────────────
add("drape-long", "tops", ["Лонгслів з драпіруванням", "Longsleeve z drapowaniem"], None, ONE,
    [c("Білий", "Biały", "white", "DgCdYfqiN_0:0"), c("Бордовий", "Bordowy", "burgundy", "DgCdYfqiN_0:1"), BEIGE("DgCdYfqiN_0:2"), BLACK("DgCdYfqiN_0:3"), CHOCO("DgCdYfqiN_0:4")],
    ["Ефектне драпірування та золота фурнітура — виглядає дорого навіть із джинсами.", "Efektowne drapowanie i złote okucie — wygląda drogo nawet z jeansami."],
    [["Приталений силует", "Dopasowany krój"], ["Пʼять кольорів", "Pięć kolorów"]],
    "DgCdYfqiN_0", new=True)
add("thumb-long", "tops", ["Лонг з отвором для пальця", "Longsleeve z otworem na kciuk"], 70, ["One size (XS–L)"],
    [PINK("DVW3IwLCF4-:0", "DUgSWiPCOvk:2,1"), CHOCO("DVW3IwLCF4-:1"), BLACK("DVW3IwLCF4-:2"), MILK("DVW3IwLCF4-:3")],
    ["Мʼякий еластичний трикотаж, що облягає фігуру та не просвічується.", "Miękka, elastyczna dzianina, która przylega i nie prześwituje."],
    [["Отвір для великого пальця", "Otwór na kciuk"], ["Чотири кольори", "Cztery kolory"]],
    "DVW3IwLCF4-", best=True)
add("off-shoulder-long", "tops", ["Лонгслів зі спущеними плечима", "Longsleeve z opuszczonymi ramionami"], None, ["42–46"],
    [CHOCO("DViUwloiG87:0"), MILK("DViUwloiG87:1"), BLACK("DViUwloiG87:2")],
    ["Ніжний трикотаж «масло» з відкритими плечима.", "Delikatna dzianina „masło” z odkrytymi ramionami."],
    [["Тканина: трикотаж масло", "Tkanina: dzianina masło"], ["Розмір 42–46", "Rozmiar 42–46"]],
    "DViUwloiG87")
add("corset-sleeves", "tops", ["Корсет з рукавами та шнурівкою", "Gorset z rękawami i sznurowaniem"], 110, ["S–M", "L–XL"],
    [PINK("DVB2hkVCKh4"), BLACK("DVlnBNcCNDx"), c("Білий", "Biały", "white", "DV1ULGECIaI")],
    ["Тканина тримає форму, рукави додають легкості, а шнурівка — загадковості.", "Tkanina trzyma formę, rękawy dodają lekkości, a sznurowanie — tajemnicy."],
    [["Шнурівка на спинці", "Sznurowanie na plecach"], ["Відкриті плечі", "Odkryte ramiona"]],
    "DVB2hkVCKh4", best=True)
add("body-zip", "tops", ["Боді з коміром", "Body z kołnierzem"], 110, ["XS", "S", "M", "L"],
    [BLACK("DVBxyC0CJD_:0,1")],
    ["Ідеально сідає по фігурі.", "Idealnie dopasowuje się do sylwetki."],
    [["Ніжний мікродайвінг", "Delikatny mikrodajwing"], ["Кольори: молоко, чорний", "Kolory: mleczny, czarny"]],
    "DVBxyC0CJD_")
add("waist-long", "tops", ["Лонг з акцентом на талії", "Longsleeve z akcentem w talii"], 110, ["XS", "S", "M"],
    [c("Білий", "Biały", "white", "DUiZsBViI9N")],
    ["Неймовірний лонг для тих, хто хоче чогось особливого.", "Wyjątkowy longsleeve dla tych, które chcą czegoś szczególnego."],
    [["Асиметричний низ", "Asymetryczny dół"], ["Три кольори", "Trzy kolory"]],
    "DUiZsBViI9N")
add("frill-long", "tops", ["Лонгслів з живими краями", "Longsleeve z falbankami"], 110, ONE,
    [c("Червоний", "Czerwony", "red", "DVqYi0zCFsV:1,0")],
    ["Ті самі нашумілі лонгсліви — фігурні краї додають ніжності.", "Te głośne longsleeve'y — falowane brzegi dodają lekkości."],
    [["Мʼякий еластичний трикотаж", "Miękka, elastyczna dzianina"]],
    "DVqYi0zCFsV")
add("hoodie-bestseller", "tops", ["Худі з написом", "Bluza z napisem"], 150, ["One size (S–L)"],
    [c("Рожевий", "Różowy", "hotpink", "DUgF-XUCD5y")],
    ["Неймовірний бестселер — улюблений вайб тепер у худі.", "Bestseller — ulubiony vibe teraz w bluzie."],
    [["Кольори: білий, рожевий, графіт", "Kolory: biały, różowy, grafit"]],
    "DUgF-XUCD5y")

# ───────────── Джинси та штани ─────────────
add("leather-pants", "bottoms", ["Шкіряні теплі штани", "Ciepłe skórzane spodnie"], 120, ["XS", "S", "M", "L", "XL"],
    [BLACK("DRMc-vkCGdU")],
    ["Тренд сезону — неймовірний блиск і стиль.", "Trend sezonu — połysk i styl."],
    [["Прямий широкий крій", "Prosty szeroki krój"], ["Утеплені", "Ocieplane"]],
    "DRMc-vkCGdU")
add("stirrup-leggings", "bottoms", ["Утягуючі легінси на штрипці", "Modelujące legginsy ze strzemiączkami"], 95, ["XS", "S", "M", "L"],
    [CHOCO("DPB5Dz-CFCt", "DOzGCVaCJqd:0,1"), BLACK("DSNpgVMiEsY:1,2,0")],
    ["Ті самі легінси, які не потрібно постійно підтягувати.", "Legginsy, których nie trzeba ciągle podciągać."],
    [["Коригуючий ефект", "Efekt modelujący"], ["Щільна еластична тканина", "Gęsta, elastyczna tkanina"], ["Є утеплена модель", "Dostępny model ocieplany"]],
    "DPB5Dz-CFCt", best=True)
add("chocolate-trousers", "bottoms", ["Класичні брюки", "Klasyczne spodnie"], 140, ["S", "M", "L"],
    [CHOCO("DO1SZ4PCCRS")],
    ["Класичні брюки у шоколадному кольорі — тренд цієї осені.", "Klasyczne spodnie w kolorze czekolady — trend tej jesieni."],
    [["Ремінь окремо — 30 zł (чорний / коричневий)", "Pasek osobno — 30 zł (czarny / brązowy)"]],
    "DO1SZ4PCCRS")
add("dark-jeans", "bottoms", ["Темні джинси", "Ciemne jeansy"], 160, ["34", "36", "38", "40", "42"],
    [c("Темний денім", "Ciemny denim", "darkdenim", "DO1cMWJiJty")],
    ["Ідеальна посадка, популярний колір, неймовірна якість і еластичність.", "Idealny krój, modny kolor, świetna jakość i elastyczność."],
    [["Висока посадка", "Wysoki stan"], ["Широкі штанини", "Szerokie nogawki"]],
    "DO1cMWJiJty")
add("crystal-jeans", "bottoms", ["Джинси зі стразами", "Jeansy z kryształkami"], 185, ["34", "36", "38", "40", "42"],
    [c("Графіт", "Grafitowy", "graphite", "DSaY_AhiH5W"), c("Коричневий", "Brązowy", "mocha", "DSdbxGPCBBp")],
    ["Тренд сезону — підкреслять форми та додадуть сяйва.", "Trend sezonu — podkreślą kształty i dodadzą blasku."],
    [["Широкий крій", "Szeroki krój"], ["Розміри 34–42", "Rozmiary 34–42"]],
    "DSaY_AhiH5W")
add("sparkle-jeans", "bottoms", ["Джинси з блискітками", "Jeansy z brokatem"], None, ["34", "36", "38", "40", "42"],
    [c("Світлий денім", "Jasny denim", "denim", "DWQbVxgiMdV")],
    ["Найтрендовіша модель на всі сезони — блиск спереду і ззаду.", "Najmodniejszy model na każdy sezon — blask z przodu i z tyłu."],
    [["Висока посадка", "Wysoki stan"], ["Розміри 34 (XS) – 42 (XL)", "Rozmiary 34 (XS) – 42 (XL)"]],
    "DWQbVxgiMdV")
add("stretch-jeans", "bottoms", ["Стрейчові джинси", "Jeansy stretch"], 150, ["34", "36", "38", "40", "42"],
    [c("Блакитний", "Błękitny", "denim", "DVB1IlLCAz0")],
    ["Джинси, в яких ти будеш неймовірно стрункою.", "Jeansy, w których wyglądasz niezwykle smukło."],
    [["Підвороти", "Podwinięcia"], ["Розміри 34–42", "Rozmiary 34–42"]],
    "DVB1IlLCAz0")
add("baggy-jeans", "bottoms", ["Baggy джинси з потертостями", "Jeansy baggy z przetarciami"], None, ["XS", "S", "M", "L", "XL"],
    [c("Блакитний", "Błękitny", "denim", "DZmc5GKiJ38")],
    ["Хіт сезону: трендовий baggy крій та стильні потертості.", "Hit sezonu: modny krój baggy i przetarcia."],
    [["Візуально подовжують ноги", "Optycznie wydłużają nogi"], ["Кількість обмежена", "Ilość ograniczona"]],
    "DZmc5GKiJ38")
add("track-pants", "bottoms", ["Штани з лампасами на блискавці", "Spodnie z lampasami na suwak"], None, ONE,
    [GREY("DYel5aeCDR1"), BLACK("DYHvBllCDvS")],
    ["Можна носити вільно — палацо, або затягнути резинками — джогери.", "Możesz nosić luźno jak palazzo albo ściągnąć jak joggery."],
    [["Двонитка", "Dresówka dwunitkowa"], ["Лампаси на робочій блискавці", "Lampasy na działającym suwaku"]],
    "DYel5aeCDR1")
