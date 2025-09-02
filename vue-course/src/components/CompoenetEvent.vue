<script setup>
</script>

<!-- Send data from child to parent component --> 
<template>
    <button @click="$emit('incrementCounter')">+</button>
</template>