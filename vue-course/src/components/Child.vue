<template>
  <section>
    <h1>Child Component</h1>
    <h2>{{ name }}</h2>
    <h2>{{ user.name }} - {{ user.email }}</h2>
  </section>
</template>

<script>
export default {
  name: "Child",
  props: {
    name: String,
    user: Object,
  },
};
</script>

