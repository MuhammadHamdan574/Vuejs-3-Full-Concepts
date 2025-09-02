<script setup>
import { inject } from 'vue';

const myInjectionKey = inject('myInjectionKey')
</script>

<template>
    <div>
        <h2>InjectionKey gives : {{ myInjectionKey }}</h2>
        <h3>Cart is : {{ myInjectionKey.cart }}</h3>
        <h3>Product is : {{ myInjectionKey.product }}</h3>
    </div>
</template>

<style></style>