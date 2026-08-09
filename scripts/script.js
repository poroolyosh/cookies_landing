// Оптимизация: кэширование селекторов и использование делегирования событий
document.addEventListener('DOMContentLoaded', function() {
  // Кэширование часто используемых элементов
  const mainActionButton = document.getElementById('main-action-button');
  const productsSection = document.getElementById('products');
  const orderSection = document.getElementById('order');
  const changeCurrencyBtn = document.getElementById('change-currency');
  const orderActionBtn = document.getElementById('order-action');
  const productInput = document.getElementById('product');
  const nameInput = document.getElementById('youname');
  const phoneInput = document.getElementById('phone');
  const prices = document.getElementsByClassName('products-item-price');
  
  // Плавная прокрутка к секции продуктов
  if (mainActionButton) {
    mainActionButton.addEventListener('click', function() {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    });
  }
  
  // Делегирование событий для меню
  const menu = document.querySelector('.menu');
  if (menu) {
    menu.addEventListener('click', function(e) {
      const link = e.target.closest('a[data-link]');
      if (link) {
        e.preventDefault();
        const targetId = link.getAttribute('data-link');
        document.getElementById(targetId).scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
  
  // Делегирование событий для кнопок товаров
  const productsItems = document.querySelector('.products-items');
  if (productsItems) {
    productsItems.addEventListener('click', function(e) {
      const button = e.target.closest('.products-item .button');
      if (button) {
        orderSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
  
  // Смена валюты
  if (changeCurrencyBtn) {
    changeCurrencyBtn.addEventListener('click', function(e) {
      const currencyRates = {
        '$': { symbol: '₽', rate: 90 },
        '₽': { symbol: 'BYN', rate: 3 },
        'BYN': { symbol: '€', rate: 0.9 },
        '€': { symbol: '¥', rate: 6.9 },
        '¥': { symbol: '$', rate: 1 }
      };
      
      const currentCurrency = e.target.innerText.trim();
      const newCurrencyData = currencyRates[currentCurrency] || currencyRates['$'];
      const newCurrency = newCurrencyData.symbol;
      const coefficient = newCurrencyData.rate;
      
      e.target.innerText = newCurrency;
      
      // Оптимизация: обновление текста цен с использованием DocumentFragment
      for (let i = 0; i < prices.length; i++) {
        const basePrice = parseFloat(prices[i].getAttribute('data-base-price'));
        const newPrice = (basePrice * coefficient).toFixed(1);
        prices[i].textContent = newPrice + ' ' + newCurrency;
      }
    });
  }
  
  // Оформление заказа
  if (orderActionBtn) {
    orderActionBtn.addEventListener('click', function() {
      const inputs = [productInput, nameInput, phoneInput];
      let hasError = false;
      
      inputs.forEach(function(item) {
        if (!item.value.trim()) {
          item.style.borderColor = 'red';
          hasError = true;
        } else {
          item.style.borderColor = '';
        }
      });
      
      if (!hasError) {
        inputs.forEach(function(item) {
          item.value = '';
        });
        alert('Спасибо за заказ! Мы с Вами свяжемся!');
      }
    });
  }
});