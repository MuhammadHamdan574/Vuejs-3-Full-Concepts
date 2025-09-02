<script setup>
import { reactive } from 'vue';
const initialState = reactive({count:0})
</script>


<template>
    <h2>The Count value is : {{ initialState.count }}</h2>
    <button @click="initialState.count++">Increment</button>
    <button @click="initialState.count--">Decrement</button>
</template>