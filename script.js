// Переключение страниц
function showPage(pageId) {
  const pages = document.querySelectorAll('.page');
  pages.forEach(page => page.style.display = 'none');
  document.getElementById(pageId).style.display = 'block';
}

// Кнопка Купить
function buy(productName) {
  alert(productName + " добавлен в корзину!");
}
function toggleImage() {
  const front = document.getElementById('front-img');
  const back = document.getElementById('back-img');
  
  if (back.style.opacity === '0' || back.style.opacity === '') {
    back.style.opacity = '1';
    front.style.opacity = '0';
  } else {
    back.style.opacity = '0';
    front.style.opacity = '1';
  }
}