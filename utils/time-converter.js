// 时间转换工具
// 将年转换为年、月、日、小时、分钟

// 转换年为详细时间
function convertYearsToDetailedTime(years) {
  const totalDays = Math.floor(years * 365.25) // 考虑闰年
  const totalHours = totalDays * 24
  const totalMinutes = totalHours * 60
  
  const yearsPart = Math.floor(years)
  const remainingDays = totalDays - (yearsPart * 365.25)
  const monthsPart = Math.floor(remainingDays / 30.44) // 平均每月30.44天
  const daysPart = Math.floor(remainingDays % 30.44)
  const hoursPart = Math.floor((remainingDays % 1) * 24)
  const minutesPart = Math.floor(((remainingDays % 1) * 24 % 1) * 60)
  
  return {
    years: yearsPart,
    months: monthsPart,
    days: daysPart,
    hours: hoursPart,
    minutes: minutesPart,
    totalDays: totalDays,
    totalHours: totalHours,
    totalMinutes: totalMinutes
  }
}

// 格式化时间显示
function formatTimeDisplay(timeObj) {
  const parts = []
  
  if (timeObj.years > 0) {
    parts.push(`${timeObj.years}年`)
  }
  if (timeObj.months > 0) {
    parts.push(`${timeObj.months}个月`)
  }
  if (timeObj.days > 0) {
    parts.push(`${timeObj.days}天`)
  }
  if (timeObj.hours > 0) {
    parts.push(`${timeObj.hours}小时`)
  }
  if (timeObj.minutes > 0) {
    parts.push(`${timeObj.minutes}分钟`)
  }
  
  return parts.join(' ')
}

// 获取炫酷的时间显示
function getCoolTimeDisplay(years) {
  const timeObj = convertYearsToDetailedTime(years)
  
  // 如果只有年，显示简单格式
  if (timeObj.years > 0 && timeObj.months === 0 && timeObj.days === 0) {
    return {
      primary: `${timeObj.years}年`,
      secondary: `${timeObj.totalDays}天`,
      detail: `${timeObj.totalHours}小时 ${timeObj.totalMinutes}分钟`
    }
  }
  
  // 如果有月，显示年+月
  if (timeObj.years > 0 && timeObj.months > 0) {
    return {
      primary: `${timeObj.years}年${timeObj.months}个月`,
      secondary: `${timeObj.days}天`,
      detail: `${timeObj.hours}小时 ${timeObj.minutes}分钟`
    }
  }
  
  // 如果只有月，显示月+天
  if (timeObj.years === 0 && timeObj.months > 0) {
    return {
      primary: `${timeObj.months}个月`,
      secondary: `${timeObj.days}天`,
      detail: `${timeObj.hours}小时 ${timeObj.minutes}分钟`
    }
  }
  
  // 如果只有天，显示天+小时
  if (timeObj.years === 0 && timeObj.months === 0 && timeObj.days > 0) {
    return {
      primary: `${timeObj.days}天`,
      secondary: `${timeObj.hours}小时`,
      detail: `${timeObj.minutes}分钟`
    }
  }
  
  // 如果只有小时，显示小时+分钟
  if (timeObj.years === 0 && timeObj.months === 0 && timeObj.days === 0 && timeObj.hours > 0) {
    return {
      primary: `${timeObj.hours}小时`,
      secondary: `${timeObj.minutes}分钟`,
      detail: ''
    }
  }
  
  // 如果只有分钟
  if (timeObj.years === 0 && timeObj.months === 0 && timeObj.days === 0 && timeObj.hours === 0) {
    return {
      primary: `${timeObj.minutes}分钟`,
      secondary: '',
      detail: ''
    }
  }
  
  return {
    primary: formatTimeDisplay(timeObj),
    secondary: '',
    detail: ''
  }
}

// 获取动画效果的时间显示
function getAnimatedTimeDisplay(years, animationStep = 0) {
  const timeObj = convertYearsToDetailedTime(years)
  const totalSteps = 5 // 动画总步数
  
  if (animationStep === 0) {
    return {
      primary: `${timeObj.years}年`,
      secondary: '',
      detail: '',
      animation: 'counting'
    }
  } else if (animationStep === 1) {
    return {
      primary: `${timeObj.years}年`,
      secondary: `${timeObj.months}个月`,
      detail: '',
      animation: 'counting'
    }
  } else if (animationStep === 2) {
    return {
      primary: `${timeObj.years}年${timeObj.months}个月`,
      secondary: `${timeObj.days}天`,
      detail: '',
      animation: 'counting'
    }
  } else if (animationStep === 3) {
    return {
      primary: `${timeObj.years}年${timeObj.months}个月${timeObj.days}天`,
      secondary: `${timeObj.hours}小时`,
      detail: '',
      animation: 'counting'
    }
  } else {
    return {
      primary: `${timeObj.years}年${timeObj.months}个月${timeObj.days}天`,
      secondary: `${timeObj.hours}小时${timeObj.minutes}分钟`,
      detail: '',
      animation: 'complete'
    }
  }
}

// 获取增加效果的时间显示
function getIncreaseTimeDisplay(baseYears, increaseYears) {
  const baseTime = convertYearsToDetailedTime(baseYears)
  const newTime = convertYearsToDetailedTime(baseYears + increaseYears)
  
  return {
    original: {
      years: baseTime.years,
      months: baseTime.months,
      days: baseTime.days,
      hours: baseTime.hours,
      minutes: baseTime.minutes
    },
    new: {
      years: newTime.years,
      months: newTime.months,
      days: newTime.days,
      hours: newTime.hours,
      minutes: newTime.minutes
    },
    increase: {
      years: newTime.years - baseTime.years,
      months: newTime.months - baseTime.months,
      days: newTime.days - baseTime.days,
      hours: newTime.hours - baseTime.hours,
      minutes: newTime.minutes - baseTime.minutes
    }
  }
}

module.exports = {
  convertYearsToDetailedTime,
  formatTimeDisplay,
  getCoolTimeDisplay,
  getAnimatedTimeDisplay,
  getIncreaseTimeDisplay
}
