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
    console.log('首页加载成功')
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
      hasUserData: hasData
    })
    
    console.log('用户数据状态:', hasData ? '已设置' : '未设置')
  },

  // 显示手动设置界面
  showManualSetup() {
    this.setData({
      showingManualSetup: true,
      manualTime: {
        years: '',
        months: '',
        days: ''
      },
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

  // 年份输入
  onYearsInput(e) {
    const years = e.detail.value
    this.setData({
      'manualTime.years': years
    })
    this.updatePreview()
  },

  // 月份输入
  onMonthsInput(e) {
    const months = e.detail.value
    this.setData({
      'manualTime.months': months
    })
    this.updatePreview()
  },

  // 天数输入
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
    
    if (!years && !months && !days) {
      this.setData({
        previewText: '请输入时间',
        isValidTime: false
      })
      return
    }

    const y = parseInt(years) || 0
    const m = parseInt(months) || 0  
    const d = parseInt(days) || 0

    if (y < 0 || m < 0 || m > 11 || d < 0 || d > 365) {
      this.setData({
        previewText: '输入数据有误',
        isValidTime: false
      })
      return
    }

    if (y === 0 && m === 0 && d === 0) {
      this.setData({
        previewText: '请输入有效时间',
        isValidTime: false
      })
      return
    }

    let previewText = ''
    if (y > 0) previewText += `${y}年`
    if (m > 0) previewText += `${m}个月`
    if (d > 0) previewText += `${d}天`

    this.setData({
      previewText: previewText,
      isValidTime: true
    })
  },

  // 确认手动设置
  confirmManualSetup() {
    const { years, months, days } = this.data.manualTime
    
    const y = parseInt(years) || 0
    const m = parseInt(months) || 0
    const d = parseInt(days) || 0

    // 计算总天数
    const totalDays = y * 365 + m * 30 + d

    const manualData = {
      manualTime: {
        years: y,
        months: m,
        days: d,
        totalDays: totalDays
      },
      setupTime: new Date().toISOString(),
      setupMethod: 'manual'
    }

    wx.setStorageSync('userBasicData', manualData)

    wx.showToast({
      title: '设置成功！',
      icon: 'success'
    })

    setTimeout(() => {
      this.setData({
        hasUserData: true,
        showingManualSetup: false
      })
    }, 1500)
  },

  // 跳转到科学计算
  goToScientificCalculation() {
    wx.navigateTo({
      url: '/pages/life-estimate/life-estimate'
    })
  },

  // 跳转到健康提升
  goToImprove() {
    wx.switchTab({
      url: '/pages/life-improve/life-improve'
    })
  },

  // 跳转到健康评估
  goToEstimate() {
    wx.switchTab({
      url: '/pages/life-estimate/life-estimate'
    })
  },

  // 跳转到历史记录
  goToHistory() {
    wx.navigateTo({
      url: '/pages/activity-history/activity-history'
    })
  },

  // 跳转到设置
  goToSettings() {
    wx.navigateTo({
      url: '/pages/settings/settings'
    })
  },

  // 重置用户数据
  resetUserData() {
    wx.showModal({
      title: '确认重置',
      content: '确定要重新设置剩余时间吗？这将清除当前所有数据。',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('userBasicData')
          wx.removeStorageSync('userDetailData')
          wx.removeStorageSync('estimateResult')
          
          this.setData({
            hasUserData: false,
            showingManualSetup: false
          })

          wx.showToast({
            title: '重置成功',
            icon: 'success'
          })
        }
      }
    })
  }
})