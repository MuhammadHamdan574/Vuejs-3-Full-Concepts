<script setup>
import { inject } from 'vue';

const web = inject('website')
</script>

<template>
    <div>
        <h3>User Plugin Component 2 in which I'm using UserPluginComponent Globally through Plugins</h3>

        <!-- Plugins are used in any component without using any import statement -->



        <!-- Use Plugin-1 which is created in CustomPlugin file and this plugin is intalled in main.js file-->
         <h3 v-font-size>Plugins are used in any component without using any import statement</h3>


        <!-- Use Plugin-2 which is created in CustomPlugin file and this plugin is intalled in main.js file-->
        <UserPluginComponent />


        <!-- Use Plugin-3 which is created in CustomPlugin file and this plugin is intalled in main.js file-->
         <h3 v-color>Passing Customizable Opttion to Plugin</h3>


        <!-- Use Plugin-3 which is created in CustomPlugin file and this plugin is intalled in main.js file-->
         <h3>Provide inject in Plugin : {{ web }}</h3>


        
    </div>
</template>

<style></style>