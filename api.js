let API_KEY = 'live_f9ya81RUk7oiKGqpetgmCRYleLH4bN0QZGtKHD4b6hKu2KfDConvTbcdM3bKC4Vd';
let BASE = 'https://api.thedogapi.com/v1';
let fotos = document.querySelector('#fotos')
let titulo = document.querySelector('#titulo')
let animales = document.querySelector('#animales')
let listaDeAnimales = document.querySelector('#listaDeAnimales')
console.log('hola')
animales.addEventListener('click', function() {
fetch(BASE + '/breeds', { headers: { 'x-api-key': API_KEY } })
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json();
    })
    .then(info => {
        let raza = info[0];
        console.log('Raza obtenida:', raza);
    if (raza && raza.reference_image_id) {
            fotos.src = 'https://cdn2.thedogapi.com/images/' + raza.reference_image_id + '.jpg';
        } else {
            fotos.src = '';
        }
        listaDeAnimales = (nuevoItem);
        document.querySelector('#conteiner').appendChild(nuevoItem);
        })
});