// 在文件末尾添加MV映射和点击事件处理
// 歌曲ID到MV链接的映射表
const songToMvMap = {
  1: 'https://www.kugou.com/mvweb/html/mv_tqm1f/', // 素颜 MV链接
  2: 'https://www.kugou.com/mvweb/html/mv_14o1c9/', // 反方向的钟 MV链接
  3: 'https://www.kugou.com/mvweb/html/mv_g82x6d/', // 其他歌曲MV链接
  4: 'https://www.kugou.com/mvweb/html/mv_2ir1f4/',
  5: 'https://www.kugou.com/mvweb/html/mv_covb0a/',
  6: 'https://www.kugou.com/mvweb/html/mv_cs4c8c/',
  7: 'https://www.kugou.com/mvweb/html/mv_11g2e4/',
  8: 'https://www.kugou.com/mvweb/html/mv_ghz613/',
  9: 'https://www.kugou.com/mvweb/html/mv_5rcb052/',
  10: 'https://www.kugou.com/mvweb/html/mv_282qd8/',
  11: 'https://www.kugou.com/mvweb/html/mv_7ute272/',
  12: 'https://www.kugou.com/mvweb/html/mv_4nyfp0d/',
  13: 'https://www.kugou.com/mvweb/html/mv_440rb5/',
  14: 'https://www.kugou.com/mvweb/html/mv_37i5vac/',
  15: 'https://www.bilibili.com/video/BV1L6uszvE5u/?spm_id_from=333.337.search-card.all.click&vd_source=e3a0a898f1ef6e4728addafdd1ce384d'
};

// 初始化book点击事件
function initBookClickHandler() {
  const book = document.querySelector('.book');
  if (!book) return;

  // 从当前页面URL获取歌曲ID
  const currentPage = window.location.pathname.split('/').pop();
  const match = currentPage.match(/detail(\d+)\.html/);

  if (match && match[1]) {
    const songId = match[1];

    book.addEventListener('click', function () {
      // 获取对应的MV链接
      const mvLink = songToMvMap[songId];
      if (mvLink) {
        // 在新标签页打开MV链接
        window.open(mvLink, '_blank');
      } else {
        alert('抱歉，该歌曲暂无MV链接');
      }
    });
  }
}

// 在DOM加载完成后初始化
document.addEventListener('DOMContentLoaded', function () {
  initBookClickHandler();
});


// 内容侧栏，音乐播放器
var music = document.querySelector('.music-element')
var playBtn = document.querySelector('.play')
var seekbar = document.querySelector('.seekbar')
var currentTime = document.querySelector('.current-time')
var duration = document.querySelector('.duration')
var shell = document.querySelector('.shell')
function handlePlay() {
  // 如果音乐处于暂停状态
  if (music.paused) {
    // 播放音乐，更改按钮样式为暂停图标
    music.play();

    playBtn.className = 'pause'
    playBtn.innerHTML = '<i class="material-icons">pause</i>'
    shell.classList.toggle('audio-visualize')
  } else {
    // 暂停音乐，更改按钮样式为播放图标
    music.pause();

    playBtn.className = 'play'
    playBtn.innerHTML = '<i class="material-icons">play_arrow</i>'
    shell.classList.toggle('audio-visualize')
  }
  // 当音乐播放完毕时
  music.addEventListener('ended', function () {
    // 更改按钮样式为播放图标，并将音乐当前时间重置为0
    playBtn.className = 'play'
    playBtn.innerHTML = '<i class="material-icons">play_arrow</i>'
    music.currentTime = 0
  });
}
// 当音乐元素的元数据加载完毕时
music.onloadeddata = function () {
  // 设置进度条最大值为音乐总时长
  seekbar.max = music.duration// 将音乐总时长格式化为分钟和秒，并在HTML中显示出来
  var ds = parseInt(music.duration % 60)
  var dm = parseInt((music.duration / 60) % 60)
  duration.innerHTML = dm + ':' + ds
}
// 当音乐当前播放时间更新时
music.ontimeupdate = function () {
  // 将进度条的值设为当前播放时间，以实现进度条随着音乐播放而动态更新
  seekbar.value = music.currentTime
}
// 定义处理进度条拖动的函数
handleSeekBar = function () {
  // 将音乐当前播放时间设为进度条的值，以实现通过拖动进度条控制音乐播放进度
  music.currentTime = seekbar.value
}
// 每当音乐的播放时间更新时
music.addEventListener('timeupdate', function () {
  // 将音乐当前播放时间格式化为分钟和秒，并在HTML中显示出来
  var cs = parseInt(music.currentTime % 60)
  var cm = parseInt((music.currentTime / 60) % 60)
  currentTime.innerHTML = cm + ':' + cs
}, false)




