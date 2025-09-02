<script setup>
import { ref } from 'vue';
const count = ref(0)

// Calling Methods

function say() {
    console.log("Hello javascript")
}
function say2(str) {
    console.log(str)
} 
function say3(event) {
    console.log(event)
}

// Event Modifier
function Check() {
    console.log("Check Data")
}

function onSubmit() {
    console.log("Form Submitted")
}

function onPressEnter() {
    console.log('Enter key Pressed!')
}

function onPressAltEnter() {
    console.log('Alt + Enter key Pressed!')
}

function onCtrlClick() {
    console.log('Ctrl + Left-Click key Pressed!')
}

function onPressCtrl() {
    console.log('Ctrl + Any-Keyboard-Key key Pressed!')
}

function onExactCtrlClick() {
    console.log('Exact Ctrl + Left-Click key Pressed!')
}
function onRightClick() {
    console.log('Right-Click key Pressed!')
}
function MouseUp() {
    console.log('MouseUp Event')
}

function MouseDown() {
    console.log('MouseDown Event')
}

function EventOne() {
    console.log('EventOne Event')
}
function EventTwo() {
    console.log('EventTwo Event')
}

</script>

<template>
    <section>

        <h2>Count : {{ count }}</h2>
        <button @click="count++">
            Increase
        </button>
        <button @click="count--">
            Decrease
        </button><br><br>
        <input @focusin="count++" type="text"><br><br>

        <!-- Call Method -->
        <button @click="say()">Click</button><br><br>
        <button @click="say2('Hamdan is working')">Click2</button><br><br>

        <!-- Accessing Event Argument using $event Special variable -->
         <button @click="say3($event)">Event Click</button><br><br>

        <!-- Event Modifiers -->
         <a @click.prevent="Check()" href="https://www.google.com">Go to Google</a><br><br>
         <form @submit.prevent="onSubmit()">
            <button type="submit">Submit</button>
         </form><br><br>

        <!-- Key Modifiers -->
         <input @keyup.enter="onPressEnter()" type="text" name="" id=""><br><br>

        <!-- System Modifiers -->
         <input @keyup.alt.enter="onPressAltEnter" type="text" name="" id=""><br><br>
         <input @click.ctrl="onCtrlClick" type="text" name="" id=""><br><br>
         <input @keyup.ctrl="onPressCtrl" type="text" name="" id=""><br><br>

        <!-- Exact Modifiers -->
         <button @click.ctrl.exact="onExactCtrlClick">Click</button><br><br>

        <!-- Mouse Modifiers -->
         <input @click.right="onRightClick" type="text" name="" id=""><br><br>

        <!-- Multiple Events -->
         <button v-on="{mouseup:MouseUp , mousedown:MouseDown}">
            Click
         </button><br><br>
         <button @click="EventOne() , EventTwo()">
            Another Click
         </button><br><br>

         
    </section>
</template>

<style></style>