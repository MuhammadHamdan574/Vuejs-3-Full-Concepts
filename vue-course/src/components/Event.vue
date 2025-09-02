<template>
  <section>
    <h1>Event Component</h1>
    <button @click="getData('Button 1 is clicked now')">Click me</button>
    <button @dblclick="getData('Button 2 is double clicked now')">Double click me</button>

    <button @click="increment()">Increment</button>
    <button @click="decrement()">Decrement</button>

    <h2>{{ count }}</h2>
  </section>
</template>

<script>
export default {
  name: "Home",
  data() {
    return {
      count: 0 // Define count as a reactive property
    };
  },
  methods: {
    getData(data) {
      alert(data);
    },
    increment() {
      this.count = this.count + 1; // Update the reactive count
    },
    decrement() {
      this.count = this.count - 1; // Update the reactive count
    }
  }
};
</script>