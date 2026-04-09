document.addEventListener('DOMContentLoaded', () => {
    // Sincronizar datos de cliente en tiempo real
    const inputs = ['nombre-cliente', 'ruc-cliente', 'fecha-factura'];
    inputs.forEach(id => {
        document.getElementById(id).addEventListener('input', (e) => {
            const targetId = id === 'nombre-cliente' ? 'disp-nombre' : 
                             id === 'ruc-cliente' ? 'disp-ruc' : 'disp-fecha';
            document.getElementById(targetId).innerText = e.target.value;
        });
    });
});

function agregarFila() {
    const tbody = document.getElementById('cuerpo-tabla');
    const tr = document.createElement('tr');
    tr.className = 'fila-producto';

    tr.innerHTML = `
        <td><input type="text" class="desc" placeholder="Producto/Servicio" oninput="actualizarFactura()"></td>
        <td><input type="number" class="cant" value="1" min="1" oninput="calcularFila(this)"></td>
        <td><input type="number" class="prec" value="0" min="0" oninput="calcularFila(this)"></td>
        <td class="subtotal-fila">0.00</td>
        <td class="no-print"><button class="btn-del" onclick="eliminarFila(this)">Eliminar</button></td>
    `;
    tbody.appendChild(tr);
}

function eliminarFila(btn) {
    btn.parentElement.parentElement.remove();
    actualizarTotales();
}

function calcularFila(input) {
    const fila = input.parentElement.parentElement;
    const cantidad = parseFloat(fila.querySelector('.cant').value) || 0;
    const precio = parseFloat(fila.querySelector('.prec').value) || 0;
    
    const subtotal = cantidad * precio;
    fila.querySelector('.subtotal-fila').innerText = subtotal.toFixed(2);
    
    actualizarTotales();
}

function actualizarTotales() {
    let subtotalGeneral = 0;
    const subtotales = document.querySelectorAll('.subtotal-fila');
    
    subtotales.forEach(span => {
        subtotalGeneral += parseFloat(span.innerText);
    });

    const iva = subtotalGeneral * 0.10;
    const totalFinal = subtotalGeneral + iva;

    // Actualizar labels de la factura
    document.getElementById('total-sub').innerText = subtotalGeneral.toFixed(2);
    document.getElementById('total-iva').innerText = iva.toFixed(2);
    document.getElementById('total-final').innerText = totalFinal.toFixed(2);

    actualizarFactura(); // Refleja los productos en la sección de impresión
}

function actualizarFactura() {
    const cuerpoFactura = document.getElementById('cuerpo-factura-final');
    cuerpoFactura.innerHTML = ''; // Limpiar
    
    const filas = document.querySelectorAll('.fila-producto');
    filas.forEach(fila => {
        const desc = fila.querySelector('.desc').value;
        const cant = fila.querySelector('.cant').value;
        const prec = fila.querySelector('.prec').value;
        const sub = fila.querySelector('.subtotal-fila').innerText;

        if(desc.trim() !== "") {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${desc}</td>
                <td class="text-right">${cant}</td>
                <td class="text-right">${prec}</td>
                <td class="text-right">${sub}</td>
            `;
            cuerpoFactura.appendChild(tr);
        }
    });
}