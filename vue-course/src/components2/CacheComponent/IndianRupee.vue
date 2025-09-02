<script setup>
import { ref } from 'vue';
const rupeeMoney = ref()
</script>

<template>
    <div>
        <h2>Indian Rupee to Dollar Converter</h2>
        <div>
            <label for="rupeeMoney">INR : </label>
            <input type="text" name="" id="rupeeMoney" v-model="rupeeMoney">
        </div>

        <div>
            <p>
                Dollar : <span v-if="rupeeMoney">{{ rupeeMoney / 81.29 }}</span>
            </p>
        </div>
    </div>
</template>

<style></style>