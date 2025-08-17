#!/usr/bin/env node

/**
 * AppID配置脚本
 * 使用方法: node scripts/configure-appid.js <你的AppID>
 */

const fs = require('fs')
const path = require('path')

// 获取命令行参数
const appid = process.argv[2]

if (!appid) {
  console.log('❌ 请提供AppID参数')
  console.log('使用方法: node scripts/configure-appid.js <你的AppID>')
  console.log('例如: node scripts/configure-appid.js wx1234567890abcdef')
  process.exit(1)
}

// 验证AppID格式
if (!/^wx[a-f0-9]{16}$/.test(appid)) {
  console.log('❌ AppID格式不正确')
  console.log('AppID应该是以"wx"开头的18位字符串')
  console.log('例如: wx1234567890abcdef')
  process.exit(1)
}

console.log('🔧 开始配置AppID...')

// 更新 project.config.json
try {
  const projectConfigPath = 'project.config.json'
  const projectConfig = JSON.parse(fs.readFileSync(projectConfigPath, 'utf8'))
  
  projectConfig.appid = appid
  
  fs.writeFileSync(projectConfigPath, JSON.stringify(projectConfig, null, 2))
  console.log('✅ 已更新 project.config.json')
} catch (error) {
  console.log('❌ 更新 project.config.json 失败:', error.message)
}

// 更新 platform.config.js
try {
  const platformConfigPath = 'platform.config.js'
  let platformConfigContent = fs.readFileSync(platformConfigPath, 'utf8')
  
  // 使用正则表达式替换AppID
  platformConfigContent = platformConfigContent.replace(
    /appid: ['"`]你的微信小程序AppID['"`]/,
    `appid: '${appid}'`
  )
  
  fs.writeFileSync(platformConfigPath, platformConfigContent)
  console.log('✅ 已更新 platform.config.js')
} catch (error) {
  console.log('❌ 更新 platform.config.js 失败:', error.message)
}

console.log('\n🎉 AppID配置完成！')
console.log(`📱 你的AppID: ${appid}`)
console.log('\n📝 下一步操作：')
console.log('1. 在微信开发者工具中重新导入项目')
console.log('2. 确认AppID配置正确')
console.log('3. 开始开发你的小程序！')
console.log('\n📚 更多信息请查看 docs/AppID配置说明.md')
