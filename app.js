// app.js
App({
  onLaunch() {
    // 初始化云开发
    if (!wx.cloud) {
      console.error('请使用 2.2.3 或以上的基础库以使用云能力')
    } else {
      wx.cloud.init({
        env: 'cloudbase-4gsy16o728ebf7c0', // 你的云环境ID
        traceUser: true,
      })
    }

    // 展示本地存储能力
    const logs = wx.getStorageSync('logs') || []
    logs.unshift(Date.now())
    wx.setStorageSync('logs', logs)

    // 登录
    wx.login({
      success: res => {
        // 发送 res.code 到后台换取 openId, sessionKey, unionId
        console.log('登录成功', res)
      }
    })

    // 检查是否有用户数据，如果有则自动跳转到寿命提升页面
    this.checkUserDataAndRedirect()
  },

  // 检查用户数据并重定向
  checkUserDataAndRedirect() {
    const userData = wx.getStorageSync('userBasicData')
    if (userData) {
      // 延迟跳转，确保页面加载完成
      setTimeout(() => {
        wx.switchTab({
          url: '/pages/life-improve/life-improve'
        })
      }, 1000)
    }
  },
  globalData: {
    userInfo: null
  }
})
