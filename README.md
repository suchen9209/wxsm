# 健康管理助手 (wxsm)

这是一个基于科学数据的健康管理微信小程序，帮助用户评估健康状况并制定个性化的健康改善计划。

## 项目结构

```
wxsm/
├── app.js                 # 小程序入口文件
├── app.json              # 小程序全局配置
├── app.wxss              # 小程序全局样式
├── project.config.json   # 项目配置文件
├── sitemap.json          # 站点地图配置
├── package.json          # 项目依赖管理
├── pages/                # 页面目录
│   ├── life-estimate/   # 健康评估页面
│   │   ├── life-estimate.wxml   # 页面结构
│   │   ├── life-estimate.js     # 页面逻辑
│   │   └── life-estimate.wxss   # 页面样式
│   ├── life-improve/    # 健康提升页面
│   │   ├── life-improve.wxml    # 页面结构
│   │   ├── life-improve.js      # 页面逻辑
│   │   └── life-improve.wxss    # 页面样式
│   ├── index/           # 首页
│   │   ├── index.wxml   # 页面结构
│   │   ├── index.js     # 页面逻辑
│   │   └── index.wxss   # 页面样式
│   └── logs/            # 日志页面
│       ├── logs.wxml    # 页面结构
│       ├── logs.js      # 页面逻辑
│       └── logs.wxss    # 页面样式
└── utils/               # 工具函数
    ├── util.js          # 通用工具函数
    ├── platform.js      # 平台适配工具
    └── life-calculator.js # 寿命计算器
```

## 功能特性

- ✅ 健康评估系统
  - 基于科学数据的健康评估算法
  - 考虑年龄、性别、地区、健康状况等因素
  - 提供个性化的健康建议
- ✅ 健康提升计划
  - 10种健康活动推荐
  - 实时记录健康行为
  - 动态追踪健康改善
  - 活动历史记录
- ✅ 多平台兼容支持
- ✅ 本地数据存储
- ✅ 美观的用户界面

## 开发环境要求

- 微信开发者工具 (推荐最新版本)
- Node.js (可选，用于包管理)

## 快速开始

1. **克隆项目**
   ```bash
   git clone <项目地址>
   cd wxsm
   ```

2. **打开微信开发者工具**
   - 下载并安装 [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)

3. **导入项目**
   - 打开微信开发者工具
   - 选择"导入项目"
   - 选择项目目录
   - 填入你的小程序 AppID (如果没有可以选择"测试号")

4. **配置 AppID**
   - 获取AppID：访问 [微信公众平台测试号](https://mp.weixin.qq.com/debug/cgi-bin/sandbox?t=sandbox/login)
   - 运行配置脚本：`node scripts/configure-appid.js <你的AppID>`
   - 或手动编辑 `project.config.json` 文件中的 `appid` 字段

5. **开始开发**
   - 项目会自动编译和预览
   - 可以在模拟器中查看效果

## 多平台兼容

本项目可以兼容以下平台：

- **微信小程序** - 原生支持
- **支付宝小程序** - 通过适配层
- **百度小程序** - 通过适配层
- **字节跳动小程序** - 通过适配层
- **QQ小程序** - 通过适配层

## 开发规范

### 文件命名
- 页面文件使用小写字母和连字符
- 组件文件使用 PascalCase
- 工具函数文件使用 camelCase

### 代码规范
- 使用 ES6+ 语法
- 遵循微信小程序开发规范
- 保持代码简洁和可读性

## 部署发布

1. **代码审查**
   - 确保代码质量
   - 测试所有功能

2. **上传代码**
   - 在微信开发者工具中点击"上传"
   - 填写版本号和项目备注

3. **提交审核**
   - 登录微信公众平台
   - 提交小程序审核

4. **发布上线**
   - 审核通过后发布

## 常见问题

### Q: 如何获取用户信息？
A: 使用 `wx.getUserProfile` API，注意需要用户主动触发。

### Q: 如何添加新页面？
A: 在 `pages` 目录下创建新文件夹，包含 `.wxml`、`.js`、`.wxss` 文件，并在 `app.json` 中注册。

### Q: 如何调用后端接口？
A: 使用 `wx.request` API，注意配置合法域名。

## 贡献指南

1. Fork 项目
2. 创建功能分支
3. 提交更改
4. 推送到分支
5. 创建 Pull Request

## 许可证

ISC License

## 联系方式

如有问题，请提交 Issue 或联系开发者。
