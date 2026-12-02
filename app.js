alert("Prestamo de herramientas");

const  userCorrect = 'Carlos';
const passCorrect = 1234; 
const tries = 1;

const inventary =[
    {name: 'Serrucho', price: 46, condition: 'good'},
    {name: 'Martillo', price: 30, condition: 'good'},
    {name: 'Destornillador', price: 20, condition: 'good'}
]

//Login
const login = (userCorrect, passCorrect) =>
{
alert("Bienvenido, a continunación ingrese su nombre de usuario y contraseña para acceder al sistema");

for (let i = 0; i<3; i++){
let userName = prompt("Ingrese su nombre de usuario");
let userPassword = Number(prompt("Ingrese su contraseña, SOLO NUMEROS"));
    if (userName === userCorrect && userPassword === passCorrect && tries<=3){
        alert('Bienvenido ' + userCorrect + ' , ingresando...');
        mainProcess();
        return;
    } else {
        alert('Contraseña incorrecta, por favor intente de nuevo. Max 3 intentos ' + (i+1) + "/3");
    }
}
alert('Lo sentimos, ha superado el número de intentos permitidos, por favor intente más tarde');
}

const mainProcess = () => {
    const menu = prompt(`Por favor, escoge una de las siguientes opciones de acuerdo a lo que necesites realizar: 
        \n 1. Ver inventario \n2. Prestar herramienta \n 3. Devolver herramienta \n 4. Salir`)
    switch(menu){
        case 1:

    }
}
login(userCorrect, passCorrect);