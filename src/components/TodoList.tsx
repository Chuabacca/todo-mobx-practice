import * as React from "react";
import { Button, Input, Flex, Checkbox, Heading } from "@chakra-ui/react";
import store, { Todo } from "../store"

// import observer from mobx-react
import { observer } from 'mobx-react'

function TodoListItems() {
  return (
    <>
      {store.todos.map((todo: Todo) => (
        <Flex pt={2} key={todo.id}>
          <Checkbox isChecked={todo.done} onChange={() => store.toggleTodo(todo.id)}/>
          <Input
            mx={2}
            value={todo.text} 
            onChange={(e) => store.updateTodo(todo.id, e.target.value)}
          />
          <Button onClick={() => store.deleteTodo(todo.id)}>Delete</Button>
        </Flex>
      ))}
    </>
  );
}

const TodoListObserver = observer(TodoListItems)

function TodoList() {
  return (
    <>
      <Heading>Todo List</Heading>
      <TodoListObserver />
    </>
  );
}

export default TodoList;
