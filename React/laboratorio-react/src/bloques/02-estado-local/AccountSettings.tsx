import { useState } from "react";

interface AccountSettings {
  username: string;
  age: number;
  notifications: boolean;
}

function AccountSettings() {
  const [settings, setSettings] = useState<AccountSettings>({
    username: "Marc",
    age: 34,
    notifications: true,
  });

  function handleChanges<K extends keyof AccountSettings>(
    property: K,
    value: AccountSettings[K],
  ) {
    setSettings((prevSettings) => {
      return {
        ...prevSettings,
        [property]: value,
      };
    });
  }

  return (
    <div>
      <label>Username: </label>
      <input
        type="text"
        value={settings.username}
        onChange={(event) => handleChanges("username", event.target.value)}
      />
      <label>Age: </label>
      <input
        type="number"
        value={settings.age}
        onChange={(event) => handleChanges("age", event.target.valueAsNumber)}
      />
      <label>Notifications: </label>
      <input
        type="checkbox"
        checked={settings.notifications}
        onChange={(event) =>
          handleChanges("notifications", event.target.checked)
        }
      />
      <h1>Account preview</h1>
      <p>Username: {settings.username}</p>
      <p>Age: {settings.age}</p>
      <p>Notifications: {settings.notifications ? "enabled" : "disabled"}</p>
    </div>
  );
}

export default AccountSettings;

/*
EXPLICACIÓN

Este ejercicio practica cómo actualizar propiedades de distintos
tipos dentro de un único objeto almacenado en el estado de React.

1. Definimos AccountSettings con tres propiedades de tipos distintos:

   username: string
   age: number
   notifications: boolean

2. Utilizamos:

   useState<AccountSettings>(...)

   para garantizar que el estado mantenga siempre esa estructura.

3. Creamos una única función genérica:

   function handleChanges<K extends keyof AccountSettings>(
     property: K,
     value: AccountSettings[K],
   )

4. K representa una clave válida de AccountSettings:

   "username" | "age" | "notifications"

5. AccountSettings[K] obtiene automáticamente el tipo asociado
   a esa propiedad.

   Si K es "username":
   AccountSettings[K] -> string

   Si K es "age":
   AccountSettings[K] -> number

   Si K es "notifications":
   AccountSettings[K] -> boolean

6. Esto permite que TypeScript relacione correctamente la
   propiedad que queremos modificar con el tipo de valor permitido.

7. Actualizamos el estado de forma inmutable:

   setSettings((prevSettings) => {
     return {
       ...prevSettings,
       [property]: value,
     };
   });

8. El spread operator conserva todas las propiedades anteriores
   y [property] sobrescribe únicamente la propiedad seleccionada.

9. Para el input de texto utilizamos:

   event.target.value

   porque devuelve un string.

10. Para el input numérico utilizamos:

    event.target.valueAsNumber

    porque event.target.value siempre devuelve un string,
    incluso cuando el input tiene type="number".

11. Para el checkbox utilizamos:

    checked={settings.notifications}

    y:

    event.target.checked

    porque los checkboxes se controlan mediante booleanos,
    no mediante value.

12. El preview utiliza directamente el estado settings, por lo
    que React lo actualiza automáticamente cada vez que cambia
    cualquiera de las propiedades.

TIME COMPLEXITY: O(1)

Cada cambio crea una copia de un objeto con una cantidad fija
de propiedades y modifica únicamente una de ellas.

No se recorren arrays ni estructuras cuyo tamaño dependa de
la entrada.

SPACE COMPLEXITY: O(1)

Cada actualización crea un nuevo objeto AccountSettings de
tamaño fijo, por lo que el espacio utilizado es constante.
*/
