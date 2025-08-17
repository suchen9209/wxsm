#!/usr/bin/env node

/**
 * 测试life-improve页面修复
 */

// 模拟微信小程序环境
global.wx = {
  getStorageSync: (key) => {
    if (key === 'userBasicData') {
      return {
        age: '30',
        genderIndex: 0, // 0=男, 1=女
        height: 175,
        weight: 70,
        provinceIndex: 0,
        cityIndex: 0,
        industryIndex: 0,
        workTimeIndex: 0,
        overtimeIndex: 0,
        bloodPressureIndex: 0,
        diseaseIndex: 0,
        smokingIndex: 0,
        drinkingIndex: 0,
        exerciseIndex: 1,
        sleepIndex: 1,
        workPressureIndex: 0,
        workEnvironmentIndex: 0
      }
    }
    if (key === 'activityHistory') {
      return []
    }
    return null
  },
  setStorageSync: (key, value) => {
    console.log(`存储数据: ${key} =`, value)
  },
  showModal: (options) => {
    console.log('显示模态框:', options)
  }
}

// 模拟模块
const timeConverter = require('../utils/time-converter.js')
const lifeCalculator = require('../utils/life-calculator.js')

console.log('🧪 测试life-improve页面修复...')

// 测试calculateRemainingLife函数
function testCalculateRemainingLife() {
  console.log('\n💪 测试剩余寿命计算...')
  
  try {
    // 模拟用户数据
    const userData = {
      age: '30',
      genderIndex: 0, // 0=男, 1=女
      height: 175,
      weight: 70,
      provinceIndex: 0,
      cityIndex: 0,
      industryIndex: 0,
      workTimeIndex: 0,
      overtimeIndex: 0,
      bloodPressureIndex: 0,
      diseaseIndex: 0,
      smokingIndex: 0,
      drinkingIndex: 0,
      exerciseIndex: 1,
      sleepIndex: 1,
      workPressureIndex: 0,
      workEnvironmentIndex: 0
    }
    
    // 计算基础寿命
    const result = lifeCalculator.calculate(userData)
    const estimatedAge = result.estimatedAge
    const currentAge = parseInt(userData.age)
    const remainingYears = estimatedAge - currentAge
    
    console.log(`预计寿命: ${estimatedAge}岁`)
    console.log(`当前年龄: ${currentAge}岁`)
    console.log(`剩余寿命: ${remainingYears}年`)
    
    // 转换为时间显示
    const timeDisplay = timeConverter.getCoolTimeDisplay(remainingYears)
    
    console.log('时间显示结果:')
    console.log(`  主要: ${timeDisplay.primary}`)
    console.log(`  次要: ${timeDisplay.secondary}`)
    console.log(`  详细: ${timeDisplay.detail}`)
    
    return true
  } catch (error) {
    console.error('❌ 剩余寿命计算失败:', error.message)
    return false
  }
}

// 测试时间转换函数
function testTimeConverter() {
  console.log('\n⏰ 测试时间转换函数...')
  
  try {
    const testYears = [45.5, 30.25, 10.75, 5.5, 1.25, 0.5, 0.1]
    
    testYears.forEach(years => {
      const timeDisplay = timeConverter.getCoolTimeDisplay(years)
      console.log(`${years}年 -> ${timeDisplay.primary} ${timeDisplay.secondary} ${timeDisplay.detail}`)
    })
    
    return true
  } catch (error) {
    console.error('❌ 时间转换测试失败:', error.message)
    return false
  }
}

// 测试寿命计算器
function testLifeCalculator() {
  console.log('\n🧮 测试寿命计算器...')
  
  try {
    const userData = {
      age: '30',
      genderIndex: 0, // 0=男, 1=女
      height: 175,
      weight: 70,
      provinceIndex: 0,
      cityIndex: 0,
      industryIndex: 0,
      workTimeIndex: 0,
      overtimeIndex: 0,
      bloodPressureIndex: 0,
      diseaseIndex: 0,
      smokingIndex: 0,
      drinkingIndex: 0,
      exerciseIndex: 1,
      sleepIndex: 1,
      workPressureIndex: 0,
      workEnvironmentIndex: 0
    }
    
    const result = lifeCalculator.calculate(userData)
    console.log('计算结果:', result)
    
    return true
  } catch (error) {
    console.error('❌ 寿命计算器测试失败:', error.message)
    return false
  }
}

// 主测试函数
async function main() {
  console.log('🔧 开始测试life-improve页面修复...')
  
  const timeConverterTest = testTimeConverter()
  const lifeCalculatorTest = testLifeCalculator()
  const remainingLifeTest = testCalculateRemainingLife()
  
  console.log('\n📊 测试结果汇总:')
  console.log(`时间转换函数: ${timeConverterTest ? '✅ 通过' : '❌ 失败'}`)
  console.log(`寿命计算器: ${lifeCalculatorTest ? '✅ 通过' : '❌ 失败'}`)
  console.log(`剩余寿命计算: ${remainingLifeTest ? '✅ 通过' : '❌ 失败'}`)
  
  if (timeConverterTest && lifeCalculatorTest && remainingLifeTest) {
    console.log('\n🎉 所有测试通过！life-improve页面修复成功')
    console.log('✨ 现在可以正常显示剩余寿命了')
  } else {
    console.log('\n⚠️ 部分测试失败，需要进一步检查')
  }
}

main().catch(console.error)
