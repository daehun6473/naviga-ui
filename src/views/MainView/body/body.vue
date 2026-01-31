<template>
   <Header />
        <div class="body">
      <!-- LEFT -->
      <aside class="left">
        <section class="box">
          <h3>내 정보</h3>
          <p class="sub">로그인하시면 나의 서비스 내역을 확인할 수 있습니다.</p>
          <div class="links">
            <span>로그인</span>
            <span>회원가입</span>
            <span>아이디/비밀번호 찾기</span>
          </div>
        </section>

        <section class="box event">
          <h3>Event</h3>
          <p>정보변경 이벤트<br />회원정보 Re:fresh</p>
        </section>
      </aside>

      <!-- CENTER -->
      <main class="center">
        <section class="banner">
          <div class="banner-text">
            <h1>
              호영 라이프<br />
              <strong>무료장례상담</strong>
            </h1>
            <p>
              어렵고 복잡한 장례준비,<br />
              사전 무료 상담으로 함께 준비해드립니다.
            </p>

            <div class="banner-buttons">
              <button>장례준비 방법</button>
              <button>장례절차 안내</button>
            </div>
          </div>

          <div class="banner-visual">
            <div class="car">CAR</div>
            <div class="person">1</div>
          </div>
        </section>

        <!-- PRODUCTS -->
        <section class="products">
          <h2>가입 상품</h2>
          <div class="product-list">
            <div class="product purple">늘 행복</div>
            <div class="product green">다이렉트 늘 정성</div>
            <div class="product orange">다이렉트 늘 만족</div>
          </div>
        </section>
      </main>

      <!-- RIGHT -->
      <aside class="right">
        <section class="family">
          <h4>패밀리 사이트</h4>
          <div class="img-box">IMAGE</div>
        </section>

        <section class="call">
          <p>24시간 장례접수</p>
          <strong>1588-3740</strong>
        </section>

        <ul class="quick">
          <li>장례무료상담</li>
          <li>제휴 장례식장 안내</li>
          <li>개인 가입 문의</li>
          <li>기업 상담 문의</li>
        </ul>
      </aside>
    </div>
</template>

<script>
  import Header from '@/views/MainView/header/header.vue'

  export default {
  name: 'Body',
  components: { Header }
}
</script>

<style scoped>
    .body {
  display: grid;
  grid-template-columns: 260px 1fr 260px;
  gap: 20px;
  padding: 20px 40px;
}

/* LEFT */
.left .box {
  background: #fff;
  padding: 20px;
  margin-bottom: 20px;
}

.left .sub {
  font-size: 13px;
  color: #666;
}

.links span {
  display: inline-block;
  margin-right: 10px;
  font-size: 13px;
  cursor: pointer;
}

.event {
  height: 180px;
  background: linear-gradient(135deg, #fdfbfb, #ebedee);
}

/* CENTER */
.banner {
  display: flex;
  justify-content: space-between;
  background: #eef1f4;
  padding: 40px;
  margin-bottom: 30px;
}

.banner-text h1 {
  font-size: 32px;
}

.banner-text strong {
  color: rgb(8, 94, 8);
}

.banner-buttons button {
  margin-right: 10px;
  padding: 10px 16px;
  border: none;
  background: #b7d9ee;
  cursor: pointer;
}

.banner-visual {
  display: flex;
  align-items: flex-end;
}

.car,
.person {
  background: #ccc;
  margin-left: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.car {
  width: 220px;
  height: 120px;
}

.person {
  width: 80px;
  height: 180px;
  font-size: 48px;
  color: rgb(8, 94, 8);
}

/* PRODUCTS */
.products {
  background: #fff;
  padding: 20px;
}

.product-list {
  display: flex;
  gap: 20px;
}

.product {
  flex: 1;
  padding: 40px 20px;
  color: #fff;
  font-size: 20px;
  font-weight: bold;
}

.purple {
  background: #b06acb;
}
.green {
  background: #6fbf4a;
}
.orange {
  background: #f5a623;
}

/* RIGHT */
.right section {
  background: #fff;
  padding: 20px;
  margin-bottom: 20px;
}

.img-box {
  height: 120px;
  background: #ddd;
}

.call {
  background: rgb(8, 94, 8);
  color: #fff;
  text-align: center;
}

.quick li {
  padding: 12px 0;
  border-bottom: 1px solid #eee;
  cursor: pointer;
  list-style: none;
}
</style>