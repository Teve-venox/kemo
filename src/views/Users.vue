<script setup>
import { ref, onMounted } from "vue";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser
} from "@/services/userService";

const users = ref([]);
const name = ref("");
const email = ref("");
const editingId = ref(null);
const loading = ref(false);

// READ (GET) - Fetch data from API using lifecycle hook
const loadUsers = async () => {
  loading.value = true;
  try {
    users.value = await getUsers();
  } finally {
    loading.value = false;
  }
};

// CREATE (POST)
const addUser = async () => {
  if (!name.value.trim() || !email.value.trim()) return;
  loading.value = true;
  try {
    const newUser = await createUser({ name: name.value.trim(), email: email.value.trim() });
    users.value.push(newUser);
    name.value = "";
    email.value = "";
  } finally {
    loading.value = false;
  }
};

// DELETE
const removeUser = async (id) => {
  if (!confirm("Are you sure you want to delete this user?")) return;
  loading.value = true;
  try {
    await deleteUser(id);
    users.value = users.value.filter(user => user.id !== id);
  } finally {
    loading.value = false;
  }
};

// EDIT MODE
const editUser = (user) => {
  name.value = user.name;
  email.value = user.email;
  editingId.value = user.id;
};

// UPDATE (PUT)
const saveUser = async () => {
  if (!name.value.trim() || !email.value.trim()) return;
  loading.value = true;
  try {
    const updatedUser = await updateUser(editingId.value, { name: name.value.trim(), email: email.value.trim() });
    const index = users.value.findIndex(user => user.id === editingId.value);
    if (index !== -1) {
      users.value[index] = updatedUser;
    }
    editingId.value = null;
    name.value = "";
    email.value = "";
  } finally {
    loading.value = false;
  }
};

// CANCEL EDIT
const cancelEdit = () => {
  editingId.value = null;
  name.value = "";
  email.value = "";
};

// Lifecycle hook to fetch data on mount
onMounted(() => {
  loadUsers();
});
</script>

<template>
  <div class="crud-box">
    <h2>User Management</h2>

    <!-- FORM BOX -->
    <div class="form-box">
      <h3>{{ editingId ? 'Edit User' : 'Add New User' }}</h3>
      <input v-model="name" placeholder="Enter name" class="input-field" />
      <input v-model="email" type="email" placeholder="Enter email" class="input-field" />

      <div class="form-actions">
        <button v-if="!editingId" @click="addUser" :disabled="loading" class="btn add-btn">
          <span v-if="loading">Adding...</span>
          <span v-else>Add User</span>
        </button>

        <button v-else @click="saveUser" :disabled="loading" class="btn update-btn">
          <span v-if="loading">Updating...</span>
          <span v-else>Update User</span>
        </button>

        <button v-if="editingId" @click="cancelEdit" class="btn cancel-btn">Cancel</button>
      </div>
    </div>

    <!-- LOADING -->
    <div v-if="loading && !users.length" class="loading">Loading users...</div>

    <!-- USERS LIST BOX -->
    <div v-if="users.length" class="users-box">
      <div v-for="user in users" :key="user.id" class="user-card">
        <div class="user-info">
          <h4>{{ user.name }}</h4>
          <p>{{ user.email }}</p>
        </div>

        <div class="actions">
          <button @click="editUser(user)" class="btn edit-btn">Edit</button>
          <button @click="removeUser(user.id)" :disabled="loading" class="btn delete-btn">
            <span v-if="loading">Deleting...</span>
            <span v-else>Delete</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.crud-box {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  font-family: Arial, sans-serif;
  border: 2px solid #1e3a8a;
  border-radius: 10px;
  background-color: #0f172a;
  color: #e2e8f0;
}

.form-box {
  border: 2px solid #1e40af;
  padding: 20px;
  margin-bottom: 20px;
  border-radius: 8px;
  background-color: #1e293b;
}

.input-field {
  width: 100%;
  padding: 10px;
  margin-bottom: 10px;
  border: 1px solid #374151;
  border-radius: 4px;
  font-size: 16px;
  background-color: #374151;
  color: #e2e8f0;
}

.input-field::placeholder {
  color: #9ca3af;
}

.form-actions {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.btn {
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  transition: background-color 0.3s;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.add-btn {
  background-color: #1e40af;
  color: white;
}

.add-btn:hover:not(:disabled) {
  background-color: #1d4ed8;
}

.update-btn {
  background-color: #1e3a8a;
  color: white;
}

.update-btn:hover:not(:disabled) {
  background-color: #1e40af;
}

.cancel-btn {
  background-color: #475569;
  color: white;
}

.cancel-btn:hover {
  background-color: #64748b;
}

.edit-btn {
  background-color: #1e40af;
  color: white;
}

.edit-btn:hover {
  background-color: #1d4ed8;
}

.delete-btn {
  background-color: #dc2626;
  color: white;
}

.delete-btn:hover:not(:disabled) {
  background-color: #b91c1c;
}

.loading {
  text-align: center;
  padding: 20px;
  font-size: 18px;
  color: #cbd5e1;
}

.users-box {
  border: 2px solid #1e40af;
  padding: 20px;
  border-radius: 8px;
  background-color: #1e293b;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.user-card {
  border: 1px solid #374151;
  padding: 15px;
  border-radius: 8px;
  background-color: #334155;
  box-shadow: 0 2px 4px rgba(0,0,0,0.3);
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: all 0.3s ease;
  cursor: pointer;
}

.user-card:hover {
  background-color: #475569;
  box-shadow: 0 4px 8px rgba(0,0,0,0.4);
  transform: translateY(-2px);
}

.user-info h4 {
  margin: 0 0 5px 0;
  color: #f1f5f9;
}

.user-info p {
  margin: 0;
  color: #cbd5e1;
}

.actions {
  display: flex;
  gap: 10px;
}
</style>