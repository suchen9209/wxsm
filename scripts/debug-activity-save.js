// 调试活动保存和计算问题
console.log('🐛 调试活动保存和计算问题')
console.log('')

// 模拟存储操作
const mockStorage = {
  activityHistory: []
}

// 模拟保存活动
function saveActivity(activityRecord) {
  console.log('💾 保存活动记录:')
  console.log(`  活动: ${activityRecord.activity}`)
  console.log(`  收益: ${activityRecord.benefit}`)
  console.log(`  收益值: ${activityRecord.benefitValue}`)
  console.log(`  时间: ${activityRecord.time}`)
  console.log('')
  
  mockStorage.activityHistory.unshift(activityRecord)
  console.log(`📊 当前活动历史数量: ${mockStorage.activityHistory.length}`)
  console.log('')
}

// 模拟计算总收益
function calculateTotalBenefit() {
  const totalBenefit = mockStorage.activityHistory.reduce((sum, activity) => {
    console.log(`  活动: ${activity.activity}, 收益值: ${activity.benefitValue}`)
    return sum + activity.benefitValue
  }, 0)
  
  console.log(`💰 总收益值: ${totalBenefit}`)
  console.log(`💰 总收益分钟: ${(totalBenefit * 24 * 60).toFixed(1)}分钟`)
  console.log('')
  
  return totalBenefit
}

// 模拟倒计时计算
function calculateCountdown(baseYears, totalBenefit) {
  const totalRemainingYears = baseYears + totalBenefit
  console.log(`📈 基础剩余寿命: ${baseYears}年`)
  console.log(`📈 累计收益: ${totalBenefit}年`)
  console.log(`📈 实际剩余寿命: ${totalRemainingYears.toFixed(4)}年`)
  console.log('')
  
  return totalRemainingYears
}

// 测试场景1：保存跑步活动
console.log('🏃 测试场景1：保存跑步活动')
const runningActivity = {
  activity: '跑步30分钟',
  benefit: '15分钟',
  benefitValue: 0.0104,
  time: '14:30',
  timestamp: Date.now()
}

saveActivity(runningActivity)
let totalBenefit = calculateTotalBenefit()
let countdown = calculateCountdown(50, totalBenefit)

// 测试场景2：保存健康饮食
console.log('🥗 测试场景2：保存健康饮食')
const dietActivity = {
  activity: '健康饮食',
  benefit: '30分钟',
  benefitValue: 0.0208,
  time: '15:00',
  timestamp: Date.now()
}

saveActivity(dietActivity)
totalBenefit = calculateTotalBenefit()
countdown = calculateCountdown(50, totalBenefit)

// 测试场景3：保存冥想活动
console.log('🧘 测试场景3：保存冥想活动')
const meditationActivity = {
  activity: '冥想20分钟',
  benefit: '10分钟',
  benefitValue: 0.0069,
  time: '16:00',
  timestamp: Date.now()
}

saveActivity(meditationActivity)
totalBenefit = calculateTotalBenefit()
countdown = calculateCountdown(50, totalBenefit)

console.log('🔍 问题诊断:')
console.log('1. 检查 benefitValue 是否正确设置')
console.log('2. 检查数据是否正确保存到 Storage')
console.log('3. 检查计算逻辑是否正确')
console.log('4. 检查页面更新是否触发')
console.log('')

console.log('💡 可能的问题:')
console.log('- benefitValue 为 0 或 undefined')
console.log('- Storage 保存失败')
console.log('- 页面数据更新失败')
console.log('- 计算函数没有正确调用')
console.log('')

console.log('✅ 预期结果:')
console.log('- 每次保存活动后，总收益应该增加')
console.log('- 倒计时应该显示更多剩余时间')
console.log('- 累计提升显示应该更新')
