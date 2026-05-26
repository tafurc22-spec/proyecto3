let boton       = document.querySelector('button');
let color       = document.getElementById('color');
let mitadArriba = document.getElementById('mitad-arriba');
let mitadAbajo  = document.getElementById('mitad-abajo');

let colorAnterior = '#191789';

function generarColorHexAleatorio() {
  let digitos = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    let indiceAleatorio = Math.floor(Math.random() * 16);
    color += digitos[indiceAleatorio];
  }
  return color;
}


boton.addEventListener('click', function() {
  let colorNuevo = generarColorHexAleatorio();
  mitadArriba.style.backgroundColor = colorAnterior;
  mitadAbajo.style.backgroundColor = colorNuevo;
  color.textContent = colorNuevo;
  colorAnterior = colorNuevo;

});