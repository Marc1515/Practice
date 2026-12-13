import { useReducer, useState } from "react";

interface Task {
  id: number;
  text: string;
}

type Action =
  | { type: "add"; payload: Task }
  | { type: "remove"; payload: number }
  | { type: "reset" };

const initialState: Task[] = [];

function reducer(tasks: Task[], action: Action): Task[] {
  switch (action.type) {
    case "add":
      return [...tasks, action.payload];
    case "remove":
      return tasks.filter((task) => task.id !== action.payload);
    case "reset":
      return initialState;
  }
}

export default function ReducerList() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [newTask, setNewTask] = useState("");

  function handleTask(value: string) {
    setNewTask(value);
  }

  function handleAddTask() {
    if (newTask.trim() === "") {
      return;
    }

    dispatch({ type: "add", payload: { id: Date.now(), text: newTask } });

    setNewTask("");
  }

  function handleReset() {
    setNewTask("");

    dispatch({ type: "reset" });
  }

  return (
    <div>
      <input
        type="text"
        value={newTask}
        onChange={(event) => handleTask(event.target.value)}
      />
      <button onClick={handleAddTask}>Add</button>
      <button onClick={handleReset}>Reset</button>

      <h1>Tasks</h1>
      <ul>
        {state.map((task) => (
          <li key={task.id}>
            {task.text}
            <button
              onClick={() => dispatch({ type: "remove", payload: task.id })}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Explicación:
 *
 * `ReducerList` utiliza `useReducer` para gestionar una lista de tareas mediante
 * diferentes acciones.
 *
 * Cada tarea tiene esta estructura:
 *
 * interface Task {
 *   id: number;
 *   text: string;
 * }
 *
 * El estado gestionado por el reducer es:
 *
 * Task[]
 *
 * Las acciones disponibles son:
 *
 * { type: "add"; payload: Task }
 * { type: "remove"; payload: number }
 * { type: "reset" }
 *
 * La acción `"add"` recibe una tarea completa mediante `payload`.
 *
 * El reducer añade la nueva tarea utilizando:
 *
 * return [...tasks, action.payload];
 *
 * El operador spread crea un nuevo array con las tareas anteriores y añade la
 * nueva tarea al final.
 *
 * De esta forma no se modifica directamente el array original.
 *
 * La acción `"remove"` recibe como payload el `id` de la tarea que queremos
 * eliminar.
 *
 * Para eliminarla se utiliza:
 *
 * tasks.filter((task) => task.id !== action.payload);
 *
 * `filter()` crea un nuevo array que contiene todas las tareas excepto la que
 * tiene el id recibido.
 *
 * La acción `"reset"` devuelve:
 *
 * initialState
 *
 * lo que vuelve a dejar la lista vacía.
 *
 * El componente utiliza también:
 *
 * const [newTask, setNewTask] = useState("");
 *
 * Este estado solamente controla el valor del input.
 *
 * No es necesario incluirlo dentro del reducer porque es un estado simple e
 * independiente de la colección de tareas.
 *
 * `handleAddTask` comprueba primero que el texto no esté vacío:
 *
 * if (newTask.trim() === "") {
 *   return;
 * }
 *
 * Esto evita añadir tareas vacías o formadas únicamente por espacios.
 *
 * Al crear una nueva tarea se utiliza:
 *
 * Date.now()
 *
 * para generar un id numérico sencillo para este ejercicio.
 *
 * Después se envía la acción:
 *
 * dispatch({
 *   type: "add",
 *   payload: {
 *     id: Date.now(),
 *     text: newTask,
 *   },
 * });
 *
 * Una vez añadida la tarea se limpia el input:
 *
 * setNewTask("");
 *
 * Flujo al añadir:
 *
 * usuario escribe una tarea
 * ↓
 * newTask se actualiza
 * ↓
 * usuario pulsa Add
 * ↓
 * se valida el texto
 * ↓
 * se crea un objeto Task
 * ↓
 * dispatch({ type: "add", payload: task })
 * ↓
 * reducer devuelve un nuevo array
 * ↓
 * React actualiza el estado
 * ↓
 * la lista vuelve a renderizar
 *
 * Flujo al eliminar:
 *
 * usuario pulsa Delete
 * ↓
 * dispatch({ type: "remove", payload: task.id })
 * ↓
 * reducer ejecuta filter()
 * ↓
 * devuelve un nuevo array sin esa tarea
 * ↓
 * React vuelve a renderizar
 *
 * La `key` se coloca en el elemento raíz devuelto por `map`:
 *
 * <li key={task.id}>
 *
 * Esto permite a React identificar correctamente cada elemento de la lista.
 *
 * Este ejercicio demuestra un caso real donde `useReducer` resulta útil porque
 * existen varias operaciones relacionadas sobre la misma colección:
 *
 * añadir
 * eliminar
 * resetear
 *
 * Time Complexity:
 *
 * Acción "add":
 *
 * O(n)
 *
 * porque el spread copia las tareas existentes para crear un nuevo array.
 *
 * Acción "remove":
 *
 * O(n)
 *
 * porque `filter()` debe recorrer todas las tareas.
 *
 * Acción "reset":
 *
 * O(1)
 *
 * porque simplemente se devuelve el estado inicial.
 *
 * Space Complexity:
 *
 * Acción "add":
 *
 * O(n)
 *
 * porque se crea un nuevo array.
 *
 * Acción "remove":
 *
 * O(n)
 *
 * porque `filter()` crea un nuevo array.
 *
 * Acción "reset":
 *
 * O(1)
 *
 * porque se reutiliza el estado inicial vacío.
 */
