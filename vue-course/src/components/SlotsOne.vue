<template>

    <SlotOne>
        <template v-slot:header>
            <h1>Peter</h1>
        </template>
        <template v-slot:main>
            <p>Code step by step</p>
        </template>
        <template v-slot:footer>
            <button>Buy Now</button>
        </template>
    </SlotOne>
</template>

<script>
import SlotOne from './SlotsTwo.vue'
export default {
    name: 'Home',
    components: {
        SlotOne
    }
}
</script>