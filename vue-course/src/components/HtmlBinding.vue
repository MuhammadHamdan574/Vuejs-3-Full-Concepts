<template>
    <section>
        <h1>{{ text }}</h1>
        <div v-html="tag1 + tag2 + tag3"></div>
    </section>
</template>

<script>
export default {
    name: "Home",
    data() {
        return {
            text: "anil Sidhu",
            tag1: "<h2>Hamdan is working </h2>",
            tag2: "<h2>Ali is working</h2>",
            tag3: "<h4>Hamza is working</h4>",
        };
    },
};
</script>
