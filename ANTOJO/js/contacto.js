const form = document.getElementById('contactForm');
const erroresDiv = document.getElementById('errores');
const resultadoDiv = document.getElementById('resultado');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  erroresDiv.innerHTML = '';
  resultadoDiv.innerHTML = '';

  const nombre = document.getElementById('nombre').value;
  const email = document.getElementById('email').value;
  const telefono = document.getElementById('telefono').value;

  let errores = [];
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const telRegex = /^[0-9]{8,15}$/;

  if (nombre.length < 3) errores.push('El nombre debe tener al menos 3 caracteres');
  if (!emailRegex.test(email)) errores.push('Email inválido');
  if (!telRegex.test(telefono)) errores.push('Teléfono inválido');

  if (errores.length > 0) {
    errores.forEach(err => {
      const p = document.createElement('p');
      p.textContent = err;
      erroresDiv.appendChild(p);
    });
  } else {
    const p = document.createElement('p');
    p.textContent = `Gracias ${nombre}, te contactaremos pronto.`;
    resultadoDiv.appendChild(p);
    form.reset();
  }
});