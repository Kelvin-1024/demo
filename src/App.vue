<script setup>
import { RouterView } from 'vue-router';
import MainHeader from './views/MainHeader.vue';


</script>

<template>
  <div id="app">
    <MainHeader></MainHeader>
    <RouterView/>
  </div>
</template>

<style scoped>
@import './assets/css/style.css';

#app {
    background-color: #f7f1e3;
    min-height: 100vh;
}
</style>
