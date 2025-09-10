function calcularEdad() {
    const fechaActual = new Date();
    const fechaNacimiento = new Date(document.getElementById('fecha').value);
    const edad = fechaActual.getFullYear() - fechaNacimiento.getFullYear();
    alert(`${document.getElementById('nombre').value} tiene ${edad} años`);
}

function chequearFruta() {
    let frutaUser = document.getElementById('fruta').value;
    frutaUser = frutaUser.toLowerCase();
    const frutas = ["manzana", "banana", "pera", "naranja", "uva", "kiwi", "mango", "sandía", "frutilla", "ciruela"];
    if (frutas.includes(frutaUser)) {
        alert(`Tenemos la fruta ${frutaUser}!`);
    }
    else {
        alert(`No tenemos la fruta ${frutaUser} , peldon!`);
    }
}

function compararDatos(){
    if (10 == '10') {
        console.log('Es igual');
    }
    else {
        console.log('No es igual');
    }
    if (10 === '10') {
        console.log('Es igual');
    }
    else {
        console.log('No es igual');
    }
    console.log(typeof 10.6);
    if (true == 1) {
        console.log('Es igual');
    }
    else {
        console.log('No es igual');
    }
    console.log("Conclusion:Una conclusión importante del punto anterior es que al usar el operador ==, JavaScript puede realizar conversiones automáticas de tipo de dato, lo que puede llevar a resultados inesperados si no se tiene cuidado.");

}

function yoObjeto(){
    const ciudad = {
        nombre: document.getElementById('nombreCiudad').value,
        fechaFundacion: document.getElementById('fechaFundacion').value,
        poblacion: document.getElementById('poblacion').value,
        extensión: document.getElementById('extension').value
    }
    console.log(ciudad)
}
function dobleElementos() { //esto esta mal, deberia ser con map!! y no funcinona lol
    const numEntero = document.getElementById('numDuplicar').value;
    let numerosDuplicados; 
    for (const num of numEntero) {
        const numNuevo = num*2;
        numerosDuplicados.push(numNuevo);
    }
    console.log(numerosDuplicados);
}

function triangulo() { // no entiendo como pasar solo la respuesta a html sin q se arme toda una pagina YA ENTENDI dsp lo cambio
    const repite = "*";
    for (let i=0; i<5; i++) {
        document.write(`${repite.repeat(i+1)}<br>`);
    }
}

function nombreA() {
    const texto = document.getElementById("nombreLista").value.toLowerCase();
    const nombres = texto.split(",").map(n => n.trim());
    const filtrados = nombres.filter(n => n.startsWith("a"))
    const salida = document.getElementById("ejercicio7");
    if (filtrados.length > 0) {
        salida.innerHTML = "<b>Nombres que empiezan con A:</b><br>" + filtrados.join("<br>");
    } else {
        salida.innerHTML = "Ningún nombre empieza con A.";
    }
}

function reemplazarPalabra() {
    let texto = document.getElementById('texto').value;
    const palabraVieja = document.getElementById('palabraVieja').value;
    const palabraNueva = document.getElementById('palabraNueva').value;
    const salida = document.getElementById("ejercicio8");
    salida.innerHTML = texto.replace(palabraVieja, palabraNueva);
}

function cortarTexto() {
    let palabra = document.getElementById("palabra");
    const num = document.getElementById("num");
    palabra = palabra.split().map(num => num.trim());
    const salida = document.getElementById("ejercicio9");
    salida.innerHTML = palabra.split().map(num => num.trim());
}
