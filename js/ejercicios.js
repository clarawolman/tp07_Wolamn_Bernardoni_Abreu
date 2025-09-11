// EJERCICIO 1
function calcularEdad() {
    const nombre = document.getElementById('nombre').value;
    const salida = document.getElementById("ejercicio1");
    const fechaNacimiento = new Date(document.getElementById('fecha').value);
    const hoy = new Date();
    let edad = hoy.getFullYear() - fechaNacimiento.getFullYear();
    const m = hoy.getMonth() - fechaNacimiento.getMonth();
    if (m < 0 || (m === 0 && hoy.getDate() < fechaNacimiento.getDate())) {
        edad--;
    }
    const mensaje = `Hola ${nombre}, tienes ${edad} años!`;
    salida.innerHTML = mensaje;
    console.log(mensaje);
}

// EJERCICIO 2
function chequearFruta() {
    let frutaUser = document.getElementById('fruta').value;
    frutaUser = frutaUser.toLowerCase();
    const frutas = ["manzana", "banana", "pera", "naranja", "uva", "kiwi", "mango", "sandía", "frutilla", "ciruela"];
    const salida = document.getElementById("ejercicio2");
    if (frutas.includes(frutaUser)) {
        salida.innerHTML = `Tenemos la fruta ${frutaUser}!`;
    }
    else {
        salida.innerHTML = `No tenemos la fruta ${frutaUser} , peldon!`;
    }
}

// EJERCICIO 3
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

// EJERCICIO 4
function yoObjeto(){
    const ciudad = {
        nombre: document.getElementById('nombreCiudad').value,
        fechaFundacion: document.getElementById('fechaFundacion').value,
        poblacion: document.getElementById('poblacion').value,
        extensión: document.getElementById('extension').value
    }
    console.log(ciudad)
}

// EJERCICIO 5
function dobleElementos() {
    const numEntero = document.getElementById('numDuplicar').value;
    const numeros = numEntero.split(",").map(n => n.trim());
    const numerosDuplicados = numeros.map(num => Number(num) * 2);
    const salida = document.getElementById("ejercicio5");
    salida.innerHTML = `Números duplicados: ${numerosDuplicados.join(", ")}`;
}

// EJERCICIO 6
function triangulo() {
    let resultado = "";
    const repite = "*";
    for (let i = 0; i < 5; i++) {
        resultado += `${repite.repeat(i + 1)}<br>`;
    }
    const salida = document.getElementById("ejercicio6");
    salida.innerHTML = resultado;
}

// EJERCICIO 7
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

// EJERCICIO 8
function reemplazarPalabra() {
    let texto = document.getElementById('texto').value;
    const palabraVieja = document.getElementById('palabraVieja').value;
    const palabraNueva = document.getElementById('palabraNueva').value;
    const salida = document.getElementById("ejercicio8");
    salida.innerHTML = texto.replace(palabraVieja, palabraNueva);
}

// EJERCICIO 9
function cortarTexto() { // falta este!!
    let palabra = document.getElementById("palabra");
    const num = document.getElementById("num");
    palabra = palabra.split().map(num => num.trim());
    const salida = document.getElementById("ejercicio9");
    salida.innerHTML = palabra.split().map(num => num.trim());
}

// EJERCICIO 10
function stringSeparador() {
    const lista = document.getElementById("lista").value.toLowerCase();
    const cadaString = lista.split(",").map(n => n.trim());
    const cadena = cadaString.join(" - ");
    const salida = document.getElementById("ejercicio10");
    salida.innerHTML = cadena;
}

// EJERCICIO 11
function calculadora() {
    const lista = document.getElementById("pedido").value;
    const objetoConPrecio = lista.split(",").map(n => n.trim());
    let total = 0;
    for (const item of objetoConPrecio) {
        const [nombre, precio] = item.split(":").map(n => n.trim());
        total += parseFloat(precio);
    }
    const salida = document.getElementById("ejercicio11");
    salida.innerHTML = `El total es: $${total.toFixed(2)}`;
}