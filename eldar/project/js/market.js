
const products = [
    { img: "/project/images/img/card.market/samsung.webp", title: "Samsung Galaxy S23", price: "60000,00 c" },
    { img: "/project/images/img/card.market/dyson.webp", title: "Мультистайлер Dyson Airwrap", price: "51 900,00 c" },
    { img: "/project/images/img/card.market/iphone16.webp", title: "iPhone 16 Pro Max", price: "137 900,00 c" },
    { img: "/project/images/img/card.market/microwave-rassrochka.webp", title: "Микроволновая печь ", price: "11 625,00  c" },
    { img: "/project/images/img/card.market/naushniki-v-rassrochku.webp", title: "Беспроводные наушники", price: "14 600,00 c" },
    { img: "/project/images/img/card.market/boiler-ariston-v-rassrochku.webp ", title: "Водонагреватель 3W40V01", price: "10 580,00 c" },
    { img: "/project/images/img/card.market/stiralka-rassorchka.webp", title: "Стиральная машина ", price: "24 000,00 c" },
    { img: "/project/images/img/card.market/tv-rassrochka.webp", title: "Телевизор Samsung ", price: "54 450,00 c" },
    { img: "/project/images/img/card.market/utyug-v-rassrochku.webp", title: "Утюг Winning Star ST-6123", price: "6000,00 c" },
    { img: "/project/images/img/card.market/yandex-alisa.webp", title: "Яндекс станция Лайт 2", price: "7030,00 c" }
  ];

  const carousel = document.querySelector('.carousel');

  function renderCarousel() {
    carousel.innerHTML = products.map(product => `
      <div class="carousel-item">
        <img src="${product.img}" alt="${product.title}">
        <div class="carousel__text">
         <div class="product-price">${product.price}</div>
        <div class="product-title">${product.title}</div>
        </div>
      </div>
    `).join('');
  }

  renderCarousel();

  let currentIndex = 0;
  const totalItems = products.length;
  const visibleItems = 4;

  function moveCarousel(direction) {
    currentIndex += direction;
    if (currentIndex < 0) {
      currentIndex = totalItems - visibleItems;
    } else if (currentIndex > totalItems - visibleItems) {
      currentIndex = 0;
    }
    const offset = -(currentIndex * (100 / visibleItems));
    carousel.style.transform = `translateX(${offset}%)`;
  }

