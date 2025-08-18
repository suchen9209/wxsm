// 云函数入口文件
const cloud = require('wx-server-sdk')
const fetch = require('node-fetch')
const { Headers, Request, Response } = require('node-fetch')

// 为API调用提供完整的Web API支持
if (!globalThis.fetch) {
  globalThis.fetch = fetch
  globalThis.Headers = Headers
  globalThis.Request = Request  
  globalThis.Response = Response
}

// 添加其他可能需要的Web API polyfills
if (!globalThis.AbortController) {
  const { AbortController, AbortSignal } = require('node-abort-controller')
  globalThis.AbortController = AbortController
  globalThis.AbortSignal = AbortSignal
}

// 添加URL polyfill（如果需要）
if (!globalThis.URL) {
  const { URL, URLSearchParams } = require('url')
  globalThis.URL = URL
  globalThis.URLSearchParams = URLSearchParams
}

// 添加TextEncoder/TextDecoder（如果需要）
if (!globalThis.TextEncoder) {
  const { TextEncoder, TextDecoder } = require('util')
  globalThis.TextEncoder = TextEncoder
  globalThis.TextDecoder = TextDecoder
}

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

// DeepSeek API 配置
const DEEPSEEK_API_URL = 'https://api.deepseek.com/v1/chat/completions'
const DEEPSEEK_API_TOKEN = 'sk-2eb0fd62c25c4c8b800d7312a8720227'

// 云函数入口函数
exports.main = async (event, context) => {
  console.log('🔥 云函数被调用(DEEPSEEK-TIMEOUT VERSION 2024-08-17)，事件数据:', event)
  console.log('🔥 请求类型:', event.type)
  
  const { type, data } = event
  
  // 简单的测试响应
  if (type === 'divination') {
    const method = data.method || 'general'
    const testResult = {
      success: true,
      data: getDivinationResult(method, data.userInfo)
    }
    
    console.log('测试占卜结果:', testResult)
    return testResult
  }

  // 占卜对话响应 - 使用真正的DeepSeek AI
  if (type === 'divination_chat') {
    console.log('🔥🔥🔥 进入divination_chat处理 (DEEPSEEK VERSION)')
    try {
      const method = data.method || 'bazi'
      const userMessage = data.userMessage || ''
      const userInfo = data.userInfo || {}
      
      console.log('🔥 开始DeepSeek占卜分析:', { method, userMessage, userInfo })
      
      const aiResponse = await callRealDeepSeekAPI(method, userMessage, userInfo)
      
      const result = {
        success: true,
        data: {
          response: aiResponse,
          method: method,
          timestamp: new Date().toISOString()
        }
      }
      
      console.log('真实DeepSeek占卜结果:', result)
      return result
    } catch (error) {
      console.error('❌ DeepSeek占卜调用失败，详细错误:', error)
      console.error('❌ 错误堆栈:', error.stack)
      console.error('❌ 错误消息:', error.message)
      
      // 如果是余额不足等API错误，使用智能备用响应
      if (error.message.includes('402') || error.message.includes('Payment Required') || error.message.includes('insufficient')) {
        console.log('🔄 检测到余额不足，使用智能备用响应')
        const fallbackResponse = getDivinationChatResponse(data.method || 'bazi', data.userMessage || '', data.userInfo)
        return {
          success: true,
          data: fallbackResponse
        }
      }
      
      // 其他错误先尝试备用，但也返回错误信息以便调试
      console.log('🔄 使用智能备用响应')
      const fallbackResponse = getDivinationChatResponse(data.method || 'bazi', data.userMessage || '', data.userInfo)
      return {
        success: true,
        data: fallbackResponse,
        debug: {
          error: error.message,
          apiToken: `${DEEPSEEK_API_TOKEN.substring(0, 10)}...`
        }
      }
    }
  }
  
  if (type === 'health_analysis') {
    try {
      const activity = data.activity || ''
      const userInfo = data.userInfo || {}
      
      console.log('开始DeepSeek健康分析:', { activity, userInfo })
      
      const aiResponse = await callRealDeepSeekHealthAPI(activity, userInfo)
      
      const result = {
        success: true,
        data: aiResponse
      }
      
      console.log('真实DeepSeek健康分析结果:', result)
      return result
    } catch (error) {
      console.error('DeepSeek健康分析调用失败:', error)
      // 失败时使用更智能的备用响应
      const activity = data.activity || ''
      const fallbackResult = getDefaultHealthBenefit(activity)
      const testResult = {
        success: true,
        data: fallbackResult
      }
      return testResult
    }
  }
  
  return {
    success: false,
    error: '未知的请求类型'
  }
}

