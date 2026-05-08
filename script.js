// Ejercicio 5
if (document.getElementById("res5")) {
    let base = 10, altura = 5;
    document.getElementById("res5").innerText = base * altura;
    
}

// Ejercicio 6
if (document.getElementById("res6")) {
    let c = 25;
    let f = (c * 9/5) + 32;
    document.getElementById("res6").innerText = f + " °F";
}

// Ejercicio 7
if (document.getElementById("res7")) {
    let precio = 100, desc = 0.20;
    let final = precio - (precio * desc);
    document.getElementById("res7").innerText = "S/ " + final;
}

// Ejercicio 8
if (document.getElementById("res8")) {
    let tabla = "";
    for(let i=1; i<=10; i++) {
        tabla += `7 x ${i} = ${7*i}<br>`;
    }
    document.getElementById("res8").innerHTML = tabla;
}

// Ejercicio 9
if (document.getElementById("res9")) {
    let lista = [4, 7, 10, 13, 16, 21];
    let pares = lista.filter(n => n % 2 === 0).length;
    document.getElementById("res9").innerText = pares;
}

// Ejercicio 10
if (document.getElementById("res10")) {
    let prom = 15;
    let nivel = prom >= 18 ? "Excelente" : prom >= 15 ? "Bueno" : prom >= 11 ? "Regular" : "Bajo";
    document.getElementById("res10").innerText = nivel;
    if (document.getElementById("promedio")) {
        document.getElementById("promedio").innerText = prom;
    }
}