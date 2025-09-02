<script setup>
import { computed } from 'vue';

// const props = defineProps({ modelValue: String })    //In Vue 3, modelValue is the default prop used for v-model binding
// const emit = defineEmits(['update:modelValue'])     //'update:modelValue' is what allows two-way binding with v-model in the parent component

// const value = computed({
//     get(){
//         return props.modelValue
//     },
//     set(value){
//         emit("update:modelValue" , value)
//     }
// })


// Multiple v-model Binding throught computed property
const props = defineProps({ firstName: String, lastName: String, Name: String, Course: String })    //In Vue 3, modelValue is the default prop used for v-model binding
const emit = defineEmits(['update:firstName', 'update:lastName', 'update:Name', 'update:Course'])     //'update:modelValue' is what allows two-way binding with v-model in the parent component

// Computed
const firstNameModel = computed({
    get: () => props.firstName,
    set: (val) => emit("update:firstName", val),
});

const lastNameModel = computed({
    get: () => props.lastName,
    set: (val) => emit("update:lastName", val),
});

const nameModel = computed({
    get: () => props.Name,
    set: (val) => emit("update:Name", val),
});

const courseModel = computed({
    get: () => props.Course,
    set: (val) => emit("update:Course", val),
});

</script>
<template>

    <section>
        <!-- Custom event with v-model , want to make v-model dynamic -->
        <!-- <input type="text" name="" id="" :style="{ backgroundColor: 'red', color: 'white'}" v-model="value"><br><br> -->

        <!-- Multiple v-model Binding -->
        <input type="text" placeholder="First Name" v-model="firstNameModel" /><br /><br />
        <input type="text" placeholder="Last Name" v-model="lastNameModel" /><br /><br />
        <input type="text" placeholder="Name" v-model="nameModel" /><br /><br />
        <input type="text" placeholder="Course" v-model="courseModel" /><br /><br />
    </section>
</template>

<style></style>