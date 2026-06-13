# 退役军人服务促进会 · 微信小程序

深圳市退役军人就业创业服务促进会官方小程序，基于 **WXML + WXSS + TypeScript** 原生开发，UI 参考 `原型设计图/` 目录中的设计稿实现。

## 功能概览

| 模块 | 说明 |
|------|------|
| 首页 | 4 张轮播 Banner、快捷导航、最新动态、申请入会、热门活动 |
| 会务活动 | 搜索、全部/进行中/已结束筛选、活动报名 |
| 人脉地图 | 地图展示、搜索筛选、人脉卡片预览 |
| 供需广场 | Banner、搜索筛选、供需列表、发布入口 |
| 我的 | 登录态、我的服务、菜单列表、退出登录 |
| 登录 | 头像昵称授权、`wx.setStorageSync` 持久化 |

### 子页面

| 页面 | 路径 | 入口 |
|------|------|------|
| 本会简介 | `pages/about/about` | 首页「本会简介」 |
| 党建动态 | `pages/detail/detail` | 首页 Banner「党建风采」/「党建活动」 |
| 军创联盟 | `pages/alliance/alliance` | 首页 Banner「军创联盟」 |
| 会员名片 | `pages/member-card/member-card` | 首页 Banner「会员专属名片」 |
| 申请入会 | `pages/join/join` | 首页 Banner「欢迎加入」/ 申请入会卡片 |

## 技术栈

- 微信小程序原生框架（glass-easel）
- TypeScript + 微信 API 类型定义
- 自定义 TabBar（5 栏底部导航）
- CSS 变量统一主题色与间距（见 `miniprogram/app.wxss`）
- 本地存储：`wx.setStorageSync` / `wx.getStorageSync`

## 项目结构

```
curser-miniprogram-01/
├── miniprogram/              # 小程序源码
│   ├── app.json              # 全局配置、TabBar
│   ├── app.ts / app.wxss     # 入口与全局样式
│   ├── custom-tab-bar/       # 自定义底部导航
│   ├── pages/                # 页面
│   ├── utils/                # mock 数据、CDN 配置等
│   └── images/               # 本地图片（可选，建议大图走 CDN）
├── typings/                  # TypeScript 类型
├── 原型设计图/               # UI 原型参考（不参与打包）
├── project.config.json       # 微信开发者工具配置
└── tsconfig.json
```

## 快速开始

### 1. 环境要求

- [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)（建议稳定版）
- 可选：Node.js（用于 `npm install` 安装类型定义）

### 2. 导入项目

1. 打开微信开发者工具 → **导入项目**
2. 目录选择本仓库根目录 `curser-miniprogram-01`
3. AppID 使用 `project.config.json` 中的配置，或改为自己的测试 AppID

### 3. 安装依赖（可选）

```bash
npm install
```

### 4. 编译预览

在微信开发者工具中点击 **编译** 或 **预览** 即可。

> 主包大小限制 **2MB**。大图请压缩或使用 CDN（见下文）。

## 静态资源 CDN

大图（如本会简介长图）建议托管到 HTTPS CDN，避免超出代码包体积限制。

配置文件：`miniprogram/utils/config.js`

```javascript
const ASSET_BASE_URL = 'https://your-cdn-domain.com/miniprogram'
const USE_REMOTE_ASSETS = true  // 改为 true 启用远程资源
```

**接入步骤：**

1. 将图片上传至 COS / OSS 等，获得 HTTPS 地址
2. 修改 `ASSET_BASE_URL` 与 `IMAGE_URLS`
3. 在微信公众平台 → **开发设置** → **服务器域名** → 配置 **downloadFile 合法域名**
4. 开发阶段可临时在 `project.private.config.json` 设置 `"urlCheck": false`

## 开发规范

项目 Cursor 规则见 `.cursor/rules/wechat-miniprogram.mdc`，要点：

- API 统一使用 `wx.xxx`
- 颜色、间距使用 CSS 变量
- 模块引用使用 `require()`（兼容微信开发者工具 TS 编译）
- 页面逻辑同时维护 `.ts` 与 `.js`（工具链自动生成或手动同步）

## 常见问题

### 预览报错：source size exceed max limit 2MB

代码包超过 2MB。处理方式：

- 压缩 `miniprogram/images/` 下大图，或
- 启用 CDN 远程加载（`USE_REMOTE_ASSETS = true`），并删除本地大图

### 找不到 pages/xxx/xxx.js

确保对应页面目录下存在 `.js` 文件；微信开发者工具需开启 TypeScript 编译插件（`project.config.json` → `useCompilerPlugins: ["typescript"]`）。

## 许可证

本项目仅供学习与交流使用。涉及的组织名称与内容请以官方为准。