// 根据占卜方法和用户消息生成智能对话回复
function getDivinationChatResponse(method, userMessage, userInfo) {
  const currentTime = new Date()
  const hour = currentTime.getHours()
  const timeOfDay = hour < 6 ? '深夜' : hour < 12 ? '上午' : hour < 18 ? '下午' : '晚上'
  
  // 分析用户问题关键词
  const isHealthQuestion = userMessage.includes('健康') || userMessage.includes('运动') || userMessage.includes('身体') || userMessage.includes('养生')
  const isCareerQuestion = userMessage.includes('工作') || userMessage.includes('事业') || userMessage.includes('职业') || userMessage.includes('升职')
  const isRelationshipQuestion = userMessage.includes('感情') || userMessage.includes('恋爱') || userMessage.includes('婚姻') || userMessage.includes('伴侣')
  const isFinanceQuestion = userMessage.includes('财运') || userMessage.includes('金钱') || userMessage.includes('投资') || userMessage.includes('收入')
  const isTodayQuestion = userMessage.includes('今天') || userMessage.includes('今日') || userMessage.includes('现在') || userMessage.includes('当前')
  
  // 根据占卜方法生成专业回复
  let response = ''
  
  if (method === 'bazi') {
    // 四柱八字回复
    if (isHealthQuestion) {
      response = `从您的八字命局来看，您当前的健康运势处于${timeOfDay}时段的上升期。根据五行理论，建议您多进行温和的运动如太极、慢跑，有助于平衡体内阴阳。特别是在${hour < 12 ? '上午9-11点' : '下午3-5点'}这个时段，最适合您进行健康活动。`
    } else if (isCareerQuestion) {
      response = `您的八字显示事业运在近期有所提升。日主强旺，正官有力，说明您在工作中会得到贵人相助。建议把握当前机遇，积极表现，但要注意与同事关系的和谐。`
    } else if (isTodayQuestion) {
      response = `根据今日的干支组合分析，您的运势整体平稳向上。${timeOfDay}时分最适合处理重要事务，建议保持积极心态，多与他人沟通交流，会有意外收获。`
    } else {
      response = `从八字命理角度分析您的问题，您的命局中显示近期运势稳中有升。建议您在处理相关事务时保持耐心，循序渐进，会有不错的结果。特别要注意在${timeOfDay}时段做出的决定往往更加明智。`
    }
  } else if (method === 'ziwei') {
    // 紫微斗数回复
    if (isHealthQuestion) {
      response = `紫微斗数显示您的疾厄宫有吉星照耀，健康运势良好。建议您选择瑜伽、游泳等全身性运动，既能强身健体，又能平和心境。天梁星的影响下，养生保健比激烈运动更适合您。`
    } else if (isRelationshipQuestion) {
      response = `您的夫妻宫星曜配置显示感情运势稳定，紫微星的贵气加持下，人际关系和谐。建议多参与社交活动，真诚待人，会遇到志同道合的朋友或伴侣。`
    } else {
      response = `从紫微命盘来看，您当前正处于大限的吉运期。命宫主星稳定，财帛宫有财星相助，建议您把握机遇，稳健发展，不宜急进冒险。`
    }
  } else if (method === 'liuyao') {
    // 六爻回复
    const hexagramNames = ['乾卦', '坤卦', '震卦', '巽卦', '坎卦', '离卦', '艮卦', '兑卦']
    const randomHexagram = hexagramNames[hour % 8]
    
    if (isTodayQuestion) {
      response = `根据今日起卦，得${randomHexagram}。卦象显示您今日宜静不宜动，适合思考规划，不适合做重大决定。世爻旺相，自身运势良好，应爻生合，外界环境有利。`
    } else {
      response = `为您的问题起卦得${randomHexagram}，世应相生，卦象吉利。建议您按照内心想法行事，时机已经成熟。但要注意动爻的变化，保持灵活应变的心态。`
    }
  } else if (method === 'meihua') {
    // 梅花易数回复
    const currentNumber = hour + currentTime.getMinutes()
    if (isHealthQuestion) {
      response = `以时间起数得${currentNumber}，象数显示您的身体状况良好。建议选择早晨或傍晚时分进行运动，顺应自然规律。数理显示温和持续的运动方式最适合您当前的体质。`
    } else {
      response = `梅花易数显示当前数理为${currentNumber}，象征着变化和机遇。您提到的问题在近期会有明朗的进展，建议保持开放心态，积极面对变化。`
    }
  }
  
  // 添加时间相关的建议
  let timeAdvice = ''
  if (hour >= 6 && hour < 9) {
    timeAdvice = '当前正值晨时，阳气上升，适合开始新的计划和活动。'
  } else if (hour >= 9 && hour < 12) {
    timeAdvice = '上午时光精神饱满，适合处理重要事务和学习。'
  } else if (hour >= 12 && hour < 15) {
    timeAdvice = '午时阳气最盛，适合休息调养，不宜过度劳累。'
  } else if (hour >= 15 && hour < 18) {
    timeAdvice = '下午时分适合运动和社交，增进人际关系。'
  } else if (hour >= 18 && hour < 21) {
    timeAdvice = '傍晚时光适合反思总结，为明日做准备。'
  } else {
    timeAdvice = '夜晚时分宜静心养神，早休息有助于恢复精力。'
  }

  return {
    response: `${response}\n\n${timeAdvice}`,
    method: method,
    timestamp: currentTime.toISOString()
  }
}

