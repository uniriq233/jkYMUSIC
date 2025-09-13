// 获取所有item元素并设置背景图
var items = document.getElementsByClassName('item');
for (var i = 0; i < items.length; i++) {
  var item = items[i];
  var frame = item.getElementsByClassName('frame')[0];
  var frontBox = frame.getElementsByClassName('front')[0];
  var leftBox = frame.getElementsByClassName('left')[0];
  var rightBox = frame.getElementsByClassName('right')[0];
  // 设置背景图路径（01.jpg 到 10.jpg）
  frontBox.style.backgroundImage = `url(/jkYMUSIC/assets/images/${(i + 1).toString().padStart(2, '0')}.jpg)`;
  leftBox.style.backgroundImage = `url(/jkYMUSIC/assets/images/${(i + 1).toString().padStart(2, '0')}.jpg)`;
  rightBox.style.backgroundImage = `url(/jkYMUSIC/assets/images/${(i + 1).toString().padStart(2, '0')}.jpg)`;
}

(function () {
  "use strict";
  var shell = document.getElementsByClassName('shell')[0];
  var slider = shell.getElementsByClassName('shell_slider')[0];
  var items = shell.getElementsByClassName('item');
  var prevBtn = shell.getElementsByClassName('prev')[0];
  var nextBtn = shell.getElementsByClassName('next')[0];
  // 获取所有音频元素
  var audioElements = document.getElementsByClassName('item-audio');
  var width, height, totalWidth, margin = 20,
    currIndex = 0,
    interval, intervalTime = 3000; // 轮播间隔时间（毫秒）

  // 停止所有音频播放
  function stopAllAudios() {
    for (var i = 0; i < audioElements.length; i++) {
      audioElements[i].pause();
      audioElements[i].currentTime = 0; // 重置播放位置
    }
  }

  // 播放当前索引对应的音频
  function playCurrentAudio(index) {
    var audio = audioElements[index - 1]; // 索引对应（item从1开始，数组从0开始）
    if (audio) {
      audio.play();
    }
  }

  function init() {
    resize();
    // 初始轮播到中间项，并播放对应音频
    var initialIndex = Math.floor(items.length / 2);
    move(initialIndex);
    bindEvents();
    timer();
  }

  function resize() {
    width = Math.max(window.innerWidth * .20, 275);
    height = window.innerHeight * .5;
    totalWidth = width * items.length;
    slider.style.width = totalWidth + 'px';
    for (var i = 0; i < items.length; i++) {
      let item = items[i];
      item.style.width = (width - (margin * 2)) + 'px';
      item.style.height = height + 'px';
    }
  }

  function bindEvents() {
    window.onresize = resize;
    prevBtn.addEventListener('click', () => { prev(); });
    nextBtn.addEventListener('click', () => { next(); });

    // 新增：为所有item添加鼠标悬停和离开事件
    for (var i = 0; i < items.length; i++) {
      // 鼠标悬停时停止计时器
      items[i].addEventListener('mouseenter', () => {
        clearInterval(interval);
      });
      // 鼠标离开时重新启动计时器
      items[i].addEventListener('mouseleave', () => {
        timer();
      });
    }
  }

  function move(index) {
    // 边界处理
    if (index < 1) index = items.length;
    if (index > items.length) index = 1;
    currIndex = index;

    // 切换音频：先停止所有，再播放当前
    stopAllAudios();
    playCurrentAudio(index);

    // 轮播样式切换
    for (var i = 0; i < items.length; i++) {
      let item = items[i],
        box = item.getElementsByClassName('frame')[0];
      if (i == (index - 1)) {
        item.classList.add('item.active');
        box.style.transform = "perspective(1200px)";
      } else {
        item.classList.remove('item.active');
        box.style.transform = "perspective(1200px) rotateY(" + (i < (index - 1) ? 40 : -40) + "deg)";
      }
    }

    // 滑块位移
    slider.style.transform = "translate3d(" + ((index * -width) + (width / 2) + window.innerWidth / 2) + "px, 0, 0)";
    // 背景图同步切换
    var frontBox = items[index - 1].getElementsByClassName('front')[0];
    document.body.style.backgroundImage = frontBox.style.backgroundImage;
  }

  // 自动轮播计时器
  function timer() {
    clearInterval(interval);
    interval = setInterval(() => {
      move(++currIndex);
    }, intervalTime);
  }

  // 上一个
  function prev() {
    move(--currIndex);
    timer(); // 重置计时器
  }

  // 下一个
  function next() {
    move(++currIndex);
    timer(); // 重置计时器
  }

  // 初始化
  init();
})();