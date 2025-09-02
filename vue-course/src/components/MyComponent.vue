<script setup>
const message = "I'm working with Vue js"

function add(a,b) {
    return a+b
}
</script>

<template>
<p>The message is = {{ message }}</p>    
<h2>Add two numbers : {{ add(45,867) }}</h2>
</template>

<style>

</style>