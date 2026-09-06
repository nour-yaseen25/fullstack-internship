const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");


const addTask = () => {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    return;
  }

  createTask(taskText);

    clearInput();
};

const createTask = (taskText) => {
  const li = document.createElement("li");

  const task = document.createElement("span");
  task.textContent = `Task: ${taskText}`;

  const doneBtn = document.createElement("button");
  doneBtn.textContent = "Done";

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";

  doneBtn.addEventListener("click", () => {
    completeTask(task);
  });

  deleteBtn.addEventListener("click", () => {
    deleteTask(li);
  });

  li.appendChild(task);
  li.appendChild(doneBtn);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);
};


const completeTask = (task) => {
  task.classList.toggle("completed");
};


const deleteTask = (task) => {
  task.remove();
};


const clearInput = () => {
  taskInput.value = "";
};


addBtn.addEventListener("click", () => {
  addTask();
});