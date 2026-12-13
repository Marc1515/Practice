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

  function handleChange(property: keyof Profile, value: string) {
    setProfile((prevProfile) => {
      return {
        ...prevProfile,
        [property]: value,
      };
    });
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Name..."
        value={profile.name}
        onChange={(event) => handleChange("name", event.target.value)}
      />
      <input
        type="text"
        placeholder="Email..."
        value={profile.email}
        onChange={(event) => handleChange("email", event.target.value)}
      />
      <input
        type="text"
        placeholder="City..."
        value={profile.city}
        onChange={(event) => handleChange("city", event.target.value)}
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

Este ejercicio practica cómo actualizar diferentes propiedades
de un objeto de estado utilizando una única función genérica.

1. Definimos la interfaz Profile con las propiedades name,
   email y city.

2. Utilizamos useState<Profile> para garantizar que el estado
   profile mantenga siempre esa estructura.

3. Los tres inputs son controlados porque su atributo value
   depende directamente del estado:

   value={profile.name}
   value={profile.email}
   value={profile.city}

4. En lugar de crear una función diferente para cada propiedad,
   utilizamos una única función:

   handleChange(property, value)

5. El parámetro property está tipado como:

   keyof Profile

   keyof obtiene las claves válidas del tipo Profile.

   En este caso equivale a:

   "name" | "email" | "city"

6. Esto evita poder llamar accidentalmente a la función con
   una propiedad inexistente.

7. Utilizamos una propiedad calculada:

   [property]: value

   para decidir dinámicamente qué propiedad del objeto debemos
   actualizar.

   Por ejemplo, si property vale "email":

   [property]: value

   equivale a:

   email: value

8. Utilizamos la forma funcional de setProfile porque estamos
   creando el nuevo estado a partir del estado anterior.

9. El spread operator:

   ...prevProfile

   conserva todas las propiedades anteriores y después
   sobrescribimos únicamente la propiedad seleccionada.

10. De esta forma evitamos mutar directamente el estado y
    conseguimos reutilizar la misma función para varios inputs.

TIME COMPLEXITY: O(1)

Cada cambio crea una copia de un objeto con una cantidad fija
de propiedades y modifica únicamente una de ellas.

Como Profile contiene siempre tres propiedades, el número de
operaciones se considera constante.

SPACE COMPLEXITY: O(1)

Cada actualización crea un nuevo objeto Profile de tamaño fijo,
por lo que la memoria utilizada también es constante.
*/
