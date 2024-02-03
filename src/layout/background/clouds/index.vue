<template>
  <article id="clouds-container">
    <iframe src="/static/clouds/index.html" style="width:100%;height:100%;z-index:0"></iframe>
  </article>
</template>

<script>
export default {
    name:'clouds'
}
</script>

<style scoped>
#clouds-container {
  margin: 0;
  padding: 0;
  width: 100vw;
  height: 100vh;
}
</style>