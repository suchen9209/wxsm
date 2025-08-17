// 活动历史页面逻辑
const { formatTime } = require('../../utils/util.js')

Page({
  data: {
    activityHistory: [],
    totalBenefit: 0,
    totalBenefitDisplay: ''
  },

  onLoad() {
    this.loadActivityHistory()
  },

  onShow() {
    this.loadActivityHistory()
  },

  // 加载活动历史
  loadActivityHistory() {
    const activityHistory = wx.getStorageSync('activityHistory') || []
    const totalBenefit = activityHistory.reduce((sum, activity) => sum + activity.benefitValue, 0)
    
    // 格式化总收益显示
    const totalBenefitDisplay = this.formatBenefitDisplay(totalBenefit)
    
    this.setData({
      activityHistory: activityHistory,
      totalBenefit: totalBenefit,
      totalBenefitDisplay: totalBenefitDisplay
    })
  },

  // 格式化收益显示
  formatBenefitDisplay(benefitValue) {
    const totalMinutes = benefitValue * 24 * 60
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

  // 导出历史记录
  exportHistory() {
    const history = this.data.activityHistory
    if (history.length === 0) {
      wx.showToast({
        title: '没有记录可导出',
        icon: 'none'
      })
      return
    }

    // 生成导出文本
    let exportText = '健康活动记录\n'
    exportText += '='.repeat(20) + '\n\n'
    exportText += `总活动次数: ${history.length}次\n`
    exportText += `累计寿命提升: ${this.data.totalBenefitDisplay}\n\n`
    exportText += '详细记录:\n'
    exportText += '-'.repeat(20) + '\n'

    history.forEach((item, index) => {
      exportText += `${index + 1}. ${item.activity}\n`
      exportText += `   时间: ${item.time}\n`
      exportText += `   收益: +${item.benefit}\n\n`
    })

    exportText += `导出时间: ${formatTime(new Date())}\n`

    // 复制到剪贴板
    wx.setClipboardData({
      data: exportText,
      success: () => {
        wx.showToast({
          title: '记录已复制到剪贴板',
          icon: 'success'
        })
      },
      fail: () => {
        wx.showToast({
          title: '复制失败',
          icon: 'none'
        })
      }
    })
  },

  // 重置历史记录
  resetHistory() {
    wx.showModal({
      title: '确认清空',
      content: '确定要清空所有活动记录吗？此操作不可恢复。',
      confirmText: '确定',
      cancelText: '取消',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('activityHistory')
          this.loadActivityHistory()
          
          wx.showToast({
            title: '记录已清空',
            icon: 'success'
          })
        }
      }
    })
  }
})
