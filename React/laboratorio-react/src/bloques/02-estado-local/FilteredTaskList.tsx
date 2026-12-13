import { useState } from "react";

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

type Filter = "all" | "completed" | "pending";

function FilteredTaskList() {
  const [tasks] = useState<Task[]>([
    { id: 1, title: "Learn React", completed: false },
    { id: 2, title: "Practice TypeScript", completed: true },
    { id: 3, title: "Build a project", completed: false },
    { id: 4, title: "Review JavaScript", completed: true },
  ]);

  const [filter, setFilter] = useState<Filter>("all");

  let filteredTasks = tasks;

  if (filter === "completed") {
    filteredTasks = tasks.filter((task) => task.completed === true);
  } else if (filter === "pending") {
    filteredTasks = tasks.filter((task) => task.completed === false);
  }

  return (
    <div>
      <div>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
      </div>
      <div>
        {filteredTasks.map((task) => (
          <div key={task.id}>
            <p>
              {task.title} - {task.completed ? "Completed" : "Pending"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FilteredTaskList;

/*
EXPLICACIÓN

Este ejercicio practica el concepto de estado derivado en React.

1. Creamos un estado tasks que contiene la lista original de tareas.

2. Creamos un segundo estado filter cuyo tipo es:

   "all" | "completed" | "pending"

3. Los botones actualizan únicamente el estado filter.

4. No creamos un estado filteredTasks porque las tareas filtradas
   pueden calcularse directamente utilizando tasks y filter.

5. Creamos una variable:

   let filteredTasks = tasks;

   Por defecto contiene todas las tareas.

6. Si filter es "completed", utilizamos filter() para conservar
   únicamente las tareas cuyo completed sea true.

7. Si filter es "pending", utilizamos filter() para conservar
   únicamente las tareas cuyo completed sea false.

8. Cuando filter cambia mediante setFilter(), React vuelve a
   ejecutar el componente.

9. Durante ese nuevo render, filteredTasks se calcula otra vez
   automáticamente utilizando el nuevo valor de filter.

10. Finalmente renderizamos filteredTasks utilizando .map().

La idea principal es que filteredTasks es un dato derivado:

tasks + filter
      ↓
filteredTasks

No necesitamos almacenarlo en otro useState porque ya podemos
obtenerlo a partir de estados existentes.

Esto evita mantener estados duplicados que podrían quedar
desincronizados.

TIME COMPLEXITY

Filtro "all": O(n)

No necesitamos ejecutar filter(), pero debemos recorrer las n
tareas mediante map() para renderizarlas.

Filtro "completed" o "pending": O(n)

filter() recorre las n tareas y después map() recorre las tareas
filtradas.

O(n) + O(n) sigue simplificándose como O(n).

SPACE COMPLEXITY

Filtro "all": O(n)

El renderizado genera elementos para las tareas mostradas.

Filtro "completed" o "pending": O(n)

filter() crea un nuevo array que, en el peor caso, puede contener
hasta n tareas.

Por tanto, el espacio adicional crece linealmente con el número
de tareas.
*/
