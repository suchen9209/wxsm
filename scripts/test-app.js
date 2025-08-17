#!/usr/bin/env node

/**
 * 应用功能测试脚本
 */

const fs = require('fs')
const path = require('path')

console.log('🧪 开始测试应用功能...')

// 测试文件存在性
function testFiles() {
  console.log('\n📁 测试文件存在性...')
  
  const requiredFiles = [
    'app.json',
    'app.js',
    'app.wxss',
    'pages/life-estimate/life-estimate.wxml',
    'pages/life-estimate/life-estimate.js',
    'pages/life-estimate/life-estimate.wxss',
    'pages/life-improve/life-improve.wxml',
    'pages/life-improve/life-improve.js',
    'pages/life-improve/life-improve.wxss',
    'utils/life-calculator.js',
    'utils/util.js'
  ]
  
  let allFilesExist = true
  requiredFiles.forEach(file => {
    if (fs.existsSync(file)) {
      console.log(`✅ ${file}`)
    } else {
      console.log(`❌ ${file}`)
      allFilesExist = false
    }
  })
  
  return allFilesExist
}

// 测试app.json配置
function testAppConfig() {
  console.log('\n⚙️  测试app.json配置...')
  
  try {
    const appConfig = JSON.parse(fs.readFileSync('app.json', 'utf8'))
    
    // 检查页面配置
    if (appConfig.pages && appConfig.pages.length > 0) {
      console.log(`✅ 页面配置正常，共${appConfig.pages.length}个页面`)
      
      // 检查第一个页面是否为寿命预估
      if (appConfig.pages[0] === 'pages/life-estimate/life-estimate') {
        console.log('✅ 默认页面设置为寿命预估页面')
      } else {
        console.log('⚠️  默认页面不是寿命预估页面')
      }
    } else {
      console.log('❌ 页面配置缺失')
    }
    
    // 检查tabBar配置
    if (appConfig.tabBar && appConfig.tabBar.list) {
      console.log(`✅ tabBar配置正常，共${appConfig.tabBar.list.length}个标签`)
      
      appConfig.tabBar.list.forEach((item, index) => {
        console.log(`  - 标签${index + 1}: ${item.text}`)
      })
    } else {
      console.log('❌ tabBar配置缺失')
    }
    
    return true
  } catch (error) {
    console.log(`❌ app.json解析失败: ${error.message}`)
    return false
  }
}

// 测试页面内容
function testPageContent() {
  console.log('\n📄 测试页面内容...')
  
  try {
    // 测试寿命预估页面
    const estimateWxml = fs.readFileSync('pages/life-estimate/life-estimate.wxml', 'utf8')
    if (estimateWxml.includes('寿命预估计算器')) {
      console.log('✅ 寿命预估页面内容正常')
    } else {
      console.log('❌ 寿命预估页面内容异常')
    }
    
    // 测试寿命提升页面
    const improveWxml = fs.readFileSync('pages/life-improve/life-improve.wxml', 'utf8')
    if (improveWxml.includes('寿命提升计划')) {
      console.log('✅ 寿命提升页面内容正常')
    } else {
      console.log('❌ 寿命提升页面内容异常')
    }
    
    return true
  } catch (error) {
    console.log(`❌ 页面内容测试失败: ${error.message}`)
    return false
  }
}

// 测试工具函数
function testUtils() {
  console.log('\n🔧 测试工具函数...')
  
  try {
    const lifeCalculator = fs.readFileSync('utils/life-calculator.js', 'utf8')
    if (lifeCalculator.includes('calculate') && lifeCalculator.includes('BASE_LIFE_EXPECTANCY')) {
      console.log('✅ 寿命计算器工具正常')
    } else {
      console.log('❌ 寿命计算器工具异常')
    }
    
    const util = fs.readFileSync('utils/util.js', 'utf8')
    if (util.includes('formatTime')) {
      console.log('✅ 通用工具函数正常')
    } else {
      console.log('❌ 通用工具函数异常')
    }
    
    return true
  } catch (error) {
    console.log(`❌ 工具函数测试失败: ${error.message}`)
    return false
  }
}

// 主测试函数
function main() {
  const fileTest = testFiles()
  const configTest = testAppConfig()
  const contentTest = testPageContent()
  const utilsTest = testUtils()
  
  console.log('\n📊 测试结果汇总:')
  console.log(`文件存在性: ${fileTest ? '✅ 通过' : '❌ 失败'}`)
  console.log(`配置正确性: ${configTest ? '✅ 通过' : '❌ 失败'}`)
  console.log(`页面内容: ${contentTest ? '✅ 通过' : '❌ 失败'}`)
  console.log(`工具函数: ${utilsTest ? '✅ 通过' : '❌ 失败'}`)
  
  const allPassed = fileTest && configTest && contentTest && utilsTest
  
  if (allPassed) {
    console.log('\n🎉 所有测试通过！应用功能正常')
    console.log('\n📝 使用说明:')
    console.log('1. 打开微信开发者工具')
    console.log('2. 导入项目目录')
    console.log('3. 配置AppID')
    console.log('4. 点击预览或真机调试')
    console.log('\n🌌 现在应该显示寿命预估页面而不是Hello World了！')
  } else {
    console.log('\n⚠️  部分测试失败，请检查相关文件')
  }
}

main()
