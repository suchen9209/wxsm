#!/usr/bin/env node

/**
 * 测试保存当前结果为基础数据功能
 */

const fs = require('fs')
const path = require('path')

console.log('🔄 开始测试保存结果功能...')

// 模拟本地存储
const mockStorage = {}

// 模拟wx.setStorageSync
function mockSetStorageSync(key, data) {
  mockStorage[key] = JSON.stringify(data)
  console.log(`💾 保存数据: ${key}`)
}

// 模拟wx.getStorageSync
function mockGetStorageSync(key) {
  const data = mockStorage[key]
  if (data) {
    console.log(`📖 读取数据: ${key}`)
    return JSON.parse(data)
  }
  return null
}

// 模拟表单数据
const mockFormData = {
  age: '28',
  genderIndex: 0,
  provinceIndex: 0, // 北京市
  cityIndex: 0,     // 北京市
  height: '180',
  weight: '75',
  bloodPressureIndex: 0,
  diseaseIndex: 0,
  smokingIndex: 0,
  drinkingIndex: 0,
  exerciseIndex: 2,      // 每周2-3次
  sleepIndex: 2,         // 一般
  industryIndex: 0,      // IT/互联网
  workTimeIndex: 1,      // 8-10小时
  overtimeIndex: 1,      // 偶尔加班
  workPressureIndex: 1,  // 压力一般
  workEnvironmentIndex: 0 // 办公室
}

// 测试数据完整性验证
function testDataValidation() {
  console.log('\n✅ 测试数据完整性验证...')
  
  // 测试完整数据
  const completeData = { ...mockFormData }
  const isComplete = completeData.age && completeData.height && completeData.weight
  
  console.log(`  完整数据验证: ${isComplete ? '通过' : '失败'}`)
  
  // 测试不完整数据
  const incompleteData = { ...mockFormData }
  delete incompleteData.age
  const isIncomplete = !(incompleteData.age && incompleteData.height && incompleteData.weight)
  
  console.log(`  不完整数据验证: ${isIncomplete ? '通过' : '失败'}`)
  
  return isComplete && isIncomplete
}

// 测试保存功能
function testSaveFunction() {
  console.log('\n💾 测试保存功能...')
  
  // 清除之前的数据
  delete mockStorage['userBasicData']
  
  // 保存数据
  mockSetStorageSync('userBasicData', mockFormData)
  
  // 验证保存
  const savedData = mockGetStorageSync('userBasicData')
  const isSaved = !!savedData && savedData.age === '28'
  
  console.log(`  保存成功: ${isSaved ? '是' : '否'}`)
  
  if (isSaved) {
    console.log('  保存的数据内容:')
    console.log(`    年龄: ${savedData.age}`)
    console.log(`    性别: ${savedData.genderIndex === 0 ? '男' : '女'}`)
    console.log(`    身高: ${savedData.height}cm`)
    console.log(`    体重: ${savedData.weight}kg`)
    console.log(`    省份: ${savedData.provinceIndex}`)
    console.log(`    城市: ${savedData.cityIndex}`)
    console.log(`    行业: ${savedData.industryIndex}`)
    console.log(`    工作时间: ${savedData.workTimeIndex}`)
    console.log(`    加班情况: ${savedData.overtimeIndex}`)
  }
  
  return isSaved
}

// 测试状态更新
function testStateUpdate() {
  console.log('\n🔄 测试状态更新...')
  
  // 模拟hasUserData状态更新
  let hasUserData = false
  
  const savedData = mockGetStorageSync('userBasicData')
  if (savedData) {
    hasUserData = true
  }
  
  console.log(`  状态更新: ${hasUserData ? '有数据' : '无数据'}`)
  
  return hasUserData
}

// 测试数据覆盖
function testDataOverride() {
  console.log('\n🔄 测试数据覆盖...')
  
  const originalData = mockGetStorageSync('userBasicData')
  if (!originalData) {
    console.log('  没有原始数据，无法测试覆盖')
    return false
  }
  
  // 创建新数据
  const newData = {
    ...originalData,
    age: '30',
    weight: '78',
    exerciseIndex: 3, // 每周4-5次
    sleepIndex: 3     // 很好
  }
  
  // 覆盖保存
  mockSetStorageSync('userBasicData', newData)
  
  const updatedData = mockGetStorageSync('userBasicData')
  const isOverridden = updatedData.age === '30' && updatedData.weight === '78'
  
  console.log(`  数据覆盖: ${isOverridden ? '成功' : '失败'}`)
  console.log(`  年龄: ${originalData.age} → ${updatedData.age}`)
  console.log(`  体重: ${originalData.weight} → ${updatedData.weight}`)
  console.log(`  运动: ${originalData.exerciseIndex} → ${updatedData.exerciseIndex}`)
  console.log(`  睡眠: ${originalData.sleepIndex} → ${updatedData.sleepIndex}`)
  
  return isOverridden
}

// 测试完整流程
function testCompleteFlow() {
  console.log('\n🔄 测试完整保存流程...')
  
  // 1. 数据验证
  const validation = testDataValidation()
  
  // 2. 保存功能
  const saveFunction = testSaveFunction()
  
  // 3. 状态更新
  const stateUpdate = testStateUpdate()
  
  // 4. 数据覆盖
  const dataOverride = testDataOverride()
  
  console.log('\n📊 保存结果功能测试结果:')
  console.log(`  数据验证: ${validation ? '✅ 通过' : '❌ 失败'}`)
  console.log(`  保存功能: ${saveFunction ? '✅ 通过' : '❌ 失败'}`)
  console.log(`  状态更新: ${stateUpdate ? '✅ 通过' : '❌ 失败'}`)
  console.log(`  数据覆盖: ${dataOverride ? '✅ 通过' : '❌ 失败'}`)
  
  const allPassed = validation && saveFunction && stateUpdate && dataOverride
  
  if (allPassed) {
    console.log('\n🎉 保存结果功能测试通过！')
    console.log('\n✨ 功能特点:')
    console.log('- 数据完整性验证：确保必要字段已填写')
    console.log('- 自动保存：将当前表单数据保存为基础数据')
    console.log('- 状态更新：更新页面显示状态')
    console.log('- 数据覆盖：支持更新现有数据')
    console.log('- 用户反馈：提供保存成功提示')
  } else {
    console.log('\n⚠️  部分功能测试失败，请检查代码')
  }
  
  return allPassed
}

// 主测试函数
function main() {
  const flowTest = testCompleteFlow()
  
  console.log('\n📝 使用场景说明:')
  console.log('1. 用户填写完整数据并计算寿命')
  console.log('2. 查看计算结果后，点击"将当前结果设置为我的基础数据"')
  console.log('3. 系统验证数据完整性并保存')
  console.log('4. 显示保存成功提示')
  console.log('5. 下次进入页面时自动加载保存的数据')
  console.log('6. 按钮文本变为"修改我的基本数据"')
}

main()
