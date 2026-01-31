<template>
  <div class="section">
    <h2>호영 우수성</h2>

    <div class="strengths">
      <div class="item">
        <h3>전문 장례지도사</h3>
        <p>체계적인 교육을 받은 전문 인력이 함께합니다.</p>
      </div>

      <div class="item">
        <h3>투명한 비용</h3>
        <p>추가 비용 없는 합리적인 서비스 제공</p>
      </div>

      <div class="item">
        <h3>전국 네트워크</h3>
        <p>전국 어디서나 동일한 품질의 서비스</p>
      </div>

      <div class="item">
        <h3>24시간 상담</h3>
        <p>언제든지 연결되는 긴급 상담 시스템</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.section h2 {
  text-align: center;
  font-size: 32px;
  margin-bottom: 60px;
}

.strengths {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 40px;
  max-width: 900px;
  margin: 0 auto;
}

.item h3 {
  font-size: 18px;
  margin-bottom: 10px;
  color: #085e08;
}

.item p {
  font-size: 14px;
  color: #444;
}
</style>
