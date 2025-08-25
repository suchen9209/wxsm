// 健康管理助手
App({
  onLaunch() {
    console.log('小程序启动')
    
    // 初始化云开发（如果需要）
    if (wx.cloud) {
      wx.cloud.init({
        env: 'cloudbase-4gsy16o728ebf7c0',
        traceUser: true,
      })
    }

    // 基础日志记录
    const logs = wx.getStorageSync('logs') || []
    logs.unshift(Date.now())
    wx.setStorageSync('logs', logs)

    // 登录
    wx.login({
      success: res => {
        console.log('登录成功', res)
      }
    })
  },

  globalData: {
    userInfo: null
  }
})