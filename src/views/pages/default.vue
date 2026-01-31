<template>
  <div class="page">
    <Header />

    <!-- 서브 상단 이미지 -->
    <section class="sub-visual">
    </section>

    <!-- 여기서 회사소개 / 상품안내 바뀜 -->
    <router-view />
  </div>
</template>

<script>
import Header from '@/views/MainView/header/header.vue'

export default {
  components: { Header }
}
</script>
