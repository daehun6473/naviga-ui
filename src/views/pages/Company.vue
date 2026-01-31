<template>
  <div class="company">
    <!-- 상단 비주얼 -->
    <section class="visual">
      <div class="overlay">
        <h1>회사소개</h1>
        <p>고객의 모든 순간을 더 가치 있게</p>
      </div>
    </section>

    <!-- 소메뉴 -->
    <nav class="sub-nav">
      <router-link to="/company/greeting">인사말</router-link>
      <router-link to="/company/history">연혁</router-link>
      <router-link to="/company/story">호영 스토리</router-link>
      <router-link to="/company/strength">호영 우수성</router-link>
      <router-link to="/company/location">오시는 길</router-link>
      <router-link to="/company/branches">전국 사업장</router-link>
    </nav>

    <!-- 내용 -->
    <section class="content">
      <router-view />
    </section>
  </div>
</template>

<!-- <script>
    import header from '../MainView/header/header.vue';
</script> -->

<style scoped>
.company {
  background: #fff;
}

/* ===== VISUAL ===== */
.visual {
  height: 280px;
  background: url('https://images.unsplash.com/photo-1521540216272-a50305cd4421')
    center/cover no-repeat;
}

.overlay {
  height: 100%;
  background: rgba(0,0,0,0.35);
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-left: 80px;
}

.overlay h1 {
  font-size: 42px;
  margin-bottom: 10px;
}

.overlay p {
  font-size: 16px;
}

/* ===== SUB NAV ===== */
.sub-nav {
  display: flex;
  justify-content: center;
  gap: 36px;
  border-bottom: 1px solid #e5e5e5;
  padding: 20px 0;
}

.sub-nav a {
  font-size: 15px;
  color: #555;
  text-decoration: none;
}

.sub-nav a.router-link-active {
  font-weight: bold;
  color: #085e08;
  border-bottom: 2px solid #085e08;
  padding-bottom: 6px;
}

/* ===== CONTENT ===== */
.content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 80px 40px;
}
</style>
