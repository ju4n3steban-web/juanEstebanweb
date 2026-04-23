document.addEventListener("DOMContentLoaded", () => {
    let Totalcarrito = [];
    const totalProductos = document.querySelector(".total");
  const carrito = document.getElementById("carrito");  
  const buttons = document.querySelectorAll(".btn");
  const contenedorCarrito = document.querySelector(".table-responsive tbody");
  console.log(contenedorCarrito);
  
   buttons.forEach(button => {
    button.addEventListener("click", (e) => {
        e.preventDefault();
        button.textContent = "Agregado";
        const data = e.target.parentNode.parentNode;
        //parentNode sirve para acceder al elemento anterior o padre 
        leerDatos(data);
        console.log(data);
        setTimeout(() => {
            button.textContent = "Comprar";
        }, 1000);
        
    });
   })
   
   function leerDatos(producto){
    //un objeto es una estructura de clave y valor , ejemplo nombre="juan"
    const InfoProducto = {
        img : producto.querySelector('img').src,
        titulo : producto.querySelector('h5').textContent,
        precio: parseInt(producto.querySelector('p').textContent.replace('$10 USD', '10').replace('$30 USD', '30').replace('$50 USD', '50').replace('$65 USD', '65')),
        cantidad : 1,
        id : producto.querySelector('a').getAttribute('data-id'),

    }
    console.log(InfoProducto);
    Totalcarrito.push(InfoProducto);
    agregarCarrito(InfoProducto);
    
   }

   //Agregar elementos al carrito
   function agregarCarrito(producto){
    contenedorCarrito.innerHTML = "";
    Totalcarrito.forEach(producto => {
        const total = Totalcarrito.reduce((total, producto) => total + producto.precio * producto.cantidad, 0);
        console.log(producto);
        const row = document.createElement('tr');   
        row.innerHTML = `
        <td>
        <img src="${producto.img}" width=50>       
        </td>
        <td>${producto.titulo}</td>
        <td>USD$${total}</td>
        <td>${producto.cantidad }</td>
        <td>
         <a href="#" class="btn btn-danger btn-sm borrar" data-id="${producto.id}">X</a>
        </td>
    `;
    contenedorCarrito.appendChild(row);
    totalProductos += total;
    console.log(Totalcarrito);
    totalProductos.textContent = `Total: USD$${totalProductos}`;
});
   }
   
    carrito.addEventListener("mouseover", () => {
     console.log("Pasando por el carrito");
    });


});