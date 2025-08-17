// 测试4种占卜方法
const fs = require('fs')
const path = require('path')

// 模拟云函数响应
function getDivinationResult(method, userInfo) {
  const currentTime = new Date()
  const timeOfDay = currentTime.getHours() < 6 ? '深夜' : currentTime.getHours() < 12 ? '上午' : currentTime.getHours() < 18 ? '下午' : '晚上'
  
  switch (method) {
    case 'bazi':
      return {
        method: '四柱八字（子平命理）',
        description: '基于出生时间的命理分析，擅长长期运势与趋势分析',
        currentTime: `${currentTime.getFullYear()}年${currentTime.getMonth() + 1}月${currentTime.getDate()}日 ${timeOfDay}`,
        bazi: {
          year: '甲子',
          month: '乙丑', 
          day: '丙寅',
          hour: '丁卯',
          dayMaster: '丙火',
          strength: '偏弱',
          analysis: '日主丙火生于冬季，火气偏弱，需要木火相生'
        },
        tenGods: {
          wealth: '偏财旺相，财运较好',
          career: '正官有力，事业发展稳定',
          health: '印星不足，需要注意养生',
          relationship: '比劫适中，人际关系和谐'
        },
        fortune: {
          currentLuck: '2024-2033年走丙寅大运',
          thisYear: '2024年甲辰年，木火相生，运势上升',
          healthAdvice: '适合进行温和运动，注意补充阳气',
          timing: '上午9-11点，下午3-5点最佳'
        },
        healthAdvice: {
          suitable: ['晨练', '太极', '艾灸', '温补食物'],
          avoid: ['剧烈运动', '寒凉食物', '熬夜'],
          focus: '补火养阳，增强体质'
        },
        prediction: {
          shortTerm: '近期运势平稳，适合养生保健',
          mediumTerm: '未来3个月健康运上升',
          longTerm: '今年整体健康运良好，适合建立健康习惯'
        }
      }
      
    case 'ziwei':
      return {
        method: '紫微斗数',
        description: '基于命盘的星曜分析，擅长人生阶段与宫位解读',
        currentTime: `${currentTime.getFullYear()}年${currentTime.getMonth() + 1}月${currentTime.getDate()}日 ${timeOfDay}`,
        chart: {
          mingGong: '紫微星入命宫，主贵气',
          wealthGong: '天府星入财帛宫，财运稳定',
          careerGong: '天相星入官禄宫，事业有成',
          healthGong: '天梁星入疾厄宫，健康需注意'
        },
        period: {
          currentAge: '当前大限：25-34岁',
          thisYear: '2024年流年：健康宫位',
          analysis: '流年健康宫位，适合养生保健，预防胜于治疗'
        },
        palaceAnalysis: {
          health: '健康宫位有吉星，但需注意保养',
          wealth: '财运宫位稳定，适合稳健投资',
          career: '事业宫位有贵人相助',
          relationship: '感情宫位和谐，人际关系良好'
        },
        healthAdvice: {
          suitable: ['瑜伽', '冥想', '养生茶', '规律作息'],
          avoid: ['过度劳累', '情绪波动', '不规律饮食'],
          focus: '身心平衡，内外兼修'
        },
        timing: {
          bestTime: '上午7-9点，晚上9-11点',
          avoidTime: '下午1-3点，深夜11点后',
          reason: '根据星曜运行规律，此时最适合养生'
        }
      }
      
    case 'liuyao':
      return {
        method: '六爻（周易卦象）',
        description: '基于卦象的短期预测，擅长具体问题解答',
        currentTime: `${currentTime.getFullYear()}年${currentTime.getMonth() + 1}月${currentTime.getDate()}日 ${timeOfDay}`,
        hexagram: {
          name: '泰卦',
          symbol: '☰☰☰ ☷☷☷',
          meaning: '天地交泰，万物亨通',
          change: '六爻动变，显示健康运势上升'
        },
        sixRelatives: {
          parent: '父母爻旺相，长辈健康',
          wealth: '妻财爻有力，财运良好',
          official: '官鬼爻适中，事业稳定',
          children: '子孙爻生旺，健康运佳',
          brother: '兄弟爻和谐，人际关系好'
        },
        worldResponse: {
          world: '世爻在初爻，主近期',
          response: '应爻在四爻，主健康',
          relationship: '世应相生，健康运上升'
        },
        shortTerm: {
          health: '近期健康运良好，适合运动',
          timing: '3-7天内适合开始健康计划',
          advice: '循序渐进，不可急于求成'
        },
        specificAdvice: {
          today: '今日宜：晨练、养生、调理',
          tomorrow: '明日宜：运动、社交、放松',
          thisWeek: '本周宜：建立健康习惯，规律作息'
        }
      }
      
    case 'meihua':
      return {
        method: '梅花易数',
        description: '基于象数的快速占卜，擅长临时占问',
        currentTime: `${currentTime.getFullYear()}年${currentTime.getMonth() + 1}月${currentTime.getDate()}日 ${timeOfDay}`,
        numberAnalysis: {
          currentNumber: currentTime.getHours() + currentTime.getMinutes(),
          meaning: '数字显示健康运上升',
          interpretation: '象数吉利，适合养生保健'
        },
        timeHexagram: {
          name: '小畜卦',
          symbol: '☰☰☰ ☴☴☴',
          meaning: '风天小畜，循序渐进',
          healthMeaning: '适合温和的养生方式，循序渐进'
        },
        quickAdvice: {
          immediate: '立即可以做的健康活动',
          today: '今日健康建议',
          tonight: '今晚养生建议'
        },
        activities: {
          morning: ['晨练', '深呼吸', '温水'],
          noon: ['午休', '清淡饮食', '散步'],
          evening: ['泡脚', '冥想', '早睡']
        },
        warnings: {
          avoid: ['剧烈运动', '过度劳累', '情绪激动'],
          focus: ['温和运动', '心情愉悦', '规律作息']
        }
      }
      
    default:
      return {
        method: '综合占卜',
        description: '基于传统智慧的养生建议',
        currentTime: `${currentTime.getFullYear()}年${currentTime.getMonth() + 1}月${currentTime.getDate()}日 ${timeOfDay}`,
        hexagram: {
          name: '泰卦',
          symbol: '☰☰☰ ☷☷☷',
          meaning: '天地交泰，万物亨通，代表着顺利、安定和健康。',
          healthAdvice: '保持良好的生活习惯，注意劳逸结合，避免过度劳累。',
          timing: '上午9-11点',
          activities: ['晨练', '冥想', '健康饮食'],
          considerations: ['避免过度劳累', '保持心情愉悦', '注意饮食卫生']
        },
        timeAdvice: '今日宜进行健康活动，特别是上午时段最为适宜。',
        urgency: '宜',
        generalAdvice: ['保持规律作息', '多喝水', '适量运动'],
        luckyActivities: [
          {
            name: '晨跑',
            time: '早上6-8点',
            benefit: '提升心肺功能'
          }
        ],
        warnings: ['避免剧烈运动', '注意天气变化']
      }
  }
}

