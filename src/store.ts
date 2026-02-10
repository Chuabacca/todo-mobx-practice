// import makeAutoObservable from mobx
import { makeAutoObservable } from 'mobx'
// Standard interface and functions
export interface Todo {
  id: number;
  text: string;
  done: boolean;
}

// the mobx store functions as a Viewmodel layer encapsulating business logic
// and state management.
class Store {
  todos: Todo[] = []
  newTodo: string = ""

  addTodo() {
    // validate input
    if (this.newTodo !== "") {
      this.todos = [
        ...this.todos,
        {
          id: Math.max(0, Math.max(...this.todos.map(({ id }) => id))) + 1,
          text: this.newTodo,
          done: false,
        },
      ]
      // clear input field
      this.newTodo = ''
    }
  }

  deleteTodo(id: number) {
    this.todos = this.todos.filter(t => t.id !== id)
  }

  toggleTodo(id: number) {
    // we can use a reference to the individual todo object and mutate it directly!
    const shouldUpdate = this.todos.find(todo => todo.id === id)
    if (shouldUpdate) {
      shouldUpdate.done = !shouldUpdate.done
    }
  }

  updateTodo(id: number, text: string) {
    const shouldUpdate = this.todos.find(todo => todo.id === id)
    if (shouldUpdate) {
      shouldUpdate.text = text
    }
  }

  constructor() {
    // makeAutoObservable recursively makes each nested object and property observable
    makeAutoObservable(this)
  }
}

export default new Store()