// 根据占卜方法获取结果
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

// 健康活动分析
async function analyzeHealthActivity(userData) {
  const { activity, userInfo } = userData
  
  const prompt = `
你是一个专业的健康顾问，请分析以下健康活动对寿命的影响。

用户信息：
- 年龄：${userInfo.age || '未知'}岁
- 性别：${userInfo.genderIndex === 0 ? '男' : '女'}

健康活动：${activity}

请从科学角度分析：
1. 这个活动对健康的益处
2. 预计能增加多少寿命（以小时、分钟或天为单位）
3. 科学依据和推荐频率
4. 注意事项和建议

请以JSON格式返回结果：
{
  "benefitValue": 0.0,
  "benefitDisplay": "具体时间",
  "explanation": "科学解释",
  "suggestions": ["建议1", "建议2"],
  "frequency": "推荐频率",
  "precautions": ["注意事项1", "注意事项2"]
}
`

  try {
    const response = await callGeminiAPI(prompt)
    const parsedData = JSON.parse(response)
    console.log('健康活动分析结果:', parsedData)
    return {
      success: true,
      data: parsedData
    }
  } catch (error) {
    console.error('健康活动分析失败:', error)
    return {
      success: false,
      error: error.message
    }
  }
}

// 易经占卜
async function performDivination(userData) {
  const { userInfo } = userData
  const currentTime = new Date()
  const hour = currentTime.getHours()
  const timeOfDay = hour < 6 ? '深夜' : hour < 12 ? '上午' : hour < 18 ? '下午' : '晚上'

  const prompt = `
你是一个精通易经的占卜师，请为用户进行健康相关的占卜。

用户信息：
- 年龄：${userInfo.age || '未知'}岁
- 性别：${userInfo.genderIndex === 0 ? '男' : '女'}
- 当前时间：${timeOfDay}（${hour}点）

请从易经的角度分析：
1. 选择一个合适的卦象（乾、坤、震、巽、坎、离、艮、兑）
2. 解释卦象的含义和健康指导
3. 根据当前时间提供活动建议
4. 推荐适合的健康活动
5. 提供注意事项和警告

请以JSON格式返回结果：
{
  "hexagram": {
    "name": "卦名",
    "symbol": "卦象符号",
    "meaning": "卦象含义",
    "healthAdvice": "健康建议",
    "timing": "最佳时间",
    "activities": ["推荐活动1", "推荐活动2"],
    "considerations": ["注意事项1", "注意事项2"]
  },
  "timeAdvice": "基于当前时间的建议",
  "urgency": "宜/忌",
  "currentTime": "当前时间",
  "generalAdvice": ["一般建议1", "一般建议2"],
  "luckyActivities": [
    {
      "name": "活动名称",
      "time": "建议时间",
      "benefit": "健康益处"
    }
  ],
  "warnings": ["警告1", "警告2"]
}
`

  try {
    const response = await callGeminiAPI(prompt)
    const parsedData = JSON.parse(response)
    console.log('占卜结果:', parsedData)
    return {
      success: true,
      data: parsedData
    }
  } catch (error) {
    console.error('占卜失败:', error)
    return {
      success: false,
      error: error.message
    }
  }
}

