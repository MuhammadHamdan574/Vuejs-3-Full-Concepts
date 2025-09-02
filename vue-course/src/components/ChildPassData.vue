<template>
    <section>
        <h2>Child Component</h2>
        <button @click="getUserName(userName)">Send data to Parent Component</button>
    </section>
</template>

<script>
export default {
    name: "Child",
    data() {
        return {
            userName: "Hamdan Muzaffar"
        }
    },
    props:{
        getUserName:Function
    }
}
</script>