interface UserStatusProps {
  name: string;
  isOnline: boolean;
  isAdmin: boolean;
}

function UserStatus({ name, isOnline, isAdmin }: UserStatusProps) {
  return (
    <div>
      <h1>{name}</h1>
      <p>{isOnline ? "Online" : "Offline"}</p>
      {isAdmin && <p>Administrator</p>}
    </div>
  );
}

export default UserStatus;

/*
EXPLICACIÓN

Este ejercicio practica el renderizado condicional en React
utilizando props tipadas con TypeScript.

1. Definimos UserStatusProps para establecer las propiedades
   que debe recibir el componente.

2. Desestructuramos las props directamente en los parámetros
   de la función y las tipamos con UserStatusProps.

3. Utilizamos un operador ternario para mostrar "Online"
   cuando isOnline es true y "Offline" cuando es false.

4. Utilizamos el operador && para renderizar "Administrator"
   únicamente cuando isAdmin es true.

5. React permite utilizar expresiones de JavaScript dentro
   del JSX mediante llaves {}.

TIME COMPLEXITY: O(1)

El componente realiza una cantidad fija de comprobaciones y
renderiza una cantidad fija de elementos independientemente
de los valores recibidos.

SPACE COMPLEXITY: O(1)

El componente utiliza una cantidad constante de memoria y no
crea estructuras cuyo tamaño dependa de la entrada.
*/
