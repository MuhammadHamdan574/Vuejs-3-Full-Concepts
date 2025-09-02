<script setup>
import Dollar from './Dollar.vue';
import IndianRupee from './IndianRupee.vue';
import PakistaniRupee from './PakistaniRupee.vue';
import { ref , KeepAlive} from 'vue';

const currentTab = ref('IndianRupee')
const Tabs = {
    IndianRupee, PakistaniRupee, Dollar
}




</script>

<template>
    <div>
         <!-- <button @click="currentTab = 'IndianRupee'">INR to Dollar</button>
        <button @click="currentTab = 'Dollar'">Dollar to INR</button>
        <button @click="currentTab = 'PakistaniRupee'">PKR to INR</button> -->

        <!-- Using Dynamic Component -->
        <!-- <component :is="Tabs[currentTab]"/> -->
        


        <!-- KeepAlive used to make Component values cached and preserved while switching to another component no matters -->
        <button @click="currentTab = 'IndianRupee'">INR to Dollar</button>
        <button @click="currentTab = 'Dollar'">Dollar to INR</button>
        <button @click="currentTab = 'PakistaniRupee'">PKR to INR</button>

        <KeepAlive>
            <component :is="Tabs[currentTab]"/>
        </KeepAlive>



        <!-- KeepAlive include specific Component  -->
        <!-- <button @click="currentTab = 'IndianRupee'">INR to Dollar</button>
        <button @click="currentTab = 'Dollar'">Dollar to INR</button>
        <button @click="currentTab = 'PakistaniRupee'">PKR to INR</button>
     -->
        <!--Only Dollar would be cached -->
        <!-- <KeepAlive include="Dollar">    
            <component :is="Tabs[currentTab]"/>
        </KeepAlive> -->
        




        <!-- KeepAlive exclude specific Component  -->
        <!-- <button @click="currentTab = 'IndianRupee'">INR to Dollar</button>
        <button @click="currentTab = 'Dollar'">Dollar to INR</button>
        <button @click="currentTab = 'PakistaniRupee'">PKR to INR</button>
     -->
        <!--Only Dollar would not be cached -->
        <!-- <KeepAlive exclude="Dollar">    
            <component :is="Tabs[currentTab]"/>
        </KeepAlive> -->





        <!-- KeepAlive include/exclude multiple Component  - using an Array-->
        <!-- <button @click="currentTab = 'IndianRupee'">INR to Dollar</button>
        <button @click="currentTab = 'Dollar'">Dollar to INR</button>
        <button @click="currentTab = 'PakistaniRupee'">PKR to INR</button>
     -->
        <!--Only Dollar would be cached -->
        <!-- <KeepAlive :include="['Dollar' , 'PakistaniRupee']">    
            <component :is="Tabs[currentTab]"/>
        </KeepAlive> -->
    </div>
</template>