    <script setup >
    import { ref } from 'vue';
    let count =ref(0)

    const incrementCounter = () =>count.value++
    const decrementCounter = () =>count.value--


    </script>

    <template>
        <h2>Count : {{count }}</h2>
        <!-- <button v-on:click="count++">Increment</button> -->
        <!-- <button @:click="count--">Decrement</button> -->

        <button @:click="incrementCounter">Increment</button>
        <button @:click="decrementCounter">Decrement</button>
    </template>