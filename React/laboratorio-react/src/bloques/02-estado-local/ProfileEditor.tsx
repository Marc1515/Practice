import { useState } from "react";

interface Profile {
  name: string;
  email: string;
  city: string;
}

function ProfileEditor() {
  const [profile, setProfile] = useState<Profile>({
    name: "Marc",
    email: "marc@example.com",
    city: "Dublin",
  });

  function handleNameChanges(value: string) {
    setProfile((prevProfile) => {
      return {
        ...prevProfile,
        name: value,
      };
    });
  }

  function handleEmailChanges(value: string) {
    setProfile((prevProfile) => {
      return {
        ...prevProfile,
        email: value,
      };
    });
  }

  function handleCityChanges(value: string) {
    setProfile((prevProfile) => {
      return {
        ...prevProfile,
        city: value,
      };
    });
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Name..."
        value={profile.name}
        onChange={(event) => handleNameChanges(event.target.value)}
      />
      <input
        type="text"
        placeholder="Email..."
        value={profile.email}
        onChange={(event) => handleEmailChanges(event.target.value)}
      />
      <input
        type="text"
        placeholder="City..."
        value={profile.city}
        onChange={(event) => handleCityChanges(event.target.value)}
      />
      <h1>Profile Preview</h1>
      <p>Name: {profile.name}</p>
      <p>Email: {profile.email}</p>
      <p>City: {profile.city}</p>
    </div>
  );
}

export default ProfileEditor;

/*
EXPLICACIÓN

Este ejercicio practica cómo gestionar un formulario utilizando
un único objeto dentro del estado de React.

1. Definimos la interfaz Profile para representar la estructura
   del perfil con name, email y city.

2. Utilizamos:

   useState<Profile>(...)

   para indicar que el estado profile siempre debe respetar
   esa estructura.

3. Cada input es un input controlado porque su atributo value
   depende directamente del estado:

   value={profile.name}
   value={profile.email}
   value={profile.city}

4. El evento onChange obtiene el nuevo valor mediante
   event.target.value.

5. Cada función de cambio actualiza únicamente una propiedad
   del objeto utilizando la forma funcional de setState:

   setProfile((prevProfile) => {
     return {
       ...prevProfile,
       name: value,
     };
   });

6. El spread operator copia todas las propiedades anteriores
   del perfil y después sobrescribe únicamente la propiedad
   que queremos modificar.

7. De esta forma evitamos mutar directamente el estado y también
   evitamos perder las demás propiedades del objeto.

8. Cada vez que profile cambia, React vuelve a renderizar el
   componente.

9. Como el preview utiliza directamente los valores de profile,
   se actualiza automáticamente mientras el usuario escribe.

10. Los inputs controlados mantienen sincronizados el estado
    de React y el valor mostrado en el navegador:

    ESTADO -> INPUT mediante value
    INPUT -> ESTADO mediante onChange

TIME COMPLEXITY: O(1)

Cada cambio de input crea una copia de un objeto con una cantidad
fija de propiedades y modifica únicamente una de ellas.

El renderizado también muestra una cantidad fija de elementos,
por lo que el tiempo permanece constante.

SPACE COMPLEXITY: O(1)

Cada actualización crea un nuevo objeto Profile de tamaño fijo.

Como el número de propiedades no depende de una entrada de tamaño
variable, el espacio utilizado se considera constante.
*/
