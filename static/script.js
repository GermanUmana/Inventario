// Cargar lista de repuestos al iniciar
window.onload = function () {
    cargarInventarios();
    editarInventarios();
};


// Función para cargar lista de repuestos
function cargarInventarios() {
    fetch('/inventarios')
        .then(response => response.json())
        .then(data => {
            const lista = document.getElementById('lista-inventarios');
            lista.innerHTML = ''; // Limpia lista anterior

            data.map(repuesto => {
                const fila = document.createElement('tr');
                
                const celdaCodigo = document.createElement('td');
                celdaCodigo.textContent =`   * ${repuesto.id} -----`;
                fila.appendChild(celdaCodigo);

                const celdaMarca = document.createElement('td');
                celdaMarca.textContent =`----- ${repuesto.marca}-----`;
                fila.appendChild(celdaMarca);

                const celdaModelo = document.createElement('td');
                celdaModelo.textContent =`----- ${repuesto.modelo}-----`;
                fila.appendChild(celdaModelo);

                const celdaNombre = document.createElement('td');
                celdaNombre.textContent =`----- ${repuesto.nombre}-----`;
                fila.appendChild(celdaNombre);

                const celdaCantidad = document.createElement('td');
                celdaCantidad.textContent =`----- ${repuesto.cantidad}`;
                fila.appendChild(celdaCantidad);
                
                lista.appendChild(fila);
            });
        })
        .catch(error => {
            console.error("Error al cargar los Repuestos:", error);
        });
}

function editarInventarios() {
    fetch('/inventarios')
        .then(response => response.json())
        .then(data => {
            const editar = document.getElementById('editar-inventarios');
            editar.innerHTML = ''; // Limpia lista anterior
            data.map(repuesto => {
                const fila1 = document.createElement('tr');
                
                const celdaCodigo = document.createElement('td');
                celdaCodigo.textContent =`   * ${repuesto.id} -----`;
                fila1.appendChild(celdaCodigo);

                const celdaMarca = document.createElement('td');
                celdaMarca.textContent =`----- ${repuesto.marca}-----`;
                fila1.appendChild(celdaMarca);

                const celdaModelo = document.createElement('td');
                celdaModelo.textContent =`----- ${repuesto.modelo}-----`;
                fila1.appendChild(celdaModelo);

                const celdaNombre = document.createElement('td');
                celdaNombre.textContent =`----- ${repuesto.nombre}-----`;
                fila1.appendChild(celdaNombre);

                const celdaCantidad = document.createElement('td');
                celdaCantidad.textContent =`----- ${repuesto.cantidad}--------:   `;
                fila1.appendChild(celdaCantidad);

                const btnEditar = document.createElement('button');
                
                btnEditar.style.width = '70px';
                btnEditar.style.height = '30px';
                btnEditar.style.background ='#be8e07ff';
                 btnEditar.style.gridArea = '15px';
                btnEditar.style.marginTop = '5px';
                btnEditar.style.marginLeft = '10px';
             
                btnEditar.style.alignContent = 'center';
                btnEditar.style.textAlign = 'center';
                btnEditar.textContent = 'Editar';
                
                
                btnEditar.onclick = () => editarRepuesto(repuesto);

                // Botón eliminar
                const btnEliminar = document.createElement('button');
                btnEliminar.textContent = 'Eliminar';
                btnEliminar.style.background ='#9b0202ff';
                btnEliminar.style.marginLeft = '10px';
                btnEliminar.style.width = '75px';
                btnEliminar.style.height = '30px';

                btnEliminar.onclick = () => eliminarRepuesto(repuesto.id);


                fila1.appendChild(btnEditar);
                fila1.appendChild(btnEliminar);
                editar.appendChild(fila1);
            });
        })
        .catch(error => {
            console.error("Error al cargar los Repuestos:", error);
        });
}


// Función para agregar repuesto
function agregarRepuesto(e) {
    e.preventDefault();
    const id = document.getElementById('id').value;
    const marca = document.getElementById('marca').value;
    const modelo = parseInt(document.getElementById('modelo').value)
    const nombre = document.getElementById('nombre').value;
    const cantidad = parseInt(document.getElementById('cantidad').value);
    

    fetch('/inventarios', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, marca, modelo, nombre, cantidad })
    })
    .then(r => {
        if (!r.ok) throw new Error('Error al crear el repuesto');
        return r.json();
    })
    .then(() => {
        alert('Repuesto agregado correctamente');
        document.getElementById('form-repuesto').reset();
        cargarInventarios();
    })
    .catch(err => {
        console.error(err);
        alert('Ocurrió un error al agregar el Repuesto.');
    });
}


// Evento por defecto del formulario → Agregar repuesto
document.getElementById('form-repuesto').onsubmit = agregarRepuesto;


function eliminarRepuesto(id) {
    if (!confirm(`¿Seguro que deseas eliminar el Repuesto con ID: ${id}?`)) return;
    fetch(`/inventarios/${id}`, { method: 'DELETE' })
        .then(response => {
            if (!response.ok) throw new Error("Error al eliminar el Repuesto.");
            alert("Repuesto eliminado correctamente");
            editarInventarios();
        })
        .catch(error => {
            console.error('Error al eliminar Repuesto:', error);
        });
}

// Función para preparar la edición de un repuesto
function editarRepuesto(repuesto) {
    document.getElementById('id').value = repuesto.id;
    document.getElementById('marca').value = repuesto.marca;
    document.getElementById('modelo').value = repuesto.modelo;
    document.getElementById('nombre').value = repuesto.nombre;
    document.getElementById('cantidad').value = repuesto.cantidad;
    const btn = document.querySelector('#form-repuesto button');
    btn.textContent = 'Actualizar Repuesto';
    // Cambiamos el submit para actualizar en lugar de agregar
    document.getElementById('form-repuesto').onsubmit = function(e) {
        e.preventDefault();
        actualizarRepuesto(repuesto.id);
    };
}

// Función para actualizar un repuesto
function actualizarRepuesto(id) {
    const nombre = document.getElementById('nombre').value;
    const marca = document.getElementById('marca').value;
    const modelo = parseInt(document.getElementById('modelo').value);
    const cantidad = parseInt(document.getElementById('cantidad').value);
    fetch(`/inventarios/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, marca, modelo, nombre, cantidad })
    })
    .then(r => {
        if (!r.ok) throw new Error('Error al actualizar Repuesto');
        alert('Repuesto actualizado correctamente');
        document.getElementById('form-repuesto').reset();
        document.querySelector('#form-repuesto button').textContent = 'Agregar Repuesto';
        document.getElementById('form-repuesto').onsubmit = agregarRepuesto;
        editarInventarios();
    })
    .catch(err => console.error(err));
}