// 测试所有占卜方法
function testAllDivinationMethods() {
  console.log('🔮 测试4种占卜方法\n')
  
  const methods = ['bazi', 'ziwei', 'liuyao', 'meihua']
  const userInfo = {
    age: '32',
    genderIndex: 0,
    height: '179',
    weight: '82'
  }
  
  methods.forEach(method => {
    console.log(`\n${'='.repeat(50)}`)
    console.log(`📋 测试方法: ${method}`)
    console.log(`${'='.repeat(50)}`)
    
    const result = getDivinationResult(method, userInfo)
    
    console.log(`方法名称: ${result.method}`)
    console.log(`方法描述: ${result.description}`)
    console.log(`占卜时间: ${result.currentTime}`)
    
    // 根据方法类型显示不同内容
    if (result.bazi) {
      console.log('\n📅 八字信息:')
      console.log(`  年柱: ${result.bazi.year}`)
      console.log(`  月柱: ${result.bazi.month}`)
      console.log(`  日柱: ${result.bazi.day}`)
      console.log(`  时柱: ${result.bazi.hour}`)
      console.log(`  日主: ${result.bazi.dayMaster}`)
      console.log(`  强弱: ${result.bazi.strength}`)
      console.log(`  分析: ${result.bazi.analysis}`)
    }
    
    if (result.chart) {
      console.log('\n⭐ 紫微命盘:')
      console.log(`  命宫: ${result.chart.mingGong}`)
      console.log(`  财帛宫: ${result.chart.wealthGong}`)
      console.log(`  官禄宫: ${result.chart.careerGong}`)
      console.log(`  疾厄宫: ${result.chart.healthGong}`)
    }
    
    if (result.hexagram) {
      console.log('\n🧮 卦象信息:')
      console.log(`  卦名: ${result.hexagram.name}`)
      console.log(`  卦象: ${result.hexagram.symbol}`)
      console.log(`  含义: ${result.hexagram.meaning}`)
      if (result.hexagram.healthAdvice) {
        console.log(`  健康建议: ${result.hexagram.healthAdvice}`)
      }
    }
    
    if (result.timeHexagram) {
      console.log('\n🌓 梅花卦象:')
      console.log(`  卦名: ${result.timeHexagram.name}`)
      console.log(`  卦象: ${result.timeHexagram.symbol}`)
      console.log(`  含义: ${result.timeHexagram.meaning}`)
      console.log(`  健康含义: ${result.timeHexagram.healthMeaning}`)
    }
    
    // 显示健康建议
    if (result.healthAdvice) {
      console.log('\n💊 健康建议:')
      console.log(`  适合: ${result.healthAdvice.suitable.join(', ')}`)
      console.log(`  避免: ${result.healthAdvice.avoid.join(', ')}`)
      console.log(`  重点: ${result.healthAdvice.focus}`)
    }
    
    if (result.activities) {
      console.log('\n⏰ 时间建议:')
      console.log(`  早晨: ${result.activities.morning.join(', ')}`)
      console.log(`  中午: ${result.activities.noon.join(', ')}`)
      console.log(`  晚上: ${result.activities.evening.join(', ')}`)
    }
  })
  
  console.log(`\n${'='.repeat(50)}`)
  console.log('✅ 所有占卜方法测试完成')
  console.log(`${'='.repeat(50)}`)
}

// 运行测试
testAllDivinationMethods()
