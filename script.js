let carros=[
{
        color: "morado",
        tipo: "minivan",
        registroDia: ("2017-01-03"),
        capacidad: 7
    },
{
        color: "rojo",
        tipo: "camioneta",
        registroDia: ("2018-03-03"),
        capacidad: 5
    }
];

function obtenerDatos(){
    return{
        color:document.getElementById("color").value,
        tipo:document.getElementById("tipo").value,
        registroDia: document.getElementById("fecha").value,
        capacidad:document.getElementById("capacidad").value
    };
}

function mostrar(lista){
    let resultado=document.getElementById("resultado");
    resultado.innerHTML="";

    lista.forEach(carro=>{
        resultado.innerHTML +=`
            <p>Color: ${carro.color}</p>
            <p>Tipo: ${carro.tipo}</p>
            <p>Fecha: ${carro.registroDia}</p>
            <p>Capacidad: ${carro.capacidad}</p>
            <hr>
        `;
    });
}


document.getElementById("a").addEventListener("click", ()=>{
    let nuevo=obtenerDatos();
    carros.unshift(nuevo);
    mostrar(carros);
});


document.getElementById("b").addEventListener("click", ()=>{
let nuevo=obtenerDatos();
    carros.push(nuevo);
    mostrar(carros);
});


document.getElementById("c").addEventListener("click", ()=>{
    let rojo=carros.find(carro=>carro.color==="rojo");
    if(rojo){
        mostrar([rojo]);
    }
});


document.getElementById("d").addEventListener("click", ()=>{
    let rojos=carros.filter(carro=>carro.color==="rojo");
    mostrar(rojos);
});


document.getElementById("e").addEventListener("click", ()=>{
    mostrar(carros);
});

mostrar(carros);