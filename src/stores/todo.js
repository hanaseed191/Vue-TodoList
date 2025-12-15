import { defineStore } from "pinia";
import axios from "axios";
const BASE_URL = "https://68ea64bef1eeb3f856e71fb9.mockapi.io/";
export const useTodoStore = defineStore("todo", {
  state: () => ({
    list: [],
    selectedTodo: {},
    statuses: ["Pending", "Doing", "Done"],
  }),
  actions: {
    async loadTodos() {
      try {
        const response = await axios.get(`${BASE_URL}/TodoList`);
        this.list = response.data;
        console.log("load todo list complete");
      } catch (error) {
        console.log("Error", error);
      }
    },
    async loadTodo(id) {
      try {
        const response = await axios.get(`${BASE_URL}/TodoList/${id}`);
        this.selectedTodo = response.data;
        console.log("load todo list complete");
      } catch (error) {
        console.log("Error", error);
      }
    },
    async addTodo(todoText) {
      const bodyData = {
        name: todoText,
        status: "Pending",
      };

      try {
        const response = await axios.post(`${BASE_URL}/TodoList`, bodyData);
        console.log("add todo complete");
        console.log(response.data);
        this.list.push(response.data); //เพิ่มแบบไม่ต้อง Call Api ใหม่ เป็นการต่อท้ายเลย
      } catch (error) {
        console.log("Error", error);
      }
    },
    async editTodo(todoData, id) {
      // {
      //   name: 'Text',
      //   status: 'Doing'
      // }
      try {
        const response = await axios.put(
          `${BASE_URL}/TodoList/${id}`,
          todoData
        );
        console.log("edit todo complete");
      } catch (error) {
        console.log("Error", error);
      }
    },
    async removeTodo(id) {
      try {
        const response = await axios.delete(`${BASE_URL}/TodoList/${id}`);
        console.log("delete todo complete");
      } catch (error) {
        console.log("Error", error);
      }
    },
  },
});
