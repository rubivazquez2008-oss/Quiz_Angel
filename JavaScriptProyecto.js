// Suma un punto si la respuesta es correcta
function sumarPunto(esCorrecta) {
    if (esCorrecta) {
        let puntos = parseInt(localStorage.getItem('puntos') || '0');
        puntos++;
        localStorage.setItem('puntos', puntos);
    }
}

// Limpia el contador (úsalo en la Pregunta 1)
function limpiarPuntos() {
    localStorage.setItem('puntos', '0');
}

// Muestra el total en la página de resultados
function mostrarResultado() {
    const total = localStorage.getItem('puntos') || '0';
    document.getElementById('contador-final').innerText = total;
}