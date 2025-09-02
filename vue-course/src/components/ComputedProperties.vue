<script setup>
import { ref , computed } from 'vue';

let number = ref(7)

const squaredNumber = computed(() =>
{
    return number.value*number.value
})

</script>


<template>
    <h2>Original number : {{number }}</h2>
    <h2>Squared number : {{squaredNumber }}</h2>
</template>