// 爱心点击变色和添加喜欢功能
function initFavoriteButton() {
  // 确保只获取当前页面的心形图标
  var favIcon = document.querySelector('.favorite');

  if (!favIcon) return;

  function handleFavorite() {
    // 检查用户是否登录
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const username = localStorage.getItem('jkYMUZIC-uname');

    if (!isLoggedIn) {
      alert('请先登录');
      window.location.href = '/jkYMUSIC/html/login.html';
      return;
    }

    // 获取当前歌曲信息
    const songTitle = document.querySelector('.title').textContent;
    const songSinger = document.querySelector('.singer').textContent;
    const songCover = document.querySelector('.cover img').src;
    const songSrc = document.querySelector('.music-element source') ? document.querySelector('.music-element source').src : '';
    const currentPage = window.location.pathname.split('/').pop();

    // 提取文件名中的数字ID部分
    let songId = '';
    const match = currentPage.match(/detail(\d+)\.html/);
    if (match && match[1]) {
      songId = match[1];
    }

    // 切换图标状态
    const isLiked = favIcon.classList.toggle('active');

    // 获取用户的喜欢列表
    const likesKey = `likes_${username}`;
    let userLikes = JSON.parse(localStorage.getItem(likesKey)) || [];

    if (isLiked) {
      // 添加到喜欢列表
      const songData = {
        id: songId, // 使用提取的数字ID
        title: songTitle,
        singer: songSinger,
        cover: songCover,
        src: songSrc,
        addedAt: new Date().toISOString()
      };

      // 检查是否已存在
      const existingIndex = userLikes.findIndex(song => song.id === songData.id);
      if (existingIndex === -1) {
        userLikes.push(songData);
        // 保存到localStorage
        localStorage.setItem(likesKey, JSON.stringify(userLikes));
        alert('已添加到喜欢列表');
      }
    } else {
      // 从喜欢列表中移除
      userLikes = userLikes.filter(song => song.id !== songId);
      localStorage.setItem(likesKey, JSON.stringify(userLikes));
      alert('已从喜欢列表中移除');
    }
  }

  // 添加点击事件
  favIcon.addEventListener('click', handleFavorite);

  window.addEventListener('load', function () {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const username = localStorage.getItem('jkYMUZIC-uname');

    if (isLoggedIn && username) {
      const likesKey = `likes_${username}`;
      const userLikes = JSON.parse(localStorage.getItem(likesKey)) || [];
      const currentPage = window.location.pathname.split('/').pop();

      // 提取文件名中的数字ID部分
      let songId = '';
      const match = currentPage.match(/detail(\d+)\.html/);
      if (match && match[1]) {
        songId = match[1];
      }

      // 检查当前歌曲是否在喜欢列表中
      const isLiked = userLikes.some(song => song.id === songId);
      if (isLiked) {
        favIcon.classList.add('active');
      } else {
        favIcon.classList.remove('active'); // 确保移除active状态
      }
    }
  });
}

// 在DOM加载完成后初始化收藏按钮
document.addEventListener('DOMContentLoaded', function () {
  initFavoriteButton();
});



// 循环播放
var repIcon = document.querySelector('.repeat')
function handleRepeat() {
  if (music.loop == true) {
    music.loop = false
    repIcon.classList.toggle('active')
  }
  else {
    music.loop = true
    repIcon.classList.toggle('active')
  }
}
// 获取 HTML 中的音量图标、音量控制器、音量滑动条、音量减小按钮和音量增加按钮
var volIcon = document.querySelector('.volume');
var volBox = document.querySelector('.volume-box');
var volumeRange = document.querySelector('.volume-range');
var volumeDown = document.querySelector('.volume-down');
var volumeUp = document.querySelector('.volume-up');
// 处理音量控制器的函数
function handleVolume() {
  // 切换音量图标和音量控制器的 class 属性
  volIcon.classList.toggle('active');
  volBox.classList.toggle('active');
}
// 为音量减小按钮和音量增加按钮分别添加 click 事件监听器，
// 调用 handleVolumeDown 和 handleVolumeUp 函数
volumeDown.addEventListener('click', handleVolumeDown);
volumeUp.addEventListener('click', handleVolumeUp);
// 处理音量减小的函数
function handleVolumeDown() {
  // 将音量滑动条的值减少 20
  volumeRange.value = Number(volumeRange.value) - 20;
  // 将音乐的音量设置为音量滑动条的值除以 100
  music.volume = volumeRange.value / 100;
}
// 处理音量增加的函数
function handleVolumeUp() {
  // 将音量滑动条的值增加 20
  volumeRange.value = Number(volumeRange.value) + 20;
  // 将音乐的音量设置为音量滑动条的值除以 100
  music.volume = volumeRange.value / 100;
}


