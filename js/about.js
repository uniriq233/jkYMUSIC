document.addEventListener('DOMContentLoaded', function () {
  const lightCircle = document.getElementById('light-circle');
  const body = document.body;
  const textElements = document.querySelectorAll(
    '.about h1, .about p, .about i, header h1, nav a'
  );

  // 鼠标移动事件（不使用节流，保持实时响应）
  body.addEventListener('mousemove', function (e) {
    const mouseX = e.clientX;
    const mouseY = e.clientY;
    const radius = 150; // 光斑半径（300px宽高的一半）

    // 核心修正：光斑左上角定位 = 鼠标位置 - 半径，确保中心对齐
    lightCircle.style.left = (mouseX - radius) + 'px';
    lightCircle.style.top = (mouseY - radius) + 'px';

    // 精确计算背景位置，确保光斑内图像与底层完全匹配
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    // 背景图偏移量 = 鼠标位置占视口的百分比（保证光斑内图像与底层对齐）
    const bgX = (mouseX / windowWidth) * 100;
    const bgY = (mouseY / windowHeight) * 100;
    lightCircle.style.backgroundPosition = `${bgX}% ${bgY}%`;

    // 文本烫金效果判断（基于光斑中心）
    textElements.forEach(element => {
      const rect = element.getBoundingClientRect();
      const elementCenterX = rect.left + rect.width / 2;
      const elementCenterY = rect.top + rect.height / 2;

      // 计算元素中心到鼠标（光斑中心）的距离
      const distance = Math.sqrt(
        Math.pow(elementCenterX - mouseX, 2) +
        Math.pow(elementCenterY - mouseY, 2)
      );

      // 距离小于半径则添加烫金效果
      if (distance < radius) {
        element.classList.add('gold-text');
      } else {
        element.classList.remove('gold-text');
      }
    });
  });
});