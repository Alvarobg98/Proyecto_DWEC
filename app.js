// Datos de productos
    const productos = [
      { id: 1, nombre: "Teclado", precio: 30, categoria: "perifericos" },
      { id: 2, nombre: "Ratón", precio: 20, categoria: "perifericos" },
      { id: 3, nombre: "Monitor", precio: 200, categoria: "pantallas" },
      { id: 4, nombre: "Portátil", precio: 800, categoria: "ordenadores" }
    ];

    // Estado del carrito en memoria
    const carrito = [];

    const listaProductos = document.getElementById("listaProductos");
    const listaCarrito = document.getElementById("listaCarrito");
    const totalCarrito = document.getElementById("totalCarrito");
    const filtroCategoria = document.getElementById("filtroCategoria");

    // 1. Mostrar productos dinámicamente
    function renderProductos(filtro = "todas") {
      listaProductos.innerHTML = "";

      const productosFiltrados = productos.filter(p =>
        filtro === "todas" ? true : p.categoria === filtro
      );

      productosFiltrados.forEach(producto => {
        const div = document.createElement("div");
        div.classList.add("producto");

        const info = document.createElement("div");
        info.classList.add("producto-info");
        info.innerHTML = `
          <span><strong>${producto.nombre}</strong></span>
          <span>${producto.precio} €</span>
          <span>Categoría: ${producto.categoria}</span>
        `;

        const boton = document.createElement("button");
        boton.textContent = "Añadir al carrito";
        boton.addEventListener("click", () => agregarAlCarrito(producto.id));

        div.appendChild(info);
        div.appendChild(boton);
        listaProductos.appendChild(div);
      });
    }

    // 2. Añadir productos al carrito
    function agregarAlCarrito(idProducto) {
      const producto = productos.find(p => p.id === idProducto);
      if (producto) {
        carrito.push(producto);
        renderCarrito();
      }
    }

    // 3. Mostrar carrito y total
    function renderCarrito() {
      listaCarrito.innerHTML = "";
      let total = 0;

      carrito.forEach(item => {
        const div = document.createElement("div");
        div.classList.add("carrito-item");
        div.innerHTML = `
          <span>${item.nombre}</span>
          <span>${item.precio} €</span>
        `;
        listaCarrito.appendChild(div);
        total += item.precio;
      });

      totalCarrito.textContent = total;
    }

    // 4. Filtrado por categoría
    filtroCategoria.addEventListener("change", e => {
      renderProductos(e.target.value);
    });

    // 5 y 6. Formulario de compra + validación
    const formCompra = document.getElementById("formCompra");
    const mensajesErrores = document.getElementById("mensajesErrores");
    const mensajeExito = document.getElementById("mensajeExito");

    formCompra.addEventListener("submit", function (e) {
      // 10. Evitar envío automático
      e.preventDefault();
      mensajesErrores.innerHTML = "";
      mensajeExito.textContent = "";

      const nombre = document.getElementById("nombre").value.trim();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value;
      const password2 = document.getElementById("password2").value;

      const errores = [];

      // 7. Ningún campo vacío
      if (!nombre || !email || !password || !password2) {
        errores.push("Todos los campos son obligatorios.");
      }

      // 8. Email con formato válido (validación sencilla)
      const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (email && !regexEmail.test(email)) {
        errores.push("El email no tiene un formato válido.");
      }

      // 9. Contraseñas coinciden
      if (password && password2 && password !== password2) {
        errores.push("Las contraseñas no coinciden.");
      }

      if (errores.length > 0) {
        const ul = document.createElement("ul");
        errores.forEach(err => {
          const li = document.createElement("li");
          li.textContent = err;
          ul.appendChild(li);
        });
        mensajesErrores.appendChild(ul);
      } else {
        mensajeExito.textContent = "Formulario válido. (Simulación de compra realizada)";
        formCompra.reset();
      }
    });

    // Render inicial
    renderProductos();
    renderCarrito();