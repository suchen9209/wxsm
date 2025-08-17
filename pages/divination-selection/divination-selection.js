// 占卜选择页面
Page({
  data: {
    // 页面数据
  },

  onLoad(options) {
    // 页面加载
  },

  onShow() {
    // 页面显示
  },

  // 选择占卜方法
  selectDivinationMethod(e) {
    const method = e.currentTarget.dataset.method
    console.log('选择占卜方法:', method)
    
    // 显示加载提示
    wx.showLoading({
      title: '正在占卜...',
      mask: true
    })
    
    // 生成占卜结果
    this.generateDivination(method)
  },

  // 生成占卜
  async generateDivination(method) {
    try {
      const userData = wx.getStorageSync('userBasicData') || {}
      const result = await this.performDivinationWithGemini(userData, method)
      
      wx.hideLoading()
      
      // 跳转到占卜结果页面
      wx.navigateTo({
        url: `/pages/divination-result/divination-result?result=${encodeURIComponent(JSON.stringify(result))}`
      })
    } catch (error) {
      console.error('占卜失败:', error)
      wx.hideLoading()
      wx.showToast({
        title: '占卜失败，请重试',
        icon: 'none'
      })
    }
  },

  // 使用云函数进行占卜
  async performDivinationWithGemini(userData, method) {
    const data = {
      userInfo: userData,
      method: method
    }

    return await this.callCloudFunction('divination', data)
  },

  // 调用云函数
  async callCloudFunction(type, data) {
    try {
      if (typeof wx.cloud !== 'undefined') {
        const res = await wx.cloud.callFunction({
          name: 'gemini-api',
          data: {
            type: type,
            data: data
          },
          timeout: 30000  // 30秒超时
        })
        
        if (res.result && res.result.success) {
          return res.result.data
        } else {
          throw new Error(res.result && res.result.error || '云函数调用失败')
        }
      } else {
        // 云函数不可用，使用模拟数据
        return this.getMockDivination(data.method)
      }
    } catch (error) {
      console.error('云函数调用失败:', error)
      // 使用模拟数据作为后备
      return this.getMockDivination(data.method)
    }
  },

  // 获取模拟占卜数据
  getMockDivination(method) {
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
          healthAdvice: {
            suitable: ['晨练', '太极', '艾灸', '温补食物'],
            avoid: ['剧烈运动', '寒凉食物', '熬夜'],
            focus: '补火养阳，增强体质'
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
          healthAdvice: {
            suitable: ['瑜伽', '冥想', '养生茶', '规律作息'],
            avoid: ['过度劳累', '情绪波动', '不规律饮食'],
            focus: '身心平衡，内外兼修'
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
          shortTerm: {
            health: '近期健康运良好，适合运动',
            timing: '3-7天内适合开始健康计划',
            advice: '循序渐进，不可急于求成'
          }
        }
        
      case 'meihua':
        return {
          method: '梅花易数',
          description: '基于象数的快速占卜，擅长临时占问',
          currentTime: `${currentTime.getFullYear()}年${currentTime.getMonth() + 1}月${currentTime.getDate()}日 ${timeOfDay}`,
          timeHexagram: {
            name: '小畜卦',
            symbol: '☰☰☰ ☴☴☴',
            meaning: '风天小畜，循序渐进',
            healthMeaning: '适合温和的养生方式，循序渐进'
          },
          activities: {
            morning: ['晨练', '深呼吸', '温水'],
            noon: ['午休', '清淡饮食', '散步'],
            evening: ['泡脚', '冥想', '早睡']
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
            healthAdvice: '保持良好的生活习惯，注意劳逸结合，避免过度劳累。'
          }
        }
    }
  },

  // 返回主页
  goBack() {
    wx.navigateBack()
  }
})
