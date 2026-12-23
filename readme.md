# Todo List

A simple to-do list app built with HTML, CSS and vanilla JavaScript.
I made it to learn how JavaScript and the DOM work.

**Live demo:** [todo-list-js-alpha-two.vercel.app](https://todo-list-js-alpha-two.vercel.app)

## Features

- Add tasks (blank tasks are ignored)
- Mark tasks as completed
- Delete tasks
- Tasks stay saved after a page refresh, using `localStorage`

## What I learned

- Selecting and creating elements with the DOM
- Handling click events and using `preventDefault()`
- Event delegation: one listener on the list handles every task
- Saving data with `localStorage`, `JSON.stringify` and `JSON.parse`
- Using `nextElementSibling` to reach a neighbouring element

## How to run

1. Clone the repository:
   ```bash
   git clone https://github.com/shivrajsuman0200-droid/todo-list-js.git
   ```
2. Open `index.html` in your browser.

## Future improvements

- Edit existing tasks
- Filter by all, active and completed
- Move repeated task-creation code into one function