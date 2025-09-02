<!-- PropsVue Child Component -->

<script setup>
import { Person } from '@/Services/Person';

// const props = defineProps(['fullname' , 'firstName' , 'lastName'])

// const props = defineProps({
//     fullname : String,
//     age : Number
// })

// const props =  defineProps({
//     fullname:{
//         type : String,
//         required : true,
//         default : 'Junaid Jamshed'
//     },
//     age:Number
// })

// Boolean Casting
// const props = defineProps({
//     isLogout : Boolean
// })

//Array and Object
// const props = defineProps({
//     cities : Array
// })
// const props = defineProps({
//     employee: Object
// })


// Custom Validator
// const props = defineProps({
//     firstname: {
//         type: String,
//         // Value will be shown in UI but warning in console show's , when we provide except that value
//         // validator(propValue) {
//         //     return ["Hamdan"].includes(propValue)
//         // }
//         validator : (propValue) => ["Hamdan"].includes(propValue)
//     },
//     lastname: {
//         type: String,
//         // Value will be shown in UI but warning in console show's , when we provide except that value
//         validator(propValue) {
//             return ["Muzaffar"].includes(propValue)
//         }
       
//     },
//     age:{
//         type : Number,
//         validator : (propValue) => propValue <= 45
//     },
// })


//Custom Class
const props = defineProps({
author:Person
})


</script>

<template>
    <section>
        <!-- Static Props -->
        <!-- <h3>Fullname is : {{ fullname }}</h3><br> -->

        <!-- Dynamic Props -->
        <!-- <h3>Firstname is : {{ firstName }}</h3><br>
        <h3>Lastname is : {{ lastName }}</h3><br> -->

        <!-- Props Validation -->
        <!-- <h3>Fullname is : {{ fullname }}</h3>
         <h3>Age is : {{ age }}</h3> -->

        <!-- Booleans Casting -->
        <!-- <h3>Logout gives : {{ isLogout }}</h3> -->

        <!-- Array and Object -->
        <!-- <div>
                <h3>Cities :</h3>
                <p v-for="city in cities" :key="city">{{ city }}</p>
             </div> -->

        <!-- <div>
            <h3>Employee Details</h3>
            <p>{{ employee }}</p>
        </div> -->


        <!-- Custom Validator -->
        <!--<h3>Firstname is : {{ firstname }}</h3>
        <h3>Lastname is : {{ lastname }}</h3>
        <h3>Age is : {{ age }}</h3> -->


        <!-- Custom Class -->
         <h3>Author person name : {{ author.fname }}  {{ author.lname }}</h3>

    </section>
</template>

<style></style>