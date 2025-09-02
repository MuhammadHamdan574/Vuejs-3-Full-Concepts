<script setup>
import { ref } from 'vue'


// Custom Directive vFontSize
// const vFontSize = {
//     mounted: (el, binding) => {
//         console.log("el is : ", el)    //el gives element , in which I want to apply custom directive
//         console.log("binding is : ", binding)

//         el.style.fontSize = '50px'
//     }

// }



// Passing Value to Custom Directive vFontSize
// const vFontSize = {
//     mounted: (el, binding) => {
//         console.log("el is : ", el)    //el gives element , in which I want to apply custom directive
//         console.log("binding Value is : ", binding.value)

//         el.style.fontSize = binding.value + 'px'
//     }
// }



// Passing Ref to Custom Directive vFontSize
const fontSize = ref(30);
const vFontSize = {
    mounted: (el, binding) => {
        console.log("el is : ", el)    //el gives element , in which I want to apply custom directive
        console.log("binding Value is : ", binding.value)

        el.style.fontSize = binding.value + 'px'
    },
    updated: (el, binding) => {
        console.log("el is : ", el)    //el gives element , in which I want to apply custom directive
        console.log("Updated binding Value is : ", binding.value)

        el.style.fontSize = binding.value + 'px'
    }
} 




// Passing Argument to Custom Directive vFontSize
// const vFontSize = {
//     mounted: (el, binding) => {
//         console.log("el is : ", el)    //el gives element , in which I want to apply custom directive
//         console.log("binding arg is : ", binding.arg)   //binding.arg gives Argument value

//         let size = 12

//         switch (binding.arg) {
//             case 'small':
//                 size = 15                
//                 break;

//             case 'medium':
//                 size = 20                
//                 break;

//             case 'large':
//                 size = 30                
//                 break;

//             default:
//                 size = 12
//                 break;
//         }

//         el.style.fontSize = size + 'px'

//     }
// }




// Passing Modifiers to Custom Directive vFontSize
// const vFontSize = {
//     mounted: (el, binding) => {
//         console.log("el is : ", el)    //el gives element , in which I want to apply custom directive
//         console.log("binding modifiers is : ", binding.modifiers)   //binding.arg gives Argument value

//         let size = 12
//         if (binding.modifiers.small) {
//             size = 15
//         } else if (binding.modifiers.medium) {
//             size = 20
//         }
//         else if(binding.modifiers.large){
//             size = 30
//         }
//         else{
//             size = 12
//         }


//         if (binding.modifiers.blue) {
//             el.style.color = "blue"
//         }
//         el.style.fontSize = size + 'px'

//     }
// }




// Custom Directive - Function Shorthand
// This will be called for both mounted and updated
// const vFontSize = (el , binding)=>{
//     el.style.fontSize = "30px"
// } 






</script>

<!-- Custom Directive-->
<template>
    <div>
        <h2>vFontSize Custom Directive</h2>

        <!-- Apply Custom Directive vFontSize -->
        <!-- <h3 v-font-size>vFontSize Custom Directive</h3> -->



        <!-- Passing Value to Custom Directive vFontSize -->
        <!-- <h3 v-font-size="20">Passing static Value to Custom Directive vFontSize</h3> -->



        <!-- Passing Ref to Custom Directive vFontSize -->
        <!-- <h3 v-font-size="fontSize">Passing Ref to Custom Directive vFontSize</h3>
        <button @click="fontSize+=10">Increase Font Size</button> -->



        <!-- Passing Arugument to Custom Directive vFontSize -->
        <!-- <div>
             <h3 v-font-size:default>Passing Arugument to Custom Directive vFontSize</h3>
             <h3 v-font-size:small>Passing Arugument to Custom Directive vFontSize</h3>
             <h3 v-font-size:medium>Passing Arugument to Custom Directive vFontSize</h3>
             <h3 v-font-size:large>Passing Arugument to Custom Directive vFontSize</h3>
         </div> -->



        <!-- Passing Modifiers to Custom Directive vFontSize -->
        <!-- <div>
            <h3 v-font-size.default>Passing Modifiers to Custom Directive vFontSize</h3>
            <h3 v-font-size.small>Passing Modifiers to Custom Directive vFontSize</h3>
            <h3 v-font-size.medium>Passing Modifiers to Custom Directive vFontSize</h3>
            <h3 v-font-size.large>Passing Modifiers to Custom Directive vFontSize</h3>
            <h3 v-font-size.blue>Passing Modifiers to Custom Directive vFontSize Blue Color</h3>
            <h3 v-font-size.large.blue>Passing Modifiers to Custom Directive vFontSize Large Blue Color</h3>
        </div> -->

        

         <!-- Custom Directive - Function Shorthand -->
         <!-- <h3 v-font-size>Custom Directive vFontSize Function Shorthand</h3> -->



         <!-- Global Custom Directive -->
        <!-- <h3 v-font-size>vFontSize Global Custom Directive</h3> -->



         <!-- Global Custom Directive - Function Shorthand-->
        <h3 v-font-size>vFontSize Global Custom Directive Function Shorthand</h3>


    </div>
</template>

<style></style>