// 调用真正的DeepSeek API进行占卜分析
async function callRealDeepSeekAPI(method, userMessage, userInfo) {
  console.log('🚀🚀🚀 callRealDeepSeekAPI被调用 (DEEPSEEK VERSION 2024-08-17)')
  try {
    console.log('🚀 准备调用DeepSeek API...')
    
    // 构建详细的用户信息
    const currentTime = new Date()
    const currentYear = currentTime.getFullYear()
    const currentMonth = currentTime.getMonth() + 1
    const currentDay = currentTime.getDate()
    const currentHour = currentTime.getHours()
    const currentMinute = currentTime.getMinutes()
    
    // 根据年龄推算出生年份
    const userAge = parseInt(userInfo.age) || 30
    const birthYear = currentYear - userAge
    
    // 计算农历时辰
    const timeInfo = getTimeInfo(currentHour)
    
    // 生成八字信息（简化版，基于出生年份和当前时间）
    const baziInfo = generateBaziInfo(birthYear, currentMonth, currentDay, currentHour)
    
    // 占卜方法描述
    const methodDescriptions = {
      bazi: '四柱八字（子平命理）- 基于出生时间的命理分析，擅长长期运势与趋势分析',
      ziwei: '紫微斗数 - 基于命盘的星曜分析，擅长人生阶段与宫位解读',
      liuyao: '六爻（周易卦象）- 基于卦象的短期预测，擅长具体问题解答',
      meihua: '梅花易数 - 基于象数的快速占卜，擅长临时占问'
    }
    
    // 构建prompt
    const prompt = `
你是一位精通中华传统术数的专业占卜师，请根据以下信息进行${methodDescriptions[method] || methodDescriptions.bazi}占卜分析。

【用户基本信息】
- 年龄：${userAge}岁
- 性别：${userInfo.genderIndex === 0 ? '男性' : userInfo.genderIndex === 1 ? '女性' : '未知'}
- 推算出生年份：${birthYear}年
- 身高：${userInfo.height || '未知'}cm
- 体重：${userInfo.weight || '未知'}kg
- 运动习惯：运动指数${userInfo.exerciseIndex || 0}
- 睡眠质量：睡眠指数${userInfo.sleepIndex || 0}
- 工作压力：压力指数${userInfo.workPressureIndex || 0}
- 行业类型：行业索引${userInfo.industryIndex || 0}

【八字命理信息】
- 出生年份：${birthYear}年（${baziInfo.yearStem}${baziInfo.yearBranch}年）
- 年柱：${baziInfo.yearStem}${baziInfo.yearBranch}
- 推算月柱：${baziInfo.monthStem}${baziInfo.monthBranch}
- 推算日柱：${baziInfo.dayStem}${baziInfo.dayBranch}
- 当前时柱：${baziInfo.hourStem}${baziInfo.hourBranch}

【当前时间信息】
- 公历时间：${currentYear}年${currentMonth}月${currentDay}日 ${currentHour}时${currentMinute}分
- 农历时辰：${timeInfo.timeName}（${timeInfo.timeRange}）
- 五行属性：${timeInfo.element}
- 时辰特点：${timeInfo.characteristics}

【占卜方法】：${method}
【用户问题】：${userMessage}

请你作为专业的占卜师，结合以上所有信息进行详细的占卜分析：

1. 根据${methodDescriptions[method]}的特点，分析用户的八字信息
2. 结合推算的四柱八字（年柱：${baziInfo.yearStem}${baziInfo.yearBranch}，月柱：${baziInfo.monthStem}${baziInfo.monthBranch}，日柱：${baziInfo.dayStem}${baziInfo.dayBranch}，时柱：${baziInfo.hourStem}${baziInfo.hourBranch}）
3. 分析五行平衡和命理特点
4. 结合用户当前的时辰五行（${timeInfo.element}）给出建议
5. 针对用户的健康状况（运动、睡眠、压力等）给出养生建议
6. 根据当前时间（${timeInfo.timeName}）推荐适合的活动
7. 给出具体的健康改善建议和注意事项

注意：八字信息是基于用户年龄推算的简化版本，重点关注健康养生建议。
请用专业且易懂的语言回答，字数控制在250-450字之间，回答要实用且有指导意义。
`

    console.log('发送给DeepSeek的prompt长度:', prompt.length)
    console.log('prompt前100字符:', prompt.substring(0, 100))
    
    // 调用DeepSeek API，带超时控制
    console.log('🔥 开始调用DeepSeek API...')
    
    // 创建一个超时Promise
    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => reject(new Error('API调用超时，使用备用回复')), 8000) // 8秒超时
    })
    
    // API调用Promise
    const apiPromise = fetch(DEEPSEEK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${DEEPSEEK_API_TOKEN}`
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 1000
      })
    })
    
    // 使用Promise.race竞速，哪个先完成用哪个
    const response = await Promise.race([apiPromise, timeoutPromise])
    
    console.log('🔥 DeepSeek API响应状态:', response.status)
    
    if (!response.ok) {
      throw new Error(`DeepSeek API请求失败: ${response.status} ${response.statusText}`)
    }
    
    const data = await response.json()
    console.log('🔥 DeepSeek API响应解析成功')
    
    const text = data.choices[0].message.content
    console.log('DeepSeek API返回结果长度:', text.length)
    console.log('返回内容前200字符:', text.substring(0, 200))
    
    return text
    
  } catch (error) {
    console.error('调用DeepSeek API失败:', error)
    throw error
  }
}

// 获取时辰信息
function getTimeInfo(hour) {
  const timeSlots = [
    { name: '子时', range: '23:00-01:00', element: '水', characteristics: '阴气最盛，适合休息养神' },
    { name: '丑时', range: '01:00-03:00', element: '土', characteristics: '肝经当令，宜静养肝血' },
    { name: '寅时', range: '03:00-05:00', element: '木', characteristics: '肺经当令，宜深度睡眠' },
    { name: '卯时', range: '05:00-07:00', element: '木', characteristics: '大肠经当令，宜晨起排毒' },
    { name: '辰时', range: '07:00-09:00', element: '土', characteristics: '胃经当令，宜进食早餐' },
    { name: '巳时', range: '09:00-11:00', element: '火', characteristics: '脾经当令，宜工作学习' },
    { name: '午时', range: '11:00-13:00', element: '火', characteristics: '心经当令，阳气最盛' },
    { name: '未时', range: '13:00-15:00', element: '土', characteristics: '小肠经当令，宜午休' },
    { name: '申时', range: '15:00-17:00', element: '金', characteristics: '膀胱经当令，宜运动' },
    { name: '酉时', range: '17:00-19:00', element: '金', characteristics: '肾经当令，宜温补' },
    { name: '戌时', range: '19:00-21:00', element: '土', characteristics: '心包经当令，宜放松' },
    { name: '亥时', range: '21:00-23:00', element: '水', characteristics: '三焦经当令，宜准备睡眠' }
  ]
  
  let timeIndex
  if (hour >= 23 || hour < 1) timeIndex = 0
  else if (hour < 3) timeIndex = 1
  else if (hour < 5) timeIndex = 2
  else if (hour < 7) timeIndex = 3
  else if (hour < 9) timeIndex = 4
  else if (hour < 11) timeIndex = 5
  else if (hour < 13) timeIndex = 6
  else if (hour < 15) timeIndex = 7
  else if (hour < 17) timeIndex = 8
  else if (hour < 19) timeIndex = 9
  else if (hour < 21) timeIndex = 10
  else timeIndex = 11
  
  return {
    timeName: timeSlots[timeIndex].name,
    timeRange: timeSlots[timeIndex].range,
    element: timeSlots[timeIndex].element,
    characteristics: timeSlots[timeIndex].characteristics
  }
}

// 生成八字信息（简化版）
function generateBaziInfo(birthYear, month, day, hour) {
  // 天干地支数组
  const heavenlyStems = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸']
  const earthlyBranches = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥']
  
  // 年柱计算（公元纪年法）
  const yearStemIndex = (birthYear - 4) % 10
  const yearBranchIndex = (birthYear - 4) % 12
  const yearStem = heavenlyStems[yearStemIndex]
  const yearBranch = earthlyBranches[yearBranchIndex]
  
  // 月柱计算（简化）
  const monthStemIndex = (yearStemIndex * 2 + month) % 10
  const monthBranchIndex = (month + 1) % 12
  const monthStem = heavenlyStems[monthStemIndex]
  const monthBranch = earthlyBranches[monthBranchIndex]
  
  // 日柱计算（简化）
  const dayOffset = Math.floor((birthYear - 1900) * 365.25 + (month - 1) * 30 + day)
  const dayStemIndex = dayOffset % 10
  const dayBranchIndex = dayOffset % 12
  const dayStem = heavenlyStems[dayStemIndex]
  const dayBranch = earthlyBranches[dayBranchIndex]
  
  // 时柱计算
  const hourBranchIndex = Math.floor(hour / 2) % 12
  const hourStemIndex = (dayStemIndex * 2 + Math.floor(hour / 2)) % 10
  const hourStem = heavenlyStems[hourStemIndex]
  const hourBranch = earthlyBranches[hourBranchIndex]
  
  return {
    yearStem,
    yearBranch,
    monthStem,
    monthBranch,
    dayStem,
    dayBranch,
    hourStem,
    hourBranch
  }
}

// 调用真正的DeepSeek API进行健康活动分析
async function callRealDeepSeekHealthAPI(activity, userInfo) {
  try {
    console.log('🚀 开始DeepSeek健康分析...')
    
    // 构建prompt
    const prompt = `
你是一位专业的健康顾问和寿命计算专家，请分析以下健康活动对寿命的影响。

【用户信息】
- 年龄：${userInfo.age || '未知'}岁
- 性别：${userInfo.genderIndex === 0 ? '男性' : userInfo.genderIndex === 1 ? '女性' : '未知'}
- 身高：${userInfo.height || '未知'}cm
- 体重：${userInfo.weight || '未知'}kg
- 运动习惯：${userInfo.exerciseIndex || 0}级
- 睡眠质量：${userInfo.sleepIndex || 0}级
- 工作压力：${userInfo.workPressureIndex || 0}级

【健康活动】：${activity}

请从科学角度分析这个活动对健康和寿命的影响，并返回严格的JSON格式：

{
  "benefitValue": 数值（单位：年，小数形式，比如0.0139表示增加约5天寿命），
  "benefitDisplay": "具体时间描述（如：5天、20分钟、2小时等）",
  "explanation": "科学解释这个活动的健康益处",
  "suggestions": ["建议1", "建议2", "建议3"],
  "frequency": "推荐频率",
  "precautions": ["注意事项1", "注意事项2"]
}

注意：
1. benefitValue需要是realistic的数值，常见运动大约0.01-0.05年（3-18天）
2. benefitDisplay要易懂，比如"5天"、"20分钟"、"2小时"
3. 只返回JSON，不要其他解释文字
`

    console.log('发送给DeepSeek的健康分析prompt:', prompt)
    
    // 调用DeepSeek API，带超时控制
    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => reject(new Error('健康分析API调用超时')), 6000) // 6秒超时
    })
    
    const apiPromise = fetch(DEEPSEEK_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${DEEPSEEK_API_TOKEN}`
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.3,
        max_tokens: 500
      })
    })
    
    const response = await Promise.race([apiPromise, timeoutPromise])
    
    if (!response.ok) {
      throw new Error(`DeepSeek API请求失败: ${response.status} ${response.statusText}`)
    }
    
    const data = await response.json()
    const text = data.choices[0].message.content
    
    console.log('DeepSeek API健康分析返回:', text)
    
    // 尝试解析JSON
    try {
      const parsedData = JSON.parse(text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim())
      return parsedData
    } catch (parseError) {
      console.error('解析DeepSeek返回的JSON失败:', parseError)
      // 如果解析失败，返回基于活动类型的合理默认值
      return getDefaultHealthBenefit(activity)
    }
    
  } catch (error) {
    console.error('调用DeepSeek健康分析API失败:', error)
    throw error
  }
}

