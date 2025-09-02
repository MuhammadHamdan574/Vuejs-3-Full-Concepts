<script setup>
import HelloWorld from './components/HelloWorld.vue';
import MyComponent from './components/MyComponent.vue';
import GlobalStyle from './components/GlobalStyle.vue';
import LocalStyle from './components/LocalStyle.vue';
import CombinedStyle from './components/CombinedStyle.vue';
import ModuleStyle from './components/ModuleStyle.vue';
import MyEvent from './components/MyEvent.vue';
import MyReactiveComponent from './components/MyReactiveComponent.vue';
import MyRefComponent from './components/MyRefComponent.vue';
import ComputedProperties from './components/ComputedProperties.vue';
import ConditonalRedering from './components/ConditonalRedering.vue';
import StaticPropsComponent from './components/StaticPropsComponent.vue';
import DynamicPropsComponent from './components/DynamicPropsComponent.vue';
import CompoenetEvent from './components/CompoenetEvent.vue';
import SlotComponent from './components/SlotComponent.vue';
import FallbackComponent from './components/FallbackComponent.vue';
import SchoolComponent from './components/SchoolComponent.vue';
import ProvideInjectComponent from './ProvideInjectComponent.vue';
import WatchComponent from './components/WatchComponent.vue';
import Home from './components/Home.vue';
import BindingComp from './BindingComp.vue';
import Event from './components/Event.vue';
import Parent from './components/Parent.vue';
import HtmlBinding from './components/HtmlBinding.vue';
import ParentReceiveData from './components/ParentReceiveData.vue';
import SlotsOne from './components/SlotsOne.vue';
import DynamicComp from './components/DynamicComp.vue';
import Hello from './components2/Hello.vue';
import HomeC from './components2/HomeC.vue';
import Events from './components2/Events.vue';
import Forms from './components2/Forms.vue';
import PropsVue from './components2/PropsVue.vue';
import ComponentEvent from './components2/ComponentEvent.vue';
import ComponentSlots from './components2/ComponentSlots.vue';
import BaseLayout from './components2/BaseLayout.vue'
import BaseInput from './components2/BaseInput.vue';
import FallthroughAttribute from './components2/FallthroughAttribute.vue';
import { Person } from './Services/Person';
import ProvideAndInject from './components2/ProvideAndInject.vue';
import { myInjectionKey } from "./components2/utilities/keys.js"
import Watchers from './components2/Watchers.vue';
import TemplateRef from './components2/TemplateRef.vue';
import AsyncComponent from './components2/AsyncComponent.vue';
import AsyncComponent2 from './components2/AsyncComponent2.vue';
import HelloComposable from './components2/Composables/Hello.vue';
import CustomDirective from './components2/CustomDirective.vue';
import UserPluginComponent2 from './components2/UserPluginComponent2.vue';
import Hello2 from './components2/DynamicComponent/Hello.vue';
import Hello3 from './components2/CacheComponent/Hello.vue';
import { readonly, ref } from 'vue';
import { provide } from 'vue';
import Recent from './components2/DynamicComponent/Recent.vue';
import TeleportComponent from './components2/TeleportComponent.vue';
import SuspenceComponent from './components2/SuspenceComponent.vue';
import ImageComponent from './components2/ImageComponent.vue';
import Hello4 from './components2/API-Call/Hello.vue';

// provide("studentName", "Hamdan")
// provide("studentAge", "24")
// provide("studentLocation", ["Delhi", "Lahore"])

// provide("friends", ["Alice", "Bob", "Charlie", "Diana"])

// provide("employee", [
//        { id: 1, name: "Alice", age: 28, occupation: "Engineer", city: "San Francisco" },
//        { id: 2, name: "Bob", age: 34, occupation: "Teacher", city: "Chicago" },
//        { id: 3, name: "Charlie", age: 45, occupation: "Doctor", city: "Boston" },
//        { id: 4, name: "Diana", age: 19, occupation: "Student", city: "Austin" }
// ])



const firstName = ref('Hamdan')
const lastName = ref('Muzaffar')


// const studentName = 'Alex'
// const studentAge = 25
// const studentLocation = ['Earth', 'IDK']
// const cities = [
//        "New York",
//        "London",
//        "Tokyo",
//        "Paris",
//        "Dubai",
//        "Sydney",
//        "Toronto",
//        "Berlin",
//        "Singapore",
//        "Istanbul"
// ];


