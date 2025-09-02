<script setup>
import { defineAsyncComponent, ref } from 'vue';
 

// Async Component

const ShowUserComp = ref(true)
const AsyncUserComp = defineAsyncComponent(()=>
import('./AsyncComponent.vue')
)


</script>

<template>
    <div>
        <h2>AsyncComponent2</h2>
        <button @click="ShowUserComp=!ShowUserComp">Show/Hide User Component</button>
    <AsyncUserComp v-if="ShowUserComp"/>
    </div>
</template>

<style></style>