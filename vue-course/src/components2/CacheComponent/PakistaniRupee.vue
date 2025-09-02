<script setup>
import { ref } from 'vue';
const pkrMoney = ref()
</script>

<template>
    <div>
        <h2>Pakistani Rupee to Indian Rupee Converter</h2>
        <div>
            <label for="pkrMoney">PKR : </label>
            <input type="text" name="" id="pkrMoney" v-model="pkrMoney">
        </div>

        <div>
            <p>
                INR : <span v-if="pkrMoney">{{ pkrMoney * 0.34}}</span>
            </p>
        </div>
    </div>
</template>

<style></style>