// const employee = {
//        id: 1,
//        name: "Ali Khan",
//        age: 28,
//        department: "IT",
//        position: "Software Engineer",
//        salary: 85000,
//        email: "ali.khan@example.com",
//        joiningDate: "2021-03-15",
//        isActive: true
// };


//  Binding Multiple Properties Using an Object
// const student = {
//        name: 'Rahul',
//        company: 'Xprt Computing',
// }

// let count = ref(0)


// Custom Class
// const person = new Person("Krrish", "Kapoor")


// Declaring Emitted Events , it's not necessary but it is better practice to declare
// const emit = defineEmits(['increaseCount'])


// Event Validation
// const emit = defineEmits({
//        fsubmit: ({ name }) => {
//               if (name) {
//                      return true
//               }
//               else {
//                      console.log('Invalid Submit Event Payload')
//                      return false
//               }
//        }
// })

// function submitForm(name) {
//        emit('fsubmit', {name})
//        console.log("Form Submitted")
// }



// FallthroughAttribute
// const btnBGPink = ref('pink');

// function btnClick() {
//        console.log("btnClick is pressed")
// }




// provide
provide('name', 'Musa')
provide('age', 25)
provide('course', {
       id: 1,
       title: 'Introduction to Vue.js',
       instructor: 'Dr. Jane Smith',
       duration: '4 weeks',
})




//Provide Reactive State

function increaseCount() {
       count.value++;
}

const price = ref(100)
provide("price", price)


//Working with Reactivity
const count = ref(0);
//provide('count' , count)


//Restrict to change count value from Injected Component , but it only change value from provided Component
provide('count', readonly(count))

//provide function to mutate from Injected Component , this is better approch not mutate it directly from Injected Component
provide('increaseCount', increaseCount)



// Working with Symbol Keys , this myInjection will unique for whole application that's why we use Symbol()
provide("myInjectionKey", {
       cart: 5,
       product: 'iPhone'
})



// Suspence Events
function onPending() {
       console.log('Pending.....')
}
function onResolve() {
       console.log('Resolve.....')
}
function onFallback() {
       console.log('Fallback.....')
}

</script>


<template>
       <section>
              <!-- <HelloWorld/> -->
              <!-- <MyComponent/> -->
              <!-- <Binding/> -->
              <!-- <GlobalStyle/>
        <LocalStyle/> -->
              <!-- <CombinedStyle/> -->
              <!-- <ModuleStyle/> -->
              <!-- <MyEvent/> -->
              <!-- <MyReactiveComponent/> -->
              <!-- <MyRefComponent/> -->
              <!-- <ComputedProperties/> -->
              <!-- <ConditonalRedering/> -->
              <!-- <StaticPropsComponent name = 'Jordan'/> -->
              <!-- <DynamicPropsComponent :firstName="firstName" :lastName="lastName"/> -->


              <!-- <h2>Count : {{ count }}</h2>
       <CompoenetEvent @incrementCounter="count++"/> -->

              <!-- <SlotComponent>
       <h1>Content 1</h1>
       </SlotComponent> -->


              <!-- <FallbackComponent></FallbackComponent>
       
       <FallbackComponent>
              <p>Fallback will not work bcz I'm providing content inside the component</p>
       </FallbackComponent>
       -->


              <!-- Named Slot -->
              <!-- <SlotComponent>
              <template #ONE>
                     <h2>This content is for slot "ONE"</h2>
                     <hr>
              </template>
<template #TWO>
                     <h2>This content is for slot "TWO"</h2>
              </template>
