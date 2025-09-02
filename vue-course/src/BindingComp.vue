<template>
<section>
    <h1>Two way Binding</h1>
<!-- <input type="text" placeholder="Enter your username" v-model="username"><br><br>
<input type="password" placeholder="Enter your password" v-model="password"><br><br>
<button type="button" @click="getData()">Get Data</button> -->



<!-- Checkbox and Radio button Value -->
<h3>Technology</h3>
<label for="java">Java</label>
<input type="checkbox" name="" id="java" value="java" v-model="technology"><br><br>
<label for="node">Node</label>
<input type="checkbox" name="" id="node" value="node" v-model="technology"><br><br>
<label for="php">Php</label>
<input type="checkbox" name="" id="php" value="php" v-model="technology"><br><br>
<h2>{{ technology }}</h2>


<h3>Profession</h3>
<label for="student">Student</label>
<input type="radio" name="profession" id="student" value="student" v-model="profession">
<label for="developer">Developer</label>
<input type="radio" name="profession" id="developer" value="developer" v-model="profession"><br><br>
<h2>Profession is : {{ profession }}</h2>

</section>



</template>

<script>
export default{
      name: "Home",
  data() {
    return {
        username:null,
        password:null,
        technology:[],
        profession:null
        };
  },
  methods:{
    getData(){
     console.log('Values are :' , this.username , this.password)
    }
  }
}
</script>