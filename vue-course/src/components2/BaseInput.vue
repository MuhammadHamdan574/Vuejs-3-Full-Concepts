<script setup>
// const props = defineProps({ modelValue: String })    //In Vue 3, modelValue is the default prop used for v-model binding
// const emit = defineEmits(['update:modelValue'])     //'update:modelValue' is what allows two-way binding with v-model in the parent component


// v-model Argument
// const props = defineProps({ firstName: String})    
// const emit = defineEmits(['update:firstName'])     


// Multiple v-model Binding
const props = defineProps({ firstName: String, lastName: String })    
const emit = defineEmits(['update:firstName', 'update:lastName'])    

</script>
<template>

    <section>
        <!-- Custom event with v-model , want to make v-model dynamic -->
        <!-- <input type="text" name="" id="" :style="{ backgroundColor: 'red', color: 'white' }" :value="modelValue"
            @input="$emit('update:modelValue', $event.target.value)"><br><br> -->


        <!-- v-model Argument -->
        <!-- <input type="text" name="" id="" :style="{ backgroundColor: 'green', color: 'white' }" :value="firstName"
            @input="$emit('update:firstName', $event.target.value)"><br><br>
 -->

        <!-- Multiple v-model Binding -->
        <input type="text" name="" id="" :style="{ backgroundColor: 'green', color: 'white' }" :value="firstName"
            @input="$emit('update:firstName', $event.target.value)"><br><br>
        <input type="text" name="" id="" :style="{ backgroundColor: 'green', color: 'white' }" :value="lastName"
            @input="$emit('update:lastName', $event.target.value)"><br><br>



    </section>
</template>

<style></style>