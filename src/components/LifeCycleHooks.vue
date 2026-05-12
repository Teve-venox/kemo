<script set up lang="ts" >
import { onMounted, onBeforeUnmount } from 'vue';

console.log("Component Created");

onMounted(() => {
    console.log("Component is mounted");
});
onBeforeUnmount(() => {
    console.log("Component beforeDestroyed");
});
</script>
<template>
    <div>
        <h3>LifeCycle Component</h3>
        <p>See the life cycle hooks in console </p>
    </div>
</template>
<style scoped></style>