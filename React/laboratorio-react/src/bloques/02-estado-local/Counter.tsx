import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount((prevCount) => prevCount + 1)}>
        Increment
      </button>
      <button
        onClick={() =>
          setCount((prevCount) => (prevCount > 0 ? prevCount - 1 : prevCount))
        }
      >
        Decrement
      </button>
      <button onClick={() => setCount(0)}>Reset</button>
    </>
  );
}

export default Counter;

/*
EXPLICACIÓN

Este ejercicio introduce el manejo de estado local en React
utilizando el hook useState.

1. Importamos useState desde React.

2. Creamos un estado llamado count con valor inicial 0:

   const [count, setCount] = useState(0);

   count contiene el valor actual del contador y setCount es
   la función que permite modificarlo.

3. Cuando se ejecuta setCount, React actualiza el estado y
   vuelve a renderizar el componente con el nuevo valor.

4. El botón Increment aumenta el contador en una unidad.

5. El botón Decrement comprueba primero si count es mayor que 0.
   Si lo es, resta una unidad. Si ya vale 0, mantiene el valor
   actual para impedir números negativos.

6. El botón Reset establece directamente el estado a 0.

7. Los eventos onClick reciben funciones que se ejecutan
   únicamente cuando el usuario pulsa el botón.

TIME COMPLEXITY: O(1)

Cada interacción realiza una cantidad constante de operaciones:
una comparación o una operación aritmética y una actualización
del estado.

SPACE COMPLEXITY: O(1)

El componente mantiene un único valor numérico en el estado,
por lo que la memoria utilizada no depende de ningún tamaño
variable de entrada.
*/
