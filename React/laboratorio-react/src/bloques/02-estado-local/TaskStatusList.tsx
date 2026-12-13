import { useState } from "react";

interface TaskStatus {
  id: number;
  title: string;
  completed: boolean;
}

function TaskStatusList() {
  const [tasks, setTasks] = useState<TaskStatus[]>([
    { id: 1, title: "Learn React", completed: false },
    { id: 2, title: "Practice TypeScript", completed: true },
    { id: 3, title: "Build a project", completed: false },
  ]);

  function handleChangeStatusTask(id: number) {
    setTasks((prevTasks) => {
      return prevTasks.map((prevTask) => {
        if (prevTask.id === id) {
          return {
            ...prevTask,
            completed: !prevTask.completed,
          };
        }

        return prevTask;
      });
    });
  }

  return (
    <div>
      {tasks.map((task) => (
        <div key={task.id}>
          <h1>{task.title}</h1>
          <p>{task.completed ? "Completed" : "Pending"}</p>
          <button onClick={() => handleChangeStatusTask(task.id)}>
            {task.completed ? "Mark pending" : "Mark completed"}
          </button>
        </div>
      ))}
    </div>
  );
}

export default TaskStatusList;

/*
EXPLICACIÓN

Este ejercicio practica cómo actualizar un elemento concreto
dentro de un array almacenado en el estado de React.

1. Definimos la interfaz TaskStatus para representar cada tarea.

2. Tipamos explícitamente el estado con:

   useState<TaskStatus[]>(...)

   Esto indica que tasks siempre debe ser un array de objetos
   que cumplan la estructura TaskStatus.

3. handleChangeStatusTask recibe el id de la tarea que queremos
   actualizar.

4. Utilizamos la forma funcional de setState porque el nuevo
   estado depende del estado anterior:

   setTasks((prevTasks) => ...)

5. Utilizamos .map() para recorrer todas las tareas y crear
   un nuevo array.

6. Si el id de la tarea coincide con el id recibido, devolvemos
   un nuevo objeto utilizando el spread operator:

   {
     ...prevTask,
     completed: !prevTask.completed
   }

7. El operador ! invierte el estado booleano:
   true -> false
   false -> true

8. Si la tarea no coincide, devolvemos el objeto original sin
   modificarlo.

9. Cada botón ejecuta handleChangeStatusTask pasando el id de
   la tarea correspondiente.

TIME COMPLEXITY: O(n)

Cada cambio de estado utiliza .map(), que recorre todas las
tareas hasta generar el nuevo array.

Además, el renderizado también recorre las tareas mediante
.map(), por lo que depende linealmente del número de elementos.

SPACE COMPLEXITY: O(n)

.map() crea un nuevo array con n elementos.

Solo la tarea modificada necesita además un nuevo objeto;
las tareas que no cambian conservan sus referencias anteriores.
*/
