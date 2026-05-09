# 智能小说创作工具

一个面向网文作者、内容创作者和文学爱好者的中期演示项目。

## 技术栈

- 后端：Java SSM（Spring + Spring MVC + MyBatis）
- 数据库：H2 内存数据库
- 前端：React + Vite

## 演示功能

- 灵感生成：输入创意、题材、受众与文风，生成小说灵感包
- 大纲规划：生成故事摘要、剧情弧线和章节蓝图
- 章节草稿：根据章节目标和冲突点生成正文草稿
- 演示项目：读取预置小说项目和示例章节

## 启动方式

### 1. 启动后端

```bash
cd backend
mvn.cmd clean package -DskipTests
mvn.cmd jetty:run
```

后端默认地址：`http://localhost:8081`

### 2. 启动前端

```bash
cd frontend
npm.cmd install --include=dev
npx.cmd vite --host 0.0.0.0 --port 5173
```

前端访问地址：`http://localhost:5173`

## 主要接口

- `GET /api/novel/project/demo`
- `POST /api/novel/generate/idea`
- `POST /api/novel/generate/outline`
- `POST /api/novel/generate/chapter`

## 后续可扩展方向

- 增加用户登录、作品管理、章节版本管理
- 接入 MySQL，支持持久化存储
- 增加提示词模板、风格模仿与敏感内容审核
