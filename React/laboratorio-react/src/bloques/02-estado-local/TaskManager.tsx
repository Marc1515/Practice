import { useState } from "react";

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

type Filter = "all" | "completed" | "pending";

function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: "Learn React", completed: false },
    { id: 2, title: "Practice TypeScript", completed: true },
    { id: 3, title: "Build a project", completed: false },
  ]);

  const [newTask, setNewTask] = useState("");

  const [filter, setFilter] = useState<Filter>("all");

  function handleNewTask() {
    if (newTask === "") {
      return;
    }

    const maxId = tasks.reduce((acc, task) => {
      if (acc < task.id) {
        acc = task.id;
      }

      return acc;
    }, 0);

    const task = {
      id: maxId + 1,
      title: newTask,
      completed: false,
    };

    setTasks((prevTasks) => {
      return [...prevTasks, task];
    });

    setNewTask("");
  }

  let filteredTasks = tasks;

  if (filter === "completed") {
    filteredTasks = tasks.filter((task) => task.completed === true);
  } else if (filter === "pending") {
    filteredTasks = tasks.filter((task) => task.completed === false);
  }

  function handleButtonState(id: number) {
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

  function handleDeleteTask(id: number) {
    setTasks((prevTasks) => {
      return prevTasks.filter((prevTask) => prevTask.id !== id);
    });
  }

  const total = tasks.length;
  const completedCount = tasks.filter((task) => task.completed === true).length;
  const pendingCount = total - completedCount;

  return (
    <div>
      <div>
        <input
          type="text"
          value={newTask}
          onChange={(event) => setNewTask(event.target.value)}
        />
        <button onClick={handleNewTask}>Add task</button>
      </div>
      <div>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
      </div>
      <div>
        {filteredTasks.map((task) => (
          <div key={task.id}>
            <p>{task.title}</p>
            <p>{task.completed ? "Completed" : "Pending"}</p>
            <button onClick={() => handleButtonState(task.id)}>
              {task.completed ? "Mark pending" : "Mark completed"}
            </button>
            <button onClick={() => handleDeleteTask(task.id)}>Delete</button>
          </div>
        ))}
      </div>
      <div>
        <p>Total: {total}</p>
        <p>Completed: {completedCount}</p>
        <p>Pending: {pendingCount}</p>
      </div>
    </div>
  );
}

export default TaskManager;

/*
EXPLANATION

This exercise integrates most of the concepts practiced during
the local state block in React.

1. We define the Task interface to represent each task with:
   - id
   - title
   - completed

2. We define the Filter type as a literal union:

   "all" | "completed" | "pending"

   This prevents using invalid filter values.

3. We use three states:

   tasks
   newTask
   filter

   tasks stores the list of tasks.
   newTask controls the input value.
   filter stores the currently selected filter.

4. The input is controlled because its value depends on newTask
   and onChange updates that state.

5. handleNewTask first checks whether the input is empty.

6. To generate a new id, we use reduce() to find the highest
   existing id.

   If the array is empty, the accumulator starts at 0.

   Then we generate:

   id: maxId + 1

7. We add the new task using the functional form of setState:

   setTasks((prevTasks) => {
     return [...prevTasks, task];
   });

   This creates a new array without mutating the previous state.

8. After adding the task, we clear the input with:

   setNewTask("");

9. filteredTasks is derived state.

   We do not use another useState because it can be calculated
   directly from tasks and filter.

10. When filter is "completed", we use filter() to keep only
    completed tasks.

11. When filter is "pending", we use filter() to keep only
    pending tasks.

12. When filter is "all", filteredTasks keeps all tasks.

13. handleButtonState changes the completed state of one
    specific task.

    We use map() to create a new array.

    When the matching task is found, we create a new object:

    {
      ...prevTask,
      completed: !prevTask.completed
    }

    This preserves state immutability.

14. handleDeleteTask removes a task using filter().

    It creates a new array containing every task except the one
    whose id matches the received id.

15. The statistics are also derived state.

    Total:

    const total = tasks.length;

    Completed:

    tasks.filter((task) => task.completed).length

    Pending:

    total - completedCount

    We do not need additional useState variables because these
    values can be calculated directly from tasks.

16. The displayed tasks are rendered using map() and task.id
    is used as the key.

17. Every time tasks, newTask, or filter changes, React renders
    the component again and automatically recalculates the filters,
    statistics, and rendered elements.

PATTERNS PRACTICED

Add an element:
[...prevTasks, newTask]

Remove an element:
prevTasks.filter(...)

Update an element:
prevTasks.map(...)

Update an object:
{
  ...prevTask,
  property: newValue
}

Toggle a boolean:
!prevTask.completed

Controlled input:
value + onChange

Derived state:
tasks + filter -> filteredTasks

Derived state:
tasks -> statistics


TIME COMPLEXITY

Add task: O(n)

reduce() iterates through the n tasks to find the highest id and
the spread operator copies the n existing tasks into a new array.

O(n) + O(n) simplifies to O(n).

Toggle task status: O(n)

map() iterates through all tasks to find the task that must be
updated and creates a new array.

Delete task: O(n)

filter() iterates through all tasks to create a new array without
the deleted task.

Filter tasks: O(n)

When the filter is "completed" or "pending", filter() iterates
through the entire tasks array.

Calculate statistics: O(n)

completedCount uses filter() to iterate through all tasks.
total and pendingCount are O(1).

Render tasks: O(n)

map() iterates through the tasks that must be displayed.

Even though several separate iterations may happen during a render,
they are all linear, so the overall time complexity remains O(n).


SPACE COMPLEXITY: O(n)

Operations on tasks create new arrays using the spread operator,
map(), or filter().

In the worst case, these arrays contain n elements, so the
additional memory required grows linearly with the number of tasks.
*/
