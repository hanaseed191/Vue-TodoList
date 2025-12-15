<script setup>
import { useTodoStore } from "@/stores/todo";
import { RouterLink } from "vue-router";
import { onMounted, ref } from "vue";

const todoStore = useTodoStore();
const todoText = ref("");
const isLoading = ref(false);
onMounted(async () => {
  isLoading.value = true;
  await todoStore.loadTodos();
  isLoading.value = false;
});

const addTodo = async (todoText) => {
  try {
    isLoading.value = true;
    await todoStore.addTodo(todoText); //เพิ่ม todos แล้วทำการ reload api ใหม่อีกครั้ง
    await todoStore.loadTodos();
    isLoading.value = false;
  } catch (error) {
    console.log("Error", error);
  }
};
const editStatus = async (todoId, todoData) => {
  try {
    isLoading.value = true;
    const updateData = {
      name: todoData.name,
      status: todoData.status,
    };
    await todoStore.editTodo(updateData, todoId);
    isLoading.value = false;
  } catch (error) {
    console.log("Error", error);
  }
};
const deleteToto = async (todoId) => {
  try {
    isLoading.value = true;
    await todoStore.removeTodo(todoId);
    await todoStore.loadTodos();
    isLoading.value = false;
  } catch (error) {
    console.log("Error", error);
  }
};
</script>

<template>
  <div>Home View</div>
  <h2 v-if="isLoading">Is Loading...</h2>
  <div>
    <input type="text" v-model="todoText" />
    <button @click="addTodo(todoText)">Add</button>
  </div>
  <ul>
    <li v-for="(todo, index) in todoStore.list">
      {{ index + 1 }} {{ todo.name }}
      <select v-model="todo.status" @change="editStatus(todo.id, todo)">
        <option>Select Status</option>
        <option v-for="status in todoStore.statuses" :value="status">
          {{ status }}
        </option>
      </select>
      <RouterLink :to="{ name: 'todo-edit', params: { id: todo.id } }">
        <button>Edit</button>
      </RouterLink>
      <button @click="deleteToto(todo.id)">Delete</button>
    </li>
  </ul>
</template>
