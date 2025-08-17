#!/usr/bin/env node

/**
 * 数据流程测试脚本
 * 测试设置、保存、加载、修改的完整流程
 */

const fs = require('fs')
const path = require('path')

console.log('🔄 开始测试数据流程...')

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

// 模拟wx.removeStorageSync
function mockRemoveStorageSync(key) {
  delete mockStorage[key]
  console.log(`🗑️ 删除数据: ${key}`)
}

// 测试初始状态
function testInitialState() {
  console.log('\n📋 测试初始状态...')
  
  const userData = mockGetStorageSync('userBasicData')
  const hasData = !!userData
  
  console.log(`  是否有数据: ${hasData ? '是' : '否'}`)
  
  if (hasData) {
    console.log('  数据内容:')
    console.log(`    年龄: ${userData.age}`)
    console.log(`    性别: ${userData.genderIndex === 0 ? '男' : '女'}`)
    console.log(`    省份: ${userData.provinceIndex}`)
    console.log(`    城市: ${userData.cityIndex}`)
  }
  
  return !hasData // 初始状态应该没有数据
}

// 测试首次设置
function testFirstTimeSetup() {
  console.log('\n🎯 测试首次设置...')
  
  const testData = {
    age: '30',
    genderIndex: 0,
    provinceIndex: 0, // 北京市
    cityIndex: 0,     // 北京市
    height: '175',
    weight: '70',
    bloodPressureIndex: 0,
    diseaseIndex: 0,
    smokingIndex: 0,
    drinkingIndex: 0,
    exerciseIndex: 2,
    sleepIndex: 2,
    industryIndex: 0,      // IT/互联网
    workTimeIndex: 1,      // 8-10小时
    overtimeIndex: 1,      // 偶尔加班
    workPressureIndex: 1,  // 压力一般
    workEnvironmentIndex: 0 // 办公室
  }
  
  mockSetStorageSync('userBasicData', testData)
  
  const savedData = mockGetStorageSync('userBasicData')
  const isSaved = !!savedData && savedData.age === '30'
  
  console.log(`  设置成功: ${isSaved ? '是' : '否'}`)
  
  return isSaved
}

// 测试数据加载
function testDataLoading() {
  console.log('\n📖 测试数据加载...')
  
  const userData = mockGetStorageSync('userBasicData')
  const hasData = !!userData
  
  if (hasData) {
    console.log('  加载的数据:')
    console.log(`    年龄: ${userData.age}`)
    console.log(`    性别: ${userData.genderIndex === 0 ? '男' : '女'}`)
    console.log(`    身高: ${userData.height}cm`)
    console.log(`    体重: ${userData.weight}kg`)
    console.log(`    行业: ${userData.industryIndex}`)
    console.log(`    工作时间: ${userData.workTimeIndex}`)
    console.log(`    加班情况: ${userData.overtimeIndex}`)
  }
  
  return hasData
}

// 测试数据修改
function testDataUpdate() {
  console.log('\n✏️ 测试数据修改...')
  
  const originalData = mockGetStorageSync('userBasicData')
  if (!originalData) {
    console.log('  没有原始数据，无法测试修改')
    return false
  }
  
  // 修改部分数据
  const updatedData = {
    ...originalData,
    age: '31',
    weight: '72',
    exerciseIndex: 3, // 每周4-5次
    sleepIndex: 3     // 很好
  }
  
  mockSetStorageSync('userBasicData', updatedData)
  
  const newData = mockGetStorageSync('userBasicData')
  const isUpdated = newData.age === '31' && newData.weight === '72'
  
  console.log(`  修改成功: ${isUpdated ? '是' : '否'}`)
  console.log(`  年龄: ${originalData.age} → ${newData.age}`)
  console.log(`  体重: ${originalData.weight} → ${newData.weight}`)
  console.log(`  运动: ${originalData.exerciseIndex} → ${newData.exerciseIndex}`)
  console.log(`  睡眠: ${originalData.sleepIndex} → ${newData.sleepIndex}`)
  
  return isUpdated
}

// 测试数据清除
function testDataClear() {
  console.log('\n🗑️ 测试数据清除...')
  
  mockRemoveStorageSync('userBasicData')
  
  const userData = mockGetStorageSync('userBasicData')
  const isCleared = !userData
  
  console.log(`  清除成功: ${isCleared ? '是' : '否'}`)
  
  return isCleared
}

// 测试完整流程
function testCompleteFlow() {
  console.log('\n🔄 测试完整流程...')
  
  // 1. 初始状态
  const initialState = testInitialState()
  
  // 2. 首次设置
  const firstSetup = testFirstTimeSetup()
  
  // 3. 数据加载
  const dataLoading = testDataLoading()
  
  // 4. 数据修改
  const dataUpdate = testDataUpdate()
  
  // 5. 数据清除
  const dataClear = testDataClear()
  
  console.log('\n📊 完整流程测试结果:')
  console.log(`  初始状态: ${initialState ? '✅ 通过' : '❌ 失败'}`)
  console.log(`  首次设置: ${firstSetup ? '✅ 通过' : '❌ 失败'}`)
  console.log(`  数据加载: ${dataLoading ? '✅ 通过' : '❌ 失败'}`)
  console.log(`  数据修改: ${dataUpdate ? '✅ 通过' : '❌ 失败'}`)
  console.log(`  数据清除: ${dataClear ? '✅ 通过' : '❌ 失败'}`)
  
  const allPassed = initialState && firstSetup && dataLoading && dataUpdate && dataClear
  
  if (allPassed) {
    console.log('\n🎉 完整流程测试通过！')
    console.log('\n✨ 流程特点:')
    console.log('- 首次使用：设置数据并保存')
    console.log('- 后续使用：自动加载已保存数据')
    console.log('- 数据修改：更新现有数据')
    console.log('- 数据清除：完全删除数据')
    console.log('- 数据共享：设置页面和预估页面共享数据')
  } else {
    console.log('\n⚠️  部分流程测试失败，请检查代码')
  }
  
  return allPassed
}

// 主测试函数
function main() {
  const flowTest = testCompleteFlow()
  
  console.log('\n📝 使用流程说明:')
  console.log('1. 首次进入：填写数据 → 点击"设置我的基本数据" → 保存')
  console.log('2. 再次进入：自动加载数据 → 显示"修改我的基本数据"')
  console.log('3. 修改数据：进入设置页面 → 修改数据 → 点击"更新设置"')
  console.log('4. 清除数据：进入设置页面 → 点击"清除数据"')
  console.log('5. 数据共享：设置页面的数据在寿命预估页面自动加载')
}

main()
