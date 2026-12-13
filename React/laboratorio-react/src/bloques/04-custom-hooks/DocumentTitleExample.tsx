import { useState } from "react";
import useDocumentTitle from "./useDocumentTitle";

export default function DocumentTitleExample() {
  const [title, setTitle] = useState("React Practice");

  useDocumentTitle(title);

  return (
    <div>
      <input
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <p>{title}</p>
    </div>
  );
}

/*
  Explicación:
 
  `useDocumentTitle` es un custom hook que permite sincronizar un valor de React
  con el título de la pestaña del navegador.
 
  El hook recibe `title` como parámetro y utiliza `useEffect` para modificar
  `document.title`.
 
  La dependencia `[title]` provoca que el efecto vuelva a ejecutarse únicamente
  cuando cambia el valor de `title`.
 
  Flujo:
 
  title cambia
  ↓
  React detecta el cambio
  ↓
  useEffect se ejecuta
  ↓
  document.title se actualiza
 
  El componente `DocumentTitleExample` mantiene el estado `title` mediante
  `useState`.
 
  El input es controlado porque:
 
  - `value={title}` obtiene su valor desde el estado.
  - `onChange` actualiza el estado mediante `setTitle`.
 
  Cuando el usuario escribe:
 
  Usuario escribe
  ↓
  onChange
  ↓
  setTitle(...)
  ↓
  title cambia
  ↓
  el componente se renderiza de nuevo
  ↓
  useDocumentTitle(title)
  ↓
  useEffect detecta el cambio
  ↓
  document.title se actualiza
 
  La principal ventaja del custom hook es la separación de responsabilidades.
 
  `DocumentTitleExample` se encarga de:
  - mantener el estado;
  - gestionar el input;
  - renderizar la interfaz.
 
  `useDocumentTitle` se encarga de:
  - sincronizar el valor recibido con `document.title`.
 
  Gracias a esta separación, cualquier otro componente puede reutilizar la
  misma lógica llamando a:
 
  useDocumentTitle(title);
 
  Time Complexity:
  O(1)
 
  Cada vez que cambia `title`, el efecto realiza una única asignación:
 
  document.title = title;
 
  El coste no depende del tamaño de ninguna colección o estructura de datos.
 
  Space Complexity:
  O(1)
 
  El hook no crea estructuras de datos cuyo tamaño aumente con la entrada.
 */
