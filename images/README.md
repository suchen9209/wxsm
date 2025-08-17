# 科技风格图标说明

## 设计理念
基于"宿"字的霓虹蓝色发光效果，采用科技感十足的电路板背景和霓虹发光效果。

## 设计特点
- 🎨 霓虹蓝色发光效果 (#00ffff)
- 🌌 深色背景 (#0a0a0a)
- 🔌 电路板纹理背景
- ✨ 高斯模糊发光效果
- 🎯 简洁的图标设计

## 文件列表
- estimate.svg - 寿命预估图标（计算器样式）
- estimate-active.svg - 寿命预估图标（激活状态）
- improve.svg - 寿命提升图标（上升箭头）
- improve-active.svg - 寿命提升图标（激活状态）

## 转换方法

### 在线转换工具
1. https://convertio.co/svg-png/
2. https://cloudconvert.com/svg-to-png
3. https://www.svgviewer.dev/

### 转换设置
- 输出尺寸：81x81像素
- 背景：透明
- 格式：PNG
- 质量：高

### 命令行转换（推荐）
```bash
# 安装ImageMagick
brew install imagemagick

# 转换命令
convert estimate.svg -background transparent -resize 81x81 estimate.png
convert estimate-active.svg -background transparent -resize 81x81 estimate-active.png
convert improve.svg -background transparent -resize 81x81 improve.png
convert improve-active.svg -background transparent -resize 81x81 improve-active.png
```

## 主题色彩
- 主色调：#00ffff (霓虹蓝)
- 背景色：#0a0a0a (深黑)
- 文字色：#ffffff (白色)
- 强调色：#0080ff (深蓝)

## 使用建议
1. 保持PNG文件大小在40KB以内
2. 确保在小尺寸下清晰可见
3. 测试在不同背景下的显示效果
4. 考虑添加备用图标方案

## 小程序配置
转换完成后，在app.json中恢复图标配置：
```json
{
  "tabBar": {
    "list": [
      {
        "pagePath": "pages/life-estimate/life-estimate",
        "iconPath": "images/estimate.png",
        "selectedIconPath": "images/estimate-active.png",
        "text": "寿命预估"
      },
      {
        "pagePath": "pages/life-improve/life-improve",
        "iconPath": "images/improve.png",
        "selectedIconPath": "images/improve-active.png",
        "text": "寿命提升"
      }
    ]
  }
}
```
