export const createTask = (taskText) => {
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


export const completeTask = (task) => {
  task.classList.toggle("completed");
};


export const deleteTask = (task) => {
  task.remove();
};
