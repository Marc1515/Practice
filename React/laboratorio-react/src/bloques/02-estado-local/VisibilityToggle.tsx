import { useState } from "react";

function VisibilityToggle() {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div>
      <button onClick={() => setIsVisible((prev) => !prev)}>
        {isVisible ? "Hide details" : "Show details"}
      </button>
      {isVisible && <p>This information is now visible.</p>}
    </div>
  );
}

export default VisibilityToggle;

/*
EXPLICACIÓN

Este ejercicio practica el manejo de estado booleano y
el renderizado condicional en React.

1. Creamos un estado isVisible con useState(false).

2. Utilizamos la forma funcional de setState:

   setIsVisible((prev) => !prev);

   prev representa el valor anterior del estado.
   El operador ! invierte el booleano:
   true -> false
   false -> true

3. Utilizamos un operador ternario para cambiar el texto
   del botón dependiendo del valor de isVisible.

4. Utilizamos el operador && para mostrar el contenido
   adicional únicamente cuando isVisible es true.

5. Cada cambio de estado provoca que React vuelva a
   renderizar el componente con el nuevo valor.

TIME COMPLEXITY: O(1)

Cada click realiza una cantidad constante de operaciones:
invertir un booleano y actualizar una estructura JSX fija.

SPACE COMPLEXITY: O(1)

El componente mantiene un único estado booleano, por lo que
la memoria utilizada permanece constante.
*/