// var shell = document.querySelector('.shell')
// shell.addEventListener('mouseenter', function () {
//   shell.classList.toggle('audio-visualize')
// })

// shell.addEventListener('mouseleave', function () {
//   shell.classList.toggle('audio-visualize')
// })



// var shell = document.querySelector('.shell')
// playBtn.addEventListener('click', function () {
//   shell.classList.toggle('audio-visualize')
// })

// playBtn.addEventListener('click', function () {
//   shell.classList.toggle('audio-visualize')
// })


// 内容详情
const content = document.querySelector(".expandContent");
const expandBtn = document.querySelector(".expandBtn");
function toggleExpand() {
  if (content.classList.contains("expanded")) {
    content.classList.remove("expanded"); // 移除“展开”类，触发收起动画
    expandBtn.innerHTML = "展开 ▼";
  } else {
    content.classList.add("expanded");    // 添加“展开”类，触发展开动画
    expandBtn.innerHTML = "收起 ▲";
  }
}


expandBtn.addEventListener('click', function () {
  toggleExpand()
})


// 评论区
// 给提交按钮添加点击事件监听器
document.getElementById('submitBtn').addEventListener('click', function () {
  // 获取用户名和留言内容
  var username = document.getElementById('username').value;
  var message = document.getElementById('message').value;
  // 如果留言内容为空，弹出提示并返回
  if (message === '') {
    alert('请输入内容');
    return;
  }
  // 如果用户名为空，将用户名设置为匿名
  if (username === '') {
    username = '匿名';
  }
  // 获取留言板元素和当前时间
  var messageBoard = document.getElementById('messageBoard');
  var newMessage = document.createElement('div');
  newMessage.classList.add('message');
  // 设置留言元素的innerHTML，包含用户名、时间和留言内容
  newMessage.innerHTML = '<div class="message-info"><div class="info"><img src="1.jpg"><strong>'
    + username + '</strong></div><span>发布于：' + getCurrentTime() +
    '</span></div><div class="content">' + message + '</div>';
  // 在留言板的第一个子元素之前插入新的留言
  messageBoard.insertBefore(newMessage, messageBoard.firstChild);
  // 清空用户名和留言内容的输入框
  document.getElementById('username').value = '';
  document.getElementById('message').value = '';
});
// 获取当前时间的函数
function getCurrentTime() {
  var now = new Date();
  var year = now.getFullYear();
  var month = ('0' + (now.getMonth() + 1)).slice(-2);
  var day = ('0' + now.getDate()).slice(-2);
  var hours = ('0' + now.getHours()).slice(-2);
  var minutes = ('0' + now.getMinutes()).slice(-2);
  var seconds = ('0' + now.getSeconds()).slice(-2);
  return year + '/' + month + '/' + day + ' ' + hours + ':' + minutes + ':' + seconds;
}


//为播放器添加定位
let shellInitialTop = null;
let shellIsFixed = false;
// const header = document.querySelector('header')
// const main = document.querySelector('main')
window.addEventListener('scroll', function () {
  const scrollTop = document.documentElement.scrollTop;
  // if (scrollTop >= 100) {
  //   header.style.position = 'fixed';
  //   main.style.marginTop = '150px';
  //   header.style.top = '100px';
  // } else {
  //   header.style.position = 'static';
  //   main.style.marginTop = '50px';
  //   header.style.top = 0;
  // }

  // 首次运行时获取shell的初始位置
  if (shellInitialTop === null) {
    // 计算shell元素顶部距离文档顶部的实际距离
    shellInitialTop = shell.getBoundingClientRect().top + scrollTop;
  }

  // 当滚动到shell顶部接近视口顶部时（距离10px）
  if (scrollTop >= shellInitialTop - 10 && !shellIsFixed) {
    // 切换到固定位置模式
    shell.style.position = 'fixed';
    shell.style.top = '10px';
    shell.style.marginTop = '0'; // 移除margin-top
    shellIsFixed = true;
  }
  // 当滚动回原始位置时
  else if (scrollTop < shellInitialTop - 10 && shellIsFixed) {
    // 恢复到原始位置
    shell.style.position = ''; // 恢复默认position
    shell.style.top = ''; // 清除内联top样式
    shell.style.marginTop = '80px'; // 恢复margin-top
    shellIsFixed = false;
  }
});




