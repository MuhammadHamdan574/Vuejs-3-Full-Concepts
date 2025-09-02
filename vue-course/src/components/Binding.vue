<script setup>
const channel = "https://youtu.be/pg884pZFK0A?si=RE-z1hxbPHCy0aWk"
const image = "https://images.unsplash.com/photo-1615680022647-99c397cbcaea?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGdhbWVzfGVufDB8fDB8fHww"
const alt = "Just a random Image"
const imagewidth = 400
const imageheight = 400

const imgInfo =
{
    image : "https://images.unsplash.com/photo-1615680022647-99c397cbcaea?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGdhbWVzfGVufDB8fDB8fHww",
    alt : "Just a dummy Image",
    width : 400,
    height : 400,
}
</script>

<template>
    <!-- <a v-bind:href="channel">Docker course</a> -->
    <a :href="channel">Docker course</a><br/><br/><br/>
    <!-- <img :src="image" :alt="alt" :width="imagewidth" :height="imageheight"> -->
      <img 
    :src="imgInfo.image" 
    :alt="imgInfo.alt" 
    :width="imgInfo.width" 
    :height="imgInfo.height" 
  />

</template>