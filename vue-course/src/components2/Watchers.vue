<script setup>
import { onBeforeUpdate, onUpdated, reactive, ref, watch, watchEffect } from 'vue';

// Watchers - watch()
// Single Ref

// const heartRate = ref(85)

// Track changes in ref state
// watch(heartRate, (newHeartRateValue, oldHeartRateValue) => {
//     console.log("NewHeartRate Value is : ", newHeartRateValue)
//     console.log("OldHeartRate Value is : ", oldHeartRateValue)

//     if (newHeartRateValue > oldHeartRateValue && newHeartRateValue >= 120) {
//         alert("Calm Down....Take deep breath.....Breath in........Breath out")
//     }
// })




// Through Reactive Object Topic 

// When directly watching reactive object , the watcher automatically is in deep mode
// NewValue and OldValue will be same   
// const state = reactive({ heartRate: 85 })   


//state.heartRate in watch() will not work instead use getter function
// When you watch(state) (a whole reactive object), Vue passes the same reactive proxy reference for both newHeartRateValue and oldHeartRateValue.

// watch(state, (newHeartRateValue, oldHeartRateValue) => {
//     console.log("NewHeartRate Value is : ", newHeartRateValue)
//     console.log("OldHeartRate Value is : ", oldHeartRateValue)

//     if (newHeartRateValue > oldHeartRateValue && newHeartRateValue >= 120) {
//         alert("Calm Down....Take deep breath.....Breath in........Breath out")
//     }
// })





// Getter Function that return a Value
// const state = reactive({ heartRate: 85 })

//state.heartRate in watch() will not work instead use getter function

// watch(() => state.heartRate, (newHeartRateValue, oldHeartRateValue) => {
//     console.log("NewHeartRate Value is : ", newHeartRateValue)
//     console.log("OldHeartRate Value is : ", oldHeartRateValue)

//     if (newHeartRateValue > oldHeartRateValue && newHeartRateValue >= 120) {
//         alert("Calm Down....Take deep breath.....Breath in........Breath out")
//     }
// })




// Multiple Data Source - An Array
// const heartRate = ref(85)
// const fear = ref(10)

// watch([heartRate, fear], (newValue, oldValue) => {
//     console.log("newValue of gives :", newValue)
//     console.log("oldValue gives :", oldValue)
//     console.log("New Heart Rate Value gives :", newValue[0])
//     console.log("Old Heart Rate Value gives :", oldValue[0])
//     console.log("New Fear Value gives :", newValue[1])
//     console.log("Old Fear Value gives :", oldValue[1])

//         if (newValue[0] > oldValue[0] && newValue[0] >= 120) {
//         alert("Calm Down....Take deep breath.....Breath in........Breath out")
//     }
// });


// function increaseHeartFear() {
//     heartRate.value+=5
//     fear.value+=10
// }
// function decreaseHeartFear() {
//     heartRate.value-=5
//     fear.value-=10
// }






// Immediate , is the 3rd argument of watch() function enclosed in an { }
// It is used to display by-default data in console like API data example is showing down

// const count = ref(0)

// watch(count, async (newValue, oldValue) => {
//     try {
//         const res = await fetch('https://jsonplaceholder.typicode.com/users');
//         const data = await res.json();
//         console.log('API data gives : ', data)
//     } catch (error) {
//         console.log("Error gives : ", error)
//     }
// }, {
//     immediate: true
// })





// Deep
// When using a getter source watching a reactive object , it is required to manually enable deep mode 
// const state = reactive({
//     heartRate: 85, 
//     fear: 10, 
//     patient: {
//         bedCharge: 500
//     }
// })

// watch(()=>state , (newValue , oldValue)=>{
//     console.log("New Value :" , newValue)
//     console.log("Old Value :" , oldValue)
// } , {
//     deep:true
// })





// Flush
// Sequence is , OnBeforeUpdate Called , Watcher Callback Called , OnUpdated Called when we uses flush
// Otherwise , sequence is Watcher Callback Called , OnBeforeUpdate Called , OnUpdated Called

// onBeforeUpdate(() => {
//     console.log("OnBeforeUpdate Called")
// })

// onUpdated(() => {
//     console.log("OnUpdated Called")
// })


// const heartRate = ref(85)

// watch(heartRate, (newHeartRateValue, oldHeartRateValue) => {
//     console.log("Watcher Callback Called")
// }, {
//     flush: 'post'
// })



