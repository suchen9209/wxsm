#!/usr/bin/env node

/**
 * 科技风格图标生成脚本
 * 基于"宿"字的霓虹蓝色发光效果设计
 */

const fs = require('fs')
const path = require('path')

console.log('🌌 开始生成科技风格图标...')

// 创建images目录
const imagesDir = path.join(__dirname, '../images')
if (!fs.existsSync(imagesDir)) {
  fs.mkdirSync(imagesDir, { recursive: true })
}

// 科技风格SVG图标模板
const techIcons = {
  estimate: {
    normal: `<svg width="81" height="81" viewBox="0 0 81 81" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="glow">
      <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
      <feMerge> 
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <rect width="81" height="81" fill="#0a0a0a"/>
  <!-- 背景电路板效果 -->
  <g opacity="0.3">
    <line x1="10" y1="20" x2="71" y2="20" stroke="#00ffff" stroke-width="1"/>
    <line x1="10" y1="40" x2="71" y2="40" stroke="#00ffff" stroke-width="1"/>
    <line x1="10" y1="60" x2="71" y2="60" stroke="#00ffff" stroke-width="1"/>
    <line x1="20" y1="10" x2="20" y2="71" stroke="#00ffff" stroke-width="1"/>
    <line x1="40" y1="10" x2="40" y2="71" stroke="#00ffff" stroke-width="1"/>
    <line x1="60" y1="10" x2="60" y2="71" stroke="#00ffff" stroke-width="1"/>
    <circle cx="20" cy="20" r="2" fill="#00ffff"/>
    <circle cx="40" cy="40" r="2" fill="#00ffff"/>
    <circle cx="60" cy="60" r="2" fill="#00ffff"/>
  </g>
  <!-- 计算器图标 -->
  <rect x="20" y="25" width="41" height="31" rx="4" fill="none" stroke="#00ffff" stroke-width="2" filter="url(#glow)"/>
  <rect x="25" y="30" width="31" height="6" rx="2" fill="#00ffff" opacity="0.8"/>
  <rect x="25" y="40" width="12" height="8" rx="2" fill="#00ffff" opacity="0.6"/>
  <rect x="42" y="40" width="12" height="8" rx="2" fill="#00ffff" opacity="0.6"/>
  <rect x="25" y="50" width="12" height="8" rx="2" fill="#00ffff" opacity="0.6"/>
  <rect x="42" y="50" width="12" height="8" rx="2" fill="#00ffff" opacity="0.6"/>
</svg>`,
    active: `<svg width="81" height="81" viewBox="0 0 81 81" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="glow-active">
      <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
      <feMerge> 
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <rect width="81" height="81" fill="#0a0a0a"/>
  <!-- 背景电路板效果 -->
  <g opacity="0.5">
    <line x1="10" y1="20" x2="71" y2="20" stroke="#00ffff" stroke-width="1"/>
    <line x1="10" y1="40" x2="71" y2="40" stroke="#00ffff" stroke-width="1"/>
    <line x1="10" y1="60" x2="71" y2="60" stroke="#00ffff" stroke-width="1"/>
    <line x1="20" y1="10" x2="20" y2="71" stroke="#00ffff" stroke-width="1"/>
    <line x1="40" y1="10" x2="40" y2="71" stroke="#00ffff" stroke-width="1"/>
    <line x1="60" y1="10" x2="60" y2="71" stroke="#00ffff" stroke-width="1"/>
    <circle cx="20" cy="20" r="2" fill="#00ffff"/>
    <circle cx="40" cy="40" r="2" fill="#00ffff"/>
    <circle cx="60" cy="60" r="2" fill="#00ffff"/>
  </g>
  <!-- 计算器图标 -->
  <rect x="20" y="25" width="41" height="31" rx="4" fill="none" stroke="#00ffff" stroke-width="3" filter="url(#glow-active)"/>
  <rect x="25" y="30" width="31" height="6" rx="2" fill="#00ffff"/>
  <rect x="25" y="40" width="12" height="8" rx="2" fill="#00ffff"/>
  <rect x="42" y="40" width="12" height="8" rx="2" fill="#00ffff"/>
  <rect x="25" y="50" width="12" height="8" rx="2" fill="#00ffff"/>
  <rect x="42" y="50" width="12" height="8" rx="2" fill="#00ffff"/>
</svg>`
  },
  improve: {
    normal: `<svg width="81" height="81" viewBox="0 0 81 81" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="glow2">
      <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
      <feMerge> 
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <rect width="81" height="81" fill="#0a0a0a"/>
  <!-- 背景电路板效果 -->
  <g opacity="0.3">
    <line x1="10" y1="20" x2="71" y2="20" stroke="#00ffff" stroke-width="1"/>
    <line x1="10" y1="40" x2="71" y2="40" stroke="#00ffff" stroke-width="1"/>
    <line x1="10" y1="60" x2="71" y2="60" stroke="#00ffff" stroke-width="1"/>
    <line x1="20" y1="10" x2="20" y2="71" stroke="#00ffff" stroke-width="1"/>
    <line x1="40" y1="10" x2="40" y2="71" stroke="#00ffff" stroke-width="1"/>
    <line x1="60" y1="10" x2="60" y2="71" stroke="#00ffff" stroke-width="1"/>
    <circle cx="20" cy="20" r="2" fill="#00ffff"/>
    <circle cx="40" cy="40" r="2" fill="#00ffff"/>
    <circle cx="60" cy="60" r="2" fill="#00ffff"/>
  </g>
  <!-- 上升箭头图标 -->
  <path d="M40.5 20 L40.5 61 M30 45 L40.5 35 L51 45" fill="none" stroke="#00ffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" filter="url(#glow2)"/>
  <circle cx="40.5" cy="40.5" r="8" fill="none" stroke="#00ffff" stroke-width="2" opacity="0.8"/>
</svg>`,
    active: `<svg width="81" height="81" viewBox="0 0 81 81" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="glow2-active">
      <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
      <feMerge> 
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <rect width="81" height="81" fill="#0a0a0a"/>
  <!-- 背景电路板效果 -->
  <g opacity="0.5">
    <line x1="10" y1="20" x2="71" y2="20" stroke="#00ffff" stroke-width="1"/>
    <line x1="10" y1="40" x2="71" y2="40" stroke="#00ffff" stroke-width="1"/>
    <line x1="10" y1="60" x2="71" y2="60" stroke="#00ffff" stroke-width="1"/>
    <line x1="20" y1="10" x2="20" y2="71" stroke="#00ffff" stroke-width="1"/>
    <line x1="40" y1="10" x2="40" y2="71" stroke="#00ffff" stroke-width="1"/>
    <line x1="60" y1="10" x2="60" y2="71" stroke="#00ffff" stroke-width="1"/>
    <circle cx="20" cy="20" r="2" fill="#00ffff"/>
    <circle cx="40" cy="40" r="2" fill="#00ffff"/>
    <circle cx="60" cy="60" r="2" fill="#00ffff"/>
  </g>
  <!-- 上升箭头图标 -->
  <path d="M40.5 20 L40.5 61 M30 45 L40.5 35 L51 45" fill="none" stroke="#00ffff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" filter="url(#glow2-active)"/>
  <circle cx="40.5" cy="40.5" r="8" fill="none" stroke="#00ffff" stroke-width="3"/>
</svg>`
  }
}

