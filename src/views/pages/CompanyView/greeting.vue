<template>
  <div class="section">
    <h2>인사말</h2>

    <div class="greeting">
      <img src="https://via.placeholder.com/360x480" />

      <div class="text">
        <p><strong>호영라이프 대표이사 김재훈</strong>입니다.</p>
        <p>
          호영라이프는 장례가 단순한 절차가 아닌
          삶을 존중하는 마지막 배려라고 믿습니다.
        </p>
        <p>
          고객이 가장 어려운 순간에도
          신뢰할 수 있는 동반자가 되겠습니다.
        </p>

        <p class="sign">대표이사 문 호 성</p>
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

.greeting {
  display: flex;
  gap: 80px;
}

.text {
  font-size: 15px;
  line-height: 1.9;
}

.sign {
  margin-top: 40px;
  font-weight: bold;
}
</style>
