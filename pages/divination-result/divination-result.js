// 占卜结果页面逻辑
const { formatTime } = require('../../utils/util.js')

Page({
  data: {
    divinationResult: null
  },

  onLoad(options) {
    if (options.result) {
      try {
        const result = JSON.parse(decodeURIComponent(options.result))
        this.setData({
          divinationResult: result
        })
      } catch (e) {
        console.error('解析占卜结果失败:', e)
        wx.showToast({
          title: '数据解析失败',
          icon: 'none'
        })
        setTimeout(() => {
          wx.navigateBack()
        }, 1500)
      }
    } else {
      wx.showToast({
        title: '没有占卜结果',
        icon: 'none'
      })
      setTimeout(() => {
        wx.navigateBack()
      }, 1500)
    }
  },

  // 复制结果
  copyResult() {
    const result = this.data.divinationResult
    if (!result) {
      wx.showToast({
        title: '没有结果可复制',
        icon: 'none'
      })
      return
    }

    // 生成复制文本
    let copyText = '🔮 易经占卜结果\n'
    copyText += '='.repeat(30) + '\n\n'
    
    // 卦象信息
    copyText += `卦象：${result.hexagram.name}\n`
    copyText += `符号：${result.hexagram.symbol}\n`
    copyText += `含义：${result.hexagram.meaning}\n\n`
    
    // 时间建议
    copyText += `⏰ 时间建议\n`
    copyText += `${result.timeAdvice}\n`
    copyText += `${result.urgency}\n\n`
    
    // 健康建议
    copyText += `💪 健康建议\n`
    copyText += `${result.hexagram.healthAdvice}\n`
    copyText += `最佳时间：${result.hexagram.timing}\n\n`
    
    // 推荐活动
    copyText += `🎯 推荐活动\n`
    result.hexagram.activities.forEach(activity => {
      copyText += `• ${activity}\n`
    })
    copyText += '\n'
    
    // 注意事项
    copyText += `⚠️ 注意事项\n`
    result.hexagram.considerations.forEach(consideration => {
      copyText += `• ${consideration}\n`
    })
    copyText += '\n'
    
    // 幸运活动
    copyText += `🍀 今日幸运活动\n`
    result.luckyActivities.forEach(activity => {
      copyText += `• ${activity.name} (${activity.time}) - ${activity.benefit}\n`
    })
    copyText += '\n'
    
    // 一般建议
    copyText += `💡 一般建议\n`
    result.generalAdvice.forEach(advice => {
      copyText += `• ${advice}\n`
    })
    copyText += '\n'
    
    // 警告信息
    if (result.warnings && result.warnings.length > 0) {
      copyText += `🚨 警告提醒\n`
      result.warnings.forEach(warning => {
        copyText += `• ${warning}\n`
      })
      copyText += '\n'
    }
    
    copyText += `占卜时间：${result.currentTime}\n`
    copyText += `导出时间：${formatTime(new Date())}\n`

    // 复制到剪贴板
    wx.setClipboardData({
      data: copyText,
      success: () => {
        wx.showToast({
          title: '结果已复制到剪贴板',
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

  // 分享结果
  shareResult() {
    const result = this.data.divinationResult
    if (!result) {
      wx.showToast({
        title: '没有结果可分享',
        icon: 'none'
      })
      return
    }

    // 生成分享文本
    let shareText = `🔮 易经占卜结果：${result.hexagram.name}\n`
    shareText += `${result.hexagram.meaning}\n`
    shareText += `时间建议：${result.timeAdvice}\n`
    shareText += `健康建议：${result.hexagram.healthAdvice}\n`
    shareText += `占卜时间：${result.currentTime}`

    // 调用微信分享
    wx.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    })

    // 临时保存分享数据
    wx.setStorageSync('shareDivinationResult', {
      text: shareText,
      result: result
    })
  },

  // 返回
  goBack() {
    wx.navigateBack()
  },

  // 分享给朋友
  onShareAppMessage() {
    const shareData = wx.getStorageSync('shareDivinationResult')
    if (shareData) {
      return {
        title: '🔮 易经占卜结果',
        desc: shareData.text,
        path: '/pages/divination-result/divination-result',
        imageUrl: '/images/share-divination.png' // 如果有分享图片的话
      }
    }
    return {
      title: '🔮 易经占卜结果',
      desc: '查看详细的易经占卜结果',
      path: '/pages/divination-result/divination-result'
    }
  },

  // 分享到朋友圈
  onShareTimeline() {
    const shareData = wx.getStorageSync('shareDivinationResult')
    if (shareData) {
      return {
        title: `🔮 易经占卜：${shareData.result.hexagram.name}`,
        query: '',
        imageUrl: '/images/share-divination.png'
      }
    }
    return {
      title: '🔮 易经占卜结果',
      query: '',
      imageUrl: '/images/share-divination.png'
    }
  }
})
