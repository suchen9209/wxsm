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
  console.log('🔥 云函数被调用(健康管理版本)，事件数据:', event)
  console.log('🔥 请求类型:', event.type)
  
  const { type, data } = event
  
  // 健康活动分析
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
  "benefitValue": 数值（单位：年，小数形式，比如0.0139表示增加约5天寿命）,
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
    '跑步': { value: 0.000114, display: '1小时' },
    '游泳': { value: 0.000137, display: '1.2小时' },
    '健身': { value: 0.000171, display: '1.5小时' },
    '瑜伽': { value: 0.000057, display: '30分钟' },
    '冥想': { value: 0.000034, display: '20分钟' },
    '散步': { value: 0.000046, display: '25分钟' },
    '骑行': { value: 0.000103, display: '50分钟' },
    '爬山': { value: 0.000148, display: '1.3小时' },
    '读书': { value: 0.000023, display: '12分钟' },
    '社交': { value: 0.000046, display: '25分钟' },
    '睡眠': { value: 0.000057, display: '30分钟' },
    '饮食': { value: 0.000046, display: '25分钟' },
    '音乐': { value: 0.000023, display: '12分钟' },
    '学习': { value: 0.000034, display: '18分钟' }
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
    benefitValue: 0.000057,
    benefitDisplay: "30分钟",
    explanation: "任何积极的健康活动都对身体有益，有助于提高生活质量和延长寿命。",
    suggestions: ["建议保持这种健康习惯", "可以尝试增加活动频率", "结合其他健康活动效果更佳"],
    frequency: "每周2-3次",
    precautions: ["根据个人身体状况调整", "保持规律性", "注意休息"]
  }
}