// 根据活动类型返回默认健康收益
function getDefaultHealthBenefit(activity) {
  const activityBenefits = {
    '跑步': { value: 0.0274, display: '10天' },
    '游泳': { value: 0.0329, display: '12天' },
    '健身': { value: 0.0411, display: '15天' },
    '瑜伽': { value: 0.0137, display: '5天' },
    '冥想': { value: 0.0082, display: '3天' },
    '散步': { value: 0.0110, display: '4天' },
    '骑行': { value: 0.0247, display: '9天' },
    '爬山': { value: 0.0356, display: '13天' }
  }
  
  // 寻找匹配的活动
  for (const key in activityBenefits) {
    if (activity.includes(key)) {
      const benefit = activityBenefits[key]
      return {
        benefitValue: benefit.value,
        benefitDisplay: benefit.display,
        explanation: `${key}是很好的健康活动，可以增强心肺功能，提高身体素质，有助于延长寿命。`,
        suggestions: ["建议保持这种健康习惯", "可以逐步增加运动强度", "注意运动安全"],
        frequency: "每周3-5次",
        precautions: ["根据身体状况调整强度", "注意热身和放松", "如有不适请及时停止"]
      }
    }
  }
  
  // 默认值
  return {
    benefitValue: 0.0137,
    benefitDisplay: "5天",
    explanation: "任何积极的健康活动都对身体有益，有助于提高生活质量和延长寿命。",
    suggestions: ["建议保持这种健康习惯", "可以尝试增加活动频率", "结合其他健康活动效果更佳"],
    frequency: "每周2-3次",
    precautions: ["根据个人身体状况调整", "保持规律性", "注意休息"]
  }
}

