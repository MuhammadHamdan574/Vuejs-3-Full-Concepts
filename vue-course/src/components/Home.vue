<template>

<section>
    <h1>Email : {{ email }}</h1>
    <h1>Name1 : {{ getName("Junaid") }}</h1>
    <h1>Name2 : {{ getName("Ashraf") }}</h1>
    <h1>Data username : {{ getData().username }}</h1>
    <h1>Data password : {{ getData().password }}</h1>
</section>

</template>

    <script>
    export default {
        name:"Home",
        data(){
            return {
                email:"hamdan878790@gmail.com"
            }
        },
        methods:{
            getName(name){
                return name;
            },
            getData(){
                return {
                    username:"anil-sidhu",
                    password:"AnilSidhu12345"
                }
            }
        }
     
    }
    </script>