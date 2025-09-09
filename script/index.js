
const addBtn = document.getElementById("addbtn")
const taskInput = document.getElementById("TaskInput")
const listTray = document.getElementById("listTray")

// Website Initialization
let savedTasks = []
function init() {
  console.log("Initializing website...")
  const userDetails = JSON.parse(localStorage.getItem("user"))
  const loggedIn = localStorage.getItem("loggedIn")

  savedTasks = JSON.parse(localStorage.getItem("tasks")) || []
  if (savedTasks) renderTasks()

  if (userDetails && loggedIn === "true") {
    return
  } else if (userDetails && loggedIn === "false") {
    window.location.href = "/template/login.html"
  } else if (userDetails === null) {
    window.location.href = "/template/signup.html"
  }
}
init()

function updateTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks))
}


//Task List array
let tasks = savedTasks


//Add Task Function
function addTasks() {
  if (taskInput.value === "") {
    alert("The task input cannot be empty")
    return
  }

  const taskObjt = {
    task: "",
    date: new Date(),
    completed: false
  }
  taskObjt.task = taskInput.value
  tasks.push(taskObjt)

  localStorage.setItem("tasks", JSON.stringify(tasks))
  renderTasks()
  taskInput.value = ""
}
addBtn.addEventListener("click", addTasks)

function renderTasks() {
  listTray.innerHTML = ""
  savedTasks.forEach((data, index) => {
    //Create html elements that will render each task
    const div = document.createElement("div")
    const p = document.createElement("p")

    const deleteBtn = document.createElement("button")
    const editBtn = document.createElement("button")
    const checkBox = document.createElement("input")
    checkBox.type = "checkbox"

    // Assign each of the task details from the taskObjt into the created paragraph element
    p.textContent = data.task

    deleteBtn.textContent = "Delete"
    editBtn.textContent = "Edit"

    //Edit button
    editBtn.addEventListener("click", () => {
      const editInput = document.createElement("input")
      editInput.type = "text"
      const saveChangesBtn = document.createElement("button")
      const cancelBtn = document.createElement("button")
      const taskTobeEdited = tasks[index]
      editInput.value = taskTobeEdited.task
      saveChangesBtn.textContent = "Save Changes"
      cancelBtn.textContent = "Cancel"

    
      checkBox.type = "hidden"
      editBtn.innerHTML = ""
      deleteBtn.innerHTML = ""
      p.textContent = ""

      saveChangesBtn.classList.add("saveChangesBtn")
      cancelBtn.classList.add("cancel")

      saveChangesBtn.addEventListener("click", () => {
        tasks[index].task = editInput.value
        updateTasks(tasks)
        renderTasks()
      })
      cancelBtn.addEventListener("click", () => {
        renderTasks()
      })


      p.append(editInput, saveChangesBtn, cancelBtn)
    })
    //Tasks state button
    checkBox.addEventListener("change", () => {
      tasks[index].completed = checkBox.checked
      p.classList.toggle("completed", tasks[index].completed)
      p.classList.toggle("notCompleted", !tasks[index].completed)
      updateTasks(tasks)
    })
    //Delete Button
    deleteBtn.addEventListener("click", ()=>{
      tasks.splice(index, 1)
      updateTasks(tasks)
      renderTasks()
    })


    //Style the div element
    div.classList.add("listItem")
    deleteBtn.classList.add("deleteBtn")
    editBtn.classList.add("editBtn")
    p.classList.add("taskText")
    checkBox.classList.add("checkBox")

    //Add the above elements into the created div element
    div.append(checkBox, p, editBtn, deleteBtn)

    //Add the created div element into the listTray
    listTray.append(div)
  })
}




function logout() {
  // localStorage.clear();
  // localStorage.removeItem("alreadyRedirected");
  localStorage.setItem("loggedIn", "false");
  window.location.reload();
}

