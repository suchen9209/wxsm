// 占卜对话页面
Page({
  data: {
    method: '', // 占卜方法
    methodInfo: {}, // 方法信息
    messages: [], // 对话消息
    inputMessage: '', // 输入消息
    isLoading: false, // 是否正在加载
    scrollToMessage: '', // 滚动到指定消息
    messageId: 0 // 消息ID计数器
  },

  onLoad(options) {
    const method = options.method || 'bazi'
    this.setData({ method })
    this.initMethodInfo(method)
  },

  // 初始化方法信息
  initMethodInfo(method) {
    const methodInfoMap = {
      bazi: {
        name: '四柱八字',
        description: '人生格局，长期运势',
        welcome: '欢迎使用四柱八字占卜！我是您的八字命理师，可以为您分析人生格局、长期运势、健康建议等。请告诉我您的出生年月日时，或者直接询问您关心的问题。'
      },
      ziwei: {
        name: '紫微斗数',
        description: '人生阶段，宫位解读',
        welcome: '欢迎使用紫微斗数占卜！我是您的紫微命理师，可以为您分析人生阶段、宫位运势、健康宫位等。请告诉我您的出生信息，或者询问具体的人生问题。'
      },
      liuyao: {
        name: '六爻占卜',
        description: '短期预测，具体问题',
        welcome: '欢迎使用六爻占卜！我是您的六爻占卜师，可以为您解答具体问题、短期预测、健康建议等。请直接告诉我您想占卜的问题。'
      },
      meihua: {
        name: '梅花易数',
        description: '快速占卜，临时决策',
        welcome: '欢迎使用梅花易数占卜！我是您的梅花占卜师，可以为您快速占卜、临时决策、健康建议等。请告诉我您当前的情况或问题。'
      }
    }

    this.setData({
      methodInfo: methodInfoMap[method] || methodInfoMap.bazi
    })
  },

  // 输入变化
  onInputChange(e) {
    this.setData({
      inputMessage: e.detail.value
    })
  },

  // 发送消息
  async sendMessage() {
    const { inputMessage, isLoading } = this.data
    if (!inputMessage.trim() || isLoading) return

    const message = {
      id: ++this.data.messageId,
      type: 'user',
      content: inputMessage,
      time: this.formatTime(new Date())
    }

    this.setData({
      messages: [...this.data.messages, message],
      inputMessage: '',
      isLoading: true,
      scrollToMessage: `msg-${message.id}`
    })

    // 发送到AI (流式处理)
    try {
      // 创建AI消息占位符
      const aiMessage = {
        id: ++this.data.messageId,
        type: 'ai',
        content: '',
        time: this.formatTime(new Date()),
        isStreaming: true
      }

      // 添加空的AI消息
      this.setData({
        messages: [...this.data.messages, aiMessage],
        scrollToMessage: `msg-${aiMessage.id}`
      })

      // 开始流式获取AI回复
      console.log('🚀 开始调用getAIResponseStream')
      await this.getAIResponseStream(inputMessage, aiMessage.id)
      console.log('✅ getAIResponseStream完成')
      
      // 完成后更新状态
      this.setData({
        isLoading: false
      })
    } catch (error) {
      console.error('AI回复失败:', error)
      const errorMessage = {
        id: ++this.data.messageId,
        type: 'ai',
        content: '抱歉，我现在无法回答您的问题，请稍后再试。',
        time: this.formatTime(new Date())
      }

      this.setData({
        messages: [...this.data.messages, errorMessage],
        isLoading: false,
        scrollToMessage: `msg-${errorMessage.id}`
      })
    }
  },

  // 获取AI回复（支持流式处理）
  async getAIResponse(userMessage) {
    try {
      // 尝试直接调用DeepSeek API（流式）
      console.log('🚀 尝试调用DeepSeek API（流式）')
      const aiResponse = await this.callDeepSeekAPIStream(userMessage)
      if (aiResponse) {
        console.log('✅ DeepSeek API流式调用成功')
        return aiResponse
      }
    } catch (error) {
      console.error('DeepSeek API调用失败:', error)
      
      // 如果是域名问题，提示用户
      if (error.toString().includes('domain list') || error.toString().includes('合法域名')) {
        console.log('⚠️ 检测到域名问题，可能需要配置合法域名或开启调试模式')
      }
    }
    
    // 如果API调用失败，使用本地智能回复
    console.log('🔄 使用本地智能回复作为备用')
    return this.getIntelligentResponse(userMessage)
  },

  // 直接调用DeepSeek API（带重试机制）
  async callDeepSeekAPI(userMessage, retryCount = 0) {
    const maxRetries = 2 // 最多重试2次
    try {
      const userData = wx.getStorageSync('userBasicData') || {}
      const currentTime = new Date()
      const currentYear = currentTime.getFullYear()
      const currentMonth = currentTime.getMonth() + 1
      const currentDay = currentTime.getDate()
      const currentHour = currentTime.getHours()
      
      // 根据年龄推算出生年份
      const userAge = parseInt(userData.age) || 30
      const birthYear = currentYear - userAge
      
      // 占卜方法描述
      const methodDescriptions = {
        bazi: '四柱八字（子平命理）- 基于出生时间的命理分析，擅长长期运势与趋势分析',
        ziwei: '紫微斗数 - 基于命盘的星曜分析，擅长人生阶段与宫位解读',
        liuyao: '六爻（周易卦象）- 基于卦象的短期预测，擅长具体问题解答',
        meihua: '梅花易数 - 基于象数的快速占卜，擅长临时占问'
      }
      
      // 构建prompt
      const prompt = `
你是一位精通中华传统术数的专业占卜师，请根据以下信息进行${methodDescriptions[this.data.method] || methodDescriptions.bazi}占卜分析。

【用户基本信息】
- 年龄：${userAge}岁
- 性别：${userData.genderIndex === 0 ? '男性' : userData.genderIndex === 1 ? '女性' : '未知'}
- 推算出生年份：${birthYear}年

【当前时间信息】
- 公历时间：${currentYear}年${currentMonth}月${currentDay}日 ${currentHour}时
- 占卜方法：${this.data.method}
- 用户问题：${userMessage}

请你作为专业的占卜师，结合以上信息进行详细的占卜分析，用专业且易懂的语言回答，字数控制在200-350字之间，回答要实用且有指导意义。
`

      console.log('📤 发送给DeepSeek API的请求')
      console.log('🔗 请求URL: https://api.deepseek.com/v1/chat/completions')
      console.log('📋 请求数据:', {
        model: 'deepseek-chat',
        messages: [{ role: 'user', content: prompt.substring(0, 100) + '...' }]
      })
      
      const response = await new Promise((resolve, reject) => {
        const requestId = Date.now()
        console.log(`🚀 [${requestId}] 开始wx.request调用`)
        
        wx.request({
          url: 'https://api.deepseek.com/v1/chat/completions',
          method: 'POST',
          header: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer sk-2eb0fd62c25c4c8b800d7312a8720227'
          },
          data: {
            model: 'deepseek-chat',
            messages: [
              {
                role: 'user',
                content: prompt
              }
            ],
            temperature: 0.7,
            max_tokens: 2000,
            top_p: 0.9
          },
          timeout: 60000,
          success: (res) => {
            console.log(`✅ [${requestId}] success回调被调用`)
            console.log('📥 DeepSeek API原始响应:', res)
            console.log('📊 响应状态码:', res.statusCode)
            console.log('📄 响应数据类型:', typeof res.data)
            console.log('📋 响应数据:', res.data)
            resolve(res)
          },
          fail: (err) => {
            console.log(`❌ [${requestId}] fail回调被调用`)
            console.error('❌ DeepSeek API请求失败:', err)
            console.error('❌ 错误详情:', JSON.stringify(err))
            reject(new Error(`DeepSeek API调用失败: ${err.errMsg || err.message || JSON.stringify(err)}`))
          },
          complete: (res) => {
            console.log(`🏁 [${requestId}] complete回调被调用`)
            console.log('🔍 complete响应:', res)
          }
        })
        
        // 添加超时保护（略长于wx.request的timeout）
        const timeoutHandle = setTimeout(() => {
          console.log(`⏰ [${requestId}] 手动超时保护触发`)
          reject(new Error('请求超时'))
        }, 65000)
        
        // 成功或失败时清除超时
        const originalResolve = resolve
        const originalReject = reject
        resolve = (value) => {
          clearTimeout(timeoutHandle)
          originalResolve(value)
        }
        reject = (reason) => {
          clearTimeout(timeoutHandle)
          originalReject(reason)
        }
      })
      
      console.log('📥 DeepSeek API响应:', response)
      
      if (response.statusCode === 200 && response.data && response.data.choices && response.data.choices[0]) {
        const aiResponse = response.data.choices[0].message.content
        const usage = response.data.usage
        const finishReason = response.data.choices[0].finish_reason
        
        console.log('✅ DeepSeek API调用成功')
        console.log('📊 回复统计:', {
          contentLength: aiResponse ? aiResponse.length : 0,
          finishReason: finishReason,
          usage: usage
        })
        
        // 检查是否被截断
        if (finishReason === 'length') {
          console.warn('⚠️ 回复可能被截断（达到max_tokens限制）')
          wx.showToast({
            title: '回复较长，可能被截断',
            icon: 'none',
            duration: 2000
          })
        }
        
        return aiResponse
      } else {
        console.error('❌ DeepSeek API响应格式异常:', response)
        return null
      }
      
    } catch (error) {
      console.error(`❌ DeepSeek API直接调用失败 (尝试 ${retryCount + 1}/${maxRetries + 1}):`, error)
      
      // 如果还有重试机会，并且不是认证错误，则重试
      if (retryCount < maxRetries && !error.toString().includes('401') && !error.toString().includes('403')) {
        console.log(`🔄 ${2}秒后重试...`)
        await new Promise(resolve => setTimeout(resolve, 2000))
        return this.callDeepSeekAPI(userMessage, retryCount + 1)
      }
      
      return null
    }
  },

  // 调用云函数
  async callCloudFunction(type, data) {
    try {
      console.log('☁️ 调用云函数:', type, data)
      
      if (typeof wx.cloud !== 'undefined') {
        const res = await wx.cloud.callFunction({
          name: 'gemini-api',
          data: {
            type: type,
            data: data
          },
          timeout: 30000  // 30秒超时
        })
        
        console.log('☁️ 云函数返回:', res)
        
        if (res.result && res.result.success) {
          return res.result.data
        } else {
          // 显示详细错误信息
          const errorMsg = res.result && res.result.error || '云函数调用失败'
          const errorDetails = res.result && res.result.details || ''
          
          console.error('❌ 云函数错误详情:', errorMsg)
          console.error('❌ 错误详细信息:', errorDetails)
          
          // 如果有fallback数据，使用fallback
          if (res.result && res.result.fallback) {
            console.log('🔄 使用fallback数据')
            return res.result.fallback
          }
          
          throw new Error(errorMsg)
        }
      } else {
        throw new Error('云函数不可用')
      }
    } catch (error) {
      console.error('云函数调用失败:', error)
      throw error
    }
  },

  // 获取模拟回复
  getMockResponse(userMessage) {
    const responses = {
      bazi: [
        `根据您的八字分析，关于"${userMessage}"，您的命局显示这是一个适合的时机。从八字角度来看，您当前的健康运势正在上升期，建议您保持积极的生活态度。`,
        `从八字命理来看，您提到的"${userMessage}"与您的日主相生，这是一个很好的选择。您的八字显示适合进行温和的运动，建议循序渐进。`,
        `根据命理分析，"${userMessage}"与您的运势相合，建议您在这个阶段多关注身心健康，保持规律作息。`,
        `您的八字显示关于"${userMessage}"，这是一个有利于您发展的方向，建议您保持耐心，会有好的结果。`
      ],
      ziwei: [
        `从紫微斗数来看，关于"${userMessage}"，您的命宫显示这是一个重要的转折期。您的健康宫位目前有吉星照耀，适合进行养生保健。`,
        `紫微斗数显示您的健康宫位目前状态良好，关于"${userMessage}"，建议您保持积极的心态，会有意想不到的收获。`,
        `根据星曜分析，您提到的"${userMessage}"与您的命宫相合，这是一个很好的时机，建议您把握机会。`,
        `紫微斗数显示您关于"${userMessage}"适合采取温和的方式，循序渐进，会有好的效果。`
      ],
      liuyao: [
        `根据六爻占卜，您的问题"${userMessage}"显示卦象吉利，这是一个适合行动的时机。建议您保持信心，会有好的结果。`,
        `卦象显示您当前的情况"${userMessage}"正处于上升期，六爻分析建议您保持耐心，循序渐进。`,
        `六爻分析建议您关于"${userMessage}"采取积极的态度，但要注意节奏，不可急于求成。`,
        `从卦象来看，您的问题"${userMessage}"应该采取温和的方式处理，会有意想不到的好结果。`
      ],
      meihua: [
        `梅花易数显示您当前"${userMessage}"的时机很好，建议您把握机会，采取行动。`,
        `根据象数分析，您的情况"${userMessage}"显示这是一个适合的时机，建议您保持积极心态。`,
        `梅花占卜建议您关于"${userMessage}"采取温和的方式，循序渐进，会有好的效果。`,
        `从象数来看，您适合"${userMessage}"，建议您保持耐心，会有好的结果。`
      ]
    }

    const methodResponses = responses[this.data.method] || responses.bazi
    const randomIndex = Math.floor(Math.random() * methodResponses.length)
    return methodResponses[randomIndex]
  },

  // 格式化时间
  formatTime(date) {
    const hours = date.getHours().toString().padStart(2, '0')
    const minutes = date.getMinutes().toString().padStart(2, '0')
    return `${hours}:${minutes}`
  },

  // 清空对话
  clearChat() {
    wx.showModal({
      title: '确认清空',
      content: '确定要清空所有对话记录吗？',
      success: (res) => {
        if (res.confirm) {
          this.setData({
            messages: [],
            messageId: 0
          })
        }
      }
    })
  },

  // 返回
  goBack() {
    wx.navigateBack()
  },

  // 复制消息
  copyMessage(e) {
    const content = e.currentTarget.dataset.content
    wx.setClipboardData({
      data: content,
      success: () => {
        wx.showToast({
          title: '已复制到剪贴板',
          icon: 'success',
          duration: 1500
        })
      }
    })
  },

  // 显示消息操作
  showMessageActions(e) {
    const messageId = e.currentTarget.dataset.messageId
    const message = this.data.messages.find(msg => msg.id == messageId)
    
    if (message && message.content) {
      wx.showActionSheet({
        itemList: ['复制消息', '分享消息'],
        success: (res) => {
          if (res.tapIndex === 0) {
            // 复制消息
            wx.setClipboardData({
              data: message.content,
              success: () => {
                wx.showToast({
                  title: '已复制到剪贴板',
                  icon: 'success'
                })
              }
            })
          } else if (res.tapIndex === 1) {
            // 分享消息（这里可以实现分享功能）
            wx.showToast({
              title: '分享功能待实现',
              icon: 'none'
            })
          }
        }
      })
    }
  },

  // 获取智能回复（基于关键词分析）
  getIntelligentResponse(userMessage) {
    const currentTime = new Date()
    const hour = currentTime.getHours()
    const timeOfDay = hour < 6 ? '深夜' : hour < 12 ? '上午' : hour < 18 ? '下午' : '晚上'
    
    // 分析用户问题关键词
    const isHealthQuestion = userMessage.includes('健康') || userMessage.includes('运动') || userMessage.includes('身体') || userMessage.includes('养生')
    const isCareerQuestion = userMessage.includes('工作') || userMessage.includes('事业') || userMessage.includes('职业') || userMessage.includes('升职')
    const isRelationshipQuestion = userMessage.includes('感情') || userMessage.includes('恋爱') || userMessage.includes('婚姻') || userMessage.includes('伴侣')
    const isTodayQuestion = userMessage.includes('今天') || userMessage.includes('今日') || userMessage.includes('现在') || userMessage.includes('当前')
    
    let response = ''
    const method = this.data.method
    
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

    return `${response}\n\n${timeAdvice}`
  },

  // 流式获取AI回复
  async getAIResponseStream(userMessage, messageId) {
    console.log('📍 进入getAIResponseStream函数')
    try {
      // 尝试流式调用DeepSeek API
      console.log('🚀 开始流式调用DeepSeek API')
      await this.callDeepSeekAPIStream(userMessage, messageId)
      console.log('✅ 流式调用完成')
    } catch (error) {
      console.error('流式API调用失败:', error)
      
      // 失败时显示智能回复（也要流式显示）
      console.log('🔄 使用智能回复')
      const fallbackResponse = this.getIntelligentResponse(userMessage)
      await this.simulateStreamingDisplay(fallbackResponse, messageId)
    }
  },

  // 模拟流式调用DeepSeek API
  async callDeepSeekAPIStream(userMessage, messageId) {
    console.log('📍 进入callDeepSeekAPIStream函数')
    try {
      // 先获取完整回复
      console.log('📤 获取AI完整回复')
      const fullResponse = await this.callDeepSeekAPI(userMessage)
      console.log('📥 AI回复获取完成，长度:', fullResponse ? fullResponse.length : 0)
      
      if (fullResponse) {
        // 模拟流式显示
        console.log('🔄 开始模拟流式显示')
        await this.simulateStreamingDisplay(fullResponse, messageId)
        console.log('✅ 模拟流式显示完成')
      } else {
        throw new Error('API调用失败')
      }
    } catch (error) {
      console.error('模拟流式调用失败:', error)
      throw error
    }
  },

  // 模拟流式显示效果
  async simulateStreamingDisplay(fullText, messageId) {
    console.log('🎬 开始流式显示，总字符数:', fullText.length)
    const chars = Array.from(fullText) // 支持中文字符
    let currentText = ''
    
    for (let i = 0; i < chars.length; i++) {
      currentText += chars[i]
      
      // 每2个字符更新一次显示（减少setData频率）
      if (i % 2 === 0 || i === chars.length - 1) {
        this.updateMessageContent(messageId, currentText, true)
      }
      
      // 控制显示速度
      let delay = 60 // 增加到60ms一个字符，让用户能看清楚
      
      // 遇到标点符号时稍微停顿
      if ('，。！？；：'.includes(chars[i])) {
        delay = 300
      } else if ('、'.includes(chars[i])) {
        delay = 150
      }
      
      // 每10个字符输出一次进度（调试用）
      if (i % 10 === 0) {
        console.log(`📝 流式显示进度: ${i + 1}/${chars.length}`)
      }
      
      // 等待一段时间再显示下一个字符
      await new Promise(resolve => setTimeout(resolve, delay))
    }
    
    // 完成后移除光标
    this.updateMessageContent(messageId, fullText, false)
    console.log('✅ 流式显示完成')
  },

  // 更新消息内容
  updateMessageContent(messageId, content, isStreaming) {
    // 调试信息：每20个字符输出一次
    if (content.length % 20 === 0) {
      console.log(`🔄 更新消息 ${messageId}，当前长度: ${content.length}，流式状态: ${isStreaming}`)
    }
    
    const messages = this.data.messages.map(msg => {
      if (msg.id === messageId) {
        return {
          ...msg,
          content: content,
          isStreaming: isStreaming
        }
      }
      return msg
    })
    
    this.setData({
      messages: messages,
      scrollToMessage: `msg-${messageId}`
    })
  }
})
