import { storeTask, getTask } from "./store.js";
import { Task } from "./task.js";
let tasks = [];

function getTaskFromLocalstorage() {
  const gettasked = getTask();
  tasks = gettasked;
  addtask(tasks);
  console.log(gettasked);
}
getTaskFromLocalstorage();

function addtask(tasks) {
  storeTask(tasks);
  const tasklist = document.getElementById("task-lists");
  tasklist.innerHTML = "";
  const completedtasklist = document.getElementById("completedtask-lists");
  completedtasklist.innerHTML = "";
  tasks.forEach((task, index) => {
    if (!task.completed) {
      tasklist.innerHTML += `<li id=${index}> <h3>${task.title}</h3>
      <p>${task.description}</p>
   <button class='deletebtn'>Delete</button>
   <button class='editbtn'> edit </button>
   <button class='completebtn'> Mark Complete </button>
   
   </li>`;
    } else {
      completedtasklist.innerHTML += `<li id=${index}> <h3>${task.title}</h3>
      <p>${task.description}</p>
   <button class='deletebtn'>Delete</button>
   <button class='completedbtn'> completed </button>
   </li>`;
    }
  });
  let deletebtns = document.querySelectorAll(".deletebtn");
  deletebtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      console.log(btn.parentElement.id);
      removeTask(btn.parentElement.id);
    });
  });

  let editbtns = document.querySelectorAll(".editbtn");
  editbtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const title = prompt("Enter new title");
      const description = prompt("Enter new description");
      console.log(title, description);
      tasks[btn.parentElement.id].title = title;
      tasks[btn.parentElement.id].description = description;
      addtask(tasks);

      // console.log(getTask());
    });
  });

  let completebtns = document.querySelectorAll(".completebtn");
  completebtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      console.log(tasks[btn.parentElement.id]);
      tasks[btn.parentElement.id].completed = true;
      addtask(tasks);
    });
  });

  return true;
}

function removeTask(id) {
  tasks = tasks.filter((task) => {
    if (task == tasks[id]) {
      console.log("matched");
      return false;
    }
    return true;
  });
  addtask(tasks);
}

document.forms["taskform"].addEventListener("submit", (e) => {
  e.preventDefault();
  let title = document.getElementById("tasktitle").value;
  let description = document.getElementById("description").value;
  if (!title || !description) {
    alert("Please fill all the fields");
    return;
  }
  tasks.push(new Task(title, description));
  if (addtask(tasks)) {
    document.forms["taskform"].reset();
  }
});
