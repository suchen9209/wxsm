// 设置页面逻辑
const lifeCalculator = require('../../utils/life-calculator.js')

Page({
  data: {
    hasData: false, // 是否有已保存的数据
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
    workEnvironmentOptions: ['办公室', '户外', '工厂', '其他']
  },

  onLoad() {
    this.initProvinceOptions()
    this.loadUserData()
    this.ensureDataPersistence()
  },

  onShow() {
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
        hasData: true,
        formData: { ...this.data.formData, ...userData }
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

  // 保存设置
  saveSettings() {
    const formData = this.data.formData
    
    // 验证必填字段
    if (!formData.age || !formData.height || !formData.weight) {
      wx.showToast({
        title: '请填写完整信息',
        icon: 'none'
      })
      return
    }

    // 保存到本地存储和备份
    wx.setStorageSync('userBasicData', formData)
    wx.setStorageSync('userBasicDataBackup', formData)
    
    wx.showToast({
      title: '设置已保存',
      icon: 'success'
    })

    // 延迟返回上一页
    setTimeout(() => {
      wx.navigateBack()
    }, 1500)
  },

  // 更新设置
  updateSettings() {
    const formData = this.data.formData
    
    // 验证必填字段
    if (!formData.age || !formData.height || !formData.weight) {
      wx.showToast({
        title: '请填写完整信息',
        icon: 'none'
      })
      return
    }

    // 更新本地存储和备份
    wx.setStorageSync('userBasicData', formData)
    wx.setStorageSync('userBasicDataBackup', formData)
    
    wx.showToast({
      title: '设置已更新',
      icon: 'success'
    })

    // 延迟返回上一页
    setTimeout(() => {
      wx.navigateBack()
    }, 1500)
  },

  // 清除所有数据（新增）
  clearAllData() {
    wx.showModal({
      title: '⚠️ 清除所有数据',
      content: '这将清除所有保存的数据，包括：\n• 个人基本信息\n• 健康活动记录\n• 寿命评估数据\n\n确定继续吗？',
      confirmColor: '#ff4444',
      success: (res) => {
        if (res.confirm) {
          // 清除所有相关数据
          wx.removeStorageSync('userBasicData')
          wx.removeStorageSync('activityHistory')
          wx.removeStorageSync('lifeEstimate')
          wx.removeStorageSync('userSettings')
          wx.removeStorageSync('hasCompletedEstimate')
          wx.removeStorageSync('lastCalculationTime')
          
          // 重置表单
          this.setData({
            hasData: false,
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
              exerciseIndex: 2,
              sleepIndex: 2,
              industryIndex: 0,
              workTimeIndex: 1,
              overtimeIndex: 1,
              workPressureIndex: 1,
              workEnvironmentIndex: 0
            }
          })
          
          wx.showToast({
            title: '数据已清除',
            icon: 'success',
            duration: 2000,
            success: () => {
              // 延迟返回首页，让用户看到新用户体验
              setTimeout(() => {
                wx.switchTab({
                  url: '/pages/index/index'
                })
              }, 1500)
            }
          })
        }
      }
    })
  },

  // 清除数据（原有功能）
  clearSettings() {
    wx.showModal({
      title: '确认清除',
      content: '确定要清除所有设置数据吗？',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('userBasicData')
          
          // 重置表单
          this.setData({
            hasData: false,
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
            }
          })
          
          wx.showToast({
            title: '数据已清除',
            icon: 'success'
          })
        }
      }
    })
  }
})
