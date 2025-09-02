<!-- Working with Reactivity -->
<script setup>
import { inject } from 'vue';

let count = inject('count')

let increaseCount = inject('increaseCount') 
</script>

<template>
    <div>
        <h2>Guest 1 count is : {{ count }}</h2>

        <!-- Mutating Count value from Inject Component - We need to avoid this -->
        <!-- <button @click="()=>count++">Increase from Guest 1</button> -->

        <!-- This will update count because here we provide the function , not the exact ref count  , and it is better Approch than to change directly through count ref-->
        <button @click="increaseCount">Increase from Guest 1</button>
    </div>
</template>

<style></style>