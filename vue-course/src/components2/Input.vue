<script setup>
const props = defineProps({ modelValue: String , modelModifiers:{default:()=>{}},})    //In Vue 3, modelValue is the default prop used for v-model binding
const emit = defineEmits(['update:modelValue'])     //'update:modelValue' is what allows two-way binding with v-model in the parent component

// v-model Modifiers
function emitValue(e) {
    let value = e.target.value;
    if (props.modelModifiers.trim) {
        value = value.trim();
    }
    emit('update:modelValue' , value)
    
}
</script>
<template>

    <section>
        <input type="text" name="" id="" :style="{ backgroundColor: 'pink', color: 'white' }" :value="modelValue"
            @input="emitValue"><br><br>
    </section>
</template>

<style></style>