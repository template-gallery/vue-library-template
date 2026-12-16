<template>
  <button @click="add" class="hello">{{ text }}</button>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)

const add = () => {
  count.value++
}

defineProps<{
  text: string
}>()
</script>

<style lang="css" scoped>
.hello {
  color: red;
}
</style>
