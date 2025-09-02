<script setup>
import { ref ,onActivated, onDeactivated } from 'vue';
const dollarMoney = ref()


// Lifecycle of Cache Instance , when place this component inside the KeepAlive component , then it would track these lifecycle hooks
onActivated(()=>{
console.log('Dollar Activited')
})

onDeactivated(()=>{
console.log('Dollar Deactivited')

})
</script>

<template>
    <div>
        <h2>Dollar to Indian Rupee Converter</h2>
        <div>
            <label for="dollarMoney">Dollar : </label>
            <input type="text" name="" id="dollarMoney" v-model="dollarMoney">
        </div>

        <div>
            <p>
                INR : <span v-if="dollarMoney">{{ dollarMoney * 81.29 }}</span>
            </p>
        </div>
    </div>
</template>

<style></style>