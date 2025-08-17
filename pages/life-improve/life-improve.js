// 寿命提升页面逻辑
const { formatTime } = require('../../utils/util.js')
const timeConverter = require('../../utils/time-converter.js')
const lifeCalculator = require('../../utils/life-calculator.js')

// Gemini API 配置
const GEMINI_API_KEY = 'AIzaSyD6xGURPRvB1zA4ZmoNZha7hciCeNjx_IY' // 你的API密钥
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent'

Page({
  data: {
    // 剩余寿命显示
    remainingTimeDisplay: {
      primary: '',
      secondary: '',
      detail: ''
    },
    
    // 快速选择活动
    quickActivities: [
      { id: 1, icon: '🏃', name: '跑步30分钟' },
      { id: 2, icon: '🚶', name: '步行1小时' },
      { id: 3, icon: '🏊', name: '游泳30分钟' },
      { id: 4, icon: '🧘', name: '冥想20分钟' },
      { id: 5, icon: '🥗', name: '健康饮食' },
      { id: 6, icon: '💤', name: '早睡早起' },
      { id: 7, icon: '🚭', name: '戒烟' },
      { id: 8, icon: '🚫', name: '戒酒' }
    ],
    
    // 自定义输入
    customActivity: '',
    analyzing: false,
    analysisResult: null,
    
    // 历史记录
    activityHistory: [],
    recentActivities: [], // 最近活动（只显示前3条）
    totalBenefit: 0,
    totalBenefitDisplay: '',
    
    // 易经占卜
    showDivination: false,
    divinationResult: null,
    divinationLoading: false,
    
    // 手动设置状态
    hasManualSetting: false
  },

  onLoad(options) {
    // 如果有传递的寿命数据，使用传递的数据
    if (options.lifeData) {
      try {
        const lifeData = JSON.parse(decodeURIComponent(options.lifeData))
        this.setData({
          remainingTimeDisplay: lifeData.timeDisplay
        })
      } catch (e) {
        console.log('解析寿命数据失败，使用本地计算')
        this.calculateRemainingLife()
      }
    } else {
      this.calculateRemainingLife()
    }
    
    this.loadActivityHistory()
    this.checkUserData()
    this.checkManualSetting()
  },

  onShow() {
    this.calculateRemainingLife()
    this.loadActivityHistory()
    this.checkManualSetting()
    
    // 启动倒计时定时器，每秒更新一次
    if (!this.countdownTimer) {
      this.countdownTimer = setInterval(() => {
        this.calculateRemainingLife()
      }, 1000) // 1秒更新一次
    }
  },

  onHide() {
    // 页面隐藏时清除定时器
    if (this.countdownTimer) {
      clearInterval(this.countdownTimer)
      this.countdownTimer = null
    }
  },

  onUnload() {
    // 页面卸载时清除定时器
    if (this.countdownTimer) {
      clearInterval(this.countdownTimer)
      this.countdownTimer = null
    }
  },

  // 计算剩余寿命（倒计时到秒级别）
  calculateRemainingLife() {
    console.log('⏰ 开始计算剩余寿命')
    
    // 检查是否有手动设置的剩余寿命
    const manualRemainingYears = wx.getStorageSync('manualRemainingYears')
    if (manualRemainingYears !== null && manualRemainingYears !== undefined && manualRemainingYears !== '') {
      console.log('🔧 使用手动设置的剩余寿命:', manualRemainingYears, '年')
      this.calculateManualRemainingLife(manualRemainingYears)
      return
    }
    
    const userData = wx.getStorageSync('userBasicData')
    if (!userData) {
      console.log('❌ 没有用户基本数据')
      this.setData({
        remainingTimeDisplay: {
          primary: '请先设置基本数据',
          secondary: '',
          desc: '或点击手动设置'
        }
      })
      return
    }

    // 计算基础寿命
    const result = lifeCalculator.calculate(userData)
    const estimatedAge = result.estimatedAge
    const currentAge = parseInt(userData.age)
    const remainingYears = estimatedAge - currentAge

    console.log(`📊 基础寿命计算: 预期${estimatedAge}岁, 当前${currentAge}岁, 剩余${remainingYears}年`)

    if (remainingYears <= 0) {
      console.log('❌ 已超过预期寿命')
      this.setData({
        remainingTimeDisplay: {
          primary: '已超过预期寿命',
          secondary: '',
          detail: ''
        }
      })
      return
    }

    // 获取累计提升时间
    const activityHistory = wx.getStorageSync('activityHistory') || []
    const totalBenefit = activityHistory.reduce((sum, activity) => sum + activity.benefitValue, 0)
    
    console.log(`💰 累计收益: ${totalBenefit}年 (${(totalBenefit * 365).toFixed(1)}天)`)
    
    // 计算实际剩余时间（基础时间 + 累计提升）
    const totalRemainingYears = remainingYears + totalBenefit
    
    console.log(`🎯 实际剩余寿命: ${totalRemainingYears.toFixed(4)}年`)
    
    // 计算预期死亡时间点
    const now = new Date()
    const birthDate = new Date(now.getFullYear() - currentAge, now.getMonth(), now.getDate())
    
    // 预期死亡时间 = 出生时间 + 总预期寿命
    const totalExpectedLifespan = estimatedAge + totalBenefit
    const estimatedDeathDate = new Date(birthDate)
    estimatedDeathDate.setFullYear(birthDate.getFullYear() + totalExpectedLifespan)
    
    // 计算倒计时（死亡时间 - 当前时间）
    const remainingMilliseconds = estimatedDeathDate.getTime() - now.getTime()
    
    if (remainingMilliseconds <= 0) {
      console.log('🎉 已超过预期寿命，活一天赚一天！')
      
      // 计算超出的时间
      const exceededMilliseconds = Math.abs(remainingMilliseconds)
      const exceededDays = Math.floor(exceededMilliseconds / (24 * 60 * 60 * 1000))
      const exceededHours = Math.floor((exceededMilliseconds % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000))
      const exceededMinutes = Math.floor((exceededMilliseconds % (60 * 60 * 1000)) / (60 * 1000))
      const exceededSeconds = Math.floor((exceededMilliseconds % (60 * 1000)) / 1000)
      
      let exceededDisplay = ''
      if (exceededDays > 0) {
        exceededDisplay = `${exceededDays}天${exceededHours}小时${exceededMinutes}分${exceededSeconds}秒`
      } else if (exceededHours > 0) {
        exceededDisplay = `${exceededHours}小时${exceededMinutes}分${exceededSeconds}秒`
      } else if (exceededMinutes > 0) {
        exceededDisplay = `${exceededMinutes}分${exceededSeconds}秒`
      } else {
        exceededDisplay = `${exceededSeconds}秒`
      }
      
      this.setData({
        remainingTimeDisplay: {
          primary: '🎉 恭喜！您赚大了！',
          secondary: `已多活 ${exceededDisplay}`,
          desc: '活一天赚一天，珍惜每一刻！'
        }
      })
      return
    }
    
    // 转换为年、月、日、小时、分钟、秒
    const totalDays = Math.floor(remainingMilliseconds / (24 * 60 * 60 * 1000))
    const years = Math.floor(totalDays / 365)
    const months = Math.floor((totalDays % 365) / 30)
    const days = totalDays % 30
    const hours = Math.floor((remainingMilliseconds % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000))
    const minutes = Math.floor((remainingMilliseconds % (60 * 60 * 1000)) / (60 * 1000))
    const seconds = Math.floor((remainingMilliseconds % (60 * 1000)) / 1000)
    
    console.log(`⏱️ 倒计时计算: ${years}年${months}月${days}天 ${hours}小时${minutes}分钟${seconds}秒`)
    
    // 格式化显示 - 始终显示到秒级别
    let primary = ''
    let secondary = ''
    
    if (years > 0) {
      primary = `${years}年${months}月${days}天`
      secondary = `${hours}小时${minutes}分${seconds}秒`
    } else if (months > 0) {
      primary = `${months}月${days}天`
      secondary = `${hours}小时${minutes}分${seconds}秒`
    } else if (days > 0) {
      primary = `${days}天`
      secondary = `${hours}小时${minutes}分${seconds}秒`
    } else if (hours > 0) {
      primary = `${hours}小时${minutes}分钟`
      secondary = `${seconds}秒`
    } else if (minutes > 0) {
      primary = `${minutes}分钟`
      secondary = `${seconds}秒`
    } else {
      primary = `${seconds}秒`
      secondary = ''
    }
    
    console.log(`📱 倒计时显示: ${primary} ${secondary}`)
    
    this.setData({
      remainingTimeDisplay: {
        primary: primary,
        secondary: secondary,
        desc: '基于您的健康数据计算'
      }
    })
    
    console.log('✅ 倒计时更新完成')
  },

  // 显示手动设置剩余寿命对话框
  showManualSetDialog() {
    wx.showModal({
      title: '手动设置剩余寿命',
      editable: true,
      placeholderText: '请输入剩余年数，如：50',
      success: (res) => {
        if (res.confirm && res.content) {
          const inputYears = parseFloat(res.content)
          if (isNaN(inputYears)) {
            wx.showToast({
              title: '请输入有效数字',
              icon: 'none'
            })
            return
          }
          
          this.setManualLifespan(inputYears)
        }
      }
    })
  },

  // 设置手动剩余寿命
  setManualLifespan(years) {
    console.log('🔧 手动设置剩余寿命:', years, '年')
    
    // 保存手动设置的剩余寿命
    wx.setStorageSync('manualRemainingYears', years)
    
    // 更新状态
    this.setData({
      hasManualSetting: true
    })
    
    // 重新计算并显示
    this.calculateManualRemainingLife(years)
    
    wx.showToast({
      title: `已设置剩余寿命: ${years}年`,
      icon: 'success'
    })
  },

  // 计算手动设置的剩余寿命倒计时
  calculateManualRemainingLife(manualYears) {
    console.log('🎯 手动计算剩余寿命:', manualYears, '年')
    
    // 获取累计提升时间
    const activityHistory = wx.getStorageSync('activityHistory') || []
    const totalBenefit = activityHistory.reduce((sum, activity) => sum + activity.benefitValue, 0)
    
    // 计算实际剩余时间（手动设置 + 累计提升）
    const totalRemainingYears = manualYears + totalBenefit
    
    console.log(`🎯 实际剩余寿命: ${totalRemainingYears.toFixed(4)}年`)
    
    // 计算预期死亡时间点
    const now = new Date()
    const estimatedDeathDate = new Date(now)
    estimatedDeathDate.setFullYear(now.getFullYear() + totalRemainingYears)
    
    // 计算倒计时（死亡时间 - 当前时间）
    const remainingMilliseconds = estimatedDeathDate.getTime() - now.getTime()
    
    if (remainingMilliseconds <= 0) {
      console.log('🎉 已超过手动设置寿命，活一天赚一天！')
      
      // 计算超出的时间
      const exceededMilliseconds = Math.abs(remainingMilliseconds)
      const exceededDays = Math.floor(exceededMilliseconds / (24 * 60 * 60 * 1000))
      const exceededHours = Math.floor((exceededMilliseconds % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000))
      const exceededMinutes = Math.floor((exceededMilliseconds % (60 * 60 * 1000)) / (60 * 1000))
      const exceededSeconds = Math.floor((exceededMilliseconds % (60 * 1000)) / 1000)
      
      let exceededDisplay = ''
      if (exceededDays > 0) {
        exceededDisplay = `${exceededDays}天${exceededHours}小时${exceededMinutes}分${exceededSeconds}秒`
      } else if (exceededHours > 0) {
        exceededDisplay = `${exceededHours}小时${exceededMinutes}分${exceededSeconds}秒`
      } else if (exceededMinutes > 0) {
        exceededDisplay = `${exceededMinutes}分${exceededSeconds}秒`
      } else {
        exceededDisplay = `${exceededSeconds}秒`
      }
      
      this.setData({
        remainingTimeDisplay: {
          primary: '🎉 恭喜！您赚大了！',
          secondary: `已多活 ${exceededDisplay}`,
          desc: '活一天赚一天，珍惜每一刻！'
        }
      })
      return
    }
    
    // 转换为年、月、日、小时、分钟、秒
    const totalDays = Math.floor(remainingMilliseconds / (24 * 60 * 60 * 1000))
    const years = Math.floor(totalDays / 365)
    const months = Math.floor((totalDays % 365) / 30)
    const days = totalDays % 30
    const hours = Math.floor((remainingMilliseconds % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000))
    const minutes = Math.floor((remainingMilliseconds % (60 * 60 * 1000)) / (60 * 1000))
    const seconds = Math.floor((remainingMilliseconds % (60 * 1000)) / 1000)
    
    console.log(`⏱️ 手动倒计时计算: ${years}年${months}月${days}天 ${hours}小时${minutes}分钟${seconds}秒`)
    
    // 格式化显示 - 始终显示到秒级别
    let primary = ''
    let secondary = ''
    
    if (years > 0) {
      primary = `${years}年${months}月${days}天`
      secondary = `${hours}小时${minutes}分${seconds}秒`
    } else if (months > 0) {
      primary = `${months}月${days}天`
      secondary = `${hours}小时${minutes}分${seconds}秒`
    } else if (days > 0) {
      primary = `${days}天`
      secondary = `${hours}小时${minutes}分${seconds}秒`
    } else if (hours > 0) {
      primary = `${hours}小时${minutes}分钟`
      secondary = `${seconds}秒`
    } else if (minutes > 0) {
      primary = `${minutes}分钟`
      secondary = `${seconds}秒`
    } else {
      primary = `${seconds}秒`
      secondary = ''
    }
    
    console.log(`📱 手动倒计时显示: ${primary} ${secondary}`)
    
    this.setData({
      remainingTimeDisplay: {
        primary: primary,
        secondary: secondary,
        desc: '基于手动设置计算'
      }
    })
    
    console.log('✅ 手动倒计时更新完成')
  },

  // 清除手动设置
  clearManualSetting() {
    wx.showModal({
      title: '清除手动设置',
      content: '确定要清除手动设置的剩余寿命吗？将恢复基于健康数据的计算。',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('manualRemainingYears')
          this.setData({
            hasManualSetting: false
          })
          
          // 重新计算基于健康数据的剩余寿命
          this.calculateRemainingLife()
          
          wx.showToast({
            title: '已清除手动设置',
            icon: 'success'
          })
        }
      }
    })
  },

  // 检查是否有手动设置
  checkManualSetting() {
    const manualRemainingYears = wx.getStorageSync('manualRemainingYears')
    const hasManual = manualRemainingYears !== null && manualRemainingYears !== undefined && manualRemainingYears !== ''
    
    this.setData({
      hasManualSetting: hasManual
    })
    
    console.log('📝 手动设置状态:', hasManual)
  },

  // 检查用户数据
  checkUserData() {
    const userData = wx.getStorageSync('userBasicData')
    if (!userData) {
      wx.showModal({
        title: '提示',
        content: '您还没有设置基本数据，建议先设置基本数据以获得更准确的寿命预估',
        confirmText: '去设置',
        cancelText: '稍后',
        success: (res) => {
          if (res.confirm) {
            wx.navigateTo({
              url: '/pages/settings/settings'
            })
          }
        }
      })
    }
  },

  // 加载活动历史
  loadActivityHistory() {
    const activityHistory = wx.getStorageSync('activityHistory') || []
    console.log('📊 加载活动历史，数量:', activityHistory.length)
    
    const totalBenefit = activityHistory.reduce((sum, activity) => {
      console.log(`  活动: ${activity.activity}, 收益值: ${activity.benefitValue}`)
      return sum + activity.benefitValue
    }, 0)
    
    console.log('💰 总收益值:', totalBenefit)
    
    // 格式化总收益显示 - 更精确到分钟级别
    const totalBenefitDisplay = this.formatBenefitDisplay(totalBenefit)
    console.log('💰 总收益显示:', totalBenefitDisplay)
    
    // 只显示最近3条活动
    const recentActivities = activityHistory.slice(0, 3)
    
    this.setData({
      activityHistory: activityHistory,
      recentActivities: recentActivities,
      totalBenefit: totalBenefit,
      totalBenefitDisplay: totalBenefitDisplay
    })
    
    console.log('✅ 页面数据已更新')
  },

  // 格式化收益显示 - 精确到分钟级别
  formatBenefitDisplay(benefitValue) {
    const totalMinutes = benefitValue * 24 * 60 // 转换为分钟
    const days = Math.floor(totalMinutes / (24 * 60))
    const hours = Math.floor((totalMinutes % (24 * 60)) / 60)
    const minutes = Math.floor(totalMinutes % 60)
    
    let display = ''
    if (days > 0) {
      display += `${days}天`
    }
    if (hours > 0) {
      display += `${hours}小时`
    }
    if (minutes > 0 || (days === 0 && hours === 0)) {
      display += `${minutes}分钟`
    }
    
    return display || '0分钟'
  },

  // 快速选择活动
  selectQuickActivity(e) {
    const activity = e.currentTarget.dataset.activity
    console.log('🎯 选择快速活动:', activity)
    this.analyzeQuickActivity(activity)
  },

  // 分析快速选择的活动
  analyzeQuickActivity(activity) {
    // 预设的快速活动分析结果
    const quickResults = {
      '跑步30分钟': {
        activity: '跑步30分钟',
        benefit: '15分钟',
        benefitValue: 0.0104,
        explanation: '跑步30分钟可以显著提升心肺功能，促进血液循环，增强免疫力。',
        suggestions: [
          '建议每周跑步3-4次',
          '注意运动强度，循序渐进',
          '运动前后要充分热身和放松'
        ]
      },
      '步行1小时': {
        activity: '步行1小时',
        benefit: '20分钟',
        benefitValue: 0.0139,
        explanation: '步行是最安全的运动方式，可以改善心血管健康，增强骨骼强度。',
        suggestions: [
          '建议每天步行8000-10000步',
          '选择空气清新的环境步行',
          '保持正确的步行姿势'
        ]
      },
      '游泳30分钟': {
        activity: '游泳30分钟',
        benefit: '25分钟',
        benefitValue: 0.0174,
        explanation: '游泳是全身性运动，对关节压力小，可以增强心肺功能。',
        suggestions: [
          '建议每周游泳2-3次',
          '注意游泳安全，不要独自游泳',
          '游泳后及时补充水分'
        ]
      },
      '冥想20分钟': {
        activity: '冥想20分钟',
        benefit: '10分钟',
        benefitValue: 0.0069,
        explanation: '冥想可以降低压力激素水平，改善睡眠质量，增强心理健康。',
        suggestions: [
          '建议每天冥想10-20分钟',
          '选择安静的环境进行冥想',
          '保持呼吸均匀，专注当下'
        ]
      },
      '健康饮食': {
        activity: '健康饮食',
        benefit: '30分钟',
        benefitValue: 0.0208,
        explanation: '健康饮食可以提供身体所需的营养，减少慢性疾病风险。',
        suggestions: [
          '多吃蔬菜水果，少吃加工食品',
          '控制盐分和糖分摄入',
          '保持饮食多样性'
        ]
      },
      '早睡早起': {
        activity: '早睡早起',
        benefit: '45分钟',
        benefitValue: 0.0313,
        explanation: '充足的睡眠可以修复身体机能，增强免疫力，改善认知功能。',
        suggestions: [
          '保持规律的作息时间',
          '睡前避免使用电子设备',
          '创造良好的睡眠环境'
        ]
      },
      '戒烟': {
        activity: '戒烟',
        benefit: '2小时',
        benefitValue: 0.0833,
        explanation: '戒烟可以显著降低心血管疾病和癌症风险，改善呼吸系统健康。',
        suggestions: [
          '寻求专业戒烟帮助',
          '避免吸烟诱因',
          '保持积极心态'
        ]
      },
      '戒酒': {
        activity: '戒酒',
        benefit: '1.5小时',
        benefitValue: 0.0625,
        explanation: '戒酒可以保护肝脏健康，降低癌症风险，改善睡眠质量。',
        suggestions: [
          '寻求专业戒酒帮助',
          '避免饮酒场合',
          '寻找健康的替代活动'
        ]
      }
    }

    const result = quickResults[activity.name]
    if (result) {
      console.log('🎯 快速活动分析结果:', result)
      this.setData({
        analysisResult: result
      })
    } else {
      console.log('❌ 未找到快速活动:', activity.name)
    }
  },

  // 自定义活动输入
  onCustomActivityInput(e) {
    this.setData({
      customActivity: e.detail.value
    })
  },

  // 分析自定义活动
  analyzeActivity() {
    const activity = this.data.customActivity.trim()
    if (!activity) {
      wx.showToast({
        title: '请输入活动内容',
        icon: 'none'
      })
      return
    }

    this.setData({ analyzing: true })

    // 调用Gemini API分析活动
    this.callGeminiAPI(activity)
  },

  // 调用Gemini API
  async callGeminiAPI(activity) {
    try {
      // 直接调用真实的Gemini API
      const userData = wx.getStorageSync('userBasicData') || {}
      const result = await this.analyzeHealthActivityWithGemini(activity, userData)
      
      this.setData({
        analysisResult: result,
        analyzing: false
      })
    } catch (error) {
      console.error('Gemini API调用失败:', error)
      wx.showToast({
        title: 'AI分析失败，使用模拟分析',
        icon: 'none'
      })
      this.useMockAnalysis(activity)
    }
  },

  // 使用模拟分析
  useMockAnalysis(activity) {
    setTimeout(() => {
      const mockResult = this.getMockHealthAnalysis(activity)
      this.setData({
        analysisResult: mockResult,
        analyzing: false
      })
    }, 1000)
  },



  // 使用云函数分析健康活动
  async analyzeHealthActivityWithGemini(activity, userData) {
    const data = {
      activity: activity,
      userInfo: userData
    }

    return await this.callCloudFunction('health_analysis', data)
  },

  // 调用云函数
  async callCloudFunction(type, data) {
    return new Promise((resolve, reject) => {
      // 检查是否已开通云开发
      if (!wx.cloud) {
        console.log('云开发未开通，使用模拟数据')
        resolve(this.getMockData(type, data))
        return
      }

      wx.cloud.callFunction({
        name: 'gemini-api',
        data: {
          type: type,
          data: data
        },
        timeout: 30000,  // 30秒超时
        success: (res) => {
          if (res.result && res.result.success) {
            resolve(res.result.data)
          } else {
            reject(new Error((res.result && res.result.error) || '云函数调用失败'))
          }
        },
        fail: (err) => {
          console.error('云函数调用失败:', err)
          // 降级到模拟数据
          console.log('使用模拟数据作为降级方案')
          resolve(this.getMockData(type, data))
        }
      })
    })
  },

  // 获取模拟数据
  getMockData(type, data) {
    if (type === 'health_analysis') {
      return this.getMockHealthAnalysis(data.activity)
    } else if (type === 'divination') {
      return this.getMockDivination(data.userInfo)
    }
    return null
  },

  // 获取模拟健康分析数据
  getMockHealthAnalysis(activity) {
    const activities = {
      '跑步': { benefit: '20分钟', value: 0.0139, explanation: '跑步是有氧运动，可以增强心肺功能，提高新陈代谢。' },
      '游泳': { benefit: '25分钟', value: 0.0174, explanation: '游泳是全身性运动，对关节压力小，可以增强心肺功能。' },
      '健身': { benefit: '30分钟', value: 0.0208, explanation: '力量训练可以增强肌肉力量，改善骨密度，提高基础代谢。' },
      '瑜伽': { benefit: '15分钟', value: 0.0104, explanation: '瑜伽可以改善柔韧性，缓解压力，增强身心平衡。' },
      '冥想': { benefit: '10分钟', value: 0.0069, explanation: '冥想可以降低压力激素，改善睡眠质量，增强心理健康。' },
      '读书': { benefit: '5分钟', value: 0.0035, explanation: '阅读可以保持大脑活跃，延缓认知功能衰退。' },
      '社交': { benefit: '10分钟', value: 0.0069, explanation: '社交活动可以改善心理健康，增强幸福感，延长寿命。' },
      '睡眠': { benefit: '30分钟', value: 0.0208, explanation: '充足的睡眠可以修复身体机能，增强免疫力。' },
      '饮食': { benefit: '15分钟', value: 0.0104, explanation: '健康饮食可以提供身体所需营养，减少疾病风险。' }
    }

    // 查找匹配的活动
    let matchedActivity = null
    for (const key in activities) {
      if (activity.includes(key)) {
        matchedActivity = activities[key]
        break
      }
    }

    // 如果没有匹配，生成默认分析
    if (!matchedActivity) {
      matchedActivity = {
        benefit: '5分钟',
        value: 0.0035,
        explanation: '任何积极的活动都对健康有益，保持积极的生活态度很重要。'
      }
    }

    return {
      activity: activity,
      benefit: matchedActivity.benefit,
      benefitValue: matchedActivity.value,
      explanation: matchedActivity.explanation,
      suggestions: [
        '建议保持这种健康习惯',
        '可以尝试增加活动强度或频率',
        '注意活动的安全性和可持续性'
      ],
      safetyNotes: [
        '根据个人身体状况调整活动强度',
        '如有不适请及时停止并咨询医生'
      ]
    }
  },

  // 获取模拟占卜数据
  getMockDivination(userInfo) {
    // 根据用户信息选择最合适的占卜方法
    const divinationMethod = this.selectDivinationMethod(userInfo)
    
    switch (divinationMethod) {
      case 'bazi':
        return this.getBaziDivination(userInfo)
      case 'ziwei':
        return this.getZiweiDivination(userInfo)
      case 'liuyao':
        return this.getLiuyaoDivination(userInfo)
      case 'meihua':
        return this.getMeihuaDivination(userInfo)
      default:
        return this.getGeneralDivination(userInfo)
    }
  },

  // 选择占卜方法
  selectDivinationMethod(userInfo) {
    const currentTime = new Date()
    const hour = currentTime.getHours()
    const minute = currentTime.getMinutes()
    const day = currentTime.getDate()
    const month = currentTime.getMonth() + 1
    
    // 更智能的占卜方法选择
    const timeSeed = hour * 60 + minute + day + month
    
    // 根据时间、用户信息和随机种子选择占卜方法
    if (hour < 6 || hour > 22) {
      return 'meihua' // 深夜适合快速占卜
    } else if (userInfo && userInfo.birthYear) {
      // 如果有出生信息，根据时间选择八字或紫微斗数
      const methods = ['bazi', 'ziwei']
      return methods[timeSeed % methods.length]
    } else {
      // 没有出生信息，使用六爻或梅花易数
      const methods = ['liuyao', 'meihua']
      return methods[timeSeed % methods.length]
    }
  },

  // 四柱八字占卜
  getBaziDivination(userInfo) {
    const currentTime = new Date()
    const timeOfDay = this.getTimeOfDay(currentTime)
    
    const baziResult = {
      method: '四柱八字（子平命理）',
      description: '基于出生时间的命理分析，擅长长期运势与趋势分析',
      currentTime: `${currentTime.getFullYear()}年${currentTime.getMonth() + 1}月${currentTime.getDate()}日 ${timeOfDay}`,
      
      // 八字分析
      bazi: {
        year: '甲子',
        month: '乙丑', 
        day: '丙寅',
        hour: '丁卯',
        dayMaster: '丙火',
        strength: '偏弱',
        analysis: '日主丙火生于冬季，火气偏弱，需要木火相生'
      },
      
      // 十神分析
      tenGods: {
        wealth: '偏财旺相，财运较好',
        career: '正官有力，事业发展稳定',
        health: '印星不足，需要注意养生',
        relationship: '比劫适中，人际关系和谐'
      },
      
      // 大运流年
      fortune: {
        currentLuck: '2024-2033年走丙寅大运',
        thisYear: '2024年甲辰年，木火相生，运势上升',
        healthAdvice: '适合进行温和运动，注意补充阳气',
        timing: '上午9-11点，下午3-5点最佳'
      },
      
      // 健康建议
      healthAdvice: {
        suitable: ['晨练', '太极', '艾灸', '温补食物'],
        avoid: ['剧烈运动', '寒凉食物', '熬夜'],
        focus: '补火养阳，增强体质'
      },
      
      // 运势预测
      prediction: {
        shortTerm: '近期运势平稳，适合养生保健',
        mediumTerm: '未来3个月健康运上升',
        longTerm: '今年整体健康运良好，适合建立健康习惯'
      }
    }
    
    return baziResult
  },

  // 紫微斗数占卜
  getZiweiDivination(userInfo) {
    const currentTime = new Date()
    const timeOfDay = this.getTimeOfDay(currentTime)
    
    const ziweiResult = {
      method: '紫微斗数',
      description: '基于命盘的星曜分析，擅长人生阶段与宫位解读',
      currentTime: `${currentTime.getFullYear()}年${currentTime.getMonth() + 1}月${currentTime.getDate()}日 ${timeOfDay}`,
      
      // 命盘分析
      chart: {
        mingGong: '紫微星入命宫，主贵气',
        wealthGong: '天府星入财帛宫，财运稳定',
        careerGong: '天相星入官禄宫，事业有成',
        healthGong: '天梁星入疾厄宫，健康需注意'
      },
      
      // 大限流年
      period: {
        currentAge: '当前大限：25-34岁',
        thisYear: '2024年流年：健康宫位',
        analysis: '流年健康宫位，适合养生保健，预防胜于治疗'
      },
      
      // 宫位解读
      palaceAnalysis: {
        health: '健康宫位有吉星，但需注意保养',
        wealth: '财运宫位稳定，适合稳健投资',
        career: '事业宫位有贵人相助',
        relationship: '感情宫位和谐，人际关系良好'
      },
      
      // 健康建议
      healthAdvice: {
        suitable: ['瑜伽', '冥想', '养生茶', '规律作息'],
        avoid: ['过度劳累', '情绪波动', '不规律饮食'],
        focus: '身心平衡，内外兼修'
      },
      
      // 时间建议
      timing: {
        bestTime: '上午7-9点，晚上9-11点',
        avoidTime: '下午1-3点，深夜11点后',
        reason: '根据星曜运行规律，此时最适合养生'
      }
    }
    
    return ziweiResult
  },

  // 六爻占卜
  getLiuyaoDivination(userInfo) {
    const currentTime = new Date()
    const timeOfDay = this.getTimeOfDay(currentTime)
    
    const liuyaoResult = {
      method: '六爻（周易卦象）',
      description: '基于卦象的短期预测，擅长具体问题解答',
      currentTime: `${currentTime.getFullYear()}年${currentTime.getMonth() + 1}月${currentTime.getDate()}日 ${timeOfDay}`,
      
      // 卦象分析
      hexagram: {
        name: '泰卦',
        symbol: '☰☰☰ ☷☷☷',
        meaning: '天地交泰，万物亨通',
        change: '六爻动变，显示健康运势上升'
      },
      
      // 六亲分析
      sixRelatives: {
        parent: '父母爻旺相，长辈健康',
        wealth: '妻财爻有力，财运良好',
        official: '官鬼爻适中，事业稳定',
        children: '子孙爻生旺，健康运佳',
        brother: '兄弟爻和谐，人际关系好'
      },
      
      // 世应分析
      worldResponse: {
        world: '世爻在初爻，主近期',
        response: '应爻在四爻，主健康',
        relationship: '世应相生，健康运上升'
      },
      
      // 短期预测
      shortTerm: {
        health: '近期健康运良好，适合运动',
        timing: '3-7天内适合开始健康计划',
        advice: '循序渐进，不可急于求成'
      },
      
      // 具体建议
      specificAdvice: {
        today: '今日宜：晨练、养生、调理',
        tomorrow: '明日宜：运动、社交、放松',
        thisWeek: '本周宜：建立健康习惯，规律作息'
      }
    }
    
    return liuyaoResult
  },

  // 梅花易数占卜
  getMeihuaDivination(userInfo) {
    const currentTime = new Date()
    const timeOfDay = this.getTimeOfDay(currentTime)
    
    const meihuaResult = {
      method: '梅花易数',
      description: '基于象数的快速占卜，擅长临时占问',
      currentTime: `${currentTime.getFullYear()}年${currentTime.getMonth() + 1}月${currentTime.getDate()}日 ${timeOfDay}`,
      
      // 象数分析
      numberAnalysis: {
        currentNumber: currentTime.getHours() + currentTime.getMinutes(),
        meaning: '数字显示健康运上升',
        interpretation: '象数吉利，适合养生保健'
      },
      
      // 时间卦象
      timeHexagram: {
        name: '小畜卦',
        symbol: '☰☰☰ ☴☴☴',
        meaning: '风天小畜，循序渐进',
        healthMeaning: '适合温和的养生方式，循序渐进'
      },
      
      // 快速建议
      quickAdvice: {
        immediate: '立即可以做的健康活动',
        today: '今日健康建议',
        tonight: '今晚养生建议'
      },
      
      // 具体活动
      activities: {
        morning: ['晨练', '深呼吸', '温水'],
        noon: ['午休', '清淡饮食', '散步'],
        evening: ['泡脚', '冥想', '早睡']
      },
      
      // 注意事项
      warnings: {
        avoid: ['剧烈运动', '过度劳累', '情绪激动'],
        focus: ['温和运动', '心情愉悦', '规律作息']
      }
    }
    
    return meihuaResult
  },

  // 通用占卜（兜底方案）
  getGeneralDivination(userInfo) {
    const currentTime = new Date()
    const timeOfDay = this.getTimeOfDay(currentTime)
    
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
        },
        {
          name: '瑜伽',
          time: '晚上7-9点',
          benefit: '放松身心'
        }
      ],
      warnings: ['避免剧烈运动', '注意天气变化']
    }
  },

  // 获取时间段描述
  getTimeOfDay(date) {
    const hour = date.getHours()
    if (hour < 6) return '深夜'
    if (hour < 12) return '上午'
    if (hour < 18) return '下午'
    return '晚上'
  },

  // 保存活动
  saveActivity() {
    const result = this.data.analysisResult
    if (!result) {
      wx.showToast({
        title: '没有可保存的活动',
        icon: 'none'
      })
      return
    }

    console.log('💾 开始保存活动:', result)

    // 创建活动记录
    const activityRecord = {
      icon: this.getActivityIcon(result.activity),
      activity: result.activity,
      benefit: result.benefit,
      benefitValue: result.benefitValue,
      time: formatTime(new Date()),
      timestamp: Date.now()
    }

    console.log('📝 活动记录:', activityRecord)

    // 保存到历史记录
    const activityHistory = wx.getStorageSync('activityHistory') || []
    console.log('📊 保存前历史记录数量:', activityHistory.length)
    
    activityHistory.unshift(activityRecord)
    
    // 限制历史记录数量
    if (activityHistory.length > 50) {
      activityHistory.splice(50)
    }
    
    wx.setStorageSync('activityHistory', activityHistory)
    console.log('💾 保存后历史记录数量:', activityHistory.length)

    // 更新页面数据
    this.loadActivityHistory()
    
    // 重新计算倒计时（包含新的活动收益）
    this.calculateRemainingLife()
    
    // 清除分析结果和输入
    this.setData({
      analysisResult: null,
      customActivity: ''
    })

    wx.showToast({
      title: '活动已记录',
      icon: 'success'
    })
  },

  // 获取活动图标
  getActivityIcon(activity) {
    const iconMap = {
      '跑步': '🏃',
      '游泳': '🏊',
      '健身': '💪',
      '瑜伽': '🧘',
      '冥想': '🧘',
      '读书': '📚',
      '社交': '👥',
      '睡眠': '💤',
      '饮食': '🥗',
      '戒烟': '🚭',
      '戒酒': '🚫',
      '步行': '🚶'
    }

    for (const key in iconMap) {
      if (activity.includes(key)) {
        return iconMap[key]
      }
    }

    return '✅' // 默认图标
  },

  // 查看全部历史
  viewAllHistory() {
    wx.navigateTo({
      url: '/pages/activity-history/activity-history'
    })
  },

  // 重置数据
  resetData() {
    wx.showModal({
      title: '确认重置',
      content: '确定要清除所有活动记录吗？此操作不可恢复。',
      confirmText: '确定',
      cancelText: '取消',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('activityHistory')
          this.loadActivityHistory()
          
          wx.showToast({
            title: '数据已重置',
            icon: 'success'
          })
        }
      }
    })
  },

  // 侧边栏功能
  openSettings() {
    wx.navigateTo({
      url: '/pages/settings/settings'
    })
  },

  openHistory() {
    wx.navigateTo({
      url: '/pages/activity-history/activity-history'
    })
  },

  openStats() {
    wx.showToast({
      title: '统计功能开发中',
      icon: 'none'
    })
  },

  openDivinationChat(e) {
    const method = e.currentTarget.dataset.method
    console.log('打开占卜对话:', method)
    
    // 跳转到占卜对话页面
    wx.navigateTo({
      url: `/pages/divination-chat/divination-chat?method=${method}`
    })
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

  // 显示易经占卜（保留原有方法，用于兼容）
  showDivination() {
    // 默认使用智能选择
    this.generateDivination()
  },

  // 隐藏易经占卜
  hideDivination() {
    this.setData({
      showDivination: false,
      divinationResult: null
    })
  },

  // 生成易经占卜
  async generateDivination(method = null) {
    try {
      // 如果没有指定方法，使用智能选择
      if (!method) {
        const userData = wx.getStorageSync('userBasicData') || {}
        method = this.selectDivinationMethod(userData)
      }
      
      // 直接调用真实的Gemini API进行占卜
      const userData = wx.getStorageSync('userBasicData') || {}
      const result = await this.performDivinationWithGemini(userData, method)
      
      wx.hideLoading()
      
      // 跳转到占卜结果页面
      wx.navigateTo({
        url: `/pages/divination-result/divination-result?result=${encodeURIComponent(JSON.stringify(result))}`
      })
    } catch (error) {
      console.error('Gemini占卜失败:', error)
      wx.hideLoading()
      wx.showToast({
        title: 'AI占卜失败，使用模拟占卜',
        icon: 'none'
      })
      this.useMockDivination(method)
    }
  },

  // 使用模拟占卜
  useMockDivination(method = null) {
    setTimeout(() => {
      const result = this.getDivinationResult(method)
      
      // 跳转到占卜结果页面
      wx.navigateTo({
        url: `/pages/divination-result/divination-result?result=${encodeURIComponent(JSON.stringify(result))}`
      })
    }, 1000)
  },

  // 使用云函数进行易经占卜
  async performDivinationWithGemini(userData, method) {
    const data = {
      userInfo: userData,
      method: method // 传递占卜方法
    }

    return await this.callCloudFunction('divination', data)
  },

  // 获取占卜结果
  getDivinationResult() {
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
      },
      {
        name: '震卦',
        symbol: '☳',
        meaning: '雷声震，君子以恐惧修省',
        healthAdvice: '适合突破性运动，激发活力',
        timing: '上午9-11点，精力充沛',
        activities: ['游泳', '球类运动', '舞蹈'],
        considerations: ['注意安全', '适度运动', '及时补充水分']
      },
      {
        name: '巽卦',
        symbol: '☴',
        meaning: '随风巽，君子以申命行事',
        healthAdvice: '适合灵活多变的运动方式',
        timing: '下午2-4点，思维活跃',
        activities: ['太极', '气功', '柔韧性训练'],
        considerations: ['保持灵活', '注意呼吸', '心态平和']
      },
      {
        name: '坎卦',
        symbol: '☵',
        meaning: '水洊至，君子以修德',
        healthAdvice: '适合水中运动，净化身心',
        timing: '晚上8-10点，心静如水',
        activities: ['游泳', '泡温泉', '静坐'],
        considerations: ['保持专注', '注意安全', '适度放松']
      },
      {
        name: '离卦',
        symbol: '☲',
        meaning: '明两作，君子以继明照于四方',
        healthAdvice: '适合阳光下的户外活动',
        timing: '中午11-13点，阳气最旺',
        activities: ['户外散步', '晒太阳', '园艺'],
        considerations: ['注意防晒', '适度运动', '保持愉悦']
      },
      {
        name: '艮卦',
        symbol: '☶',
        meaning: '兼山艮，君子以思不出其位',
        healthAdvice: '适合稳定性的力量训练',
        timing: '下午4-6点，体力充沛',
        activities: ['力量训练', '爬山', '稳定训练'],
        considerations: ['循序渐进', '注意安全', '保持稳定']
      },
      {
        name: '兑卦',
        symbol: '☱',
        meaning: '丽泽兑，君子以朋友讲习',
        healthAdvice: '适合社交性运动，增进人际关系',
        timing: '晚上6-8点，社交活跃',
        activities: ['团体运动', '社交活动', '娱乐运动'],
        considerations: ['保持愉悦', '注意安全', '增进友谊']
      }
    ]

    // 随机选择一个卦象
    const randomIndex = Math.floor(Math.random() * hexagrams.length)
    const hexagram = hexagrams[randomIndex]

    // 根据当前时间调整建议
    const now = new Date()
    const hour = now.getHours()
    let timeAdvice = ''
    let urgency = ''

    if (hour >= 6 && hour < 12) {
      timeAdvice = '早晨是阳气上升的时候，适合进行积极的活动'
      urgency = '宜'
    } else if (hour >= 12 && hour < 18) {
      timeAdvice = '下午是阳气最盛的时候，适合进行强度较大的活动'
      urgency = '宜'
    } else if (hour >= 18 && hour < 22) {
      timeAdvice = '傍晚是阴阳交替的时候，适合进行温和的活动'
      urgency = '宜'
    } else {
      timeAdvice = '夜晚是阴气最盛的时候，适合进行静养活动'
      urgency = '忌'
    }

    return {
      hexagram: hexagram,
      timeAdvice: timeAdvice,
      urgency: urgency,
      currentTime: formatTime(now),
      generalAdvice: this.getGeneralHealthAdvice(),
      luckyActivities: this.getLuckyActivities(),
      warnings: this.getWarnings()
    }
  },

  // 获取一般健康建议
  getGeneralHealthAdvice() {
    const advices = [
      '保持规律的作息时间，早睡早起',
      '饮食要均衡，多吃蔬菜水果',
      '适量运动，增强体质',
      '保持心情愉悦，减少压力',
      '多喝水，保持身体水分',
      '定期体检，预防疾病',
      '保持社交活动，增进人际关系',
      '学习新技能，保持大脑活跃'
    ]
    
    // 随机选择3-4条建议
    const count = Math.floor(Math.random() * 2) + 3
    const shuffled = advices.sort(() => 0.5 - Math.random())
    return shuffled.slice(0, count)
  },

  // 获取幸运活动
  getLuckyActivities() {
    const activities = [
      { name: '晨跑', time: '6:00-8:00', benefit: '提升阳气，增强体质' },
      { name: '冥想', time: '20:00-22:00', benefit: '静心养神，改善睡眠' },
      { name: '瑜伽', time: '7:00-9:00', benefit: '柔韧身体，平衡阴阳' },
      { name: '游泳', time: '16:00-18:00', benefit: '全身运动，增强心肺' },
      { name: '散步', time: '18:00-20:00', benefit: '温和运动，促进消化' },
      { name: '读书', time: '21:00-23:00', benefit: '静心学习，提升智慧' },
      { name: '社交', time: '19:00-21:00', benefit: '增进友谊，改善心情' },
      { name: '园艺', time: '9:00-11:00', benefit: '接触自然，放松心情' }
    ]
    
    // 随机选择2-3个活动
    const count = Math.floor(Math.random() * 2) + 2
    const shuffled = activities.sort(() => 0.5 - Math.random())
    return shuffled.slice(0, count)
  },

  // 获取注意事项
  getWarnings() {
    const warnings = [
      '避免过度劳累，注意休息',
      '不要暴饮暴食，保持饮食规律',
      '避免熬夜，保证充足睡眠',
      '不要久坐不动，适当活动',
      '避免情绪激动，保持心态平和',
      '不要忽视身体信号，及时就医',
      '避免过度依赖药物，注重自然疗法',
      '不要忽视心理健康，保持积极心态'
    ]
    
    // 随机选择2-3个警告
    const count = Math.floor(Math.random() * 2) + 2
    const shuffled = warnings.sort(() => 0.5 - Math.random())
    return shuffled.slice(0, count)
  }
})
