// 平台适配工具函数
const platformConfig = require('../platform.config.js')

// 获取当前平台
function getPlatform() {
  // #ifdef MP-WEIXIN
  return 'wechat'
  // #endif
  
  // #ifdef MP-ALIPAY
  return 'alipay'
  // #endif
  
  // #ifdef MP-BAIDU
  return 'baidu'
  // #endif
  
  // #ifdef MP-TOUTIAO
  return 'toutiao'
  // #endif
  
  // #ifdef MP-QQ
  return 'qq'
  // #endif
  
  return 'wechat' // 默认返回微信
}

// 获取平台配置
function getPlatformConfig() {
  const platform = getPlatform()
  return platformConfig[platform] || platformConfig.wechat
}

// 获取通用配置
function getCommonConfig() {
  return platformConfig.common
}

// 平台API适配
const platformAPI = {
  // 登录
  login(options = {}) {
    const platform = getPlatform()
    
    switch (platform) {
      case 'wechat':
        return wx.login(options)
      case 'alipay':
        return my.getAuthCode(options)
      case 'baidu':
        return swan.login(options)
      case 'toutiao':
        return tt.login(options)
      case 'qq':
        return qq.login(options)
      default:
        return wx.login(options)
    }
  },
  
  // 获取用户信息
  getUserInfo(options = {}) {
    const platform = getPlatform()
    
    switch (platform) {
      case 'wechat':
        return wx.getUserProfile(options)
      case 'alipay':
        return my.getOpenUserInfo(options)
      case 'baidu':
        return swan.getUserInfo(options)
      case 'toutiao':
        return tt.getUserInfo(options)
      case 'qq':
        return qq.getUserInfo(options)
      default:
        return wx.getUserProfile(options)
    }
  },
  
  // 网络请求
  request(options = {}) {
    const platform = getPlatform()
    
    switch (platform) {
      case 'wechat':
        return wx.request(options)
      case 'alipay':
        return my.request(options)
      case 'baidu':
        return swan.request(options)
      case 'toutiao':
        return tt.request(options)
      case 'qq':
        return qq.request(options)
      default:
        return wx.request(options)
    }
  },
  
  // 显示提示
  showToast(options = {}) {
    const platform = getPlatform()
    
    switch (platform) {
      case 'wechat':
        return wx.showToast(options)
      case 'alipay':
        return my.showToast(options)
      case 'baidu':
        return swan.showToast(options)
      case 'toutiao':
        return tt.showToast(options)
      case 'qq':
        return qq.showToast(options)
      default:
        return wx.showToast(options)
    }
  },
  
  // 显示加载
  showLoading(options = {}) {
    const platform = getPlatform()
    
    switch (platform) {
      case 'wechat':
        return wx.showLoading(options)
      case 'alipay':
        return my.showLoading(options)
      case 'baidu':
        return swan.showLoading(options)
      case 'toutiao':
        return tt.showLoading(options)
      case 'qq':
        return qq.showLoading(options)
      default:
        return wx.showLoading(options)
    }
  },
  
  // 隐藏加载
  hideLoading() {
    const platform = getPlatform()
    
    switch (platform) {
      case 'wechat':
        return wx.hideLoading()
      case 'alipay':
        return my.hideLoading()
      case 'baidu':
        return swan.hideLoading()
      case 'toutiao':
        return tt.hideLoading()
      case 'qq':
        return qq.hideLoading()
      default:
        return wx.hideLoading()
    }
  }
}

module.exports = {
  getPlatform,
  getPlatformConfig,
  getCommonConfig,
  platformAPI
}
