#!/usr/bin/env node

const http = require('http');

// 测试主页
console.log('测试 http://localhost:5173/ ...');
http.get('http://localhost:5173/', (res) => {
    console.log(`状态码: ${res.statusCode}`);
    if (res.statusCode === 200) {
        console.log('✅ 主页可以访问');
    } else {
        console.log('❌ 主页访问失败');
    }
});

// 测试登录页
setTimeout(() => {
    console.log('\n测试 http://localhost:5173/login ...');
    http.get('http://localhost:5173/login', (res) => {
        console.log(`状态码: ${res.statusCode}`);
        if (res.statusCode === 200) {
            console.log('✅ 登录页可以访问');
        } else {
            console.log('❌ 登录页访问失败');
        }
    });
}, 500);

// 测试 API 模块
setTimeout(() => {
    console.log('\n测试 http://localhost:5173/src/api.ts ...');
    http.get('http://localhost:5173/src/api.ts', (res) => {
        console.log(`状态码: ${res.statusCode}`);
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
            if (data.includes('import')) {
                console.log('✅ API 模块可以正常编译');
            } else {
                console.log('❌ API 模块编译失败');
                console.log('前50个字符:', data.substring(0, 50));
            }
        });
    });
}, 1000);
