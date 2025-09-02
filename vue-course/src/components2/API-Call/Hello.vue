<script setup>
import { ref } from 'vue'
import { getSingleUserData } from './composables/userApi.js'
// import { getAllUsersData } from './composables/userApi'
// import { postUserData } from './composables/userApi'
// import { updateUserData } from './composables/userApi'
// import { deleteUserData } from './composables/userApi'



// Get Single User Data
const url = ref('https://jsonplaceholder.typicode.com/users/')
const uid = ref(1)

const { userData, error } = getSingleUserData(url, uid)



// Get All Users Data
// const url = ref('https://jsonplaceholder.typicode.com/users')
// const { usersData, error } = getAllUsersData(url)




// Post User Data
// const url = ref('https://jsonplaceholder.typicode.com/users')

// // dummy new user
// const newUser = ref({
//     name: "Hamdan",
//     username: "hamdanvk",
//     email: "hamdan@example.com",
// })

// const { createdUser, error, loading, createUser } = postUserData(url, newUser)

// trigger post request on button click
// const submitUser = () => {
//     createUser()
// }




// Update User Data
// const userId = ref(1)   
// const name = ref("Ali")
// const email = ref("ali123@gmail.com")

// // Use composable
// const { updatedData, error, loading, updateUser } = updateUserData(
//   "https://jsonplaceholder.typicode.com/users",
//   userId,
//   { name, email }
// )

// // Submit handler
// const handleUpdate = async () => {
//   await updateUser()
// }





// Delete User Data
// const userId = ref(1)

// const { deletedData, error, loading, deleteUser } = deleteUserData(
//   "https://jsonplaceholder.typicode.com/users",
//   userId
// )

// // Submit handler
// const handleDelete = async () => {
//   await deleteUser()
// }

</script>

<template>

    <!-- Get Single User Data -->
    <div>
    <h2>Hello Component for API Calling</h2>

    <div v-if="error">❌ Error: {{ error.message }}</div>
    <div v-else-if="userData">
      <p><b>ID:</b> {{ userData.id }}</p>
      <p><b>Name:</b> {{ userData.name }}</p>
      <p><b>Username:</b> {{ userData.username }}</p>
      <p><b>Email:</b> {{ userData.email }}</p>
      <p><b>Phone:</b> {{ userData.phone }}</p>
      <p><b>Website:</b> {{ userData.website }}</p>
      <p><b>Company:</b> {{ userData.company?.name }}</p>
    </div>
    <div v-else>⏳ Loading user...</div>
  </div>





    <!-- Get All Users Data -->
    <!-- <div>
    <h2>All Users from API</h2>

    <div v-if="error">❌ Error: {{ error.message }}</div>
    <div v-else-if="usersData.length">
      <ul>
        <li v-for="user in usersData" :key="user.id">
          <b>{{ user.id }} - {{ user.name }}</b> <br />
          <span>📧 {{ user.email }}</span> | <span>🌐 {{ user.website }}</span>
        </li>
      </ul>
    </div>
    <div v-else>⏳ Loading users...</div>
  </div> -->







    <!-- Post User Data -->
    <!-- <div>
        <h2>Post New User</h2>

        <button @click="submitUser" :disabled="loading">
            {{ loading ? "⏳ Submitting..." : "➕ Create User" }}
        </button>

        <div v-if="error">❌ Error: {{ error.message }}</div>
        <div v-else-if="createdUser">
            <h3>✅ User Created!</h3>
            <p><b>ID:</b> {{ createdUser.id }}</p>
            <p><b>Name:</b> {{ createdUser.name }}</p>
            <p><b>Email:</b> {{ createdUser.email }}</p>
        </div>
    </div> -->




    <!-- Update User Data -->
     <!-- <div>
    <h2>Update User</h2>

    <button @click="updateUser" :disabled="loading">
        {{ loading ? "⏳ Updating..." : "✏️ Update User" }}
    </button>

    <div v-if="error">❌ Error: {{ error.message }}</div>
    <div v-else-if="updatedData">
        <h3>✅ User Updated!</h3>
        <p><b>ID:</b> {{ updatedData.id }}</p>
        <p><b>Name:</b> {{ updatedData.name }}</p>
        <p><b>Email:</b> {{ updatedData.email }}</p>
    </div>
</div> -->




<!-- Delete User Data -->
   <!-- <div>
    <h2>Delete User</h2>

    <button @click="handleDelete" :disabled="loading">
      {{ loading ? "⏳ Deleting..." : "🗑️ Delete User" }}
    </button>

    <div v-if="error">❌ Error: {{ error.message }}</div>
    <div v-else-if="deletedData">
      <h3>✅ User Deleted!</h3>
      <p><b>ID:</b> {{ deletedData.id }}</p>
    </div>
  </div> -->


</template>
