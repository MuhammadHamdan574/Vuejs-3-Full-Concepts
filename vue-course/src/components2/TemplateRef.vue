<script setup>
import { onMounted, ref, watchEffect } from 'vue';
import TemplateRefChild from './TemplateRefChild.vue';

// Accessing Ref
// Same will be used which is used in a input field

// const inputRef = ref('Virat Kohli')

// gives whole element in console in which have applied inputRef
// console.log('InputRef value gives : ' , inputRef.value)

// When our page renders than automatially in my field focus will show through inputRef.value.focus() method.
// onMounted(()=>{
//     console.log('InputRef value gives : ' , inputRef.value)
//     inputRef.value.focus();

// })



// Watching Ref
// const inputRef = ref(null)
// watchEffect(() => {
//     console.log("WatchEffect Called")
//     console.log("InputRef value is : ", inputRef.value)
//     if (inputRef.value) {
//         console.log("InputRef value is : ", inputRef.value)
//         inputRef.value.focus();
//     }
//     else {
//         console.log("Not Mounted")
//     }
// })




// Ref inside v-for
// const students = ref(['hamdan' , 'ali' , 'umer'])
// const studentsRef = ref([])

// onMounted(()=>
// {
//     console.log('StudentsRef values gives : ' , studentsRef)
// })



// Function Ref
// const students = ref(['hamdan', 'ali', 'umer'])
// const elements = ref([])


// onMounted(()=>
// {
//     console.log('Elements values gives : ' , elements.value)
// })


// Ref on Component
const childcomponentRef = ref(null)
onMounted(()=>
{
    console.log("childcomponentRef value : " , childcomponentRef.value)
})


</script>
<template>

    <!-- Register Ref -->
    <!-- <div>
        <label for="username">Username : </label>
        <input type="text" name="" id="username" ref="inputRef">
    </div> -->


    <!-- Ref inside v-for -->
    <!-- <div>
        <h2 v-for="(student,i) in students" :key="i" ref="studentsRef">{{ student }}</h2>
     </div> -->


    <!-- Function Ref -->
    <!-- <div>
        <h2 v-for="(student, i) in students" :key="i" :ref="(el)=>(elements[i] = el)">{{ student }}</h2>
    </div> -->



    <!-- Ref on Component -->
    <TemplateRefChild ref="childcomponentRef"/>


</template>

<style></style>