// 调用Gemini API
async function callGeminiAPI(prompt) {
  // 由于云函数无法直接调用外部API，我们使用智能模拟数据
  console.log('使用智能模拟数据')
  return getMockResponse(prompt)
}

// 获取智能模拟响应
function getMockResponse(prompt) {
  const currentTime = new Date()
  const hour = currentTime.getHours()
  const timeOfDay = hour < 6 ? '深夜' : hour < 12 ? '上午' : hour < 18 ? '下午' : '晚上'
  
  if (prompt.includes('健康活动')) {
    // 健康活动分析模拟响应
    const activities = {
      '跑步': { benefit: '20分钟', value: 0.0139, explanation: '跑步是有氧运动，可以增强心肺功能，提高新陈代谢，有助于心血管健康。' },
      '游泳': { benefit: '25分钟', value: 0.0174, explanation: '游泳是全身性运动，对关节压力小，可以增强心肺功能，改善肌肉力量。' },
      '健身': { benefit: '30分钟', value: 0.0208, explanation: '力量训练可以增强肌肉力量，改善骨密度，提高基础代谢率。' },
      '瑜伽': { benefit: '15分钟', value: 0.0104, explanation: '瑜伽可以改善柔韧性，缓解压力，增强身心平衡，提高身体协调性。' },
      '冥想': { benefit: '10分钟', value: 0.0069, explanation: '冥想可以降低压力激素，改善睡眠质量，增强心理健康，提高专注力。' },
      '读书': { benefit: '5分钟', value: 0.0035, explanation: '阅读可以保持大脑活跃，延缓认知功能衰退，提高思维能力。' },
      '社交': { benefit: '10分钟', value: 0.0069, explanation: '社交活动可以改善心理健康，增强幸福感，延长寿命，减少孤独感。' },
      '睡眠': { benefit: '30分钟', value: 0.0208, explanation: '充足的睡眠可以修复身体机能，增强免疫力，改善记忆力和学习能力。' },
      '饮食': { benefit: '15分钟', value: 0.0104, explanation: '健康饮食可以提供身体所需营养，减少疾病风险，维持健康体重。' }
    }

    // 从提示词中提取活动名称
    let matchedActivity = null
    for (const key in activities) {
      if (prompt.includes(key)) {
        matchedActivity = activities[key]
        break
      }
    }

    if (!matchedActivity) {
      matchedActivity = {
        benefit: '8分钟',
        value: 0.0056,
        explanation: '任何积极的活动都对健康有益，保持积极的生活态度和规律运动习惯是健康长寿的关键。'
      }
    }

    return JSON.stringify({
      benefitValue: matchedActivity.value,
      benefitDisplay: matchedActivity.benefit,
      explanation: matchedActivity.explanation,
      suggestions: [
        '建议保持这种健康习惯，形成规律',
        '可以尝试增加活动强度或频率',
        '注意活动的安全性和可持续性',
        '结合其他健康活动效果更佳'
      ],
      frequency: "每周3-5次",
      precautions: [
        "根据个人身体状况调整活动强度",
        "如有不适请及时停止并咨询医生",
        "注意热身和放松",
        "保持充足的水分补充"
      ]
    })
  } else {
    // 占卜模拟响应 - 根据时间生成不同的结果
    const hexagrams = [
      {
        name: "乾卦",
        symbol: "☰☰☰ ☰☰☰",
        meaning: "乾卦象征着天，代表着刚健、积极、向上的力量。",
        healthAdvice: "适合进行积极向上的健康活动，保持乐观心态，充满活力。",
        timing: "上午6-10点",
        activities: ["晨跑", "健身", "户外运动"],
        considerations: ["注意适度，避免过度劳累", "保持规律作息", "多晒太阳补充维生素D"]
      },
      {
        name: "坤卦",
        symbol: "☷☷☷ ☷☷☷",
        meaning: "坤卦象征着地，代表着包容、稳定、滋养的力量。",
        healthAdvice: "适合进行温和的养生保健活动，注重内在修养，保持内心平静。",
        timing: "下午2-6点",
        activities: ["瑜伽", "冥想", "养生茶"],
        considerations: ["保持内心平静", "注意饮食调理", "避免情绪波动"]
      },
      {
        name: "泰卦",
        symbol: "☰☰☰ ☷☷☷",
        meaning: "泰卦象征着天地交泰，万物亨通，代表着顺利、安定和健康。",
        healthAdvice: "保持良好的生活习惯，注意劳逸结合，避免过度劳累，身心平衡。",
        timing: "上午9-11点",
        activities: ["晨练", "冥想", "健康饮食"],
        considerations: ["避免过度劳累", "保持心情愉悦", "注意饮食卫生", "规律作息"]
      }
    ]

    // 根据时间选择不同的卦象
    const hexagramIndex = hour % 3
    const hexagram = hexagrams[hexagramIndex]

    return JSON.stringify({
      hexagram: hexagram,
      timeAdvice: `今日${timeOfDay}时段适合进行健康活动，特别是${hexagram.timing}最为适宜。`,
      urgency: "宜",
      currentTime: `${currentTime.getFullYear()}年${currentTime.getMonth() + 1}月${currentTime.getDate()}日 ${timeOfDay}`,
      generalAdvice: ["保持规律作息", "多喝水", "适量运动", "心情愉悦"],
      luckyActivities: [
        {
          name: "晨跑",
          time: "早上6-8点",
          benefit: "提升心肺功能，增强体质"
        },
        {
          name: "瑜伽",
          time: "晚上7-9点",
          benefit: "放松身心，改善睡眠"
        }
      ],
      warnings: ["避免剧烈运动", "注意天气变化", "根据身体状况调整强度"]
    })
  }
}
