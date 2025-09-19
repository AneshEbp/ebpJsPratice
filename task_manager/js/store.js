export function storeTask(task) {
  try {
    localStorage.setItem("task", JSON.stringify(task));
  } catch (err) {
    console.log(err);
  }
}

export function getTask() {
  try {
    let task = localStorage.getItem("task");
    let tasks = task ? JSON.parse(task) : [];
    return tasks;
  } catch (err) {
    console.log(err);
    return [];
  }
}