// 生成SVG文件
function generateTechSVG() {
  console.log('🌌 生成科技风格SVG图标...')
  
  Object.keys(techIcons).forEach(name => {
    const normalSvg = techIcons[name].normal
    const activeSvg = techIcons[name].active
    
    fs.writeFileSync(path.join(imagesDir, `${name}.svg`), normalSvg)
    fs.writeFileSync(path.join(imagesDir, `${name}-active.svg`), activeSvg)
    
    console.log(`✅ 生成 ${name}.svg (科技风格)`)
    console.log(`✅ 生成 ${name}-active.svg (科技风格)`)
  })
}

// 生成主题配置
function generateThemeConfig() {
  const themeConfig = {
    primaryColor: "#00ffff",
    backgroundColor: "#0a0a0a",
    textColor: "#ffffff",
    accentColor: "#0080ff"
  }
  
  fs.writeFileSync(path.join(imagesDir, 'theme-config.json'), JSON.stringify(themeConfig, null, 2))
  console.log('✅ 生成 theme-config.json')
}

// 生成说明文件
function generateTechReadme() {
  const readmeContent = `# 科技风格图标说明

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
\`\`\`bash
# 安装ImageMagick
brew install imagemagick

# 转换命令
convert estimate.svg -background transparent -resize 81x81 estimate.png
convert estimate-active.svg -background transparent -resize 81x81 estimate-active.png
convert improve.svg -background transparent -resize 81x81 improve.png
convert improve-active.svg -background transparent -resize 81x81 improve-active.png
\`\`\`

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
\`\`\`json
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
\`\`\`
`
  
  fs.writeFileSync(path.join(imagesDir, 'README.md'), readmeContent)
  console.log('✅ 生成 README.md')
}

// 主函数
function main() {
  generateTechSVG()
  generateThemeConfig()
  generateTechReadme()
  
  console.log('\n🎉 科技风格图标生成完成！')
  console.log('\n🌌 设计特点：')
  console.log('- 霓虹蓝色发光效果')
  console.log('- 电路板背景纹理')
  console.log('- 深色科技主题')
  console.log('- 高斯模糊发光')
  console.log('\n📝 下一步操作：')
  console.log('1. 将SVG文件转换为PNG格式')
  console.log('2. 确保PNG文件尺寸为81x81像素')
  console.log('3. 将PNG文件放入images目录')
  console.log('4. 在app.json中恢复图标配置')
  console.log('\n📚 更多信息请查看 images/README.md')
}

main()
