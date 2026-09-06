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


const user = {
  name: "Nour",
  age: 22
};

const { name, age } = user;

console.log(name);
console.log(age);


const taskInfo = {
  title: "Study JavaScript",
  completed: false
};

const { title, completed } = taskInfo;

console.log(title);
console.log(completed);


const course = {
  courseName: "JavaScript",
  level: "Mid-level"
};

const { courseName, level } = course;

console.log(courseName);
console.log(level);


const colors = ["Red", "Blue", "Green"];

const [firstColor, secondColor] = colors;

console.log(firstColor);
console.log(secondColor);


const numbers = [1, 2, 3];

const [firstNumber, secondNumber, thirdNumber] = numbers;

console.log(firstNumber);
console.log(secondNumber);
console.log(thirdNumber);

// Spread
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const arr3 = [...arr1, ...arr2];

console.log(arr3);

//rest
const printNumbers = (...args) => {
  console.log(args);
};

printNumbers(1, 2, 3, 4);

