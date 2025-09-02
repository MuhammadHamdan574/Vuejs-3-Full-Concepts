<script setup>
import { ref } from 'vue';

const btnRed = ref('red');
function CustomBtnClick() {
    console.log('Custom button is Clicked')
}
</script>

<template>

    <h2>Custom Component</h2>

    <!-- Attribute Inheritance - Nested Component Inheritance -->
    <!-- Merging done in class attribute only , when element is not in the container-->
    <!-- <button class="btn">Custom Button</button> -->

    <!-- Parent Comp provided Id has high priority than Child Comp , than it only shows Parent Comp Id -->
    <!-- <button id="btnId">Click3</button> -->
    <!-- <button id="btn786">Custom Button</button> -->

    <!-- Merging also done in style attribute -->
    <!-- <button :style="{color:btnRed}">Click3</button> -->

    <!-- Merging also done in events attribute , first Child Comp event fired than Parent Comp event fired-->
    <!-- <button @click="CustomBtnClick">Click4</button> -->



</template>

<style></style>