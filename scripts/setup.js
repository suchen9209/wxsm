#!/usr/bin/env node

/**
 * 微信小程序项目初始化脚本
 * 使用方法: node scripts/setup.js
 */

const fs = require('fs')
const path = require('path')

console.log('🚀 开始初始化微信小程序项目...')

// 检查必要文件是否存在
const requiredFiles = [
  'app.js',
  'app.json',
  'app.wxss',
  'project.config.json',
  'sitemap.json',
  'package.json'
]

console.log('📋 检查项目文件...')
requiredFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file} 存在`)
  } else {
    console.log(`❌ ${file} 缺失`)
  }
})

// 检查目录结构
const requiredDirs = [
  'pages',
  'utils',
  'docs'
]

console.log('\n📁 检查目录结构...')
requiredDirs.forEach(dir => {
  if (fs.existsSync(dir)) {
    console.log(`✅ ${dir}/ 目录存在`)
  } else {
    console.log(`❌ ${dir}/ 目录缺失`)
  }
})

// 检查页面文件
const pageFiles = [
  'pages/life-estimate/life-estimate.wxml',
  'pages/life-estimate/life-estimate.js',
  'pages/life-estimate/life-estimate.wxss',
  'pages/life-improve/life-improve.wxml',
  'pages/life-improve/life-improve.js',
  'pages/life-improve/life-improve.wxss',
  'pages/index/index.wxml',
  'pages/index/index.js',
  'pages/index/index.wxss',
  'pages/logs/logs.wxml',
  'pages/logs/logs.js',
  'pages/logs/logs.wxss'
]

console.log('\n📄 检查页面文件...')
pageFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file} 存在`)
  } else {
    console.log(`❌ ${file} 缺失`)
  }
})

// 检查工具文件
const utilFiles = [
  'utils/util.js',
  'utils/platform.js',
  'utils/life-calculator.js'
]

console.log('\n🔧 检查工具文件...')
utilFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file} 存在`)
  } else {
    console.log(`❌ ${file} 缺失`)
  }
})

console.log('\n🎉 项目初始化完成！')
console.log('\n📝 下一步操作：')
console.log('1. 打开微信开发者工具')
console.log('2. 导入项目目录')
console.log('3. 配置你的小程序 AppID')
console.log('4. 开始开发！')
console.log('\n📚 更多信息请查看 docs/开发指南.md')
