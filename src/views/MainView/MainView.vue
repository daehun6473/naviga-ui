<template>
  <div class="page">
    <Header/>
    <Body/>
  </div>
</template>

<style scoped>
.page {
  font-family: Arial, Helvetica, sans-serif;
  background: #f5f5f5;
}

</style>

<script>
  import Header from './header/header.vue';
  import Body from './body/body.vue';

  export default {
  name: 'MainView',
  components: {
    Header,
    Body
  }
}
</script>
