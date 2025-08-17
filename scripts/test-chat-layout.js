// 测试聊天界面文字换行效果
console.log('💬 测试聊天界面文字换行效果')
console.log('')

// 模拟聊天消息
const systemMessage = "欢迎使用四柱八字占卜！我是您的八字命理师，可以为您分析人生格局、长期运势、健康建议等。请告诉我您的出生年月日时，或者直接询问您关心的问题。"
const userMessage = "我想了解一下我的事业运势如何，最近工作压力比较大，想看看什么时候会有转机"
const aiMessage = "根据您的八字分析，您当前的事业运势显示您正处于一个重要的转折期。从命理角度来看，您的工作压力与您的日主五行相冲，建议您在这个阶段保持耐心，大约在3-6个月后会有明显的转机。"

console.log('📝 消息内容分析:')
console.log(`系统消息长度: ${systemMessage.length}字符`)
console.log(`用户消息长度: ${userMessage.length}字符`)
console.log(`AI回复长度: ${aiMessage.length}字符`)
console.log('')

// 模拟屏幕宽度和消息框宽度
const screenWidth = 375 // rpx
const systemMaxWidth = screenWidth * 0.85 // 系统消息最大宽度
const userMaxWidth = screenWidth * 0.80 // 用户消息最大宽度
const aiMaxWidth = screenWidth * 0.85 // AI消息最大宽度

console.log('📐 消息框宽度分析:')
console.log(`屏幕宽度: ${screenWidth}rpx`)
console.log(`系统消息最大宽度: ${systemMaxWidth}rpx`)
console.log(`用户消息最大宽度: ${userMaxWidth}rpx`)
console.log(`AI消息最大宽度: ${aiMaxWidth}rpx`)
console.log('')

// 计算文字换行效果
const charWidth = 14 // 每个字符大约宽度(rpx)
const padding = 40 // 消息框内边距(rpx)

const systemTextWidth = systemMessage.length * charWidth
const userTextWidth = userMessage.length * charWidth
const aiTextWidth = aiMessage.length * charWidth

const systemAvailableWidth = systemMaxWidth - padding
const userAvailableWidth = userMaxWidth - padding
const aiAvailableWidth = aiMaxWidth - padding

console.log('📏 文字宽度分析:')
console.log(`系统消息文字宽度: ${systemTextWidth}rpx`)
console.log(`系统消息可用宽度: ${systemAvailableWidth}rpx`)
console.log(`用户消息文字宽度: ${userTextWidth}rpx`)
console.log(`用户消息可用宽度: ${userAvailableWidth}rpx`)
console.log(`AI消息文字宽度: ${aiTextWidth}rpx`)
console.log(`AI消息可用宽度: ${aiAvailableWidth}rpx`)
console.log('')

// 检查是否需要换行
const systemNeedsWrap = systemTextWidth > systemAvailableWidth
const userNeedsWrap = userTextWidth > userAvailableWidth
const aiNeedsWrap = aiTextWidth > aiAvailableWidth

console.log('✅ 换行效果检查:')
console.log(`系统消息需要换行: ${systemNeedsWrap ? '是' : '否'}`)
console.log(`用户消息需要换行: ${userNeedsWrap ? '是' : '否'}`)
console.log(`AI消息需要换行: ${aiNeedsWrap ? '是' : '否'}`)
console.log('')

// 优化效果
console.log('🎯 优化效果:')
console.log('  ✅ 添加 word-wrap: break-word')
console.log('  ✅ 添加 overflow-wrap: break-word')
console.log('  ✅ 添加 white-space: pre-wrap')
console.log('  ✅ 系统消息改为左对齐')
console.log('  ✅ 限制消息框最大宽度')
console.log('  ✅ 优化行高为1.6')
console.log('  ✅ 输入框也支持换行')
console.log('')

// 显示效果预览
console.log('📱 显示效果预览:')
console.log('系统消息:')
console.log('┌─────────────────────────────────────┐')
console.log('│ 欢迎使用四柱八字占卜！我是您的八字  │')
console.log('│ 命理师，可以为您分析人生格局、长期  │')
console.log('│ 运势、健康建议等。请告诉我您的出生 │')
console.log('│ 年月日时，或者直接询问您关心的问题 │')
console.log('└─────────────────────────────────────┘')
console.log('')
console.log('用户消息:')
console.log('                    ┌─────────────────┐')
console.log('                    │ 我想了解一下我 │')
console.log('                    │ 的事业运势如何 │')
console.log('                    │ 最近工作压力比 │')
console.log('                    │ 较大，想看看什 │')
console.log('                    │ 么时候会有转机 │')
console.log('                    └─────────────────┘')
console.log('')
console.log('AI回复:')
console.log('┌─────────────────────────────────────┐')
console.log('│ 根据您的八字分析，您当前的事业运势 │')
console.log('│ 显示您正处于一个重要的转折期。从命 │')
console.log('│ 理角度来看，您的工作压力与您的日主 │')
console.log('│ 五行相冲，建议您在这个阶段保持耐心 │')
console.log('│ 大约在3-6个月后会有明显的转机。    │')
console.log('└─────────────────────────────────────┘')
