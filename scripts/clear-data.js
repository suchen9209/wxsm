// 清除所有用户数据的脚本
// 用于测试新用户体验

console.log('🧹 开始清除用户数据...')

// 模拟小程序的 wx.clearStorageSync
function clearAllData() {
  const keysToRemove = [
    'userBasicData',
    'activityHistory', 
    'lifeEstimate',
    'userSettings',
    'hasCompletedEstimate',
    'lastCalculationTime'
  ]
  
  console.log('📋 将清除以下数据键:')
  keysToRemove.forEach(key => {
    console.log(`  - ${key}`)
  })
  
  console.log('\n在小程序开发者工具中执行以下代码来清除数据:')
  console.log('```javascript')
  keysToRemove.forEach(key => {
    console.log(`wx.removeStorageSync('${key}')`)
  })
  console.log('```')
  
  console.log('\n或者一次性清除所有数据:')
  console.log('```javascript')
  console.log('wx.clearStorageSync()')
  console.log('```')
  
  console.log('\n✅ 数据清除指令已生成')
  console.log('💡 在开发者工具的 Console 中执行上述代码即可清除数据')
}

// 运行清除指令生成
clearAllData()

module.exports = {
  clearAllData
}
