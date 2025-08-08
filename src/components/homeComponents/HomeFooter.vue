<script setup></script>

<template>
  <footer class="footer">
    <div class="footer-content">
      <p>kkkkkk制作</p>
      <div class="footer-links">
        <a href="#" class="footer-link">关于我们</a>
        <a href="#" class="footer-link">联系方式</a>
        <a href="#" class="footer-link">隐私政策</a>
      </div>
      <p class="copyright">© 2024 - 2025 版权所有</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: linear-gradient(to right, rgba(99, 80, 117, 0.9), rgba(63, 43, 83, 0.9));
  color: white;
  padding: 20px 0;
  position: absolute;
  bottom: 0;
  width: 100%;
  box-shadow: 0 -4px 12px rgba(0, 0, 0, 0.15);
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
  padding: 0 20px;
}

.footer-links {
  margin: 10px 0;
  display: flex;
  justify-content: center;
  gap: 20px;
}

.footer-link {
  color: rgba(255, 255, 255, 0.85);
  text-decoration: none;
  font-size: 14px;
  transition: all 0.3s ease;
}

.footer-link:hover {
  color: white;
  text-decoration: underline;
}

.copyright {
  font-size: 12px;
  margin-top: 5px;
  color: rgba(255, 255, 255, 0.7);
}

p {
  margin: 5px 0;
  font-size: 14px;
}
</style>
