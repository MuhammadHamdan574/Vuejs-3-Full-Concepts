<script setup>
</script>

<template>
<section>
    <!-- Default Slot Outlet-->
    <!-- <slot></slot> -->

    <!-- FallbackContent/Default Content -->
     <!-- <slot></slot> -->

     <!-- Child providing slot content -->
      <!-- <slot><h4>Junaid is working on web forms</h4></slot> -->


        <!-- Scoped Slot - Single Slot Default -->
        <!-- When we want to use Child Comp Slot content in Parent Comp then we Slot props -->
         <!-- <slot nm="Zeeshan" :age="34"></slot> -->


        <!-- Scoped Slot -Named Scoped Slot -->
         <slot name="header" hdr="HDR"></slot>


</section>
</template>

<style>
</style>