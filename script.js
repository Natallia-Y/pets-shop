const items = [
  {
    title: "Игрушка мячик",
    description: "Ваш питомец будет счастлив!",
    tags: ["cat", "dog"],
    price: 500,
    img: "./img/1.jpeg",
  },
  {
    title: "Игрушка лабиринт",
    description: "Поможет в развитии интеллекта!",
    tags: ["cat", "dog"],
    price: 900,
    img: "./img/2.jpeg",
  },
  {
    title: "Игрушка для котят",
    description: "Отвлечет вашего питомца!",
    tags: ["cat"],
    price: 300,
    img: "./img/3.jpeg",
  },
  {
    title: "Миска «Котик»",
    description: "Подойдет и для собак!",
    tags: ["cat", "dog"],
    price: 660,
    img: "./img/4.jpeg",
  },
  {
    title: "Лоток розовый",
    description: "Теперь вы можете забыть о проблемах с туалетом",
    tags: ["cat"],
    price: 400,
    img: "./img/5.jpeg",
  },
  {
    title: "Сухой корм для кошек",
    description: "Специальная формула для милых усатиков!",
    tags: ["cat"],
    price: 200,
    img: "./img/6.jpeg",
  },
  {
    title: "Сухой корм для собак",
    description: "Содержит полный комплекс витаминов",
    tags: ["dog"],
    price: 300,
    img: "./img/7.jpeg",
  },
  {
    title: "Игрушка для собак",
    description: "Теперь вы можете не переживать за личные вещи",
    tags: ["dog"],
    price: 500,
    img: "./img/8.jpeg",
  },
  {
    title: "Лежанка",
    description: "Идеальное место для отдыха!",
    tags: ["cat", "dog"],
    price: 1500,
    img: "./img/9.jpeg",
  },
  {
    title: "Поилка для собак",
    description: "Возьмите с собой в путешествие",
    tags: ["dog"],
    price: 800,
    img: "./img/10.jpeg",
  },
  {
    title: "Переноска",
    description: "Путешествуйте с комфортом!",
    tags: ["cat", "dog"],
    price: 3500,
    img: "./img/11.jpeg",
  },
  {
    title: "Поводок для собак",
    description: "Для чудесных прогулок вместе",
    tags: ["dog"],
    price: 800,
    img: "./img/12.jpeg",
  },
];

const container = document.querySelector('#shop-items')
const templateItem = document.querySelector('#item-template');

renderItems(items);

function renderItems(array) {

  array.forEach(item => {
    const card = makeItemByTemplate(item);
    container.append(card);
  });
};

function makeItemByTemplate(item) {

  const myItem = templateItem.content.cloneNode(true);

  myItem.querySelector('h1').textContent = item.title;
  myItem.querySelector('p').textContent = item.description;
  const tagsContainer = myItem.querySelector('.tags');
  item.tags.forEach(tagText => {
    const tag = document.createElement('span');
    tag.textContent = tagText;
    tag.classList.add('tag');
    tagsContainer.append(tag);
  });
  myItem.querySelector('.price').textContent = item.price;
  myItem.querySelector('img').src = item.img;


  return myItem;
};

const searchButton = document.querySelector('#search-btn');
const searchInput = document.querySelector('#search-input');
const resultFound = document.querySelector('#nothing-found');

searchButton.addEventListener('click', function () {
  const searchValue = searchInput.value.trim().toLowerCase();

  const filterItems = items.filter(element => {
    return element.title.toLowerCase().includes(searchValue);
  });

  container.innerHTML = '';
  
  if (filterItems.length > 0) {
    renderItems(filterItems);
  } else {
    resultFound.textContent = 'Ничего не найдено';
    container.append(resultFound);
  }

  searchInput.value = '';
})




