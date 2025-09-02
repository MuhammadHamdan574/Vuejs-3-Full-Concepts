<template>
    <h1 :class="$style['m-class']">Using Module CSS with $ syntax (kebab-case)</h1>
    <h1 :class="$style['anotherClass']">Using Module CSS with $ syntax (camelCase)</h1>
</template>

<style module>
m-class{
    background: yellow;
    color: white;
}
.anotherClass{
    background: green;
    color: white;
}
</style> 