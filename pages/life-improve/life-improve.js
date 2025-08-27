// 健康提升页面 - 简化版
Page({
  data: {
    hasUserData: false,
    countdown: {
      years: 0,
      months: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0
    },
    healthActivities: [
      { id: 1, icon: '🏃', name: '有氧运动', description: '跑步、游泳、骑行等', benefit: '增强心肺功能' },
      { id: 2, icon: '🧘', name: '冥想放松', description: '缓解压力，改善心理健康', benefit: '降低压力激素' },
      { id: 3, icon: '🥗', name: '健康饮食', description: '均衡营养，多吃蔬菜水果', benefit: '提供身体营养' },
      { id: 4, icon: '💤', name: '优质睡眠', description: '保证充足的高质量睡眠', benefit: '修复身体机能' },
      { id: 5, icon: '🚭', name: '戒烟戒酒', description: '远离烟酒等有害物质', benefit: '减少健康风险' },
      { id: 6, icon: '🧠', name: '学习成长', description: '保持大脑活跃，持续学习', benefit: '延缓认知衰退' }
    ]
  },

  onLoad() {
    // 强制设置用户数据为true，显示内容
    this.setData({
      hasUserData: true
    })
    
    // 初始化目标时间
    this.targetTime = null
    
    this.checkUserData()
    this.startCountdown()
  },

  onShow() {
    this.checkUserData()
  },

  onHide() {
    if (this.countdownTimer) {
      clearInterval(this.countdownTimer)
    }
  },

  onUnload() {
    if (this.countdownTimer) {
      clearInterval(this.countdownTimer)
    }
  },

  // 检查用户数据
  checkUserData() {
    const userData = wx.getStorageSync('userBasicData')
    const hasData = !!(userData && (userData.age || userData.manualTime))
    
    this.setData({
      hasUserData: hasData
    })
  },

  // 开始倒计时
  startCountdown() {
    this.updateCountdown()
    
    // 每秒更新一次
    this.countdownTimer = setInterval(() => {
      this.updateCountdown()
    }, 1000)
  },

  // 更新倒计时显示 - 真正会动的版本
  updateCountdown() {
    // 获取当前时间
    const now = new Date()
    
    // 创建一个5分钟后的目标时间来测试（真的会动）
    if (!this.targetTime) {
      this.targetTime = new Date(now.getTime() + 5 * 60 * 1000) // 5分钟后
    }
    
    const diff = this.targetTime.getTime() - now.getTime()

    if (diff <= 0) {
      // 倒计时结束，重新设置一个新的目标时间
      this.targetTime = new Date(now.getTime() + 5 * 60 * 1000)
      this.updateCountdown()
      return
    }

    // 简单的倒计时计算（分钟和秒）
    const totalSeconds = Math.floor(diff / 1000)
    const minutes = Math.floor(totalSeconds / 60)
    const seconds = totalSeconds % 60
    
    // 为了显示效果，我们假设有更大的时间单位
    const years = 50 + Math.floor(minutes / 10000) // 模拟年份慢慢减少
    const months = Math.floor(minutes / 100) % 12  // 模拟月份
    const days = Math.floor(minutes / 10) % 30     // 模拟天数
    const hours = Math.floor(minutes / 2) % 24     // 模拟小时



    this.setData({
      countdown: {
        years,
        months,
        days,
        hours,
        minutes,
        seconds
      }
    })
  },

  // 记录健康活动
  recordActivity(e) {
    const index = e.currentTarget.dataset.index
    const activity = this.data.healthActivities[index]

    wx.showModal({
      title: '记录活动',
      content: `确定要记录「${activity.name}」活动吗？`,
      success: (res) => {
        if (res.confirm) {
          // 保存活动记录
          const activities = wx.getStorageSync('activityHistory') || []
          activities.unshift({
            id: Date.now(),
            activityId: activity.id,
            name: activity.name,
            icon: activity.icon,
            time: new Date().toISOString(),
            timestamp: Date.now()
          })

          // 只保留最近100条记录
          if (activities.length > 100) {
            activities.splice(100)
          }

          wx.setStorageSync('activityHistory', activities)

          wx.showToast({
            title: '记录成功！',
            icon: 'success'
          })
        }
      }
    })
  },

  // 查看活动历史
  viewHistory() {
    wx.navigateTo({
      url: '/pages/activity-history/activity-history'
    })
  },

  // 打开设置
  openSettings() {
    wx.navigateTo({
      url: '/pages/settings/settings'
    })
  },

  // 跳转到健康评估
  goToEstimate() {
    wx.switchTab({
      url: '/pages/life-estimate/life-estimate'
    })
  },

  // 跳转到首页
  goToIndex() {
    wx.switchTab({
      url: '/pages/index/index'
    })
  }
})