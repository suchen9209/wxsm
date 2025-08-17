#!/usr/bin/env node

/**
 * 简单的Gemini API测试
 */

const https = require('https')

const API_KEY = 'AIzaSyD6xGURPRvB1zA4ZmoNZha7hciCeNjx_IY'

console.log('🧪 简单API测试...')

function testSimpleAPI() {
  return new Promise((resolve, reject) => {
    const data = JSON.stringify({
      contents: [{
        parts: [{
          text: '请回复"测试成功"'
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
        console.log('状态码:', res.statusCode)
        console.log('响应头:', res.headers)
        console.log('响应数据:', responseData.substring(0, 500))
        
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

testSimpleAPI()
  .then(result => {
    console.log('✅ 测试成功:', result)
  })
  .catch(error => {
    console.error('❌ 测试失败:', error.message)
  })
