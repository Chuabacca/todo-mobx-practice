import * as React from "react";
import { Button, Input, Grid } from "@chakra-ui/react";
import store from "../store"

// import observer from mobx-react
import { observer } from 'mobx-react'

function TodoAdd() {
  return (
    <Grid pt={2} templateColumns="5fr 1fr" columnGap="3">
      <Input onChange={(e) => store.newTodo = e.target.value} placeholder="New todo" />
      <Button onClick={() => store.addTodo()}>Add Todo</Button>
    </Grid>
  );
}

export default observer(TodoAdd);
