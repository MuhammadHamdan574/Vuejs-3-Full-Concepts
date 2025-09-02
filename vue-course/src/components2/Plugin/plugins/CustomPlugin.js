//Create Plugin

import UserPluginComponent from "@/components2/UserPluginComponent.vue"

export default{
    install:(app , options)=>{
        // Add Global Component
        app.component('UserPluginComponent' , UserPluginComponent)


        // Using Add Directives , with Plugins
        app.directive('font-size' , (el , binding) => {
            el.style.fontSize = '30px'
        })


        // Passing Customizable Options , with Plugins
        console.log('Options gives : ' , options)
        app.directive('color' , (el , binding) => {
            el.style.color = options.color
        })

        //  Provide Inject in Plugin
        app.provide('website' , 'www.stackoverflow.com')



    }
}