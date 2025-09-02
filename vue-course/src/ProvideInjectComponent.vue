<script setup>
import { inject } from 'vue';
const friendsList = inject("friends")
const employeeList = inject("employee")
</script>


<template>
    <h3>Injecting Array</h3>
<ul v-for="(friend , index) in friendsList" :key="index">
    <li>{{ friend }}</li>
</ul><hr>

    <h3>Injecting Array of Objects</h3>
<ul v-for="(employee , index) in employeeList" :key="index">
    <li>{{ employee }}</li>
</ul>

</template>