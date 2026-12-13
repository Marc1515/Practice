import { useState } from "react";

function TaskList() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Learn React" },
    { id: 2, title: "Practice TypeScript" },
  ]);
  const [newTask, setNewTask] = useState("");

  function handleAddTask() {
    if (newTask === "") {
      return;
    }

    const task = {
      id: Date.now(),
      title: newTask,
    };

    setTasks((prevTasks) => {
      return [...prevTasks, task];
    });

    setNewTask("");
  }

  function handleDeleteTask(id: number) {
    setTasks((prevTasks) => {
      return prevTasks.filter((prevTask) => prevTask.id !== id);
    });
  }

  return (
    <>
      <input
        type="text"
        placeholder="new task"
        value={newTask}
        onChange={(event) => {
          setNewTask(event.target.value);
        }}
      />
      <button onClick={handleAddTask}>Add task</button>
      {tasks.length !== 0 ? (
        tasks.map((task) => (
          <div key={task.id}>
            {task.title}
            <button onClick={() => handleDeleteTask(task.id)}>Delete</button>
          </div>
        ))
      ) : (
        <p>No tasks</p>
      )}
    </>
  );
}

export default TaskList;

/*
EXPLICACIÓN

Este ejercicio practica el manejo de arrays dentro del estado
de React utilizando useState e inmutabilidad.

1. Creamos un estado tasks que contiene un array de objetos
   con id y title.

2. Creamos newTask para controlar el valor del input.

3. El input es controlado porque su value depende de newTask
   y onChange actualiza ese estado.

4. handleAddTask comprueba primero que newTask no esté vacío.

5. Creamos una nueva tarea utilizando Date.now() como id
   y newTask como title.

6. Para añadir la tarea utilizamos la forma funcional de setState:

   setTasks((prevTasks) => {
     return [...prevTasks, task];
   });

   El spread operator copia las tareas anteriores y añade la
   nueva tarea sin modificar el array original.

7. Después de añadir la tarea limpiamos el input utilizando:

   setNewTask("");

8. handleDeleteTask recibe el id de la tarea que queremos eliminar.

9. Utilizamos filter() para crear un nuevo array que contiene
   todas las tareas excepto la que tiene el id indicado.

10. Cada tarea se renderiza utilizando .map() y task.id se usa
    como key porque es un identificador único y estable.

11. Utilizamos renderizado condicional para mostrar "No tasks"
    cuando el array está vacío.

TIME COMPLEXITY

Añadir tarea: O(n)

El spread operator [...prevTasks, task] copia las n tareas
existentes para crear un nuevo array.

Eliminar tarea: O(n)

filter() debe recorrer las n tareas para comprobar cuáles deben
permanecer en el nuevo array.

Renderizado de tareas: O(n)

map() recorre todas las tareas para generar su JSX.

SPACE COMPLEXITY: O(n)

Tanto el spread operator como filter() crean nuevos arrays cuyo
tamaño depende del número de tareas.
*/
