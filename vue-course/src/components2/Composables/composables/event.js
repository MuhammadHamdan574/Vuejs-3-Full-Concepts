import {onMounted , onUnmounted} from 'vue'


export function useEventListener(window , event , callback) {

    onMounted(() => window.addEventListener('mousemove', callback))
    onUnmounted(() => window.removeEventListener('mousemove', callback))

}