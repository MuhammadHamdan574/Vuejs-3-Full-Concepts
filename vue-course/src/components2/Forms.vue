<script setup>
import { ref, reactive } from 'vue';

function handleFormSubmit() {
    console.log("Form Submitted", formData)
}
const formData = reactive({
    fullname: "",
    email: '',
    password: '',
    message: '',
    houserentallowance: false,
    driving: 'no',
    hobbies: [],
    gender: '',
    jobpost: "",
    joblocation: [],
    state: '',
    fees : "",
})

const stateOptions = ref([
    { text: "New South Wales", value: "nsw" },
    { text: "Victoria", value: "vic" },
    { text: "Queensland", value: "qld" },
    { text: "Western Australia", value: "wa" },
    { text: "South Australia", value: "sa" },
    { text: "Tasmania", value: "tas" },
    { text: "Northern Territory", value: "nt" },
    { text: "Australian Capital Territory", value: "act" },
    { text: "Jervis Bay Territory", value: "jbt" },
    { text: "Norfolk Island", value: "ni" }
]);
</script>

<template>
    <section>

        <p>FormData is : {{ formData }}</p>
        <form @submit.prevent="handleFormSubmit()">
            <div>
                <label for="name">Name : </label>
                <input type="text" name="" id="name" v-model.trim="formData.fullname"><br><br>
            </div>
            <div>
                <label for="email">Email : </label>
                <input type="email" name="" id="email" v-model="formData.email"><br><br>
            </div>
            <div>
                <label for="password">Password : </label>
                <input type="password" name="" id="password" v-model="formData.password"><br><br>
            </div>
            <div>

                <label for="message">Message : </label><br>
                <textarea name="message" id="" cols="30" rows="10" v-model="formData.message"></textarea><br><br>
            </div>
            <div>

                <label for="houserentallowance">House Rent Allowance : </label>
                <input type="checkbox" name="" id="houserentallowance" v-model="formData.houserentallowance"><br><br>
            </div>
            <div>

                <label for="driving">Driving : </label>
                <input type="checkbox" name="" id="driving" v-model="formData.driving" true-value="yes"
                    false-value="no"><br><br>
            </div>

            <div>
                <span>Hobbies</span><br>
                <label for="cooking">Cooking</label>
                <input type="checkbox" name="" id="cooking" v-model="formData.hobbies" value="cooking">
                <label for="reading">Reading</label>
                <input type="checkbox" name="" id="reading" v-model="formData.hobbies" value="reading">
                <label for="gaming">Gaming</label>
                <input type="checkbox" name="" id="gaming" v-model="formData.hobbies" value="gaming">
            </div><br><br>

            <div>
                <span>Gender : </span><br>
                <label for="male">Male</label>
                <input type="radio" name="" id="male" v-model="formData.gender" value="male">
                <label for="female">Female</label>
                <input type="radio" name="" id="male" v-model="formData.gender" value="female"><br><br>
            </div><br><br>

            <div>
                <span>Job Post : </span><br>
                <select name="" id="" v-model="formData.jobpost">
                    <option disabled value="">Please select one</option>
                    <option>Vue js Developer</option>
                    <option>React js Developer</option>
                    <option>Angular js Developer</option>
                    <option>Next js Developer</option>
                </select>
            </div><br><br>
            <div>
                <span>Job Location : </span><br>
                <label>
                    <input type="checkbox" value="Gujranwala" v-model="formData.joblocation"> Gujranwala
                </label>
                <label>
                    <input type="checkbox" value="Lahore" v-model="formData.joblocation"> Lahore
                </label>
                <label>
                    <input type="checkbox" value="Karachi" v-model="formData.joblocation"> Karachi
                </label>
                <label>
                    <input type="checkbox" value="Faisalabad" v-model="formData.joblocation"> Faisalabad
                </label>
            </div><br><br>

            <div>
                <span>States : </span>
                <select v-model="formData.state">
                    <option disabled value="">Please select one</option>
                    <option v-for="state in stateOptions">{{ state.text }}</option>
                </select>
            </div><br><br>

            <div>

                <label for="fees">Fees </label>
                <input type="text" name="" id="fees" v-model.number="formData.fees">
                <p>Fees is : {{ formData.fees }}</p>
            </div>

            <button type="submit">Submit</button>
        </form>
    </section>
</template>

<style></style>