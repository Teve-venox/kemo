<script setup>
import { ref } from "vue";
import { createUser } from "@/services/userService";

const name = ref("");

const addUser = async () => {
  await createUser({ name: name.value });
  name.value = "";
};
</script>

<template>
  <div>
    <h2>Create User</h2>

    <input v-model="name" placeholder="Enter name" />
    <button @click="addUser">Add User</button>
  </div>
</template>