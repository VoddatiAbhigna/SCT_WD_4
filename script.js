const taskInput =
document.getElementById("taskInput");

const taskDate =
document.getElementById("taskDate");

const taskPriority =
document.getElementById("taskPriority");

const addBtn =
document.getElementById("addBtn");

const taskList =
document.getElementById("taskList");

let tasks = [];

// ADD TASK

addBtn.addEventListener("click", () => {

  const text =
  taskInput.value.trim();

  if(text === ""){
    alert("Enter task");
    return;
  }

  const task = {

    id: Date.now(),

    text: text,

    date: taskDate.value,

    priority: taskPriority.value,

    completed: false

  };

  tasks.push(task);

  renderTasks();

  taskInput.value = "";
  taskDate.value = "";

});

// RENDER TASKS

function renderTasks(){

  taskList.innerHTML = "";

  tasks.forEach(task => {

    const div =
    document.createElement("div");

    div.classList.add("task");

    if(task.completed){
      div.classList.add("completed");
    }

    div.innerHTML = `

      <div>

        <h3>${task.text}</h3>

        <div class="task-info">

          <span class="date-tag">

            📅

            ${
              task.date
              ?
              new Date(task.date)
              .toLocaleString("en-US",{

                month:"short",
                day:"numeric",
                hour:"numeric",
                minute:"2-digit"

              })
              :
              "No Date"
            }

          </span>

          <span class="priority-tag">

            ${task.priority}

          </span>

          <span class="category-tag">

            College

          </span>

        </div>

      </div>

      <div class="actions">

        <button class="complete">
          ✔
        </button>

        <button class="edit">
          Edit
        </button>

        <button class="delete">
          Delete
        </button>

      </div>

    `;

    // COMPLETE

    div.querySelector(".complete")
    .addEventListener("click", () => {

      task.completed =
      !task.completed;

      renderTasks();

    });

    // DELETE

    div.querySelector(".delete")
    .addEventListener("click", () => {

      tasks = tasks.filter(t =>
        t.id !== task.id
      );

      renderTasks();

    });

    // EDIT

    div.querySelector(".edit")
    .addEventListener("click", () => {

      const updated =
      prompt("Edit Task", task.text);

      if(updated){

        task.text = updated;

        renderTasks();

      }

    });

    taskList.appendChild(div);

  });

}