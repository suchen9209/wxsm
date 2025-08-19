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
  "benefit": "健康收益时间（如：15分钟）",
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
 * 获取健康建议
 */
async function getHealthAdvice(userData) {
  const prompt = `
你是一个专业的健康顾问，请为用户提供个性化的健康建议。

用户信息：
- 年龄：${userData.age}岁
- 性别：${userData.genderIndex === 0 ? '男' : '女'}
- 身高：${userData.height}cm
- 体重：${userData.weight}kg
- 运动习惯：${userData.exerciseIndex || 0}级
- 睡眠质量：${userData.sleepIndex || 0}级

请以JSON格式返回个性化健康建议：
{
  "generalAdvice": ["一般建议1", "一般建议2"],
  "exerciseAdvice": "运动建议",
  "dietAdvice": "饮食建议",
  "sleepAdvice": "睡眠建议",
  "preventionAdvice": "预防建议"
}
`

  try {
    const result = await callGeminiAPI(prompt)
    return JSON.parse(result)
  } catch (error) {
    console.error('健康建议获取失败:', error)
    return getDefaultHealthAdvice(userData)
  }
}

/**
 * 获取默认健康建议
 */
function getDefaultHealthAdvice(userData) {
  const age = userData.age || 30
  const gender = userData.genderIndex === 0 ? '男性' : '女性'
  
  return {
    generalAdvice: [
      '保持规律的作息时间，早睡早起',
      '饮食要均衡，多吃蔬菜水果',
      '适量运动，增强体质',
      '定期体检，关注健康指标'
    ],
    exerciseAdvice: age < 40 ? 
      '建议每周进行3-5次中等强度运动，如跑步、游泳、健身等' :
      '建议选择低冲击运动，如散步、瑜伽、太极等，避免剧烈运动',
    dietAdvice: gender === '男性' ?
      '注意控制热量摄入，多吃蛋白质丰富的食物，少吃高脂肪食物' :
      '注意补充钙质和铁质，多吃新鲜蔬果，控制糖分摄入',
    sleepAdvice: '每晚保证7-9小时充足睡眠，睡前避免使用电子设备',
    preventionAdvice: age > 40 ?
      '定期检查血压、血糖、血脂，预防慢性疾病' :
      '养成良好生活习惯，预防亚健康状态'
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
  getHealthAdvice,
  isAPIKeyValid,
  setAPIKey,
  getAPIKey
}