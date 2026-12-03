alert("Prestamo de herramientas");

const  userCorrect = 'Carlos';
const passCorrect = 1048765432; 
const tries = 1;

const inventary =[
    {name: 'Serrucho', price: 46, stock: 3},
    {name: 'Martillo', price: 30, stock: 3},
    {name: 'Destornillador', price: 20, stock: 3}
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
        return true;
    } else {
        alert('Contraseña incorrecta, por favor intente de nuevo. Max 3 intentos ' + (i+1) + "/3");
    }
}
alert('Lo sentimos, ha superado el número de intentos permitidos, por favor intente más tarde');
}
const findTool = (action) => {
  const toolName = prompt(`Por favor ingresa el nombre de la herramienta a ${action}:`);
  return inventary.find(
    (product) => product.name.toLowerCase() === toolName?.trim().toLowerCase()
  );
};
const validarAccesoTaller = (acceso) => {
  if (acceso) {
    mainProcess(); ß
  }
};
const mainProcess = () => {
   let menu;
    do{  
        menu = Number(prompt(`Por favor, escoge una de las siguientes opciones de acuerdo a lo que necesites realizar: 
        \n 1. Ver inventario \n 2. Prestar herramienta \n 3. Devolver herramienta \n 4. Salir`));
    switch(menu){
        case 1:
            let message = 'Inventario: \n';
            inventary.forEach((product) => {
                message += `${product.name} - $${product.price} (Stock: ${product.stock})\n`;
            });
            alert(message);
            break;
        case 2: {
            const toolToBorrow = findTool('prestar');
            if (!toolToBorrow){
                alert("Esa herramienta no existe en el inventario")
            } else if (toolToBorrow.stock>0){
                toolToBorrow.stock--;
                alert(`Prestamo exitoso de ${toolToBorrow.name} Stock restante: ${toolToBorrow.stock}`);
            } else {
                alert(`Lo sentimos, no hay unidades disponibles de ${toolToBorrow.name}`);
            }
            break}
        case 3:
            const toolToReturn = findTool('devolver');
             if (!toolToReturn){
                alert("Esa herramienta no existe en el inventario")
            } else if (toolToReturn.stock<3){
                toolToReturn.stock++;
                alert(`Devolucion exitosa de ${toolToReturn.name} Stock restante: ${toolToReturn.stock}`);
            } else {
                alert("Las devoluciones no pueden sobrepasar el inventario inicial")
            }
            break
            case 4:
                alert('Sesion terminada, vuelva pronto')
                break
        default:
            alert("Opcion no valida. Elige una opcion del 1 al 4. ")
    }
} while (menu!==4);
}

validarAccesoTaller(login(userCorrect, passCorrect));