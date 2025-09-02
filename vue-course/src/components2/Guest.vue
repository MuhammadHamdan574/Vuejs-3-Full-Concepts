<script setup>
import { inject } from 'vue';

// Inject
// const name =  inject('name');

//When there is no name in provide function , then it uses default value , Inject with default
// const name =  inject('name' , 'Rahul');

// Also send default function in which you return name value by default , and also pass true parameter compulsory
// const name =  inject('name' , ()=>'Hamdan Muzaffar' , true);


// Multiple inject
const name = inject('name');
const age = inject('age');
const course = inject('course');


//Inject Reactive State
const price = inject('price');

//Inject App Level Provide-Inject
// const website = inject('website')

</script>

<template>

    <div>
        Provide and Inject
    </div>
     <!-- Multiple inject -->
    <!-- <div>
        <h3>Guest name value from App component is : {{ name }}</h3>
        <h3>Guest age value from App component is : {{ age }}</h3>
        <h3>Guest CourseId value from App component is : {{ course.id}}</h3>
        <h3>Guest Course title value from App component is : {{ course.title}}</h3>
        <h3>Guest Course Instructor value from App component is : {{ course.instructor}}</h3>
        <h3>Guest Course Duration value from App component is : {{ course.duration}}</h3>
    </div> -->

    
    <!-- Using Reactive State Inject -->
    <!-- <h3>Price is : {{ price }}</h3> -->


    <!-- App Level Provide-Inject -->
    <!-- <h3>Website name is : {{ website }}</h3> -->

</template>

<style></style>