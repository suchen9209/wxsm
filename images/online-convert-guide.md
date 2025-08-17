# 在线转换指南

由于ImageMagick未安装，请使用以下在线工具转换SVG为PNG：

## 推荐在线工具

### 1. Convertio (推荐)
- 网址：https://convertio.co/svg-png/
- 步骤：
  1. 上传SVG文件
  2. 选择PNG格式
  3. 设置尺寸为81x81像素
  4. 下载PNG文件

### 2. CloudConvert
- 网址：https://cloudconvert.com/svg-to-png
- 支持批量转换

### 3. SVG Viewer
- 网址：https://www.svgviewer.dev/
- 实时预览和转换

## 需要转换的文件
- estimate.svg → estimate.png
- estimate-active.svg → estimate-active.png
- improve.svg → improve.png
- improve-active.svg → improve-active.png

## 转换设置
- 输出尺寸：81x81像素
- 背景：透明
- 格式：PNG
- 质量：高

## 安装ImageMagick (可选)
```bash
# macOS
brew install imagemagick

# 然后运行转换脚本
node scripts/convert-svg-to-png.js
```
