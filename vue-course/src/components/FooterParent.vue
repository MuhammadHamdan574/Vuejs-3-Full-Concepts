<template>
    <section>
        <h1>Teleport Components</h1>
        <teleport to="#footer">
            <Footer />
        </teleport>
    </section>
</template>

<script>
import Footer from './Footer.vue';
export default {
    components: {
        Footer
    }
}
</script>