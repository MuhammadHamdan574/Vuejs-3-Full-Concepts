<script setup>
import { ref } from 'vue';
let usersList = ref(['Hamdan' , 'Ali' , 'Junaid' , 'Hamza' , 'Zeeshan'])
</script>


<template>
   <h1>Userslist is : {{ usersList}}</h1>
   <button v-on:click="usersList">UsersList</button>
   <button v-on:click="usersList.push('Hanan')">Add User</button>

</template>