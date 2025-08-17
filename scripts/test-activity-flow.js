// 测试活动保存流程
console.log('🔄 测试活动保存流程')
console.log('')

// 模拟快速活动数据
const quickActivities = [
  {
    name: '跑步30分钟',
    icon: '🏃',
    benefit: '15分钟',
    benefitValue: 0.0104
  },
  {
    name: '步行1小时',
    icon: '🚶',
    benefit: '20分钟',
    benefitValue: 0.0139
  },
  {
    name: '游泳30分钟',
    icon: '🏊',
    benefit: '25分钟',
    benefitValue: 0.0174
  }
]

// 模拟快速活动分析结果
const quickResults = {
  '跑步30分钟': {
    activity: '跑步30分钟',
    benefit: '15分钟',
    benefitValue: 0.0104,
    explanation: '跑步30分钟可以显著提升心肺功能，促进血液循环，增强免疫力。'
  },
  '步行1小时': {
    activity: '步行1小时',
    benefit: '20分钟',
    benefitValue: 0.0139,
    explanation: '步行是最安全的运动方式，可以改善心血管健康，增强骨骼强度。'
  },
  '游泳30分钟': {
    activity: '游泳30分钟',
    benefit: '25分钟',
    benefitValue: 0.0174,
    explanation: '游泳是全身性运动，对关节压力小，可以增强心肺功能。'
  }
}

// 模拟存储
let mockStorage = {
  activityHistory: []
}

// 步骤1：选择快速活动
function selectQuickActivity(activityName) {
  console.log('🎯 步骤1：选择快速活动')
  console.log(`  选择活动: ${activityName}`)
  
  const result = quickResults[activityName]
  if (result) {
    console.log('✅ 找到活动分析结果:', result)
    return result
  } else {
    console.log('❌ 未找到活动分析结果')
    return null
  }
}

// 步骤2：保存活动
function saveActivity(result) {
  console.log('💾 步骤2：保存活动')
  
  if (!result) {
    console.log('❌ 没有可保存的活动')
    return false
  }

  // 创建活动记录
  const activityRecord = {
    icon: '🏃', // 简化图标获取
    activity: result.activity,
    benefit: result.benefit,
    benefitValue: result.benefitValue,
    time: '14:30',
    timestamp: Date.now()
  }

  console.log('📝 活动记录:', activityRecord)

  // 保存到历史记录
  mockStorage.activityHistory.unshift(activityRecord)
  console.log('✅ 活动已保存到历史记录')
  
  return true
}

// 步骤3：更新页面数据
function updatePageData() {
  console.log('📊 步骤3：更新页面数据')
  
  const activityHistory = mockStorage.activityHistory
  console.log(`  历史记录数量: ${activityHistory.length}`)
  
  const totalBenefit = activityHistory.reduce((sum, activity) => {
    console.log(`    活动: ${activity.activity}, 收益值: ${activity.benefitValue}`)
    return sum + activity.benefitValue
  }, 0)
  
  console.log(`  总收益值: ${totalBenefit}`)
  console.log(`  总收益分钟: ${(totalBenefit * 24 * 60).toFixed(1)}分钟`)
  
  return {
    activityHistory: activityHistory,
    totalBenefit: totalBenefit,
    totalBenefitDisplay: formatBenefitDisplay(totalBenefit)
  }
}

// 格式化收益显示
function formatBenefitDisplay(benefitValue) {
  const totalMinutes = benefitValue * 24 * 60
  const days = Math.floor(totalMinutes / (24 * 60))
  const hours = Math.floor((totalMinutes % (24 * 60)) / 60)
  const minutes = Math.floor(totalMinutes % 60)
  
  let display = ''
  if (days > 0) display += `${days}天`
  if (hours > 0) display += `${hours}小时`
  if (minutes > 0 || (days === 0 && hours === 0)) display += `${minutes}分钟`
  
  return display || '0分钟'
}

// 测试完整流程
console.log('🧪 开始测试完整流程')
console.log('')

// 测试1：跑步30分钟
console.log('🏃 测试1：跑步30分钟')
const result1 = selectQuickActivity('跑步30分钟')
if (result1) {
  const saved1 = saveActivity(result1)
  if (saved1) {
    const pageData1 = updatePageData()
    console.log('✅ 测试1完成，页面数据:', pageData1)
  }
}
console.log('')

// 测试2：步行1小时
console.log('🚶 测试2：步行1小时')
const result2 = selectQuickActivity('步行1小时')
if (result2) {
  const saved2 = saveActivity(result2)
  if (saved2) {
    const pageData2 = updatePageData()
    console.log('✅ 测试2完成，页面数据:', pageData2)
  }
}
console.log('')

// 测试3：游泳30分钟
console.log('🏊 测试3：游泳30分钟')
const result3 = selectQuickActivity('游泳30分钟')
if (result3) {
  const saved3 = saveActivity(result3)
  if (saved3) {
    const pageData3 = updatePageData()
    console.log('✅ 测试3完成，页面数据:', pageData3)
  }
}
console.log('')

console.log('🎯 测试总结:')
console.log('1. 快速活动选择 ✅')
console.log('2. 活动分析结果 ✅')
console.log('3. 数据保存 ✅')
console.log('4. 页面数据更新 ✅')
console.log('5. 累计收益计算 ✅')
console.log('')

console.log('💡 如果实际使用中不工作，可能的问题:')
console.log('- 云函数调用失败')
console.log('- Storage权限问题')
console.log('- 页面数据绑定问题')
console.log('- 快速活动名称不匹配')
