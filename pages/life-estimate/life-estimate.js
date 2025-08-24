// 寿命预估页面逻辑
const lifeCalculator = require('../../utils/life-calculator.js')
const timeConverter = require('../../utils/time-converter.js')

Page({
  data: {
    formData: {
      age: '',
      genderIndex: 0,
      provinceIndex: 0,
      cityIndex: 0,
      height: '',
      weight: '',
      bloodPressureIndex: 0,
      diseaseIndex: 0,
      smokingIndex: 0,
      drinkingIndex: 0,
      exerciseIndex: 0,
      sleepIndex: 0,
      industryIndex: 0,
      workTimeIndex: 0,
      overtimeIndex: 0,
      workPressureIndex: 0,
      workEnvironmentIndex: 0
    },
    
    // 选项数据
    genderOptions: ['男', '女'],
    provinceOptions: [],
    cityOptions: [],
    bloodPressureOptions: ['正常', '偏高', '高血压', '低血压'],
    diseaseOptions: ['无慢性疾病', '糖尿病', '心脏病', '高血压', '其他'],
    smokingOptions: ['不吸烟', '偶尔吸烟', '经常吸烟', '已戒烟'],
    drinkingOptions: ['不饮酒', '偶尔饮酒', '经常饮酒', '已戒酒'],
    exerciseOptions: ['几乎不运动', '偶尔运动', '每周2-3次', '每周4-5次', '每天运动'],
    sleepOptions: ['睡眠质量差', '一般', '良好', '很好'],
    industryOptions: ['IT/互联网', '金融/银行', '教育/培训', '医疗/卫生', '制造业', '服务业', '政府/事业单位', '自由职业', '学生', '退休', '其他'],
    workTimeOptions: ['8小时以内', '8-10小时', '10-12小时', '12小时以上'],
    overtimeOptions: ['几乎不加班', '偶尔加班', '经常加班', '几乎天天加班'],
    workPressureOptions: ['压力很小', '压力一般', '压力较大', '压力很大'],
    workEnvironmentOptions: ['办公室', '户外', '工厂', '其他'],
    
    // 结果数据
    showResult: false,
    estimatedAge: 0,
    resultDescription: '',
    resultCity: '',
    resultProvince: '',
    healthTips: [],
    timeDisplay: {
      primary: '',
      secondary: '',
      detail: ''
    },
    animationStep: 0,
    hasUserData: false
  },

  onLoad() {
    // 页面加载时的初始化
    this.initProvinceOptions()
    this.loadUserData()
    
    // 监听页面显示，确保数据持久化
    this.ensureDataPersistence()
  },

  onShow() {
    // 页面显示时重新加载数据
    this.loadUserData()
  },

  // 初始化省份选项
  initProvinceOptions() {
    const provinces = lifeCalculator.getAllProvinces()
    this.setData({
      provinceOptions: provinces
    })
    this.updateCityOptions(0)
  },

  // 更新城市选项
  updateCityOptions(provinceIndex) {
    const province = this.data.provinceOptions[provinceIndex]
    const cities = lifeCalculator.getCitiesByProvince(province)
    this.setData({
      cityOptions: cities
    })
  },

  // 加载用户数据
  loadUserData() {
    const userData = wx.getStorageSync('userBasicData')
    if (userData) {
      this.setData({
        formData: { ...this.data.formData, ...userData },
        hasUserData: true
      })
      
      // 如果有数据，显示提示
      wx.showToast({
        title: '已加载您的设置数据',
        icon: 'success',
        duration: 2000
      })
    }
  },

  // 确保数据持久化
  ensureDataPersistence() {
    // 检查是否有备份数据
    const backupData = wx.getStorageSync('userBasicDataBackup')
    const currentData = wx.getStorageSync('userBasicData')
    
    if (backupData && !currentData) {
      // 恢复备份数据
      wx.setStorageSync('userBasicData', backupData)

    } else if (currentData) {
      // 创建备份
      wx.setStorageSync('userBasicDataBackup', currentData)

    }
  },

  // 打开设置页面
  openSettings() {
    wx.navigateTo({
      url: '/pages/settings/settings'
    })
  },

  // 打开寿命提升页面
  openLifeImprove() {
    // 准备传递的数据
    const lifeData = {
      timeDisplay: this.data.timeDisplay,
      estimatedAge: this.data.estimatedAge,
      resultDescription: this.data.resultDescription
    }
    
    // 先保存lifeData到storage，然后跳转
    wx.setStorageSync('tempLifeData', lifeData)
    
    wx.switchTab({
      url: '/pages/life-improve/life-improve',
      success: () => {
        wx.showToast({
          title: '评估完成！',
          icon: 'success',
          duration: 1500
        })
      }
    })
  },

  // 保存当前结果为基础数据
  saveCurrentResultAsBasicData() {
    const currentData = this.data.formData
    
    // 验证数据完整性
    if (!currentData.age || !currentData.height || !currentData.weight) {
      wx.showToast({
        title: '请先完成数据填写',
        icon: 'none'
      })
      return
    }

    // 保存到本地存储和备份
    wx.setStorageSync('userBasicData', currentData)
    wx.setStorageSync('userBasicDataBackup', currentData)
    
    // 更新页面状态
    this.setData({
      hasUserData: true
    })
    
    wx.showToast({
      title: '已保存为您的基础数据',
      icon: 'success',
      duration: 2000
    })

    // 显示成功提示
    setTimeout(() => {
      wx.showModal({
        title: '保存成功',
        content: '您的当前数据已保存为基础数据，下次进入将自动加载。',
        showCancel: false,
        confirmText: '知道了'
      })
    }, 1000)
  },

  // 输入事件处理
  onAgeInput(e) {
    this.setData({
      'formData.age': e.detail.value
    })
  },

  onHeightInput(e) {
    this.setData({
      'formData.height': e.detail.value
    })
  },

  onWeightInput(e) {
    this.setData({
      'formData.weight': e.detail.value
    })
  },

  // 选择器事件处理
  onGenderChange(e) {
    this.setData({
      'formData.genderIndex': e.detail.value
    })
  },

  onProvinceChange(e) {
    const provinceIndex = e.detail.value
    this.setData({
      'formData.provinceIndex': provinceIndex,
      'formData.cityIndex': 0
    })
    this.updateCityOptions(provinceIndex)
  },

  onCityChange(e) {
    this.setData({
      'formData.cityIndex': e.detail.value
    })
  },

  onBloodPressureChange(e) {
    this.setData({
      'formData.bloodPressureIndex': e.detail.value
    })
  },

  onDiseaseChange(e) {
    this.setData({
      'formData.diseaseIndex': e.detail.value
    })
  },

  onSmokingChange(e) {
    this.setData({
      'formData.smokingIndex': e.detail.value
    })
  },

  onDrinkingChange(e) {
    this.setData({
      'formData.drinkingIndex': e.detail.value
    })
  },

  onExerciseChange(e) {
    this.setData({
      'formData.exerciseIndex': e.detail.value
    })
  },

  onSleepChange(e) {
    this.setData({
      'formData.sleepIndex': e.detail.value
    })
  },

  onWorkPressureChange(e) {
    this.setData({
      'formData.workPressureIndex': e.detail.value
    })
  },

  onIndustryChange(e) {
    this.setData({
      'formData.industryIndex': e.detail.value
    })
  },

  onWorkTimeChange(e) {
    this.setData({
      'formData.workTimeIndex': e.detail.value
    })
  },

  onOvertimeChange(e) {
    this.setData({
      'formData.overtimeIndex': e.detail.value
    })
  },

  onWorkEnvironmentChange(e) {
    this.setData({
      'formData.workEnvironmentIndex': e.detail.value
    })
  },

  // 计算寿命
  calculateLifeExpectancy() {
    const formData = this.data.formData
    
    // 验证必填字段
    if (!formData.age || !formData.height || !formData.weight) {
      wx.showToast({
        title: '请填写完整信息',
        icon: 'none'
      })
      return
    }

    // 调用计算器
    const result = lifeCalculator.calculate(formData)
    
    // 获取炫酷的时间显示
    const timeDisplay = timeConverter.getCoolTimeDisplay(result.estimatedAge)
    
    this.setData({
      showResult: true,
      estimatedAge: result.estimatedAge,
      resultDescription: result.description,
      resultCity: result.cityName,
      resultProvince: result.province,
      healthTips: result.tips,
      timeDisplay: timeDisplay
    })

    // 开始动画效果
    this.startTimeAnimation(result.estimatedAge)

    // 保存结果到本地存储
    wx.setStorageSync('lifeEstimateResult', {
      formData: formData,
      result: result,
      timestamp: Date.now()
    })

    wx.showToast({
      title: '计算完成',
      icon: 'success'
    })
  },

  // 开始时间动画
  startTimeAnimation(years) {
    let step = 0
    const maxSteps = 5
    
    const animate = () => {
      if (step < maxSteps) {
        const animatedDisplay = timeConverter.getAnimatedTimeDisplay(years, step)
        this.setData({
          timeDisplay: animatedDisplay,
          animationStep: step
        })
        step++
        setTimeout(animate, 300) // 每300ms更新一次
      }
    }
    
    animate()
  }
})
