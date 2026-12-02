// 1. Buscamos el contenedor de tu HTML donde se van a dibujar las comidas
const contenedor = document.getElementById('comidaContainer');
const input = document.getElementById('nuevaComidaInput');
const boton = document.getElementById('agregarComidaBtn');

boton.addEventListener('click', agregarComida)
function agregarComida() {
  const comida = input.value.trim();
  if (comida === ""){
    return;
  }
    const tarjeta = document.createElement('div');
    tarjeta.textContent = comida;
    contenedor.appendChild(tarjeta);
    input.value = ""
}
// 2. Traemos los datos de tu archivo JSON
fetch('./data/comidas.json')
  .then(response => response.json())
  .then(comidas => {
    
    // 3. Recorremos la lista de comidas una por una
    comidas.forEach(comida => {
         // Creamos una etiqueta <div> vacía en la memoria de la computadora
      const tarjeta = document.createElement('div');
      
      // Extraemos los textos de la comida y los unimos con un guion
      tarjeta.textContent = Object.values(comida).join(' - '); 
      
      // Metemos ese <div> adentro de tu <main id="comidaContainer"> para que se vea en pantalla
      contenedor.appendChild(tarjeta); 
   
    });

  });