// Watchers - watchEffect()
// const count = ref(0)

// watchEffect(() => {
//     console.log("Count value is : ", count.value)
// })



// Show data when this page renders
// const url = ref("https://jsonplaceholder.typicode.com/users")
// watchEffect(async (newValue, oldValue) => {
//     try {
//         const res = await fetch(url.value);
//         const data = await res.json();
//         console.log('API data gives : ', data)
//     } catch (error) {
//         console.log("Error gives : ", error)
//     }
// })

// function changeURL() {
//     url.value = 'https://dummyjson.com/todos';
// }




// Stop Watcher
const count = ref(0)

// watchEffect returns a cleanup function. Vue js calls this function stop handle , also called stopwatcher
const unwatch = watchEffect(() => {
    console.log("Count value is : ", count.value)
})

function stopWatch() {
    unwatch()
}



</script>

<template>

    <!-- <h2>Watchers Topic</h2> -->


    <!-- Watchers -watch() -->
    <!-- Single Ref -->

    <!-- <div>
        <h1>Heart Rate Tracking System</h1>
        <h3 v-if="heartRate > 0">HeartRate per beat per minute is : {{ heartRate }}</h3>
        <h3 v-if="heartRate <= 0">Sorry , You are Dead now....</h3>
        <button @click="() => heartRate += 5">Increase</button>
        <button @click="() => heartRate -= 5">Decrease</button>
    </div> -->




    <!-- Watchers -watch() -->
    <!-- Through Reactive Object -->
    <!-- <div>
        <h1>Heart Rate Tracking System</h1>
        <h3 v-if="state.heartRate > 0">HeartRate per beat per minute is : {{ state.heartRate }}</h3>
        <h3 v-if="state.heartRate <= 0">Sorry , You are Dead now....</h3>
        <button @click="() => state.heartRate += 5">Increase</button>
        <button @click="() => state.heartRate -= 5">Decrease</button>
    </div> -->




    <!-- Getter Function that returns a Value -->
    <!-- <div>
        <h1>Heart Rate Tracking System</h1>
        <h3 v-if="state.heartRate > 0">HeartRate per beat per minute is : {{ state.heartRate }}</h3>
        <h3 v-if="state.heartRate <= 0">Sorry , You are Dead now....</h3>
        <button @click="() => state.heartRate += 5">Increase</button>
        <button @click="() => state.heartRate -= 5">Decrease</button>
    </div> -->




    <!-- Multiple Data Source - An Array -->

    <!-- <div>
        <h1>Heart Rate Tracking System</h1>
        <h3 v-if="heartRate > 0">HeartRate per beat per minute is : {{ heartRate }} Fear : {{ fear }}</h3>
        <h3 v-if="heartRate <= 0">Sorry , You are Dead now....</h3>
        <button @click="increaseHeartFear">Increase</button>
        <button @click="decreaseHeartFear">Decrease</button>
    </div> -->



    <!-- Immediate -->
    <!-- <div>
        <h2>Count is : {{ count }}</h2>
        <button @click="count++">Change Data</button>

    </div> -->




    <!-- Deep -->
    <!-- <div>
        <h3>Hospital Charge : {{ state.patient.bedCharge }}</h3>
        <button @click="state.patient.bedCharge+=500">Change Room</button>
     </div> -->





    <!-- Flush -->

    <!-- <div>
        <h1>Heart Rate Tracking System</h1>
        <h3 v-if="heartRate > 0">HeartRate per beat per minute is : {{ heartRate }}</h3>
        <h3 v-if="heartRate <= 0">Sorry , You are Dead now....</h3>
        <button @click="() => heartRate += 5">Increase</button>
        <button @click="() => heartRate -= 5">Decrease</button>
    </div>
 -->




    <!-- Watchers - watchEffect() -->

    <!-- <div>
        <h2>Count is : {{ count }}</h2>
        <button @click="()=>count++">Change data</button>
    </div> -->


    <!-- Example#2 -->
    <!-- <div>
        <button @click="changeURL">Change API data</button>
     </div> -->




    <!-- Stop Watcher -->
    <div>
        <h2>Count is : {{ count }}</h2>
        <button @click="()=>count++">Count Increase</button><br><br>
        <button @click="stopWatch">Stop Watcher</button>
    </div>


</template>

<style></style>