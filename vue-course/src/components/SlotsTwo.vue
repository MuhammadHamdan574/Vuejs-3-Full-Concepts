<template>
    <section>
        <header>
            <slot name="header"> Default Data</slot>
        </header>
        <content>
            <slot name="main"> Default Data</slot>
        </content>
        <footer>
            <slot name="footer"> Default Data</slot>
        </footer>
    </section>
</template>

<script>
export default{
    name:'Child'
}
</script>