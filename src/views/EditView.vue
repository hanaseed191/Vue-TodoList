<script setup>
import { onMounted, ref, reactive } from "vue";
import { useTodoStore } from "../stores/todo";
import { useRouter, useRoute, RouterLink } from "vue-router";

const todoStore = useTodoStore();
const route = useRoute();
const router = useRouter();

const todoId = ref(-1);
const todoData = reactive({
  name: "",
  status: "",
});

const editTodo = async (todoData, todoId) => {
  await todoStore.editTodo(todoData, todoId);
  alert("update completed");
  router.push({
    name: "home",
  });
};
const isLoaded = ref(false);

onMounted(async () => {
  try {
    todoId.value = parseInt(route.params.id);
    await todoStore.loadTodo(todoId.value);
    todoData.name = todoStore.selectedTodo.name;
    todoData.status = todoStore.selectedTodo.status;
    isLoaded.value = true;
  } catch (error) {
    console.log("error", error);
  }
});
</script>

<template>
  <div>
    Edit View

    <RouterLink :to="{ name: 'home' }"> Back </RouterLink>

    <div v-if="isLoaded">
      <div>Name</div>
      <input type="text" v-model="todoData.name" />
      <div>Status</div>
      <select v-model="todoData.status">
        <option
          v-for="status in todoStore.statuses"
          :key="status"
          :value="status"
        >
          {{ status }}
        </option>
      </select>
      <button @click="editTodo(todoData, todoId)">Update</button>
    </div>
  </div>
</template>
