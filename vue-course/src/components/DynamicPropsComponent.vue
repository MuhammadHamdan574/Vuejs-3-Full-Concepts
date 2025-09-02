<script setup>
const props = defineProps(['firstName' , 'lastName'])
</script>

<template>
   <h2> FirstName is : {{ firstName }} <br></br></h2>
   <h2> LastName is : {{ lastName }}</h2>
</template>