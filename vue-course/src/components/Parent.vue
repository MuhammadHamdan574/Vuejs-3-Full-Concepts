<template>
    <section>
        <h2>Parent Component</h2>
        <Child :name="name" :user="user" />
    </section>
</template>

<script>
import Child from "./Child.vue";

export default {
    name: "Parent",
    components: {
        Child,
    },
    data() {
        return {
            name: "Hamza Khalid",
            user: {
                name: "bruce",
                email: "bruce123456@gmail.com",
            },
        };
    },
};
</script>