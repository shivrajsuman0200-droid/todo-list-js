const submit = document.getElementById('submit')
const text = document.getElementById('text')
const tasks = document.querySelector('#tasks')

function pushTodo (list) {
  localStorage.setItem('todos', JSON.stringify(list))
}

function render (todo_list) {
  todo_list.forEach(element => {
    const todo = document.createElement('div')
    todo.classList.add('task')
    const input = document.createElement('input')
    input.setAttribute('type', 'checkbox')
    input.setAttribute('name', 'task')
    input.setAttribute('id', `${element.id}`)
    const label = document.createElement('label')
    label.setAttribute('for', `${element.id}`)
    label.setAttribute('class', 'taskName')
    if(element.is_completed===true){
        label.classList.add("completed")   
        input.checked = true
    }
    label.innerText = `${element.task}`
    const button = document.createElement('button')
    button.textContent = 'x'
    todo.appendChild(input)
    todo.appendChild(label)
    todo.appendChild(button)
    tasks.appendChild(todo)
  })
}

let todo_list = []
todo_list = JSON.parse(localStorage.getItem('todos')) || []
if (!todo_list) {
  console.log('empty')
} else {
  render(todo_list)
}

// console.log(todo_list);
// ----------------------------------------------

// pushing the data in localstorage

submit.addEventListener('click', function (e) {
  e.preventDefault()
//   blocking blank todos 
  if(!text.value.trim()){
    return
  }
  else{
  let id = Date.now()
  // console.log(text.value) // able to extract the input successfully once the user clicks the submit button

  const todo = document.createElement('div')
  todo.classList.add('task')
  todo.classList.add(`${id}`)

  const input = document.createElement('input')
  input.setAttribute('type', 'checkbox')
  input.setAttribute('name', 'task')
  input.setAttribute('id', `${id}`)
  const label = document.createElement('label')
  label.setAttribute('for', `${id}`)
  label.setAttribute('class', 'taskName')
  label.innerText = `${text.value}`
  const button = document.createElement('button')
  button.textContent = 'x'

  const todo_object = {
    task: text.value,
    is_completed: false,
    id: `${id}`
  }
  console.log(todo_list, todo_object)

  todo_list.push(todo_object)
  pushTodo(todo_list)
  // todo_list=[]

  todo.appendChild(input)
  todo.appendChild(label)
  todo.appendChild(button)
  tasks.appendChild(todo)
  text.value = '' //reseting the input box
}
})

// removing the task when i click on cross
tasks.addEventListener('click', function (e) {
  if (e.target.tagName === 'BUTTON') {
    let id1 = e.target.parentElement.querySelector('input').id
    todo_list = todo_list.filter(todo => todo.id != id1)
    pushTodo(todo_list)
    e.target.parentElement.remove()
    // console.log(e.target.parentElement);
  }

  //    console.log(e.target.tagName);
  if (e.target.tagName === 'INPUT') {
    // console.log("toggle the checkbox");
    console.log(e.target.checked)
    const element = todo_list.find(todo => todo.id === e.target.id)
    element.is_completed = e.target.checked
    pushTodo(todo_list)
    e.target.nextElementSibling.classList.toggle('completed')

    // i didnt knew about nextElementSibiling; there is also something called previousElementSibiling.
  }
})

// ------------------------------------------------------------------
//      Trying to understand how local storage works
// ---------------------------------------------------------------------
// localStorage.setItem("hello","this is me")

// const list1 = ["todo1","todo1","todo1","todo1","todo1","todo1"]
// localStorage.setItem("new",JSON.stringify(list1))

// console.log(JSON.parse(localStorage.getItem("new")))

// --------------------------------------------------------------------------
