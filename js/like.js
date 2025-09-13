// 添加粒子背景效果
document.addEventListener('DOMContentLoaded', function () {
  const particlesContainer = document.getElementById('particles');
  const particleCount = 50;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');

    // 随机大小
    const size = Math.random() * 4 + 1;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;

    // 随机位置
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;

    // 随机动画延迟和持续时间
    const delay = Math.random() * 10;
    const duration = Math.random() * 30 + 20;

    particle.style.animation = `float ${duration}s ease-in-out ${delay}s infinite`;
    particlesContainer.appendChild(particle);
  }
});

// 添加粒子浮动动画
const style = document.createElement('style');
style.textContent = `
      @keyframes float {
        0% {
          transform: translateY(0) translateX(0);
        }
        50% {
          transform: translateY(-20px) translateX(10px);
        }
        100% {
          transform: translateY(0) translateX(0);
        }
      }
    `;
document.head.appendChild(style);



// 页面加载完成后执行
window.addEventListener('DOMContentLoaded', function () {
  // 初始化加载用户喜欢列表
  loadUserLikes();

  // 为喜欢项目添加悬停效果
  const style = document.createElement('style');
  style.textContent = `
    .like-item {
      cursor: pointer;
      transition: all 0.3s ease;
    }
    
    .like-item:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
    }
    
    .remove-like {
      transition: all 0.3s ease;
    }
    
    .remove-like:hover {
      transform: scale(1.2);
      color: #ff4757;
    }
  `;
  document.head.appendChild(style);

  // 监听localStorage变化，用于在多个标签页间同步状态
  window.addEventListener('storage', function (e) {
    if (e.key && e.key.startsWith('likes_') && window.location.pathname.includes('like.html')) {
      // 如果喜欢列表发生变化，重新加载
      loadUserLikes();
    }
  });

  // 为所有的喜欢项目添加点击事件监听器（针对静态内容）
  addClickEventToLikeItems();
});

function loadUserLikes() {
  const likesContainer = document.getElementById('likes-container');
  const username = localStorage.getItem('jkYMUZIC-uname');

  // 清空现有内容
  likesContainer.innerHTML = '';

  // 从localStorage加载用户喜欢的歌曲（如果有）
  const userLikes = username ? JSON.parse(localStorage.getItem(`likes_${username}`) || '[]') : [];

  // 直接使用用户实际喜欢的数据
  const likes = userLikes;

  // 如果没有喜欢的歌曲，显示空状态
  if (likes.length === 0) {
    likesContainer.innerHTML = '<div class="empty-likes">暂无喜欢的歌曲</div>';
    return;
  }

  // 创建喜欢项目元素
  likes.forEach((song, index) => {
    const likeItem = document.createElement('div');
    likeItem.classList.add('like-item');
    // 为每个项目添加唯一标识，用于跳转
    likeItem.dataset.songId = song.id || (index + 1);

    likeItem.innerHTML = `
      <img src="${song.cover}" alt="${song.title}">
      <div class="like-item-info">
        <div class="like-item-title">${song.title}</div>
        <div class="like-item-singer">${song.singer}</div>
      </div>
      <button class="remove-like"><i class="fa fa-heart" aria-hidden="true"></i></button>
    `;

    likesContainer.appendChild(likeItem);
  });

  // 为新创建的喜欢项目添加点击事件监听器
  addClickEventToLikeItems();
}
// 为喜欢项目添加点击事件监听器的函数
function addClickEventToLikeItems() {
  const likeItems = document.querySelectorAll('.like-item');

  likeItems.forEach(item => {
    item.addEventListener('click', function (e) {
      // 如果点击的是移除按钮，不执行跳转
      if (e.target.closest('.remove-like')) {
        e.stopPropagation();
        const songId = this.dataset.songId;
        removeLike(songId);
        return;
      }

      // 执行跳转到详情页
      const songId = this.dataset.songId;
      // 根据实际项目结构调整详情页的URL
      window.location.href = `/jkYMUSIC/html/detail${songId}.html`;
    });
  });

  // 为移除按钮单独添加事件监听器，防止事件冒泡
  const removeButtons = document.querySelectorAll('.remove-like');
  removeButtons.forEach(button => {
    button.addEventListener('click', function (e) {
      e.stopPropagation();
      const likeItem = this.closest('.like-item');
      const songId = likeItem.dataset.songId;
      removeLike(songId);
    });
  });
}

// 移除喜欢的歌曲的函数
function removeLike(songId) {
  const username = localStorage.getItem('jkYMUZIC-uname');

  if (username) {
    // 从localStorage中移除
    const userLikes = JSON.parse(localStorage.getItem(`likes_${username}`) || '[]');
    const updatedLikes = userLikes.filter(song => song.id !== songId);
    localStorage.setItem(`likes_${username}`, JSON.stringify(updatedLikes));
  }

  // 重新加载喜欢列表
  loadUserLikes();
}