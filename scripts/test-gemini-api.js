#!/usr/bin/env node

/**
 * 测试Gemini API连接
 */

const https = require('https')

// 你的API密钥
const API_KEY = 'AIzaSyD6xGURPRvB1zA4ZmoNZha7hciCeNjx_IY'
const API_URL = 'https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent'

console.log('🧪 开始测试Gemini API连接...')

// 测试健康活动分析
async function testHealthAnalysis() {
  console.log('\n💪 测试健康活动分析...')
  
  const prompt = `
你是一个专业的健康分析师，请分析以下健康活动对寿命的影响。

用户信息：
- 年龄：30岁
- 性别：男
- 身高：175cm
- 体重：70kg

用户描述的活动：今天跑步了30分钟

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
    console.log('✅ 健康活动分析测试成功')
    console.log('返回结果:', result.substring(0, 200) + '...')
    return true
  } catch (error) {
    console.error('❌ 健康活动分析测试失败:', error.message)
    return false
  }
}

// 测试易经占卜
async function testDivination() {
  console.log('\n🔮 测试易经占卜...')
  
  const prompt = `
你是一个精通易经的占卜师，请为用户进行健康相关的占卜。

用户信息：
- 年龄：30岁
- 性别：男
- 当前时间：下午（15点）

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
    console.log('✅ 易经占卜测试成功')
    console.log('返回结果:', result.substring(0, 200) + '...')
    return true
  } catch (error) {
    console.error('❌ 易经占卜测试失败:', error.message)
    return false
  }
}

// 调用Gemini API
function callGeminiAPI(prompt) {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({
      contents: [{
        parts: [{
          text: prompt
        }]
      }]
    })

    const options = {
      hostname: 'generativelanguage.googleapis.com',
      path: `/v1/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(data, 'utf8')
      }
    }

    const req = https.request(options, (res) => {
      let responseData = ''

      res.on('data', (chunk) => {
        responseData += chunk
      })

      res.on('end', () => {
        try {
          const result = JSON.parse(responseData)
          if (res.statusCode === 200 && result.candidates && result.candidates[0]) {
            resolve(result.candidates[0].content.parts[0].text)
          } else {
            reject(new Error(`API响应错误: ${responseData}`))
          }
        } catch (error) {
          reject(new Error(`解析响应失败: ${error.message}`))
        }
      })
    })

    req.on('error', (error) => {
      reject(new Error(`请求失败: ${error.message}`))
    })

    req.write(data)
    req.end()
  })
}

// 主测试函数
async function main() {
  console.log('🔑 使用API密钥:', API_KEY.substring(0, 10) + '...')
  
  const healthTest = await testHealthAnalysis()
  const divinationTest = await testDivination()
  
  console.log('\n📊 测试结果汇总:')
  console.log(`健康活动分析: ${healthTest ? '✅ 通过' : '❌ 失败'}`)
  console.log(`易经占卜: ${divinationTest ? '✅ 通过' : '❌ 失败'}`)
  
  if (healthTest && divinationTest) {
    console.log('\n🎉 所有测试通过！API密钥配置成功')
    console.log('✨ 用户现在可以直接使用AI功能，无需设置密钥')
  } else {
    console.log('\n⚠️ 部分测试失败，请检查API密钥配置')
  }
}

main().catch(console.error)
