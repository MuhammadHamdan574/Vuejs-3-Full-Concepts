<script setup>
import { ref } from 'vue'

defineOptions({
  inheritAttrs: false
})

const firstName = ref('Hamdan')
const lastName = ref('Muzaffar')

function Name() {
  return firstName.value + " " + lastName.value
}

setTimeout(() => {
  console.log("SetTimeOut called")
  console.log("FirstName is ", firstName)
  firstName.value = "Mansoor"
  console.log("FirstName is ", firstName)
}, 3000)
</script>

<template>
  <!-- <h2>{{ Name() }}</h2> -->

    
  <h3 :class="$attrs.class">Hello World!</h3>
</template>
