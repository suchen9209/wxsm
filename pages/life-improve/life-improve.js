// 健康提升页面逻辑
const { formatTime } = require('../../utils/util.js')
const timeConverter = require('../../utils/time-converter.js')
const lifeCalculator = require('../../utils/life-calculator.js')

Page({
  data: {
    // 剩余寿命显示
    remainingTimeDisplay: {
      primary: '',
      secondary: '',
      detail: ''
    },
    
    // 健康活动推荐
    healthActivities: [
      { id: 1, icon: '🏃', name: '有氧运动', description: '跑步、游泳、骑行等', benefit: '增强心肺功能' },
      { id: 2, icon: '🧘', name: '冥想放松', description: '缓解压力，改善心理健康', benefit: '降低压力激素' },
      { id: 3, icon: '🥗', name: '健康饮食', description: '均衡营养，多吃蔬菜水果', benefit: '提供身体营养' },
      { id: 4, icon: '💤', name: '优质睡眠', description: '保证充足的高质量睡眠', benefit: '修复身体机能' },
      { id: 5, icon: '🚭', name: '戒烟', description: '彻底戒除吸烟习惯', benefit: '降低疾病风险' },
      { id: 6, icon: '🍷', name: '适量饮酒', description: '控制饮酒量，避免过量', benefit: '减少肝脏负担' },
      { id: 7, icon: '🌳', name: '户外活动', description: '多接触自然，享受阳光', benefit: '补充维生素D' },
      { id: 8, icon: '📚', name: '学习新技能', description: '保持大脑活跃，学习新知识', benefit: '延缓认知衰退' },
      { id: 9, icon: '👥', name: '社交活动', description: '与朋友家人保持良好关系', benefit: '改善心理健康' },
      { id: 10, icon: '🎵', name: '听音乐', description: '享受音乐，放松心情', benefit: '减轻压力' }
    ],
    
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
    
    // 手动设置状态
    hasManualSetting: false
  },

  onLoad(options) {
    // 如果有传递的寿命数据，使用传递的数据
    if (options.remainingData) {
      try {
        const remainingData = JSON.parse(decodeURIComponent(options.remainingData))
        this.setData({
          remainingTimeDisplay: remainingData
        })
      } catch (e) {
        console.error('解析寿命数据失败:', e)
        this.loadLifeData()
      }
    } else {
      this.loadLifeData()
    }
    
    this.loadActivityHistory()
  },

  onShow() {
    // 页面显示时刷新数据
    this.loadActivityHistory()
  },

  // 加载寿命数据
  loadLifeData() {
    const userData = wx.getStorageSync('userBasicData')
    if (userData) {
      const lifeData = lifeCalculator.calculateLife(userData)
      this.setData({
        remainingTimeDisplay: lifeData.remainingTimeDisplay
      })
    }
  },

  // 加载活动历史
  loadActivityHistory() {
    const history = wx.getStorageSync('activityHistory') || []
    const recent = history.slice(-3).reverse() // 最近3条，倒序显示
    
    // 计算总收益
    let totalBenefit = 0
    history.forEach(activity => {
      if (activity.benefitValue) {
        totalBenefit += activity.benefitValue
      }
    })

    this.setData({
      activityHistory: history,
      recentActivities: recent,
      totalBenefit: totalBenefit,
      totalBenefitDisplay: this.formatBenefit(totalBenefit)
    })
  },

  // 格式化收益显示
  formatBenefit(benefitValue) {
    if (benefitValue <= 0) return '0'
    
    const days = Math.floor(benefitValue * 365)
    const hours = Math.floor((benefitValue * 365 * 24) % 24)
    const minutes = Math.floor((benefitValue * 365 * 24 * 60) % 60)
    
    if (days > 0) {
      return `${days}天${hours}小时`
    } else if (hours > 0) {
      return `${hours}小时${minutes}分钟`
    } else {
      return `${minutes}分钟`
    }
  },

  // 输入活动名称
  onInputActivity(e) {
    this.setData({
      customActivity: e.detail.value
    })
  },

  // 快速选择活动
  selectQuickActivity(e) {
    const activity = e.currentTarget.dataset.activity
    this.setData({
      customActivity: activity
    })
  },

  // 分析活动
  async analyzeActivity() {
    const activity = this.data.customActivity.trim()
    if (!activity) {
      wx.showToast({
        title: '请输入活动名称',
        icon: 'none'
      })
      return
    }

    this.setData({
      analyzing: true,
      analysisResult: null
    })

    try {
      const result = await this.performHealthAnalysis(activity)
      this.setData({
        analysisResult: result,
        analyzing: false
      })
    } catch (error) {
      console.error('健康分析失败:', error)
      this.setData({
        analyzing: false
      })
      wx.showToast({
        title: '分析失败，请重试',
        icon: 'none'
      })
    }
  },

  // 执行健康分析
  async performHealthAnalysis(activity) {
    const userData = wx.getStorageSync('userBasicData') || {}
    
    try {
      // 调用云函数进行健康分析
      const res = await this.callCloudFunction('health_analysis', {
        activity: activity,
        userInfo: userData
      })
      
      if (res.success) {
        return res.data
      } else {
        throw new Error(res.error || '健康分析失败')
      }
    } catch (error) {
      console.error('云函数调用失败:', error)
      // 使用本地分析作为备用
      return this.getLocalAnalysis(activity)
    }
  },

  // 本地健康分析（备用方案）
  getLocalAnalysis(activity) {
    const activityBenefits = {
      '跑步': { value: 0.0274, display: '10天', explanation: '跑步是有氧运动，可以增强心肺功能，提高新陈代谢。' },
      '游泳': { value: 0.0329, display: '12天', explanation: '游泳是全身性运动，对关节压力小，增强心肺功能。' },
      '健身': { value: 0.0411, display: '15天', explanation: '力量训练可以增强肌肉力量，改善骨密度。' },
      '瑜伽': { value: 0.0137, display: '5天', explanation: '瑜伽可以改善柔韧性，缓解压力，增强身心平衡。' },
      '冥想': { value: 0.0082, display: '3天', explanation: '冥想可以降低压力激素，改善睡眠质量。' },
      '散步': { value: 0.0110, display: '4天', explanation: '散步是轻度有氧运动，有助于心血管健康。' },
      '骑行': { value: 0.0247, display: '9天', explanation: '骑行是低冲击有氧运动，增强腿部肌肉力量。' },
      '爬山': { value: 0.0356, display: '13天', explanation: '爬山结合有氧和力量训练，全面提升体能。' }
    }

    // 寻找匹配的活动
    for (const key in activityBenefits) {
      if (activity.includes(key)) {
        const benefit = activityBenefits[key]
        return {
          benefitValue: benefit.value,
          benefitDisplay: benefit.display,
          explanation: benefit.explanation,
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
      explanation: "任何积极的健康活动都对身体有益，有助于提高生活质量。",
      suggestions: ["建议保持这种健康习惯", "可以尝试增加活动频率", "结合其他健康活动效果更佳"],
      frequency: "每周2-3次",
      precautions: ["根据个人身体状况调整", "保持规律性", "注意休息"]
    }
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
          timeout: 30000
        })
        
        if (res.result && res.result.success) {
          return res.result
        } else {
          throw new Error(res.result && res.result.error || '云函数调用失败')
        }
      } else {
        throw new Error('云函数不可用')
      }
    } catch (error) {
      console.error('云函数调用失败:', error)
      throw error
    }
  },

  // 确认完成活动
  confirmActivity() {
    const result = this.data.analysisResult
    if (!result) {
      wx.showToast({
        title: '请先分析活动',
        icon: 'none'
      })
      return
    }

    // 保存活动记录
    const activity = {
      id: Date.now(),
      name: this.data.customActivity,
      benefitValue: result.benefitValue,
      benefitDisplay: result.benefitDisplay,
      explanation: result.explanation,
      completedAt: new Date().toISOString(),
      date: formatTime(new Date())
    }

    // 更新历史记录
    const history = wx.getStorageSync('activityHistory') || []
    history.push(activity)
    wx.setStorageSync('activityHistory', history)

    // 更新用户总收益
    const userData = wx.getStorageSync('userBasicData') || {}
    userData.totalHealthBenefit = (userData.totalHealthBenefit || 0) + result.benefitValue
    wx.setStorageSync('userBasicData', userData)

    // 显示成功消息
    wx.showToast({
      title: `恭喜！增加了${result.benefitDisplay}`,
      icon: 'success',
      duration: 2000
    })

    // 清空输入，刷新数据
    this.setData({
      customActivity: '',
      analysisResult: null
    })
    
    this.loadActivityHistory()
    this.loadLifeData() // 重新计算寿命数据
  },

  // 查看活动详情
  showActivityDetail(e) {
    const activity = e.currentTarget.dataset.activity
    const result = this.data.analysisResult
    
    if (result) {
      wx.showModal({
        title: activity,
        content: `${result.explanation}\n\n建议：${result.suggestions.join('、')}\n\n注意事项：${result.precautions.join('、')}`,
        showCancel: false,
        confirmText: '知道了'
      })
    }
  },

  // 打开设置页面
  openSettings() {
    wx.navigateTo({
      url: '/pages/settings/settings'
    })
  },

  // 打开历史页面
  openHistory() {
    wx.navigateTo({
      url: '/pages/activity-history/activity-history'
    })
  },

  // 打开统计页面
  openStats() {
    wx.showToast({
      title: '统计功能开发中',
      icon: 'none'
    })
  },

  // 返回评估页面
  goToEstimate() {
    wx.switchTab({
      url: '/pages/life-estimate/life-estimate'
    })
  }
})