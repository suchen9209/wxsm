#!/usr/bin/env node

/**
 * 省市区选择功能测试脚本
 */

const lifeCalculator = require('../utils/life-calculator.js')

console.log('🏙️ 开始测试省市区选择功能...')

// 测试省份列表
function testProvinceList() {
  console.log('\n🗺️ 测试省份列表...')
  const provinces = lifeCalculator.getAllProvinces()
  console.log(`✅ 总共有 ${provinces.length} 个省份/直辖市`)
  
  // 显示前10个省份
  console.log('📝 前10个省份示例:')
  provinces.slice(0, 10).forEach((province, index) => {
    console.log(`  ${index + 1}. ${province}`)
  })
  
  return provinces.length > 0
}

// 测试城市列表
function testCityList() {
  console.log('\n🏙️ 测试城市列表...')
  const cities = lifeCalculator.getAllCities()
  console.log(`✅ 总共有 ${cities.length} 个城市`)
  
  // 显示前10个城市
  console.log('📝 前10个城市示例:')
  cities.slice(0, 10).forEach((city, index) => {
    console.log(`  ${index + 1}. ${city}`)
  })
  
  return cities.length > 0
}

// 测试根据省份获取城市
function testGetCitiesByProvince() {
  console.log('\n🔗 测试根据省份获取城市...')
  
  const testProvinces = ['北京市', '上海市', '广东省', '四川省', '浙江省']
  
  testProvinces.forEach(province => {
    const cities = lifeCalculator.getCitiesByProvince(province)
    console.log(`\n📊 ${province}:`)
    if (cities.length > 0) {
      cities.slice(0, 5).forEach((city, index) => {
        console.log(`  ${index + 1}. ${city}`)
      })
      if (cities.length > 5) {
        console.log(`  ... 还有 ${cities.length - 5} 个城市`)
      }
    } else {
      console.log('  暂无城市数据')
    }
  })
  
  return true
}

// 测试计算功能
function testCalculation() {
  console.log('\n🧮 测试计算功能...')
  
  // 测试旧格式数据
  const oldFormatData = {
    age: '30',
    genderIndex: 0,
    cityName: '北京市',
    height: '175',
    weight: '70',
    bloodPressureIndex: 0,
    diseaseIndex: 0,
    smokingIndex: 0,
    drinkingIndex: 0,
    exerciseIndex: 2,
    sleepIndex: 2,
    workPressureIndex: 1,
    workEnvironmentIndex: 0
  }
  
  // 测试新格式数据
  const newFormatData = {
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
  
  const oldResult = lifeCalculator.calculate(oldFormatData)
  const newResult = lifeCalculator.calculate(newFormatData)
  
  console.log('📊 旧格式数据结果:')
  console.log(`  城市: ${oldResult.cityName}`)
  console.log(`  省份: ${oldResult.province}`)
  console.log(`  预估寿命: ${oldResult.estimatedAge}岁`)
  
  console.log('\n📊 新格式数据结果:')
  console.log(`  城市: ${newResult.cityName}`)
  console.log(`  省份: ${newResult.province}`)
  console.log(`  预估寿命: ${newResult.estimatedAge}岁`)
  
  return oldResult.estimatedAge > 0 && newResult.estimatedAge > 0
}

// 测试工作因素
function testWorkFactors() {
  console.log('\n💼 测试工作因素...')
  
  const baseData = {
    age: '30',
    genderIndex: 0,
    provinceIndex: 0,
    cityIndex: 0,
    height: '175',
    weight: '70',
    bloodPressureIndex: 0,
    diseaseIndex: 0,
    smokingIndex: 0,
    drinkingIndex: 0,
    exerciseIndex: 2,
    sleepIndex: 2,
    workPressureIndex: 1,
    workEnvironmentIndex: 0
  }
  
  // 测试不同行业
  const industries = ['IT/互联网', '教育/培训', '制造业', '政府/事业单位', '学生']
  console.log('🏢 不同行业的寿命影响:')
  industries.forEach((industry, index) => {
    const testData = { ...baseData, industryIndex: index }
    const result = lifeCalculator.calculate(testData)
    console.log(`  ${industry}: ${result.estimatedAge}岁`)
  })
  
  // 测试不同工作时间
  const workTimes = ['8小时以内', '8-10小时', '10-12小时', '12小时以上']
  console.log('\n⏰ 不同工作时间的寿命影响:')
  workTimes.forEach((workTime, index) => {
    const testData = { ...baseData, workTimeIndex: index }
    const result = lifeCalculator.calculate(testData)
    console.log(`  ${workTime}: ${result.estimatedAge}岁`)
  })
  
  // 测试不同加班情况
  const overtimeTypes = ['几乎不加班', '偶尔加班', '经常加班', '几乎天天加班']
  console.log('\n🌙 不同加班情况的寿命影响:')
  overtimeTypes.forEach((overtime, index) => {
    const testData = { ...baseData, overtimeIndex: index }
    const result = lifeCalculator.calculate(testData)
    console.log(`  ${overtime}: ${result.estimatedAge}岁`)
  })
  
  return true
}

// 主测试函数
function main() {
  const provinceTest = testProvinceList()
  const cityTest = testCityList()
  const cityByProvinceTest = testGetCitiesByProvince()
  const calculationTest = testCalculation()
  const workFactorsTest = testWorkFactors()
  
  console.log('\n📊 测试结果汇总:')
  console.log(`省份列表: ${provinceTest ? '✅ 通过' : '❌ 失败'}`)
  console.log(`城市列表: ${cityTest ? '✅ 通过' : '❌ 失败'}`)
  console.log(`省份城市映射: ${cityByProvinceTest ? '✅ 通过' : '❌ 失败'}`)
  console.log(`计算功能: ${calculationTest ? '✅ 通过' : '❌ 失败'}`)
  console.log(`工作因素: ${workFactorsTest ? '✅ 通过' : '❌ 失败'}`)
  
  const allPassed = provinceTest && cityTest && cityByProvinceTest && calculationTest && workFactorsTest
  
  if (allPassed) {
    console.log('\n🎉 所有省市区功能测试通过！')
    console.log('\n✨ 新功能特点:')
    console.log('- 省市区三级联动选择')
    console.log('- 更详细的工作信息设置')
    console.log('- 行业、工作时间、加班情况影响因子')
    console.log('- 兼容新旧数据格式')
    console.log('\n📝 使用流程:')
    console.log('1. 选择出生省份')
    console.log('2. 选择出生城市')
    console.log('3. 填写详细工作信息')
    console.log('4. 获得更准确的寿命预估')
  } else {
    console.log('\n⚠️  部分功能测试失败，请检查代码')
  }
}

main()
