/**
 * Gemini API 服务
 */

// Gemini API 配置
const GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY'
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent'

/**
 * 调用Gemini API
 */
async function callGeminiAPI(prompt) {
  try {
    const response = await wx.request({
      url: `${GEMINI_API_URL}?key=${GEMINI_API_KEY}`,
      method: 'POST',
      header: {
        'Content-Type': 'application/json'
      },
      data: {
        contents: [{
          parts: [{
            text: prompt
          }]
        }]
      }
    })

    if (response.statusCode === 200 && response.data.candidates && response.data.candidates[0]) {
      return response.data.candidates[0].content.parts[0].text
    } else {
      throw new Error('API响应格式错误')
    }
  } catch (error) {
    console.error('Gemini API调用失败:', error)
    throw error
  }
}

/**
 * 分析健康活动对寿命的影响
 */
async function analyzeHealthActivity(activity, userData) {
  const prompt = `
你是一个专业的健康分析师，请分析以下健康活动对寿命的影响。

用户信息：
- 年龄：${userData.age}岁
- 性别：${userData.genderIndex === 0 ? '男' : '女'}
- 身高：${userData.height}cm
- 体重：${userData.weight}kg

用户描述的活动：${activity}

请以JSON格式返回结果：
{
  "activity": "活动名称",
  "benefit": "寿命增加时间（如：15分钟）",
  "benefitValue": 0.0104,
  "explanation": "科学解释",
  "suggestions": ["建议1", "建议2", "建议3"],
  "safetyNotes": ["安全提醒1", "安全提醒2"]
}
`

  try {
    const result = await callGeminiAPI(prompt)
    return JSON.parse(result)
  } catch (error) {
    console.error('健康活动分析失败:', error)
    return {
      activity: activity,
      benefit: '5分钟',
      benefitValue: 0.0035,
      explanation: '任何积极的活动都对健康有益，保持积极的生活态度很重要。',
      suggestions: [
        '建议保持这种健康习惯',
        '可以尝试增加活动强度或频率',
        '注意活动的安全性和可持续性'
      ],
      safetyNotes: ['注意适度', '循序渐进']
    }
  }
}

/**
 * 易经占卜
 */
async function performDivination(userData, question = '') {
  const currentTime = new Date()
  const hour = currentTime.getHours()
  const timeOfDay = hour < 6 ? '深夜' : hour < 12 ? '上午' : hour < 18 ? '下午' : '晚上'

  const prompt = `
你是一个精通易经的占卜师，请为用户进行健康相关的占卜。

用户信息：
- 年龄：${userData.age}岁
- 性别：${userData.genderIndex === 0 ? '男' : '女'}
- 当前时间：${timeOfDay}（${hour}点）

用户关注点：${question || '健康养生'}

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
    const result = await callGeminiAPI(prompt)
    return JSON.parse(result)
  } catch (error) {
    console.error('易经占卜失败:', error)
    return getDefaultDivinationResult(userData, timeOfDay)
  }
}

/**
 * 获取默认占卜结果
 */
function getDefaultDivinationResult(userData, timeOfDay) {
  const hexagrams = [
    {
      name: '乾卦',
      symbol: '☰',
      meaning: '天行健，君子以自强不息',
      healthAdvice: '适合进行高强度运动，增强体质',
      timing: '早晨6-8点，阳气最盛',
      activities: ['跑步', '健身', '户外活动'],
      considerations: ['循序渐进', '注意安全', '保持坚持']
    },
    {
      name: '坤卦',
      symbol: '☷',
      meaning: '地势坤，君子以厚德载物',
      healthAdvice: '适合温和的养生活动，静心调养',
      timing: '傍晚6-8点，阴气渐起',
      activities: ['瑜伽', '冥想', '散步'],
      considerations: ['保持耐心', '循序渐进', '注意休息']
    }
  ]

  const randomHexagram = hexagrams[Math.floor(Math.random() * hexagrams.length)]
  
  let timeAdvice = ''
  let urgency = '宜'
  
  if (timeOfDay === '上午') {
    timeAdvice = '早晨是阳气上升的时候，适合进行积极的活动'
  } else if (timeOfDay === '下午') {
    timeAdvice = '下午是阳气最盛的时候，适合进行强度较大的活动'
  } else if (timeOfDay === '晚上') {
    timeAdvice = '傍晚是阴阳交替的时候，适合进行温和的活动'
  } else {
    timeAdvice = '夜晚是阴气最盛的时候，适合进行静养活动'
    urgency = '忌'
  }

  return {
    hexagram: randomHexagram,
    timeAdvice: timeAdvice,
    urgency: urgency,
    currentTime: new Date().toLocaleString(),
    generalAdvice: [
      '保持规律的作息时间，早睡早起',
      '饮食要均衡，多吃蔬菜水果',
      '适量运动，增强体质'
    ],
    luckyActivities: [
      {
        name: '晨跑',
        time: '6:00-8:00',
        benefit: '提升阳气，增强体质'
      },
      {
        name: '冥想',
        time: '20:00-22:00',
        benefit: '静心养神，改善睡眠'
      }
    ],
    warnings: [
      '避免过度劳累，注意休息',
      '不要暴饮暴食，保持饮食规律'
    ]
  }
}

/**
 * 检查API密钥是否有效
 */
function isAPIKeyValid() {
  return GEMINI_API_KEY && GEMINI_API_KEY !== 'YOUR_GEMINI_API_KEY'
}

/**
 * 设置API密钥
 */
function setAPIKey(apiKey) {
  wx.setStorageSync('gemini_api_key', apiKey)
}

/**
 * 获取API密钥
 */
function getAPIKey() {
  return wx.getStorageSync('gemini_api_key') || GEMINI_API_KEY
}

module.exports = {
  callGeminiAPI,
  analyzeHealthActivity,
  performDivination,
  isAPIKeyValid,
  setAPIKey,
  getAPIKey
}
