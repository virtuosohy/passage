const http = require('http');
const fs = require('fs');
const path = require('path');
const { data, handle } = require('./index.js');

// 生成文章
handle();

// 创建HTTP服务器
const server = http.createServer((req, res) => {
    if (req.url === '/') {
        try {
            // 读取HTML模板
            const htmlPath = path.resolve(__dirname, 'index.html');
            let html = fs.readFileSync(htmlPath, 'utf-8');

            // 替换模板中的占位符
            const pageTitle = data.article[0] || '默认标题';
            const pageContent = data.article.slice(1).join('<br/><br/>') || '暂无内容';
            html = html.replace('{{title}}', pageTitle).replace('{{article}}', pageContent);

            // 返回HTML响应
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(html);
        } catch (error) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end('服务器内部错误：' + error.message);
        }
    } else if (req.url === '/refresh') {
        handle();
        res.writeHead(302, { 'Location': '/' });
        res.end();
    } else {
        // 404响应
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
    }
});

// 启动服务器，监听3000端口
server.listen(3000, () => {
    console.log('Server is running at http://localhost:3000');
});
