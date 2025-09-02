<template>
    <section>
        <h1>Dynamic Components</h1>
        <button @click="tab='JavaComp'">Load Java</button>
        <button @click="tab='NodeComp'">Load Node</button>
        <button @click="tab='PhpComp'">Load Php</button>
       <component :is="tab"/>
    </section>
</template>

<script>
import JavaComp from './JavaComp.vue';
import NodeComp from './NodeComp.vue';
import PhpComp from './PhpComp.vue';

export default {
    name: "Home",
    components:{
        JavaComp,NodeComp,PhpComp
    },
    data(){
        return {
            tab:'JavaComp'
        }
    }
}
</script>