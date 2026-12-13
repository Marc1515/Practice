import { useState } from "react";

type Theme = "light" | "dark";

interface UserSettings {
  username: string;
  theme: Theme;
  notifications: boolean;
}

function UserSettings() {
  const [userSettings, setUserSettings] = useState<UserSettings>({
    username: "Marc",
    theme: "light",
    notifications: true,
  });

  function handleChangeTheme() {
    setUserSettings((prevUserSettings) => {
      return {
        ...prevUserSettings,
        theme: prevUserSettings.theme === "light" ? "dark" : "light",
      };
    });
  }

  function handleChangeNotificationState() {
    setUserSettings((prevUserSettings) => {
      return {
        ...prevUserSettings,
        notifications: !prevUserSettings.notifications,
      };
    });
  }

  return (
    <div>
      <h1>{userSettings.username}</h1>
      <p>Theme: {userSettings.theme}</p>
      <button onClick={handleChangeTheme}>Change Theme</button>
      <p>
        Notifications: {userSettings.notifications ? "enabled" : "disabled"}
      </p>
      <button onClick={handleChangeNotificationState}>
        Toggle notifications
      </button>
    </div>
  );
}

export default UserSettings;

/*
EXPLICACIÓN

Este ejercicio practica cómo almacenar y actualizar un objeto
completo dentro del estado de React.

1. Definimos el tipo Theme como una unión de literales:

   "light" | "dark"

   Esto evita que theme pueda contener cualquier string.

2. Definimos UserSettings con username, theme y notifications.

3. Utilizamos useState<UserSettings> para indicar que el estado
   debe mantener siempre esa estructura.

4. handleChangeTheme utiliza la forma funcional de setState porque
   el nuevo valor depende del estado anterior.

5. Utilizamos el spread operator:

   {
     ...prevUserSettings,
     theme: nuevoValor
   }

   para crear un objeto nuevo conservando todas las propiedades
   anteriores y sobrescribiendo únicamente theme.

6. El tema se alterna mediante un ternario:

   prevUserSettings.theme === "light" ? "dark" : "light"

7. handleChangeNotificationState utiliza el mismo patrón para
   actualizar únicamente notifications.

8. Como notifications es booleano, podemos invertir su valor con:

   !prevUserSettings.notifications

9. No modificamos directamente prevUserSettings, respetando la
   inmutabilidad del estado de React.

TIME COMPLEXITY: O(1)

Cada actualización copia un objeto con una cantidad fija de
propiedades y modifica una única propiedad.

SPACE COMPLEXITY: O(1)

Cada actualización crea un nuevo objeto de tamaño fijo, por lo
que la memoria utilizada no depende de una colección variable.
*/
