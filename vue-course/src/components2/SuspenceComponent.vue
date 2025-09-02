<script setup>
import { ref } from 'vue';

const data = ref(null)
const error = ref(null)

try {
    const res = await fetch('https://jsonplaceholder.typicode.com/users')
    const resData = await res.json()
    data.value = resData
} catch (error) {
    error.value = error
}

</script>

<template>
    <div>
        <h3 v-if="data">{{ data }}</h3>
        <h3 v-if="error">{{ error }}</h3>
    </div>
</template>