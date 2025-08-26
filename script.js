// Datos iniciales de ejemplo  de  el lugar de la factura 
const facturaData = {
    cliente: {
        nombre: "Diego",
        apellido: "Gómez",
        telefono: "11-2345-6789",
        calle: "Av. Siempre Viva",
        altura: "742",
        entre: "Calle Falsa y Otra Calle"
    },
    productos: [
        { descripcion: "Mesa de comedor", cantidad: 1, precio: 25000 },
        { descripcion: "Sillas", cantidad: 6, precio: 4500 },
        { descripcion: "Sillón", cantidad: 2, precio: 12000 }
    ],
    pago: "Contado"
};

// Inicializar la factura con los datos
function inicializarFactura() {
    // Llenar datos del cliente
    document.getElementById('cliente-nombre').textContent = facturaData.cliente.nombre;
    document.getElementById('cliente-apellido').textContent = facturaData.cliente.apellido;
    document.getElementById('cliente-telefono').textContent = facturaData.cliente.telefono;
    document.getElementById('cliente-calle').textContent = facturaData.cliente.calle;
    document.getElementById('cliente-altura').textContent = facturaData.cliente.altura;
    document.getElementById('cliente-entre').textContent = facturaData.cliente.entre;
    
    // Llenar productos
    actualizarDetalleProductos();
    
    // Llenar información de pago
    document.getElementById('info-pago').textContent = facturaData.pago;
    
    // Calcular totales
    calcularTotales();
}

// Actualizar la tabla de productos
function actualizarDetalleProductos() {
    const detalleBody = document.getElementById('detalle-body');
    detalleBody.innerHTML = '';
    
    facturaData.productos.forEach(producto => {
        const total = producto.cantidad * producto.precio;
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${producto.descripcion}</td>
            <td>${producto.cantidad}</td>
            <td>$${producto.precio.toFixed(2)}</td>
            <td>$${total.toFixed(2)}</td>
        `;
        detalleBody.appendChild(row);
    });
}

// Calcular subtotal, IVA y total
function calcularTotales() {
    let subtotal = 0;
    
    facturaData.productos.forEach(producto => {
        subtotal += producto.cantidad * producto.precio;
    });
    
    const iva = subtotal * 0.21;
    const total = subtotal + iva;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('iva').textContent = `$${iva.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

// Funciones para el modal
function abrirModal() {
    document.getElementById('modalFactura').style.display = 'flex';
    
    // Llenar el formulario con los datos actuales
    document.getElementById('inputNombre').value = facturaData.cliente.nombre;
    document.getElementById('inputApellido').value = facturaData.cliente.apellido;
    document.getElementById('inputTelefono').value = facturaData.cliente.telefono;
    document.getElementById('inputCalle').value = facturaData.cliente.calle;
    document.getElementById('inputAltura').value = facturaData.cliente.altura;
    document.getElementById('inputEntre').value = facturaData.cliente.entre;
    document.getElementById('selectPago').value = facturaData.pago;
    
    // Limpiar productos existentes en el formulario
    document.getElementById('productos-container').innerHTML = '';
    
    // Agregar productos al formulario
    facturaData.productos.forEach((producto, index) => {
        agregarProducto();
        const productos = document.querySelectorAll('.producto');
        const lastProduct = productos[productos.length - 1];
        lastProduct.querySelector('.producto-descripcion').value = producto.descripcion;
        lastProduct.querySelector('.producto-cantidad').value = producto.cantidad;
        lastProduct.querySelector('.producto-precio').value = producto.precio;
    });
    
    // Si no hay productos, agregar uno vacío
    if (facturaData.productos.length === 0) {
        agregarProducto();
    }
}

function cerrarModal() {
    document.getElementById('modalFactura').style.display = 'none';
}

function agregarProducto() {
    const productosContainer = document.getElementById('productos-container');
    const nuevoProducto = document.createElement('div');
    nuevoProducto.className = 'form-columns producto';
    nuevoProducto.innerHTML = `
        <div class="form-group">
            <label>Descripción</label>
            <input type="text" class="producto-descripcion">
        </div>
        <div class="form-group">
            <label>Cantidad</label>
            <input type="number" class="producto-cantidad" min="1" value="1">
        </div>
        <div class="form-group">
            <label>Precio Unitario</label>
            <input type="number" class="producto-precio" min="0" step="0.01" value="0">
        </div>
        <div class="form-group" style="display: flex; align-items: flex-end;">
            <button style="background: #dc3545; color: white; padding: 10px; border: none; border-radius: 8px; cursor: pointer;" onclick="eliminarProducto(this)">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `;
    productosContainer.appendChild(nuevoProducto);
}

function eliminarProducto(boton) {
    if (document.querySelectorAll('.producto').length > 1) {
        boton.closest('.producto').remove();
    } else {
        alert('Debe haber al menos un producto en la factura.');
    }
}

function guardarFactura() {
    // Guardar datos del cliente
    facturaData.cliente = {
        nombre: document.getElementById('inputNombre').value,
        apellido: document.getElementById('inputApellido').value,
        telefono: document.getElementById('inputTelefono').value,
        calle: document.getElementById('inputCalle').value,
        altura: document.getElementById('inputAltura').value,
        entre: document.getElementById('inputEntre').value
    };
    
    // Guardar productos
    facturaData.productos = [];
    document.querySelectorAll('.producto').forEach(productoEl => {
                const descripcion = productoEl.querySelector('.producto-descripcion').value;
                const cantidadInput = productoEl.querySelector('.producto-cantidad');
                const cantidad = parseFloat(cantidadInput.value) || 0;
                cantidadInput.value = cantidad;
                const precio = parseFloat(productoEl.querySelector('.producto-precio').value);
                
                if (descripcion && cantidad > 0 && precio >= 0) {
                    facturaData.productos.push({
                        descripcion,
                        cantidad,
                        precio
                    });
                }
            });
    
    // Guardar forma de pago
    facturaData.pago = document.getElementById('selectPago').value;
    
    // Actualizar la factura
    inicializarFactura();
    
    // Cerrar el modal
    cerrarModal();
}

// Configurar fecha de impresión
function configurarFechaImpresion() {
    const ahora = new Date();
    const opciones = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    document.getElementById('fecha-impresion').textContent = ahora.toLocaleDateString('es-ES', opciones);
}

// Inicializar la factura cuando se carga la página
function generarNumeroFactura() {
    const prefijo = 'F-';
    const timestamp = new Date().getTime().toString().slice(-4);
    const randomNum = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    document.getElementById('numero-factura').textContent = prefijo + timestamp + randomNum;
    
    const fechaActual = new Date();
    document.getElementById('fecha-actual').textContent = fechaActual.toLocaleDateString('es-AR');
    // Después de asignar el número de factura dinámico en #numero-factura, replicarlo en el encabezado de impresión si existe
    (function syncNumeroFacturaImpresion(){
      try {
        const numeroPantalla = document.getElementById('numero-factura')?.textContent?.trim();
        const nodoPrint = document.querySelector('.print-header .factura-numero');
        if (numeroPantalla && nodoPrint) {
          nodoPrint.textContent = `N° ${numeroPantalla}`;
        }
      } catch(_){}
    })();
}

function abrirModalEdicion() {
    // Lógica para abrir el modal de edición
    console.log('Modal de edición activado');
}

window.onload = function() {
    inicializarFactura();
    configurarFechaImpresion();
    generarNumeroFactura();
};