// 多平台兼容配置
module.exports = {
  // 微信小程序配置
  wechat: {
    appid: '你的微信小程序AppID',
    env: 'production', // development, production
    version: '1.0.0'
  },
  
  // 支付宝小程序配置
  alipay: {
    appid: '你的支付宝小程序AppID',
    env: 'production',
    version: '1.0.0'
  },
  
  // 百度小程序配置
  baidu: {
    appid: '你的百度小程序AppID',
    env: 'production',
    version: '1.0.0'
  },
  
  // 字节跳动小程序配置
  toutiao: {
    appid: '你的字节跳动小程序AppID',
    env: 'production',
    version: '1.0.0'
  },
  
  // QQ小程序配置
  qq: {
    appid: '你的QQ小程序AppID',
    env: 'production',
    version: '1.0.0'
  },
  
  // 通用配置
  common: {
    // API基础URL
    apiBaseUrl: {
      development: 'https://dev-api.example.com',
      production: 'https://api.example.com'
    },
    
    // 上传文件配置
    upload: {
      maxSize: 10 * 1024 * 1024, // 10MB
      allowedTypes: ['image/jpeg', 'image/png', 'image/gif']
    },
    
    // 缓存配置
    cache: {
      expireTime: 7 * 24 * 60 * 60 * 1000 // 7天
    }
  }
}
