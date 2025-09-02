<script setup>
import { ref } from 'vue';

const isMobile = ref(false)
</script>

<template>
    <div>

        <!-- Without Teleport , this is inside the body of app div block -->
        <!-- <h2>Teleport Component</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam facere excepturi minima dicta quos!</p> -->

        <!-- Teleport with Id , id is provided in index.html to be rendered  in a separate div block having Id outside-->
         <Teleport to="#outside">
            <h3>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Autem, quas?</h3>
         </Teleport>


         <!-- Disbaled Teleport , working same as simple teleport when disabled attribute becomes false -->
           <!-- <Teleport to="#outside" :disabled="isMobile">
            <h1>Hamdan is working with Teleport topic</h1>
         </Teleport>
 -->


         <!-- Disbaled Teleport , when disbaled becomes true then teleport id div becomes empty and content is running same app id div block-->
           <!-- <Teleport to="#outside" :disabled="true">
            <h1>Hamdan is working with Teleport topic</h1>
         </Teleport> -->



         <!-- Multiple Teleports on different elements -->
          <Teleport to="#outside2">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
            <h3>Junaid Asharaf is working in .NET Core</h3>
          </Teleport>
    </div>
</template>

<style></style>