// Create Composable Function

import {ref , onMounted , onUnmounted} from 'vue'
import { faker } from '@faker-js/faker';

export function useName() {
    let firstName = ref()
    let lastName = ref()

    function updateName() {
        firstName.value = faker.person.firstName()
        lastName.value = faker.person.lastName()
    }

    onMounted(() => window.addEventListener('mousemove', updateName))
    onUnmounted(() => window.removeEventListener('mousemove', updateName))

    // Always return properties or functions which you want to use in any Component
    return {firstName , lastName}

}






// Calling Composable inside Composable

// import { ref } from 'vue'
// import { faker } from '@faker-js/faker';
// import { useEventListener } from './event';

// export function useName() {
//     let firstName = ref()
//     let lastName = ref()

//     useEventListener(window, 'mousemove', () => {
//         firstName.value = faker.person.firstName()
//         lastName.value = faker.person.lastName()
//     })

//     // Always return properties or functions which you want to use in any Component
//     return { firstName, lastName }

// }






