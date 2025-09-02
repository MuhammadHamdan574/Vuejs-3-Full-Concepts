<template>
    <section>
        <h1>Send data Child to Parent</h1>
        <ChildPassData :getUserName="getUserName"/>

        <h2>Username is from child component : {{ name }}</h2>
    </section>
</template>

<script>
import ChildPassData from "./ChildPassData.vue";
export default {
    name: "Parent",
    data()
    {
        return{
            name:''
        }
    },
    components: {
        ChildPassData
    },
    methods:{
        getUserName(name){
            this.name = name
        }
    }
}
</script>