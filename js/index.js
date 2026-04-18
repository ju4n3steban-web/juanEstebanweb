document.addEventListener("DOMContentLoaded", () => {
    let Totalcarrito = [];
  const carrito = document.getElementById("carrito");  
  const buttons = document.querySelectorAll(".btn");
  const contenedorCarrito = document.querySelector(".table-responsive tbody");
  console.log(contenedorCarrito);
  
   buttons.forEach(button => {
    button.addEventListener("click", (e) => {
        const data = e.target.parentNode.parentNode;
        //parentNode sirve para acceder al elemento anterior o padre 
        leerDatos(data);
    });
   })
   
   function leerDatos(producto){
    //un objeto es una estructura de clave y valor , ejemplo nombre="juan"
    const InfoProducto = {
        img : producto.querySelector('img').src,
        titulo : producto.querySelector('h5').textContent,
        id : producto.querySelector('a').getAttribute('data-id'),
        precio: parseInt(producto.querySelector('p').textContent.replace('Precio: USD$', ''))

    }
    console.log(InfoProducto);
    Totalcarrito.push(InfoProducto);
    agregarCarrito(InfoProducto);
    
   }

   //Agregar elementos al carrito
   function agregarCarrito(producto){
    Totalcarrito.forEach(producto => {
        console.log(producto);
        const row = document.createElement('tr');   
        row.innerHTML = `
        <td>
        <img src="${producto.img}" width=50>       
        </td>
        <td>${producto.titulo}</td>
        <td>${producto.precio}</td>
        <td>
         <a href="#" class="btn btn-danger btn-sm borrar" data-id="${producto.id}">X</a>
        </td>
    `;
    contenedorCarrito.appendChild(row);
    console.log(Totalcarrito);
    
    });
   }
   
    carrito.addEventListener("mouseover", () => {
     console.log("Pasando por el carrito");
    });


});