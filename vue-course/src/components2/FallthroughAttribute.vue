<script setup>
import CustomButton from './CustomButton.vue'
import { ref , useAttrs} from 'vue';

const btnRed = ref('red');
function helloBtnClick() {
    console.log('Hello button is Clicked')
}

//Accessing Fallthrough Attributes in Javascript
const attrs = useAttrs()
console.log("attrs gives :" , attrs)

</script>


<!-- Disabling Attribute Inheritance , used to remove attribute which is provided from Parent Component-->
<!-- <script>
export default {
    inheritAttrs: false,
}
</script> -->

<template>

    <!-- In Vue.js, fallthrough attributes are attributes (e.g., class, style, id, or v-on listeners like @click) -->
    <!-- <h3>Fallthrough Attribute</h3> -->
    <!-- Merging Attribute Topic -->
    <!-- Attribute Inheritance in root element -->
    <!-- <div>
        <button>Click</button>       
    </div> -->

    <!-- Merging done in class attribute only , when element is not in the container-->
    <!-- <button class="btn">Click2</button><br><br> -->

    <!-- Parent Comp provided Id has high priority than Child Comp , than it only shows Parent Comp Id -->
    <!-- <button id="btnId">Click3</button> -->

    <!-- Merging also done in style attribute -->
    <!-- <button :style="{color:btnRed}">Click3</button> -->

    <!-- Merging also done in events attribute , first Child Comp event fired than Parent Comp event fired-->
    <!-- <button @click="helloBtnClick">Click4</button> -->

    <!-- Attribute Inheritance - Nested Component Inheritance -->
    <!-- <CustomButton/> -->


    <!-- Disabling Attribute Inheritance -->
    <!-- <button>Click5</button> -->

    <!-- $attrs Object , is used when we disbaled Attribute Inheritance from Parent Component , this helps to access disabled attribute values-->
    <!-- <h2>Fallthrough Attributes : {{ $attrs }}</h2> -->

    <!-- When you need attribute value in a specific tag or element not in a whole div , first you need to Disabled the Attribute Inheritance than it can be achieved -->
    <!-- <div>
        <button>Click6</button>
        <button v-bind="$attrs">Click7</button>
    </div> -->


    <!-- Attribute Inheritance on multiple root nodes -->
     <!-- <h1>Hello1</h1>
     <h1 v-bind="$attrs">Hello1</h1>
     <h1>Hello3</h1> -->

    <!-- Accessing Fallthrough Attributes in Javascript -->
    <h2>Hello</h2>


</template>

<style></style>