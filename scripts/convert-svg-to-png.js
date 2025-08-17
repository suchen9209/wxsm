#!/usr/bin/env node

/**
 * SVG转PNG转换脚本
 * 需要安装ImageMagick: brew install imagemagick
 */

const { execSync } = require('child_process')
const fs = require('fs')
const path = require('path')

console.log('🔄 开始转换SVG为PNG...')

const imagesDir = path.join(__dirname, '../images')

// 检查ImageMagick是否安装
function checkImageMagick() {
  try {
    execSync('convert --version', { stdio: 'ignore' })
    return true
  } catch (error) {
    return false
  }
}

// 转换SVG为PNG
function convertSVGtoPNG() {
  const svgFiles = [
    'estimate.svg',
    'estimate-active.svg',
    'improve.svg',
    'improve-active.svg'
  ]

  svgFiles.forEach(svgFile => {
    const svgPath = path.join(imagesDir, svgFile)
    const pngFile = svgFile.replace('.svg', '.png')
    const pngPath = path.join(imagesDir, pngFile)

    if (fs.existsSync(svgPath)) {
      try {
        const command = `convert "${svgPath}" -background transparent -resize 81x81 "${pngPath}"`
        execSync(command, { stdio: 'pipe' })
        console.log(`✅ 转换 ${svgFile} -> ${pngFile}`)
      } catch (error) {
        console.log(`❌ 转换失败 ${svgFile}: ${error.message}`)
      }
    } else {
      console.log(`⚠️  文件不存在: ${svgFile}`)
    }
  })
}

// 生成在线转换指南
function generateOnlineGuide() {
  const guide = `# 在线转换指南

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
\`\`\`bash
# macOS
brew install imagemagick

# 然后运行转换脚本
node scripts/convert-svg-to-png.js
\`\`\`
`
  
  fs.writeFileSync(path.join(imagesDir, 'online-convert-guide.md'), guide)
  console.log('✅ 生成在线转换指南')
}

// 主函数
function main() {
  if (checkImageMagick()) {
    console.log('✅ 检测到ImageMagick，开始转换...')
    convertSVGtoPNG()
    console.log('\n🎉 转换完成！')
  } else {
    console.log('❌ 未检测到ImageMagick')
    console.log('\n📝 请选择以下方案之一：')
    console.log('1. 安装ImageMagick: brew install imagemagick')
    console.log('2. 使用在线转换工具')
    console.log('3. 使用设计软件手动转换')
    
    generateOnlineGuide()
    console.log('\n📚 详细指南请查看 images/online-convert-guide.md')
  }
}

main()
