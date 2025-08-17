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

    // 发送到AI
    try {
      const aiResponse = await this.getAIResponse(inputMessage)
      const aiMessage = {
        id: ++this.data.messageId,
        type: 'ai',
        content: aiResponse,
        time: this.formatTime(new Date())
      }

      this.setData({
        messages: [...this.data.messages, aiMessage],
        isLoading: false,
        scrollToMessage: `msg-${aiMessage.id}`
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

  // 获取AI回复
  async getAIResponse(userMessage) {
    try {
      const userData = wx.getStorageSync('userBasicData') || {}
      const data = {
        userInfo: userData,
        method: this.data.method,
        userMessage: userMessage
      }

      const result = await this.callCloudFunction('divination_chat', data)
      return result.response || '抱歉，我现在无法回答您的问题。'
    } catch (error) {
      console.error('AI调用失败:', error)
      // 返回模拟回复
      return this.getMockResponse(userMessage)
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
  }
})
