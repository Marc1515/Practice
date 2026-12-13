import { useState, type FormEvent } from "react";

function UserForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (name === "" || email === "") {
      setMessage("Please complete all fields");
      return;
    }

    setMessage(`Name: ${name}, Email: ${email}`);
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="name"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
          }}
        />

        <input
          placeholder="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
          }}
        />

        <button
          type="button"
          onClick={() => {
            setName("");
            setEmail("");
            setMessage("");
          }}
        >
          Reset
        </button>
        <button type="submit">Submit</button>
      </form>

      {message && <p>{message}</p>}
    </>
  );
}

export default UserForm;

/*
EXPLICACIÓN

Este ejercicio practica el manejo de formularios e inputs
controlados utilizando estado local en React.

1. Creamos tres estados con useState:
   - name para almacenar el nombre.
   - email para almacenar el email.
   - message para mostrar el resultado del formulario.

2. Los inputs son controlados porque su atributo value depende
   directamente del estado de React.

3. El evento onChange obtiene el valor introducido mediante
   event.target.value y actualiza el estado correspondiente.

4. El formulario utiliza onSubmit para ejecutar handleSubmit.

5. handleSubmit recibe un FormEvent<HTMLFormElement> y utiliza
   event.preventDefault() para evitar que el navegador recargue
   la página al enviar el formulario.

6. Si name o email están vacíos, actualizamos message con
   "Please complete all fields" y terminamos la función con return.

7. Si ambos campos contienen información, actualizamos message
   utilizando los valores actuales de name y email.

8. El mensaje se renderiza condicionalmente utilizando &&,
   por lo que solo aparece cuando message contiene texto.

9. El botón Reset tiene type="button" para evitar enviar el
   formulario y limpia name, email y message.

TIME COMPLEXITY: O(1)

Cada interacción realiza una cantidad constante de operaciones.
Actualizar un input, validar los campos, enviar el formulario o
resetear los estados no depende de una colección de tamaño variable.

SPACE COMPLEXITY: O(1)

El componente mantiene tres estados de tamaño constante:
name, email y message. No crea estructuras cuyo tamaño crezca
en función de una entrada variable.
*/
