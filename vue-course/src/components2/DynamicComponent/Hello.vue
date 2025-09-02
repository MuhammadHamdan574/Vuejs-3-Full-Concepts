<script setup>
import Recent from './Recent.vue';
import Popular from './Popular.vue';
import Guest from './Guest.vue';
import { ref } from 'vue';

const currentTab = ref('Guest')
const Tabs = {
    Recent : Recent,
    Popular : Popular,
    Guest : Guest
}

</script>

<template>
    <div>
        <h2>Hello Component</h2>

        <!-- Without Dynamic Component , Conditionally Rendering-->
         <!-- <button @click="currentTab = 'Recent'">Recent</button>
         <button @click="currentTab = 'Popular'">Popular</button>
         <button @click="currentTab = 'Guest'">Guest</button>


        <Recent v-if="currentTab === 'Recent'"/>
        <Popular v-if="currentTab === 'Popular'"/>
        <Guest v-if="currentTab === 'Guest'"/> -->


        

        <!-- Dynamic Component  using v-bind:is  , secondly syntax :is , in bydefault component in Vuejs-->
         <!-- <button @click="currentTab = 'Recent'">Recent</button>
         <button @click="currentTab = 'Popular'">Popular</button>
         <button @click="currentTab = 'Guest'">Guest</button> -->

          <!-- Vue’s special element (component) that lets you render any component dynamically -->
         <!-- <component :is="Tabs[currentTab]"/> -->




         <!-- Dynamic Component with v-for -->
        <!-- Loop through the components (_) and render them -->
         <button v-for="(_ , tab) in Tabs" :key="tab" @click="currentTab = tab">
            {{ tab }} 
         </button>

         <!-- Vue’s special element that lets you render any component dynamically -->
         <component :is="Tabs[currentTab]"/>

    </div>
</template>

<style></style>