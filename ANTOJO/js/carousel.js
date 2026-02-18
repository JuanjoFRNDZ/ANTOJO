// Array de imágenes del carrusel
const images = [
  'img/producto1.jpg',
  'img/producto2.jpg',
  'img/producto3.jpg'
];

let index = 0;
const img = document.getElementById('carousel-img');

document.getElementById('next').addEventListener('click', () => {
  index = (index + 1) % images.length;
  img.src = images[index];
});

document.getElementById('prev').addEventListener('click', () => {
  index = (index - 1 + images.length) % images.length;
  img.src = images[index];
});