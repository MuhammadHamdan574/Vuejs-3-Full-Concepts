<script setup>

//Without using Composable , we duplicate this code and share in multiple files in which I need, due to this biolerplate code problem occurs

// import {ref , onMounted , onUnmounted} from 'vue'
// import { faker } from '@faker-js/faker';

// let firstName = ref()
// let lastName = ref()

// function updateName() {
//     firstName.value = faker.person.firstName()
//     lastName.value = faker.person.lastName()
// }

// onMounted(()=>window.addEventListener('mousemove' , updateName))
// onUnmounted(()=>window.removeEventListener('mousemove' , updateName))





// Using Composable Function

import { useName } from './composables/name';
const { firstName, lastName } = useName();





// Composable Function with Argument

// import { useFetch } from './composables/fetch';
// let url = 'https://jsonplaceholder.typicode.com/users'
// const { data, error } = useFetch(url)

// function changeUrl() {
//     url = 'https://dummyjson.com/todos'
// }




// Composable Function with Ref , it is useable because if url change then it updates the url in UI , otherwise through assiging url through let or var it becomes a simple variable  , when I change url through button it doesn't change the url in UI because it is taking url as a string and doesn't update the state
import { ref } from 'vue';
import { useFetch } from './composables/fetch1';
let url = ref('https://jsonplaceholder.typicode.com/users/3')
const { data, error } = useFetch(url)

function changeUrl() {
    url.value = 'https://dummyjson.com/todos/2'
}


</script>


<template>
    <!-- Composables -->
    <!-- <div>
        <h2>Hello Component for Composables</h2>
        <h3>Fullname is : {{ firstName }} {{ lastName }}</h3>
    </div> -->




    <!--  Composable Function with Argument -->
  
    <!-- <section>
          <div v-if="error">
        OOPS! , Error Encountered : {{ error }}
    </div>

    <div v-else-if="data">
        <pre>{{ data }}</pre>
    </div>

    <div v-else>
        <pre>Loading.....</pre>
    </div>

    <button @click="changeUrl">Change Url</button>
    </section> -->





     <!--  Composable Function with Ref -->
  
    <section>
          <div v-if="error">
        OOPS! , Error Encountered : {{ error }}
    </div>

    <div v-else-if="data">
        <pre>{{ data }}</pre>
    </div>

    <div v-else>
        <pre>Loading.....</pre>
    </div>

    <button @click="changeUrl">Change Url</button>


    </section>

</template>

<style></style>