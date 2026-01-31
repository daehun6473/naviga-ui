<template>
  <header class="header-wrapper">
    <header class="header">
      <router-link to="/" class="logo">
         호영<br />
        <strong>라이프</strong>
      </router-link>


      <nav class="nav">
        <router-link to="/company" class="nav-item">회사소개</router-link>
        <router-link to="/product" class="nav-item">상품안내</router-link>
        <router-link to="/direct" class="nav-item">다이렉트</router-link>
        <router-link to="/customer" class="nav-item">고객센터</router-link>
        <router-link to="/funeralinfo" class="nav-item">장례정보</router-link>
      </nav>

      <div class="header-icons">
        <span>🔒</span>
        <span>👤</span>
      </div>
    </header>

    <!-- ===== MEGA MENU ===== -->
    <div class="mega-menu">
      <div class="menu-column product">
        <div class="menu-title">
          상품안내 <span class="arrow">›</span>
        </div>

        <div class="product-grid">
          <p>장례 상품</p>
          <p>멤버십 서비스</p>
          <p>법인 서비스</p>
          <p>실낙원 장례식장</p>
        </div>

        <button class="join-btn">
          <span class="icon">🖥</span>
          상조 가입문의
        </button>
      </div>

      <!-- 회사소개 -->
      <div class="menu-column">
        <h4>회사소개 <span>›</span></h4>
        <p>인사말</p>
        <p>연혁</p>
        <p>호영 스토리</p>
        <p>호영 우수성</p>
        <p>오시는 길</p>
        <p>전국사업장안내</p>
      </div>

      <!-- 다이렉트 -->
      <div class="menu-column">
        <h4>다이렉트 <span>›</span></h4>
        <p>마이페이지</p>
        <p>회원정보 변경</p>
        <p>비밀번호 변경</p>
      </div>

      <!-- 고객센터 -->
      <div class="menu-column">
        <h4>고객센터 <span>›</span></h4>
        <p>장례서비스 이용후기</p>
        <p>부음공지</p>
        <p>고객의 소리</p>
      </div>

      <!-- 장례정보 -->
      <div class="menu-column">
        <h4>장례정보 <span>›</span></h4>
        <p>조문 예절</p>
        <p>장례 절차</p>
        <p>제례 예절</p>
        <p>이장/개장</p>
        <p>전국 장사시설</p>
        <p>해외 고인이송</p>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: 'Header'
}
</script>

<style scoped>
.header-wrapper {
  position: relative;
  background: #fff;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 40px;
  border-bottom: 1px solid #ddd;
  z-index: 10;
}

.logo {
  text-decoration: none;
  color: inherit;
  cursor: pointer;
}


.logo {
  font-size: 13px;
  color: rgb(8, 94, 8);
}

.logo strong {
  font-size: 22px;
}

/* ===== NAV ===== */
.nav {
  display: flex;
  align-items: center;
}

.nav-item {
  margin: 0 16px;
  font-size: 15px;
  cursor: pointer;
  color: #000;
  text-decoration: none;
}

.nav-item.router-link-active {
  font-weight: bold;
  color: rgb(8, 94, 8);
}

.nav span {
  margin: 0 16px;
  font-size: 15px;
  cursor: pointer;
}

.nav span.active {
  font-weight: bold;
}

/* ===== MEGA MENU ===== */
.mega-menu {
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  background: #fff;
  display: flex;
  padding: 36px 60px;
  border-top: 1px solid #eee;

  opacity: 0;
  transform: translateY(-10px);
  pointer-events: none;
  transition: all 0.3s ease;
}

/* hover 유지 핵심 */
.header-wrapper:hover .mega-menu {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}

/* ===== MENU COLUMN ===== */
.menu-column {
  margin-right: 60px;
  min-width: 140px;
}

.menu-column h4,
.menu-title {
  font-size: 16px;
  font-weight: bold;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
}

.menu-column h4 span,
.menu-title .arrow {
  margin-left: 6px;
  color: #aaa;
}

.menu-column p {
  font-size: 14px;
  margin: 6px 0;
  cursor: pointer;
  color: #555;
}

.menu-column p:hover {
  color: rgb(8, 94, 8);;
}

/* ===== 상품안내 전용 ===== */
.menu-column.product {
  min-width: 260px;
  padding-right: 40px;
  border-right: 1px solid #e5e5e5;
}

.menu-column{
    border-right: 1px solid #e5e5e5;
}

.product-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px 24px;
  margin-bottom: 24px;
}

/* 가입문의 버튼 */
.join-btn {
  width: 100%;
  background: rgb(8, 94, 8);;
  color: #fff;
  border: none;
  padding: 16px 0;
  font-size: 15px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.join-btn:hover {
  background: rgb(8, 94, 8);;
}

/* ===== ICONS ===== */
.header-icons span {
  margin-left: 14px;
  cursor: pointer;
}
</style>