</SlotComponent> -->



              <!-- Provide and Inject -->
              <!-- <SchoolComponent /> -->


              <!-- <ProvideInjectComponent/> -->

              <!-- Watcher -->

              <!-- <WatchComponent/> -->

              <!-- <Home/> -->

              <!-- <Event/> -->

              <!-- <BindingComp/> -->

              <!-- <Parent/> -->

              <!-- <HtmlBinding/> -->

              <!-- <ParentReceiveData/> -->

              <!-- <SlotsOne/> -->

              <!-- <DynamicComp /> -->

              <!-- <Hello class="black-class"/> -->

              <h2>App Vue Component</h2>
              <!-- <HomeC /> -->

              <!-- CSS Module Example -->
              <!-- <h4 :class="$style['text-orange']">Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore harum
                     soluta rem,
                     quasi voluptas
                     unde est
                     inventore quibusdam cupiditate? Ex laboriosam vel sit dicta quasi.</h4>
              <h4 :class="classes['text-pink']">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ipsam, eos
                     labore incidunt
                     perspiciatis sed
                     repudiandae
                     voluptatum cupiditate, nihil repellat illo saepe quibusdam? Tenetur, facilis quibusdam.</h4> -->

              <!-- <Events/> -->

              <!-- <Forms/> -->

              <!-- <PropsVue fullname="Furqaan Irfan"  :age = 12 :firstName = "firstName" :lastName = "lastName"/> -->
              <!-- <PropsVue :age = 12 />   -->

              <!-- Boolean Casting -->
              <!-- <PropsVue :isLogout = "true"/> -->

              <!-- Array and Object -->
              <!-- <PropsVue :cities = "cities"/> -->
              <!-- <PropsVue :employee="employee"/> -->

              <!-- Custom Validator -->
              <!-- <PropsVue :firstname="firstName" :lastname="lastName" :age = "44"/> -->

              <!-- Custom Class -->
              <!-- <PropsVue :author="person"/> -->


              <!-- Pass data from Child to Parent method -->
              <!-- <h3>Count is : {{ count }}</h3> -->

              <!-- Camel-case method -->
              <!-- <ComponentEvent @increaseCounter="count++"/> -->

              <!-- Kebab-case method -->
              <!-- <ComponentEvent @increase-counter="count++"/> -->

              <!-- Event Arugment , increase by 11 -->
              <!-- <ComponentEvent @increaseCounter="(n) => (count+=n)"/> -->

              <!-- Event Validation -->
              <!-- <ComponentEvent @fsubmit="submitForm" /> -->


              <!-- Custom event with v-model , want to make v-model dynamic -->
              <!-- <ComponentEvent /> -->


              <!-- Slots , Slot Content in Vuejs-->
              <!-- <ComponentSlots>
                     <h1>Sonam Kapoor</h1>
               </ComponentSlots>
               <ComponentSlots>
                     <h5>Sonam Kapoor</h5>
               </ComponentSlots> -->


              <!-- FallbackContent/Default Content -->
              <!-- <ComponentSlots><h3>Hamdan is learning Vue js 3</h3></ComponentSlots> -->

              <!-- No Fallback or No Default Content , then it render child content if child provided -->
              <!-- <ComponentSlots></ComponentSlots> -->


              <!-- Named Slots-->
              <!-- <BaseLayout>
                     <template v-slot:header>
                            <h2>This is header slot</h2>
                     </template>
                     <template v-slot:main>
                            <h2>This is main slot</h2>
                     </template>
                     <template v-slot:footer>
                            <h2>This is footer slot</h2>
                     </template>
                     </BaseLayout> -->


              <!-- Named Slots with shorthand -->
              <!-- <BaseLayout>
                     <template #header>
                            <h2>This is header slot</h2>
                     </template>
                     <template #main>
                            <h2>This is main slot</h2>
                     </template>
                     <template #footer>
                            <h2>This is footer slot</h2>
                     </template>
                     </BaseLayout> -->


              <!-- Named Slot with #default -->
              <!-- <BaseLayout>
                     <template #default>
                            <h2>This is default slot</h2>
                     </template>
                      <template #main>
                            <h2>This is main slot</h2>
                     </template>
                     <template #header>
                            <h2>This is header slot</h2>
                     </template>
                    
                     <template #footer>
                            <h2>This is footer slot</h2>
                     </template>
                     </BaseLayout> -->


              <!-- Implicit default -->
              <!-- <BaseLayout>
                            <h1>Implicit Default Slot , no need to wrap in template tag</h1>
                     </BaseLayout> -->


              <!-- Scoped Slot - Single Slot Default -->
              <!-- slotProps is an Object , and it's name will be anything else containing props values coming from Child Component -->
              <!-- <ComponentSlots v-slot="slotProps">       
                          {{ slotProps }}
                          <h2>Name is : {{ slotProps.name }}</h2>
                          <h2>Age is : {{ slotProps.age }}</h2>
                     </ComponentSlots> -->


              <!-- Scoped Slot -Named Scoped Slot -->
              <!-- <ComponentSlots>
                     <template v-slot:header="headerProps">
                            <h2>This is header slot</h2>
                            <h2>HDR is {{ headerProps.hdr }}</h2>
                     </template>                  
                     </ComponentSlots> -->


              <!-- Fallback Attribute Topic-->
              <!-- In Vue.js, fallthrough attributes are attributes (e.g., class, style, id, or v-on listeners like @click) -->

              <!-- Attribute Inheritance in root element-->
              <!-- <FallthroughAttribute class="btn-pink" id="btn-pinkId" />
              <FallthroughAttribute :style="{ backgroundColor: btnBGPink }" />
              <FallthroughAttribute @click="btnClick"/> -->


              <!-- Merging Attribute Topic -->
              <!-- <FallthroughAttribute class="btnClick2"/>
              <FallthroughAttribute id="btnId3"/> -->
              <!-- <FallthroughAttribute :style="{ backgrocoundColor: btnBGPink }" /> -->
              <!-- <FallthroughAttribute @click="btnClick"/>  -->


              <!-- Attribute Inheritance - Nested Component Inheritance in root element -->
              <!-- <FallthroughAttribute @click="btnClick" class="btn-pink" id="btn-pinkId" :style="{ backgroundColor: btnBGPink }"/> -->


              <!-- Merging Topic - Nested Component-->
              <!-- <FallthroughAttribute class="btnClick24" /> -->
              <!-- <FallthroughAttribute id="btnId55" /> -->
              <!-- <FallthroughAttribute :style="{backgroundColor:btnBGPink}"/> -->
              <!-- <FallthroughAttribute @click="btnClick" />  -->


              <!-- Disabling Attribute Inheritance -->
              <!-- <FallthroughAttribute class="btn-pink" id="btn-pinkId" /> -->

              <!-- Attribute Inheritance on multiple root nodes -->
              <!-- <FallthroughAttribute class="f-50"/> -->

              <!-- Accessing Fallthrough Attributes in Javascript -->
              <!-- <FallthroughAttribute class="hello-tag"/> -->


              <!-- Provide and Inject -->
              <!-- <ProvideAndInject /> -->


              <!-- Working with Reactivity -->
              <!-- <h2>App count is : {{ count }}</h2>
              <button @click="() => count++">Increase from App</button>
              <ProvideAndInject /> -->



              <!-- Working with Symbol Keys , each Symbol() having unique value no matter what is inside thhe Symbol() function -->
              <!-- <ProvideAndInject /> -->



              <!-- Watchers -->
              <!-- <Watchers/> -->



              <!-- Template ref -->
              <!-- <TemplateRef /> -->



              <!-- Ref on Component -->
              <!-- <TemplateRef/> -->


              <!-- Async Component -->
              <!-- <AsyncComponent2 /> -->


              <!-- Composables -->
              <!-- <HelloComposable/> -->


              <!-- CustomDirective -->
              <!-- <CustomDirective/> -->


              <!-- CustomPlugins Topic -->
              <!-- <UserPluginComponent2/> -->


              <!-- DynamicComponent -->
              <!-- <Hello2/> -->


              <!-- CacheComponent Topic -->
              <!-- <Hello3/> -->



              <!-- Teleport Topic -->
              <!-- <TeleportComponent/> -->



              <!-- SuspenceComponent , used only when we are using asynchronous call without using async function-->
               <!-- <Suspense>
                     <template #default>
                            <SuspenceComponent />
                     </template>

                     <template #fallback>
                            <h2>Loading.......!</h2>
                     </template>
               </Suspense> -->



               <!-- Suspence Events -->
                 <!-- <Suspense @pending="onPending" @resolve="onResolve" @fallback="onFallback">
                     <template #default>
                            <SuspenceComponent />
                     </template>

                     <template #fallback>
                            <h2>Loading.......!</h2>
                     </template>
               </Suspense> -->



               <!-- ImageComponent -->
                <!-- <ImageComponent/> -->


                <!-- API Call -->
                 <Hello4/>

       </section>

</template>


<!-- Deep Selector and Global Selector-->
<style scoped>
:deep(.text-red) {
       color: red;
}

:deep(.text-yellow) {
       color: yellow;
}


:global(.text-aqua) {
       color: aqua;
}
</style>


<!-- CSS Module -->
<!-- Only accessible in its component not in child-->
<style module>
.text-orange {
       color: orange;
}
</style>


<style module="classes">
.text-pink {
       color: pink;
}
</style>