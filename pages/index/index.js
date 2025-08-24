// 健康管理助手首页
Page({
  data: {
    appName: '健康管理助手',
    version: '1.0.0',
    hasUserData: false,
    showingManualSetup: false,
    manualTime: {
      years: '',
      months: '',
      days: ''
    },
    previewText: '请输入时间',
    isValidTime: false
  },

  onLoad() {

    this.checkUserData()
  },

  onShow() {
    // 每次显示页面时检查数据状态
    this.checkUserData()
  },

  // 检查用户是否有数据
  checkUserData() {
    const userData = wx.getStorageSync('userBasicData')
    const hasData = !!(userData && (userData.age || userData.manualTime))
    

    
    this.setData({
      hasUserData: hasData,
      showingManualSetup: false
    })
  },

  // 显示手动设置界面
  showManualSetup() {
    this.setData({
      showingManualSetup: true,
      manualTime: { years: '', months: '', days: '' },
      previewText: '请输入时间',
      isValidTime: false
    })
  },

  // 返回选择界面
  backToOptions() {
    this.setData({
      showingManualSetup: false
    })
  },

  // 输入年份
  onYearsInput(e) {
    const years = e.detail.value
    this.setData({
      'manualTime.years': years
    })
    this.updatePreview()
  },

  // 输入月份
  onMonthsInput(e) {
    const months = e.detail.value
    this.setData({
      'manualTime.months': months
    })
    this.updatePreview()
  },

  // 输入天数
  onDaysInput(e) {
    const days = e.detail.value
    this.setData({
      'manualTime.days': days
    })
    this.updatePreview()
  },

  // 更新预览
  updatePreview() {
    const { years, months, days } = this.data.manualTime
    const y = parseInt(years) || 0
    const m = parseInt(months) || 0
    const d = parseInt(days) || 0
    
    // 验证输入
    const isValid = y > 0 || m > 0 || d > 0
    
    // 生成预览文本
    let previewText = ''
    if (isValid) {
      const parts = []
      if (y > 0) parts.push(`${y}年`)
      if (m > 0) parts.push(`${m}个月`)
      if (d > 0) parts.push(`${d}天`)
      previewText = parts.join(' ')
      
      // 计算总天数
      const totalDays = Math.floor(y * 365.25 + m * 30.44 + d)
      if (totalDays > 0) {
        previewText += ` (约${totalDays}天)`
      }
    } else {
      previewText = '请输入时间'
    }
    
    this.setData({
      previewText,
      isValidTime: isValid
    })
  },

  // 确认手动设置
  confirmManualSetup() {
    const { years, months, days } = this.data.manualTime
    const y = parseInt(years) || 0
    const m = parseInt(months) || 0
    const d = parseInt(days) || 0
    
    if (y <= 0 && m <= 0 && d <= 0) {
      wx.showToast({
        title: '请输入有效时间',
        icon: 'none'
      })
      return
    }
    
    // 计算总年数
    const totalYears = y + (m / 12) + (d / 365.25)
    
    // 保存手动设置的数据
    const userData = {
      setupType: 'manual', // 标记为手动设置
      manualTime: {
        years: y,
        months: m,
        days: d,
        totalYears: totalYears
      },
      setupDate: new Date().toISOString()
    }
    
    wx.setStorageSync('userBasicData', userData)
    
    wx.showToast({
      title: '设置成功！',
      icon: 'success',
      duration: 1500,
      success: () => {
        // 设置成功后自动跳转到健康提升页面
        setTimeout(() => {
          wx.switchTab({
            url: '/pages/life-improve/life-improve',
            fail: (err) => {
              console.error('跳转失败:', err)
              // 跳转失败则更新首页状态
              this.checkUserData()
            }
          })
        }, 500)
      }
    })
  },

  // 前往科学计算
  goToScientificCalculation() {
    wx.switchTab({
      url: '/pages/life-estimate/life-estimate'
    })
  },

  // 重置用户数据
  resetUserData() {
    wx.showModal({
      title: '确认重置',
      content: '这将清除所有数据，重新开始设置。确定继续吗？',
      success: (res) => {
        if (res.confirm) {
          // 清除所有相关数据
          wx.removeStorageSync('userBasicData')
          wx.removeStorageSync('activityHistory')
          wx.removeStorageSync('lifeEstimate')
          
          // 重新检查数据状态
          this.checkUserData()
          
          wx.showToast({
            title: '数据已重置',
            icon: 'success'
          })
        }
      }
    })
  },

  // 前往健康评估页面
  goToEstimate() {
    wx.switchTab({
      url: '/pages/life-estimate/life-estimate'
    })
  },

  // 前往健康提升页面
  goToImprove() {
    // 检查是否有有效的时间数据
    const userData = wx.getStorageSync('userBasicData')
    
    const hasValidData = userData && (
      (userData.setupType === 'manual' && userData.manualTime) ||
      (userData.age && userData.setupType !== 'manual')
    )
    
    if (!hasValidData) {
      wx.showModal({
        title: '需要设置剩余时间',
        content: '请先设置您的剩余生命时间，才能使用健康提升功能',
        showCancel: false,
        confirmText: '去设置',
        success: () => {
          // 如果当前就在首页，显示选择界面
          this.setData({
            showingManualSetup: false
          })
        }
      })
      return
    }
    
    wx.switchTab({
      url: '/pages/life-improve/life-improve'
    })
  },

  // 前往活动记录页面
  goToHistory() {
    wx.navigateTo({
      url: '/pages/activity-history/activity-history'
    })
  },

  // 前往设置页面
  goToSettings() {
    wx.navigateTo({
      url: '/pages/settings/settings'
    })
  }
})
