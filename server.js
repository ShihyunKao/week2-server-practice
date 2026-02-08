const express = require('express');
const path = require('path'); // 引入路径工具
const app = express();
const port = 3000;

// 核心代码：告诉服务器去 'public' 文件夹里找静态文件（HTML, CSS, JS）
app.use(express.static(path.join(__dirname, 'public')));

app.listen(port, () => {
  console.log(`服务器已启动！请访问: http://localhost:${port}`);
});