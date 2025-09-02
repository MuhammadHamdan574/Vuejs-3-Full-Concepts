<script setup>
import { ref , watch } from 'vue';
const heartBeat = ref(85)

//Watcher

watch(heartBeat , (newHeartBeat , oldHeartBeat)=>
{
    console.log("New Hearbeat is : " , newHeartBeat)
    console.log("Old Hearbeat is : " , oldHeartBeat)

    if (newHeartBeat >=120) {
        alert("Calm down.....Take Deep Breath....Breath in....Breath out..")
    }
})
</script>


<template>
  <section>
    <h1>Heart Rate Tracking System</h1>
    <h3>Heart Beats per Minute: {{ heartBeat }}</h3>
    <button @click="heartBeat+=5">Increase</button>
    <button @click="heartBeat-=5">Decrease</button>
  </section>
</template>
