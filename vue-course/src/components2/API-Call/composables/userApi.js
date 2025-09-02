// userApi.js
import { ref, isRef, unref, watchEffect } from 'vue'
import axios from 'axios'



export function getSingleUserData(url, uid) {
    const userData = ref(null)
    const error = ref(null)

    const getSingleData = async () => {
        userData.value = null
        error.value = null

        try {
            const finalUrl = `${unref(url)}${unref(uid)}`
            console.log("🔗 Requesting:", finalUrl)

            const res = await axios.get(finalUrl)
            console.log("✅ Response:", res.data)

            userData.value = res.data
        } catch (err) {
            console.error("❌ Error:", err)
            error.value = err
        }
    }

    if (isRef(url) || isRef(uid)) {
        watchEffect(getSingleData)
    } else {
        getSingleData()
    }

    return { userData, error }
}








// export function getAllUsersData(url) {
//     const usersData = ref([])
//     const error = ref(null)

//     const getAllData = async () => {
//         usersData.value = []
//         error.value = null

//         try {
//             const finalUrl = unref(url)
//             console.log("🔗 Requesting:", finalUrl)

//             const res = await axios.get(finalUrl)
//             console.log("✅ Response:", res.data)

//             // JSONPlaceholder returns an array of users directly
//             usersData.value = res.data
//         } catch (err) {
//             console.error("❌ Error:", err)
//             error.value = err
//         }
//     }

//     if (isRef(url)) {
//         watchEffect(getAllData)
//     } else {
//         getAllData()
//     }

//     return { usersData, error }
// }







// export function postUserData(url, newUser) {
//     const createdUser = ref(null)
//     const error = ref(null)
//     const loading = ref(false)

//     const createUser = async () => {
//         createdUser.value = null
//         error.value = null
//         loading.value = true

//         try {
//             const finalUrl = unref(url)
//             console.log("📤 Posting to:", finalUrl)

//             const res = await axios.post(finalUrl, unref(newUser))
//             console.log("✅ Response:", res.data)

//             // JSONPlaceholder echoes back the created object with an id
//             createdUser.value = res.data
//         } catch (err) {
//             console.error("❌ Error:", err)
//             error.value = err
//         } finally {
//             loading.value = false
//         }
//     }

//     return { createdUser, error, loading, createUser }
// }







// updateUserData.js
// export function updateUserData(url, uid, updatedUser) {
//   const updatedData = ref(null)
//   const error = ref(null)
//   const loading = ref(false)

//   const updateUser = async () => {
//     updatedData.value = null
//     error.value = null
//     loading.value = true

//     try {
//       const finalUrl = `${unref(url)}/${unref(uid)}`
//       console.log("✏️ Updating user at:", finalUrl)

//       // Manually unwrap nested refs
//       const payload = {}
//       for (const key in updatedUser) {
//         payload[key] = unref(updatedUser[key])
//       }

//       const res = await axios.put(finalUrl, payload)
//       console.log("✅ Response:", res.data)

//       updatedData.value = res.data
//     } catch (err) {
//       console.error("❌ Error:", err)
//       error.value = err
//     } finally {
//       loading.value = false
//     }
//   }

//   return { updatedData, error, loading, updateUser }
// }









// export function deleteUserData(url, uid) {
//   const deletedData = ref(null)
//   const error = ref(null)
//   const loading = ref(false)

//   const deleteUser = async () => {
//     deletedData.value = null
//     error.value = null
//     loading.value = true

//     try {
//       const finalUrl = `${unref(url)}/${unref(uid)}`
//       console.log("🗑️ Deleting user at:", finalUrl)

//       const res = await axios.delete(finalUrl)
//       console.log("✅ Deleted:", res.data)      

//       deletedData.value = { id: unref(uid), ...res.data }
//     } catch (err) {
//       console.error("❌ Error:", err)
//       error.value = err
//     } finally {
//       loading.value = false
//     }
//   }

//   return { deletedData, error, loading, deleteUser }
// }
