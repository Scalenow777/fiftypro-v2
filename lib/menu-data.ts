export type MenuDish = {
  name: string;
  price: number;
};

export type MenuCategory = {
  id: string;
  title: string;
  caption: string;
  dishes: MenuDish[];
};

export const menuCategories: MenuCategory[] = [
  {
    id: "salads",
    title: "Салаты",
    caption: "Свежесть и простота",
    dishes: [
      { name: "Цезарь", price: 550 },
      { name: "Греческий", price: 500 },
    ],
  },
  {
    id: "soups",
    title: "Супы",
    caption: "Тепло и глубина",
    dishes: [
      { name: "Грибной", price: 400 },
      { name: "Борщ", price: 350 },
      { name: "Харчо", price: 650 },
      { name: "Том Ям", price: 600 },
    ],
  },
  {
    id: "hot-snacks",
    title: "Горячие закуски",
    caption: "Хрустящий старт",
    dishes: [
      { name: "Сырные палочки", price: 300 },
      { name: "Картофель фри", price: 250 },
      { name: "Гренки бородинские", price: 239 },
    ],
  },
  {
    id: "snacks",
    title: "Закуски",
    caption: "К столу",
    dishes: [{ name: "Кавказские сыры", price: 900 }],
  },
  {
    id: "drinks",
    title: "Напитки",
    caption: "Освежающее",
    dishes: [
      { name: "Мохито", price: 200 },
      { name: "Безалкогольное пиво", price: 250 },
      { name: "Квас", price: 179 },
      { name: "Вода", price: 150 },
    ],
  },
  {
    id: "sauces",
    title: "Соусы",
    caption: "Акценты вкуса",
    dishes: [
      { name: "Сырный", price: 79 },
      { name: "Томатный", price: 69 },
      { name: "Чесночный", price: 79 },
    ],
  },
  {
    id: "desserts",
    title: "Десерты",
    caption: "Финальный аккорд",
    dishes: [{ name: "Торт сметанковый", price: 550 }],
  },
  {
    id: "hot",
    title: "Горячее",
    caption: "Огонь и характер",
    dishes: [
      { name: "Куриные котлеты с картофельным пюре", price: 590 },
      { name: "Оджахури со свининой", price: 790 },
    ],
  },
  {
    id: "bakery",
    title: "Выпечка",
    caption: "Из печи",
    dishes: [{ name: "Хачапури", price: 490 }],
  },
  {
    id: "grill",
    title: "Гриль",
    caption: "Дым и прожарка",
    dishes: [{ name: "Люля-кебаб из баранины", price: 890 }],
  },
];
