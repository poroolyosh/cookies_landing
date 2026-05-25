document.getElementById('main-action-button').onclick = function() {
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

const links = document.querySelectorAll(".menu-item a");
for (let i = 0; i < links.length; i++) {
  links[i].onclick = function() {
    document.getElementById(links[i].getAttribute("data-link")).scrollIntoView({ behavior: "smooth" });
  }
}

const buttons = document.querySelectorAll(".products-item .button");
for (let i = 0; i < buttons.length; i++) {
  buttons[i].onclick = function() {
    document.getElementById("order").scrollIntoView({ behavior: "smooth" });
  }
}



const prices = document.getElementsByClassName("products-item-price");
document.getElementById("change-currency").onclick = function(e) {
  const currentCurrency = e.target.innerText;

  let newCurrency = "$";
  let coefficient = 1;

  if (currentCurrency === "$") {
    newCurrency = "₽";
    coefficient = 90;
  } else if (currentCurrency === "₽") { 
    newCurrency = "BYN";
    coefficient = 3;    
  } else if (currentCurrency === 'BYN') {
    newCurrency = '€';
    coefficient = 0.9;
  } else if (currentCurrency === '€') {
    newCurrency = '¥';
    coefficient = 6.9;
  }
  e.target.innerText = newCurrency;

  for (let i = 0; i < prices.length; i++) {
    prices[i].innerText = +(prices[i].getAttribute("data-base-price") * coefficient).toFixed(1) + " " + newCurrency;
    
  }

}



const product = document.getElementById("product");
const name = document.getElementById("youname");
const phone = document.getElementById("phone");
document.getElementById("order-action").onclick = function() {
  let hasError = false;

  [product, youname, phone].forEach(item => {
    if (!item.value) {
        item.style.borderColor = "red";
        hasError = true;
    } else {
      item.style.borderColor = "";
    }
  });

  if (!hasError) {
    [product, youname, phone].forEach(item => {
      item.value = "";
    });
    alert("Спасибо за заказ! Мы с Вами свяжемся!");    
  }


}

// Анимация при скролле (Intersection Observer)
document.addEventListener('DOMContentLoaded', function() {
  // Анимация заголовков
  const titles = document.querySelectorAll('.common-title');
  const titleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  titles.forEach(title => titleObserver.observe(title));

  // Анимация карточек товаров
  const productsItems = document.querySelectorAll('.products-item');
  const productsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 100);
      }
    });
  }, { threshold: 0.1 });

  productsItems.forEach(item => productsObserver.observe(item));

  // Анимация секции "О нас"
  const loveItems = document.querySelectorAll('.love-item-white, .love-item-image');
  const loveObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.2 });

  loveItems.forEach(item => loveObserver.observe(item));

  // Анимация формы заказа
  const orderBlock = document.querySelector('.order-block');
  const orderObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.2 });

  if (orderBlock) {
    orderObserver.observe(orderBlock);
  }
});