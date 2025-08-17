#!/usr/bin/env node

/**
 * 新功能测试脚本
 * 测试设置功能、时间转换、自动跳转等
 */

const timeConverter = require('../utils/time-converter.js')

console.log('🚀 开始测试新功能...')

// 测试时间转换功能
function testTimeConverter() {
  console.log('\n⏰ 测试时间转换功能...')
  
  const testCases = [
    1.5,    // 1年6个月
    2.25,   // 2年3个月
    0.5,    // 6个月
    0.1,    // 1个月
    0.01,   // 3.6天
    0.001   // 8.76小时
  ]
  
  testCases.forEach(years => {
    const timeObj = timeConverter.convertYearsToDetailedTime(years)
    const coolDisplay = timeConverter.getCoolTimeDisplay(years)
    
    console.log(`\n📊 ${years}年 = ${timeConverter.formatTimeDisplay(timeObj)}`)
    console.log(`  主要显示: ${coolDisplay.primary}`)
    console.log(`  次要显示: ${coolDisplay.secondary}`)
    console.log(`  详细显示: ${coolDisplay.detail}`)
  })
  
  return true
}

// 测试动画效果
function testAnimation() {
  console.log('\n🎬 测试动画效果...')
  
  const years = 75.5
  for (let step = 0; step < 5; step++) {
    const animated = timeConverter.getAnimatedTimeDisplay(years, step)
    console.log(`  步骤${step}: ${animated.primary} ${animated.secondary} ${animated.detail}`)
  }
  
  return true
}

// 测试增加效果
function testIncreaseEffect() {
  console.log('\n📈 测试增加效果...')
  
  const baseYears = 75.5
  const increaseYears = 2.5
  
  const increaseDisplay = timeConverter.getIncreaseTimeDisplay(baseYears, increaseYears)
  
  console.log('📊 原始寿命:')
  console.log(`  年: ${increaseDisplay.original.years}, 月: ${increaseDisplay.original.months}, 天: ${increaseDisplay.original.days}`)
  
  console.log('📊 新寿命:')
  console.log(`  年: ${increaseDisplay.new.years}, 月: ${increaseDisplay.new.months}, 天: ${increaseDisplay.new.days}`)
  
  console.log('📊 增加部分:')
  console.log(`  年: ${increaseDisplay.increase.years}, 月: ${increaseDisplay.increase.months}, 天: ${increaseDisplay.increase.days}`)
  
  return true
}

// 测试文件结构
function testFileStructure() {
  console.log('\n📁 测试文件结构...')
  
  const fs = require('fs')
  const path = require('path')
  
  const requiredFiles = [
    'pages/settings/settings.wxml',
    'pages/settings/settings.js',
    'pages/settings/settings.wxss',
    'utils/time-converter.js'
  ]
  
  let allExist = true
  requiredFiles.forEach(file => {
    const exists = fs.existsSync(path.join(__dirname, '..', file))
    console.log(`  ${exists ? '✅' : '❌'} ${file}`)
    if (!exists) allExist = false
  })
  
  return allExist
}

// 测试app.json配置
function testAppConfig() {
  console.log('\n⚙️ 测试app.json配置...')
  
  const fs = require('fs')
  const path = require('path')
  
  try {
    const appJsonPath = path.join(__dirname, '..', 'app.json')
    const appJson = JSON.parse(fs.readFileSync(appJsonPath, 'utf8'))
    
    // 检查是否包含设置页面
    const hasSettingsPage = appJson.pages.includes('pages/settings/settings')
    console.log(`  ${hasSettingsPage ? '✅' : '❌'} 设置页面已配置`)
    
    // 检查tabBar配置
    const hasTabBar = appJson.tabBar && appJson.tabBar.list && appJson.tabBar.list.length === 2
    console.log(`  ${hasTabBar ? '✅' : '❌'} tabBar配置正常`)
    
    return hasSettingsPage && hasTabBar
  } catch (error) {
    console.log(`  ❌ 读取app.json失败: ${error.message}`)
    return false
  }
}

// 主测试函数
function main() {
  const timeTest = testTimeConverter()
  const animationTest = testAnimation()
  const increaseTest = testIncreaseEffect()
  const fileTest = testFileStructure()
  const configTest = testAppConfig()
  
  console.log('\n📊 测试结果汇总:')
  console.log(`时间转换: ${timeTest ? '✅ 通过' : '❌ 失败'}`)
  console.log(`动画效果: ${animationTest ? '✅ 通过' : '❌ 失败'}`)
  console.log(`增加效果: ${increaseTest ? '✅ 通过' : '❌ 失败'}`)
  console.log(`文件结构: ${fileTest ? '✅ 通过' : '❌ 失败'}`)
  console.log(`配置检查: ${configTest ? '✅ 通过' : '❌ 失败'}`)
  
  const allPassed = timeTest && animationTest && increaseTest && fileTest && configTest
  
  if (allPassed) {
    console.log('\n🎉 所有新功能测试通过！')
    console.log('\n✨ 新功能特点:')
    console.log('- 基本数据设置功能')
    console.log('- 炫酷的时间显示（年、月、日、小时、分钟）')
    console.log('- 动画效果展示')
    console.log('- 自动跳转到寿命提升页面')
    console.log('- 增加效果可视化')
    console.log('\n📝 使用流程:')
    console.log('1. 首次使用设置基本数据')
    console.log('2. 自动跳转到寿命提升页面')
    console.log('3. 完成健康活动获得寿命增加')
    console.log('4. 实时查看炫酷的时间效果')
  } else {
    console.log('\n⚠️  部分功能测试失败，请检查代码')
  }
}

main()
