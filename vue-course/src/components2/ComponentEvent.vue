<!-- Child Component -->
<script setup>
import BaseInput from './BaseInput.vue';
import CustomInput from './CustomInput.vue';
import Input from './Input.vue';
import { ref } from 'vue';

const name = ref('')
const course = ref('')
const fname = ref('')
const lname = ref('')
</script>

<template>

    <section>
        <!-- Pass Data from Child Component to Parent Component throught $emit method   -->
        <!-- <button @click="$emit('increaseCounter')">Increase</button> -->

        <!-- Event Argument , increase by 11-->
        <!-- <button @click="$emit('increaseCounter', 11)">Increase By 11</button> -->

        <!-- Event Validation , also pass data from Child component to Parent component -->
        <!-- <form @submit.prevent="$emit('fsubmit' , name)">
            <label for="name">Name</label><br><br>
            <input type="text" name="" id="name" v-model="name">
            <button type="submit">Submit</button>
        </form> -->


        <!-- Custom event with v-model , want to make v-model dynamic -->
        <form>

            <!-- BaseInput  , Method-1-->
            <!-- <BaseInput v-model="name" />
            <BaseInput v-model="course" /> -->

            <!-- CustomInput Method-2-->
            <!-- <CustomInput v-model="name"/>
            <CustomInput v-model="course"/> -->
        </form>


        <!-- v-model Argument -->
        <form @submit.prevent>
            <!-- <BaseInput v-model:first-name ="fname"/> -->
        </form>


        <!-- Multiple v-model Binding -->
        <form>
            <!-- <BaseInput v-model:first-name="fname" v-model:last-name="lname" /> -->
            <!-- <CustomInput v-model:first-name="fname" v-model:last-name="lname" v-model:Name="name" v-model:Course="course"/> -->
        </form>


        <!-- v-model Modifiers -->
        <!-- <Input v-model.trim="fname"/> -->
    </section>

</template>

<style></style>