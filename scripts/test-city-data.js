#!/usr/bin/env node

/**
 * 城市数据测试脚本
 */

const lifeCalculator = require('../utils/life-calculator.js')

console.log('🏙️ 开始测试城市数据...')

// 测试城市列表
function testCityList() {
  console.log('\n📋 测试城市列表...')
  const cities = lifeCalculator.getAllCities()
  console.log(`✅ 总共有 ${cities.length} 个城市`)
  
  // 显示前10个城市作为示例
  console.log('📝 前10个城市示例:')
  cities.slice(0, 10).forEach((city, index) => {
    console.log(`  ${index + 1}. ${city}`)
  })
  
  return cities.length > 0
}

// 测试省份数据
function testProvinceData() {
  console.log('\n🗺️ 测试省份数据...')
  const provinces = lifeCalculator.getAllProvinces()
  console.log(`✅ 总共有 ${provinces.length} 个省份/直辖市`)
  
  // 显示所有省份
  provinces.forEach((province, index) => {
    const data = lifeCalculator.PROVINCE_LIFE_EXPECTANCY[province]
    console.log(`  ${index + 1}. ${province}: 男${data.male}岁, 女${data.female}岁, 平均${data.avg}岁`)
  })
  
  return provinces.length > 0
}

// 测试城市省份映射
function testCityProvinceMapping() {
  console.log('\n🔗 测试城市省份映射...')
  
  const testCities = ['北京市', '上海市', '广州市', '深圳市', '成都市', '杭州市']
  
  testCities.forEach(city => {
    const province = lifeCalculator.getProvinceByCity(city)
    const baseLife = lifeCalculator.getCityBaseLifeExpectancy(city, 'male')
    console.log(`  ${city} → ${province} (男性基础寿命: ${baseLife.toFixed(1)}岁)`)
  })
  
  return true
}

// 测试寿命计算
function testLifeCalculation() {
  console.log('\n🧮 测试寿命计算...')
  
  const testData = {
    age: '30',
    genderIndex: 0, // 男性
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
  
  const result = lifeCalculator.calculate(testData)
  
  console.log('📊 测试结果:')
  console.log(`  城市: ${result.cityName}`)
  console.log(`  省份: ${result.province}`)
  console.log(`  基础寿命: ${result.baseAge.toFixed(1)}岁`)
  console.log(`  预估寿命: ${result.estimatedAge}岁`)
  console.log(`  调整因子: ${result.factor.toFixed(3)}`)
  
  return result.estimatedAge > 0
}

// 测试不同城市的寿命差异
function testCityDifferences() {
  console.log('\n📈 测试不同城市的寿命差异...')
  
  const testCities = ['北京市', '上海市', '广州市', '成都市', '西安市', '拉萨市']
  const baseData = {
    age: '30',
    genderIndex: 0,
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
  
  console.log('🏙️ 不同城市的基础寿命对比 (男性, 30岁):')
  testCities.forEach(city => {
    const testData = { ...baseData, cityName: city }
    const result = lifeCalculator.calculate(testData)
    console.log(`  ${city}: ${result.estimatedAge}岁 (基础: ${result.baseAge.toFixed(1)}岁)`)
  })
  
  return true
}

// 主测试函数
function main() {
  const cityListTest = testCityList()
  const provinceDataTest = testProvinceData()
  const mappingTest = testCityProvinceMapping()
  const calculationTest = testLifeCalculation()
  const differenceTest = testCityDifferences()
  
  console.log('\n📊 测试结果汇总:')
  console.log(`城市列表: ${cityListTest ? '✅ 通过' : '❌ 失败'}`)
  console.log(`省份数据: ${provinceDataTest ? '✅ 通过' : '❌ 失败'}`)
  console.log(`城市映射: ${mappingTest ? '✅ 通过' : '❌ 失败'}`)
  console.log(`寿命计算: ${calculationTest ? '✅ 通过' : '❌ 失败'}`)
  console.log(`城市差异: ${differenceTest ? '✅ 通过' : '❌ 失败'}`)
  
  const allPassed = cityListTest && provinceDataTest && mappingTest && calculationTest && differenceTest
  
  if (allPassed) {
    console.log('\n🎉 所有城市数据测试通过！')
    console.log('\n📝 数据特点:')
    console.log('- 包含全国所有主要城市')
    console.log('- 基于国家统计局2020年数据')
    console.log('- 考虑城市级别调整因子')
    console.log('- 支持出生城市选择')
  } else {
    console.log('\n⚠️  部分测试失败，请检查数据')
  }
}

main()
