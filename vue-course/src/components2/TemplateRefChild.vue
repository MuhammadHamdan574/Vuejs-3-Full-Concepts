<script setup>
import { ref } from 'vue'
const count = ref(10)
const a = 30

function increaseCount() {
    count.value++
}

// deineExpose func() , used for when we want to access this child component data in Parent Component through ref
defineExpose({
    count , a , increaseCount
})


</script>

<template>
    <div>

        <h2>TemplateRef Child Component</h2>
        <h3>Count : {{ count }}</h3>
        <h3>a value is : {{ a }}</h3>
        <button @click="increaseCount">Increase</button>
    </div>
</template>

<style>
</style>