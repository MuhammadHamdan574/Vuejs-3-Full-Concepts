
import { createApp } from 'vue'
import App from './App.vue'
import CustomPlugin from './components2/Plugin/plugins/CustomPlugin'

createApp(App).mount('#app')


//App Level Provide
// const app = createApp(App)
// app.provide('website' , "GeekyShows")
// app.mount('#app')

    

// Global Custom Directive
// const app = createApp(App)
// app.directive('font-size', {
//     mounted: (el, binding) => {
//         console.log("el is : ", el)    //el gives element , in which I want to apply custom directive
//         console.log("binding is : ", binding)

//         el.style.fontSize = '650px'
//     }
// })
// app.mount('#app')




// Global Custom Directive - Function Shorthand
// const app = createApp(App)
// app.directive('font-size' , (el , binding)=>{
//         el.style.fontSize = '15px'

// })

// app.mount('#app')



// Custom Plugin Topic for Install
// const app = createApp(App)

// // Install Plugin
// app.use(CustomPlugin)
  
// app.mount('#app')




// const app = createApp(App)

// // Install Plugin With Options
// app.use(CustomPlugin , {
//     color : 'red'
// })

// app.mount('#app')




