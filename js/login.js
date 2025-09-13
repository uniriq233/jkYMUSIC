$('#signup').click(function () {
  $('.pinkbox').css('transform', 'translateX(80%)')
  $('.signin').addClass('nodisplay')
  $('.signup').removeClass('nodisplay')
});

$('#signin').click(function () {
  $('.pinkbox').css('transform', 'translateX(0%)')
  $('.signup').addClass('nodisplay')
  $('.signin').removeClass('nodisplay')
});

// 动画
let pinkbox = document.querySelector('.pinkbox')
let span = null

// 鼠标进入动画
pinkbox.addEventListener('mouseenter', function (e) {
  span = document.createElement('span')
  pinkbox.appendChild(span)

  span.style.animation = 'in .5s ease-out forwards'

  // 计算鼠标进入的位置
  let top = e.offsetY
  let left = e.offsetX

  span.style.top = top + 'px'
  span.style.left = left + 'px'
})

// 鼠标离开动画
pinkbox.addEventListener('mouseleave', function (e) {
  if (span) {
    span.style.animation = 'out 0.5s ease-out forwards'

    let top = e.offsetY
    let left = e.offsetX

    span.style.top = top + 'px'
    span.style.left = left + 'px'
  }
});



// 工具函数：从localStorage获取用户数据
function getUsers() {
  const usersStr = localStorage.getItem('registeredUsers');
  return usersStr ? JSON.parse(usersStr) : [];
}

// 工具函数：保存用户数据到localStorage
function saveUsers(users) {
  localStorage.setItem('registeredUsers', JSON.stringify(users));
}

// 注册逻辑 - 用户名验证
function verifyName(username) {
  const reg = /^[a-zA-Z0-9-_]{6,10}$/;
  return reg.test(username);
}

// 注册逻辑 - 邮箱验证
function verifyEmail(email) {
  const reg = /^[\w]+(\.[\w]+)*@[\w]+(\.[\w]+)+$/;
  return reg.test(email);
}

// 注册逻辑 - 密码验证
function verifyPwd(password) {
  const reg = /^[a-zA-Z0-9-_]{6,20}$/;
  return reg.test(password);
}

// 注册表单提交处理
const signupForm = document.querySelector('[name=signupForm]')
signupForm.addEventListener('submit', function (e) {
  e.preventDefault();

  // 获取表单数据
  const username = document.querySelector('[name=username]').value;
  const email = document.querySelector('[name=email]').value;
  const password = document.querySelector('[name=password]').value;
  const confirmPassword = document.querySelector('[name=confirmPassword]').value;

  // 表单验证
  if (!verifyName(username)) {
    alert('用户名输入不合法,请输入6~10位数字字母-_');
    return;
  }

  if (!verifyEmail(email)) {
    alert('邮箱输入不合法,请输入邮箱格式');
    return;
  }

  if (!verifyPwd(password)) {
    alert('密码输入不合法,请输入6~20位数字字母符号组成');
    return;
  }

  if (password !== confirmPassword) {
    alert('两次密码输入不一致');
    return;
  }

  // 获取现有用户数据
  const users = getUsers();

  // 检查用户名是否已存在
  const existingUser = users.find(user => user.username === username);
  if (existingUser) {
    alert('用户名已存在，请选择其他用户名');
    return;
  }

  // 创建新用户对象
  const newUser = {
    username: username,
    email: email,
    password: password, // 注意：实际项目中应该加密存储密码
    createdAt: new Date().toISOString()
  };

  // 添加新用户到数组
  users.push(newUser);

  // 保存更新后的用户数组到localStorage
  saveUsers(users);

  // 提示注册成功
  alert('注册成功！');

  // 清空表单并切换到登录界面
  signupForm.reset();
  $('#signin').click();
});

// 登录表单提交处理
const signinForm = document.querySelector('[name=signinForm]')
signinForm.addEventListener('submit', function (e) {
  e.preventDefault();

  // 获取登录表单数据
  const username = document.querySelector('[name=user]').value;
  const password = document.querySelector('[name=pwd]').value;
  const rememberMe = document.getElementById('remember');

  // 验证输入不为空
  if (!username || !password) {
    alert('请输入用户名和密码');
    return;
  }

  // 获取存储的用户数据
  const users = getUsers();

  // 查找匹配的用户
  const user = users.find(user =>
    user.username === username && user.password === password
  );

  // 验证结果处理
  if (user) {
    // 登录成功，存储当前用户信息
    localStorage.setItem('currentUser', JSON.stringify(user));
    localStorage.setItem('jkYMUZIC-uname', user.username);
    localStorage.setItem('isLoggedIn', 'true');

    // 如果勾选了"记住我"，保存用户名和密码对象
    if (rememberMe.checked) {
      const credentials = {
        username: username,
        password: password
      };
      localStorage.setItem('savedCredentials', JSON.stringify(credentials));
    } else {
      localStorage.removeItem('savedCredentials');
    }

    // 跳转到首页
    location.href = '/jkYMUSIC/html/home.html';
  } else {
    // 登录失败
    alert('用户名或密码错误');
  }
});

// 页面加载时，如果有记住的用户名，可以自动填充
window.addEventListener('load', function () {
  const rememberMe = document.getElementById('remember');
  const savedCredentials = localStorage.getItem('savedCredentials');
  const userInput = document.querySelector('[name=user]');
  const pwdInput = document.querySelector('[name=pwd]');

  if (savedCredentials && userInput && pwdInput) {
    const credentials = JSON.parse(savedCredentials);
    userInput.value = credentials.username;
    pwdInput.value = credentials.password;
    rememberMe.checked = true;
  }

  // 为"记住我"复选框添加事件监听
  if (rememberMe) {
    rememberMe.addEventListener('change', function () {
      const userInput = document.querySelector('[name=user]');
      const pwdInput = document.querySelector('[name=pwd]');

      if (this.checked && userInput.value && pwdInput.value) {
        const credentials = {
          username: userInput.value,
          password: pwdInput.value
        };
        localStorage.setItem('savedCredentials', JSON.stringify(credentials));
      } else {
        localStorage.removeItem('savedCredentials');
      }
    });
  }
});