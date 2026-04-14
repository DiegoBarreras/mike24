let fecha = new Date().toLocaleDateString('es-ES', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
}); 

document.getElementById('fecha').innerHTML = "Hoy es " + fecha;