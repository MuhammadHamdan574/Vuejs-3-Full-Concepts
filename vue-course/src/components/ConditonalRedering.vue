<script setup>
import { ref } from 'vue';

let isTrue = false;
let isFalse = true;
let peoples = ref(['hamdan' , 'musa' , 'umer'])

const movieLists = ref([
  ['Inception', 'Interstellar', 'Tenet', 'Dunkirk', 'Memento'],
  ['The Matrix', 'Matrix Reloaded', 'Matrix Revolutions', 'John Wick', 'Speed'],
  ['Iron Man', 'The Avengers', 'Captain America', 'Thor', 'Guardians of the Galaxy'],
  ['The Dark Knight', 'Batman Begins', 'The Dark Knight Rises', 'Joker', 'Man of Steel'],
  ['Titanic', 'Avatar', 'The Terminator', 'Aliens', 'True Lies'],
  ['Harry Potter 1', 'Harry Potter 2', 'Harry Potter 3', 'Harry Potter 4', 'Harry Potter 5'],
  ['The Godfather', 'The Godfather II', 'Scarface', 'Goodfellas', 'Casino'],
  ['Frozen', 'Moana', 'Encanto', 'Zootopia', 'Tangled']
])

const formData = ref({username: '' , password: ''})

</script>

<template>
<p v-if="isTrue">This is a dummy text from vue js</p>
<p v-else-if="isFalse">This is a dummy text2 from vue js</p>
<p v-else="isFalse">This is a dummy text3 from vue js</p><br/>

<p v-for="(person , index) in peoples" :key="index">{{person}}</p><br>

<!-- Nested for-loop -->
 <ul v-for="(movies , index) in movieLists" :key="index">
    <li v-for="(m , i) in movies" :key="i">{{m}}</li>
 </ul><br>


    <ul v-for="number in 5" :key="number">
        <li>{{ number }}</li>
    </ul><br>


    <!-- v-model    (2-way-binding) -->
    <form>
        <input type="text" placeholder="Enter your name" v-model="formData.username">
        <input type="password" placeholder="Enter your password" v-model="formData.password">
        <h1>{{ formData.username }}</h1>
        <h1>{{ formData.password }}</h1>
    </form>
</template> 