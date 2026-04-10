document.addEventListener('DOMContentLoaded', function() {
    // Cambiar la imagen cada 5 segundos (opcional)
    const imagenes = [
        "https://via.placeholder.com/300x200/3498db/ffffff?text=Tecnolog%C3%ADa",
        "https://via.placeholder.com/300x200/2ecc71/ffffff?text=Informaci%C3%B3n",
        "https://via.placeholder.com/300x200/e74c3c/ffffff?text=Programaci%C3%B3n"
    ];
    
    let indiceImagen = 0;
    const imagenElemento = document.getElementById('imagen-tecnologia');
    
    setInterval(() => {
        indiceImagen = (indiceImagen + 1) % imagenes.length;
        imagenElemento.src = imagenes[indiceImagen];
    }, 5000);
    
    // Efecto adicional para la marquesina
    const marquesina = document.getElementById('marquesina');
    marquesina.addEventListener('mouseenter', () => {
        marquesina.style.backgroundColor = '#2980b9';
    });
    
    marquesina.addEventListener('mouseleave', () => {
        marquesina.style.backgroundColor = '#3498db';
    });
});