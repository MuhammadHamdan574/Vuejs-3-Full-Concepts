<script setup>
import { ref } from 'vue';

const users = ref(['Ali', 'Hanan', 'Talha'])
</script>

<template>

    <div>
        <h3 v-for="(user, i) in users" :key="i">{{ user }}</h3>
    </div>
    
</template>


<style></style>