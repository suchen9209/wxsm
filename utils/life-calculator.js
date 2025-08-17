// 寿命计算器工具函数
// 基于科学研究和统计数据

// 中国各省市平均寿命数据（2020年数据）
const PROVINCE_LIFE_EXPECTANCY = {
  // 直辖市
  '北京市': { male: 79.35, female: 83.31, avg: 81.35 },
  '天津市': { male: 78.89, female: 82.31, avg: 80.65 },
  '上海市': { male: 80.26, female: 84.90, avg: 82.75 },
  '重庆市': { male: 75.96, female: 79.82, avg: 77.85 },
  
  // 华北地区
  '河北省': { male: 74.97, female: 78.47, avg: 76.72 },
  '山西省': { male: 74.92, female: 78.85, avg: 76.89 },
  '内蒙古自治区': { male: 74.44, female: 78.78, avg: 76.67 },
  
  // 东北地区
  '辽宁省': { male: 75.72, female: 79.90, avg: 77.93 },
  '吉林省': { male: 75.84, female: 80.07, avg: 78.10 },
  '黑龙江省': { male: 75.98, female: 80.56, avg: 78.35 },
  
  // 华东地区
  '江苏省': { male: 77.51, female: 81.83, avg: 79.66 },
  '浙江省': { male: 78.77, female: 83.20, avg: 80.96 },
  '安徽省': { male: 75.08, female: 78.94, avg: 77.01 },
  '福建省': { male: 76.49, female: 80.47, avg: 78.49 },
  '江西省': { male: 74.87, female: 78.69, avg: 76.78 },
  '山东省': { male: 76.46, female: 80.98, avg: 78.67 },
  
  // 华中地区
  '河南省': { male: 74.57, female: 78.59, avg: 76.58 },
  '湖北省': { male: 75.68, female: 79.85, avg: 77.77 },
  '湖南省': { male: 74.70, female: 78.28, avg: 76.50 },
  
  // 华南地区
  '广东省': { male: 76.49, female: 80.47, avg: 78.49 },
  '广西壮族自治区': { male: 74.91, female: 79.05, avg: 76.98 },
  '海南省': { male: 76.30, female: 80.05, avg: 78.18 },
  
  // 西南地区
  '四川省': { male: 74.75, female: 78.71, avg: 76.73 },
  '贵州省': { male: 72.54, female: 76.74, avg: 74.67 },
  '云南省': { male: 72.43, female: 76.69, avg: 74.56 },
  '西藏自治区': { male: 68.17, female: 71.15, avg: 69.56 },
  
  // 西北地区
  '陕西省': { male: 74.68, female: 78.79, avg: 76.74 },
  '甘肃省': { male: 72.23, female: 76.47, avg: 74.35 },
  '青海省': { male: 69.96, female: 73.30, avg: 71.66 },
  '宁夏回族自治区': { male: 73.38, female: 77.10, avg: 75.18 },
  '新疆维吾尔自治区': { male: 72.35, female: 76.42, avg: 74.42 }
}

// 城市级别调整因子（相对于省份平均值的调整）
const CITY_ADJUSTMENT_FACTORS = {
  // 一线城市（北上广深）
  '北京市': 1.02,
  '上海市': 1.02,
  '广州市': 1.01,
  '深圳市': 1.01,
  
  // 新一线城市
  '成都市': 1.01,
  '杭州市': 1.01,
  '重庆市': 1.00,
  '武汉市': 1.00,
  '西安市': 1.00,
  '苏州市': 1.00,
  '天津市': 1.00,
  '南京市': 1.00,
  '长沙市': 1.00,
  '郑州市': 1.00,
  '青岛市': 1.00,
  '沈阳市': 1.00,
  '宁波市': 1.00,
  '东莞市': 1.00,
  '无锡市': 1.00,
  
  // 二线城市
  '佛山市': 0.99,
  '合肥市': 0.99,
  '大连市': 0.99,
  '福州市': 0.99,
  '厦门市': 0.99,
  '哈尔滨市': 0.99,
  '济南市': 0.99,
  '温州市': 0.99,
  '南宁市': 0.99,
  '长春市': 0.99,
  '泉州市': 0.99,
  '石家庄市': 0.99,
  '贵阳市': 0.98,
  '南昌市': 0.98,
  '金华市': 0.98,
  '常州市': 0.98,
  '珠海市': 0.98,
  '惠州市': 0.98,
  '嘉兴市': 0.98,
  '徐州市': 0.98,
  '南通市': 0.98,
  
  // 三线城市
  '中山市': 0.98,
  '台州市': 0.98,
  '烟台市': 0.98,
  '廊坊市': 0.98,
  '汕头市': 0.98,
  '潮州市': 0.98,
  '江门市': 0.98,
  '湛江市': 0.98,
  '扬州市': 0.98,
  '威海市': 0.98,
  '镇江市': 0.98,
  '桂林市': 0.98,
  '三亚市': 0.98,
  '湖州市': 0.98,
  '盐城市': 0.98,
  '济宁市': 0.98,
  '泰安市': 0.98,
  '漳州市': 0.98,
  '清远市': 0.98,
  '肇庆市': 0.98,
  
  // 其他城市默认值
  'default': 0.97
}

// 城市省份映射表
const cityProvinceMap = {
  // 直辖市
  '北京市': '北京市',
  '天津市': '天津市',
  '上海市': '上海市',
  '重庆市': '重庆市',
  
  // 河北省
  '石家庄市': '河北省', '唐山市': '河北省', '秦皇岛市': '河北省', '邯郸市': '河北省',
  '邢台市': '河北省', '保定市': '河北省', '张家口市': '河北省', '承德市': '河北省',
  '沧州市': '河北省', '廊坊市': '河北省', '衡水市': '河北省',
  
  // 山西省
  '太原市': '山西省', '大同市': '山西省', '阳泉市': '山西省', '长治市': '山西省',
  '晋城市': '山西省', '朔州市': '山西省', '晋中市': '山西省', '运城市': '山西省',
  '忻州市': '山西省', '临汾市': '山西省', '吕梁市': '山西省',
  
  // 内蒙古自治区
  '呼和浩特市': '内蒙古自治区', '包头市': '内蒙古自治区', '乌海市': '内蒙古自治区',
  '赤峰市': '内蒙古自治区', '通辽市': '内蒙古自治区', '鄂尔多斯市': '内蒙古自治区',
  '呼伦贝尔市': '内蒙古自治区', '巴彦淖尔市': '内蒙古自治区', '乌兰察布市': '内蒙古自治区',
  
  // 辽宁省
  '沈阳市': '辽宁省', '大连市': '辽宁省', '鞍山市': '辽宁省', '抚顺市': '辽宁省',
  '本溪市': '辽宁省', '丹东市': '辽宁省', '锦州市': '辽宁省', '营口市': '辽宁省',
  '阜新市': '辽宁省', '辽阳市': '辽宁省', '盘锦市': '辽宁省', '铁岭市': '辽宁省',
  '朝阳市': '辽宁省', '葫芦岛市': '辽宁省',
  
  // 吉林省
  '长春市': '吉林省', '吉林市': '吉林省', '四平市': '吉林省', '辽源市': '吉林省',
  '通化市': '吉林省', '白山市': '吉林省', '松原市': '吉林省', '白城市': '吉林省',
  
  // 黑龙江省
  '哈尔滨市': '黑龙江省', '齐齐哈尔市': '黑龙江省', '鸡西市': '黑龙江省',
  '鹤岗市': '黑龙江省', '双鸭山市': '黑龙江省', '大庆市': '黑龙江省',
  '伊春市': '黑龙江省', '佳木斯市': '黑龙江省', '七台河市': '黑龙江省',
  '牡丹江市': '黑龙江省', '黑河市': '黑龙江省', '绥化市': '黑龙江省',
  
  // 江苏省
  '南京市': '江苏省', '无锡市': '江苏省', '徐州市': '江苏省', '常州市': '江苏省',
  '苏州市': '江苏省', '南通市': '江苏省', '连云港市': '江苏省', '淮安市': '江苏省',
  '盐城市': '江苏省', '扬州市': '江苏省', '镇江市': '江苏省', '泰州市': '江苏省',
  '宿迁市': '江苏省',
  
  // 浙江省
  '杭州市': '浙江省', '宁波市': '浙江省', '温州市': '浙江省', '嘉兴市': '浙江省',
  '湖州市': '浙江省', '绍兴市': '浙江省', '金华市': '浙江省', '衢州市': '浙江省',
  '舟山市': '浙江省', '台州市': '浙江省', '丽水市': '浙江省',
  
  // 安徽省
  '合肥市': '安徽省', '芜湖市': '安徽省', '蚌埠市': '安徽省', '淮南市': '安徽省',
  '马鞍山市': '安徽省', '淮北市': '安徽省', '铜陵市': '安徽省', '安庆市': '安徽省',
  '黄山市': '安徽省', '滁州市': '安徽省', '阜阳市': '安徽省', '宿州市': '安徽省',
  '六安市': '安徽省', '亳州市': '安徽省', '池州市': '安徽省', '宣城市': '安徽省',
  
  // 福建省
  '福州市': '福建省', '厦门市': '福建省', '莆田市': '福建省', '三明市': '福建省',
  '泉州市': '福建省', '漳州市': '福建省', '南平市': '福建省', '龙岩市': '福建省',
  '宁德市': '福建省',
  
  // 江西省
  '南昌市': '江西省', '景德镇市': '江西省', '萍乡市': '江西省', '九江市': '江西省',
  '新余市': '江西省', '鹰潭市': '江西省', '赣州市': '江西省', '吉安市': '江西省',
  '宜春市': '江西省', '抚州市': '江西省', '上饶市': '江西省',
  
  // 山东省
  '济南市': '山东省', '青岛市': '山东省', '淄博市': '山东省', '枣庄市': '山东省',
  '东营市': '山东省', '烟台市': '山东省', '潍坊市': '山东省', '济宁市': '山东省',
  '泰安市': '山东省', '威海市': '山东省', '日照市': '山东省', '莱芜市': '山东省',
  '临沂市': '山东省', '德州市': '山东省', '聊城市': '山东省', '滨州市': '山东省',
  '菏泽市': '山东省',
  
  // 河南省
  '郑州市': '河南省', '开封市': '河南省', '洛阳市': '河南省', '平顶山市': '河南省',
  '安阳市': '河南省', '鹤壁市': '河南省', '新乡市': '河南省', '焦作市': '河南省',
  '濮阳市': '河南省', '许昌市': '河南省', '漯河市': '河南省', '三门峡市': '河南省',
  '南阳市': '河南省', '商丘市': '河南省', '信阳市': '河南省', '周口市': '河南省',
  '驻马店市': '河南省',
  
  // 湖北省
  '武汉市': '湖北省', '黄石市': '湖北省', '十堰市': '湖北省', '宜昌市': '湖北省',
  '襄阳市': '湖北省', '鄂州市': '湖北省', '荆门市': '湖北省', '孝感市': '湖北省',
  '荆州市': '湖北省', '黄冈市': '湖北省', '咸宁市': '湖北省', '随州市': '湖北省',
  
  // 湖南省
  '长沙市': '湖南省', '株洲市': '湖南省', '湘潭市': '湖南省', '衡阳市': '湖南省',
  '邵阳市': '湖南省', '岳阳市': '湖南省', '常德市': '湖南省', '张家界市': '湖南省',
  '益阳市': '湖南省', '郴州市': '湖南省', '永州市': '湖南省', '怀化市': '湖南省',
  '娄底市': '湖南省',
  
  // 广东省
  '广州市': '广东省', '韶关市': '广东省', '深圳市': '广东省', '珠海市': '广东省',
  '汕头市': '广东省', '佛山市': '广东省', '江门市': '广东省', '湛江市': '广东省',
  '茂名市': '广东省', '肇庆市': '广东省', '惠州市': '广东省', '梅州市': '广东省',
  '汕尾市': '广东省', '河源市': '广东省', '阳江市': '广东省', '清远市': '广东省',
  '东莞市': '广东省', '中山市': '广东省', '潮州市': '广东省', '揭阳市': '广东省',
  '云浮市': '广东省',
  
  // 广西壮族自治区
  '南宁市': '广西壮族自治区', '柳州市': '广西壮族自治区', '桂林市': '广西壮族自治区',
  '梧州市': '广西壮族自治区', '北海市': '广西壮族自治区', '防城港市': '广西壮族自治区',
  '钦州市': '广西壮族自治区', '贵港市': '广西壮族自治区', '玉林市': '广西壮族自治区',
  '百色市': '广西壮族自治区', '贺州市': '广西壮族自治区', '河池市': '广西壮族自治区',
  '来宾市': '广西壮族自治区', '崇左市': '广西壮族自治区',
  
  // 海南省
  '海口市': '海南省', '三亚市': '海南省', '三沙市': '海南省', '儋州市': '海南省',
  
  // 四川省
  '成都市': '四川省', '自贡市': '四川省', '攀枝花市': '四川省', '泸州市': '四川省',
  '德阳市': '四川省', '绵阳市': '四川省', '广元市': '四川省', '遂宁市': '四川省',
  '内江市': '四川省', '乐山市': '四川省', '南充市': '四川省', '眉山市': '四川省',
  '宜宾市': '四川省', '广安市': '四川省', '达州市': '四川省', '雅安市': '四川省',
  '巴中市': '四川省', '资阳市': '四川省', '阿坝藏族羌族自治州': '四川省',
  '甘孜藏族自治州': '四川省', '凉山彝族自治州': '四川省',
  
  // 贵州省
  '贵阳市': '贵州省', '六盘水市': '贵州省', '遵义市': '贵州省', '安顺市': '贵州省',
  '毕节市': '贵州省', '铜仁市': '贵州省', '黔西南布依族苗族自治州': '贵州省',
  '黔东南苗族侗族自治州': '贵州省', '黔南布依族苗族自治州': '贵州省',
  
  // 云南省
  '昆明市': '云南省', '曲靖市': '云南省', '玉溪市': '云南省', '保山市': '云南省',
  '昭通市': '云南省', '丽江市': '云南省', '普洱市': '云南省', '临沧市': '云南省',
  '楚雄彝族自治州': '云南省', '红河哈尼族彝族自治州': '云南省',
  '文山壮族苗族自治州': '云南省', '西双版纳傣族自治州': '云南省',
  '大理白族自治州': '云南省', '德宏傣族景颇族自治州': '云南省',
  '怒江傈僳族自治州': '云南省', '迪庆藏族自治州': '云南省',
  
  // 西藏自治区
  '拉萨市': '西藏自治区', '日喀则市': '西藏自治区', '昌都市': '西藏自治区',
  '林芝市': '西藏自治区', '山南市': '西藏自治区', '那曲市': '西藏自治区',
  '阿里地区': '西藏自治区',
  
  // 陕西省
  '西安市': '陕西省', '铜川市': '陕西省', '宝鸡市': '陕西省', '咸阳市': '陕西省',
  '渭南市': '陕西省', '延安市': '陕西省', '汉中市': '陕西省', '榆林市': '陕西省',
  '安康市': '陕西省', '商洛市': '陕西省',
  
  // 甘肃省
  '兰州市': '甘肃省', '嘉峪关市': '甘肃省', '金昌市': '甘肃省', '白银市': '甘肃省',
  '天水市': '甘肃省', '武威市': '甘肃省', '张掖市': '甘肃省', '平凉市': '甘肃省',
  '酒泉市': '甘肃省', '庆阳市': '甘肃省', '定西市': '甘肃省', '陇南市': '甘肃省',
  '临夏回族自治州': '甘肃省', '甘南藏族自治州': '甘肃省',
  
  // 青海省
  '西宁市': '青海省', '海东市': '青海省', '海北藏族自治州': '青海省',
  '黄南藏族自治州': '青海省', '海南藏族自治州': '青海省', '果洛藏族自治州': '青海省',
  '玉树藏族自治州': '青海省', '海西蒙古族藏族自治州': '青海省',
  
  // 宁夏回族自治区
  '银川市': '宁夏回族自治区', '石嘴山市': '宁夏回族自治区', '吴忠市': '宁夏回族自治区',
  '固原市': '宁夏回族自治区', '中卫市': '宁夏回族自治区',
  
  // 新疆维吾尔自治区
  '乌鲁木齐市': '新疆维吾尔自治区', '克拉玛依市': '新疆维吾尔自治区',
  '吐鲁番市': '新疆维吾尔自治区', '哈密市': '新疆维吾尔自治区',
  '昌吉回族自治州': '新疆维吾尔自治区', '博尔塔拉蒙古自治州': '新疆维吾尔自治区',
  '巴音郭楞蒙古自治州': '新疆维吾尔自治区', '阿克苏地区': '新疆维吾尔自治区',
  '克孜勒苏柯尔克孜自治州': '新疆维吾尔自治区', '喀什地区': '新疆维吾尔自治区',
  '和田地区': '新疆维吾尔自治区', '伊犁哈萨克自治州': '新疆维吾尔自治区',
  '塔城地区': '新疆维吾尔自治区', '阿勒泰地区': '新疆维吾尔自治区'
}

// 获取城市所属省份
function getProvinceByCity(cityName) {
  return cityProvinceMap[cityName] || '北京市' // 默认返回北京市
}

// 获取城市基础寿命
function getCityBaseLifeExpectancy(cityName, gender) {
  const province = getProvinceByCity(cityName)
  const provinceData = PROVINCE_LIFE_EXPECTANCY[province]
  
  if (!provinceData) {
    // 如果找不到省份数据，使用全国平均值
    return gender === 'male' ? 75.5 : 80.2
  }
  
  const baseAge = gender === 'male' ? provinceData.male : provinceData.female
  const cityFactor = CITY_ADJUSTMENT_FACTORS[cityName] || CITY_ADJUSTMENT_FACTORS['default']
  
  return baseAge * cityFactor
}

// 血压影响因子
const BLOOD_PRESSURE_FACTORS = {
  0: 1.00, // 正常
  1: 0.98, // 偏高
  2: 0.92, // 高血压
  3: 0.95  // 低血压
}

// 疾病影响因子
const DISEASE_FACTORS = {
  0: 1.00, // 无慢性疾病
  1: 0.88, // 糖尿病
  2: 0.85, // 心脏病
  3: 0.90, // 高血压
  4: 0.92  // 其他
}

// 吸烟影响因子
const SMOKING_FACTORS = {
  0: 1.00, // 不吸烟
  1: 0.98, // 偶尔吸烟
  2: 0.90, // 经常吸烟
  3: 0.95  // 已戒烟
}

// 饮酒影响因子
const DRINKING_FACTORS = {
  0: 1.00, // 不饮酒
  1: 0.99, // 偶尔饮酒
  2: 0.92, // 经常饮酒
  3: 0.96  // 已戒酒
}

// 运动影响因子
const EXERCISE_FACTORS = {
  0: 0.92, // 几乎不运动
  1: 0.96, // 偶尔运动
  2: 1.02, // 每周2-3次
  3: 1.05, // 每周4-5次
  4: 1.08  // 每天运动
}

// 睡眠影响因子
const SLEEP_FACTORS = {
  0: 0.90, // 睡眠质量差
  1: 0.95, // 一般
  2: 1.02, // 良好
  3: 1.05  // 很好
}

// 行业影响因子
const INDUSTRY_FACTORS = {
  0: 0.98, // IT/互联网 (压力大，久坐)
  1: 1.00, // 金融/银行 (相对稳定)
  2: 1.02, // 教育/培训 (相对轻松)
  3: 1.01, // 医疗/卫生 (专业性强)
  4: 0.96, // 制造业 (环境较差)
  5: 1.00, // 服务业 (中等)
  6: 1.02, // 政府/事业单位 (稳定)
  7: 1.01, // 自由职业 (灵活)
  8: 1.03, // 学生 (年轻)
  9: 1.00, // 退休 (已退休)
  10: 1.00  // 其他
}

// 工作时间影响因子
const WORK_TIME_FACTORS = {
  0: 1.02, // 8小时以内
  1: 1.00, // 8-10小时
  2: 0.98, // 10-12小时
  3: 0.95  // 12小时以上
}

// 加班情况影响因子
const OVERTIME_FACTORS = {
  0: 1.02, // 几乎不加班
  1: 1.00, // 偶尔加班
  2: 0.97, // 经常加班
  3: 0.94  // 几乎天天加班
}

// 工作压力影响因子
const WORK_PRESSURE_FACTORS = {
  0: 1.02, // 压力很小
  1: 1.00, // 压力一般
  2: 0.96, // 压力较大
  3: 0.92  // 压力很大
}

// 工作环境影响因子
const WORK_ENVIRONMENT_FACTORS = {
  0: 1.00, // 办公室
  1: 0.98, // 户外
  2: 0.94, // 工厂
  3: 0.96  // 其他
}

// 计算BMI
function calculateBMI(height, weight) {
  const heightInMeters = height / 100
  return weight / (heightInMeters * heightInMeters)
}

// BMI影响因子
function getBMIFactor(bmi) {
  if (bmi < 18.5) return 0.95 // 偏瘦
  if (bmi >= 18.5 && bmi < 24) return 1.00 // 正常
  if (bmi >= 24 && bmi < 28) return 0.98 // 超重
  return 0.92 // 肥胖
}

// 年龄影响因子
function getAgeFactor(age) {
  if (age < 30) return 1.00
  if (age < 50) return 0.98
  if (age < 70) return 0.95
  return 0.90
}

// 生成健康建议
function generateHealthTips(formData) {
  const tips = []
  
  // 基于BMI的建议
  const bmi = calculateBMI(formData.height, formData.weight)
  if (bmi < 18.5) {
    tips.push('适当增加营养摄入，保持健康体重')
  } else if (bmi >= 24) {
    tips.push('控制饮食，增加运动量，保持健康体重')
  }
  
  // 基于血压的建议
  if (formData.bloodPressureIndex > 0) {
    tips.push('定期监测血压，保持低盐饮食')
  }
  
  // 基于疾病的建议
  if (formData.diseaseIndex > 0) {
    tips.push('定期体检，遵医嘱用药，保持良好生活习惯')
  }
  
  // 基于吸烟的建议
  if (formData.smokingIndex > 0) {
    tips.push('戒烟有助于延长寿命，建议寻求专业帮助')
  }
  
  // 基于饮酒的建议
  if (formData.drinkingIndex > 0) {
    tips.push('适量饮酒，避免过量，保护肝脏健康')
  }
  
  // 基于运动的建议
  if (formData.exerciseIndex < 2) {
    tips.push('增加运动频率，每周至少运动2-3次')
  }
  
  // 基于睡眠的建议
  if (formData.sleepIndex < 2) {
    tips.push('改善睡眠质量，保持规律作息')
  }
  
  // 基于工作压力的建议
  if (formData.workPressureIndex > 1) {
    tips.push('学会减压，保持工作生活平衡')
  }
  
  // 通用建议
  tips.push('保持乐观心态，多与家人朋友交流')
  tips.push('定期体检，早发现早治疗')
  tips.push('保持均衡饮食，多吃蔬菜水果')
  
  return tips.slice(0, 6) // 最多显示6条建议
}

// 生成结果描述
function generateDescription(estimatedAge, formData) {
  const age = parseInt(formData.age)
  const yearsLeft = estimatedAge - age
  
  if (yearsLeft > 50) {
    return '您的健康状况良好，继续保持！'
  } else if (yearsLeft > 30) {
    return '您的健康状况一般，有提升空间。'
  } else if (yearsLeft > 20) {
    return '建议改善生活习惯，定期体检。'
  } else {
    return '建议及时就医，改善生活方式。'
  }
}

// 主计算函数
function calculate(formData) {
  // 获取城市基础寿命
  const gender = formData.genderIndex === 0 ? 'male' : 'female'
  
  // 处理新的省市区数据结构
  let cityName = '北京市'
  if (formData.provinceIndex !== undefined && formData.cityIndex !== undefined) {
    const provinces = getAllProvinces()
    const province = provinces[formData.provinceIndex]
    const cities = getCitiesByProvince(province)
    cityName = cities[formData.cityIndex] || '北京市'
  } else if (formData.cityName) {
    cityName = formData.cityName
  }
  
  let baseAge = getCityBaseLifeExpectancy(cityName, gender)
  
  // 应用各种影响因子
  let factor = 1.0
  
  // BMI因子
  const bmi = calculateBMI(formData.height, formData.weight)
  factor *= getBMIFactor(bmi)
  
  // 血压因子
  factor *= BLOOD_PRESSURE_FACTORS[formData.bloodPressureIndex]
  
  // 疾病因子
  factor *= DISEASE_FACTORS[formData.diseaseIndex]
  
  // 吸烟因子
  factor *= SMOKING_FACTORS[formData.smokingIndex]
  
  // 饮酒因子
  factor *= DRINKING_FACTORS[formData.drinkingIndex]
  
  // 运动因子
  factor *= EXERCISE_FACTORS[formData.exerciseIndex]
  
  // 睡眠因子
  factor *= SLEEP_FACTORS[formData.sleepIndex]
  
  // 行业因子
  factor *= INDUSTRY_FACTORS[formData.industryIndex || 0]
  
  // 工作时间因子
  factor *= WORK_TIME_FACTORS[formData.workTimeIndex || 0]
  
  // 加班情况因子
  factor *= OVERTIME_FACTORS[formData.overtimeIndex || 0]
  
  // 工作压力因子
  factor *= WORK_PRESSURE_FACTORS[formData.workPressureIndex || 0]
  
  // 工作环境因子
  factor *= WORK_ENVIRONMENT_FACTORS[formData.workEnvironmentIndex || 0]
  
  // 年龄因子
  factor *= getAgeFactor(parseInt(formData.age))
  
  // 计算最终寿命
  const estimatedAge = Math.round(baseAge * factor)
  
  // 生成健康建议
  const tips = generateHealthTips(formData)
  
  // 生成描述
  const description = generateDescription(estimatedAge, formData)
  
  return {
    estimatedAge: estimatedAge,
    description: description,
    tips: tips,
    factor: factor,
    baseAge: baseAge,
    cityName: cityName,
    province: getProvinceByCity(cityName)
  }
}

// 获取所有城市列表
function getAllCities() {
  const cities = []
  Object.keys(CITY_ADJUSTMENT_FACTORS).forEach(city => {
    if (city !== 'default') {
      cities.push(city)
    }
  })
  return cities.sort()
}

// 根据省份获取城市列表
function getCitiesByProvince(province) {
  const cities = []
  Object.keys(cityProvinceMap).forEach(city => {
    if (cityProvinceMap[city] === province) {
      cities.push(city)
    }
  })
  return cities.sort()
}

// 获取省份列表
function getAllProvinces() {
  return Object.keys(PROVINCE_LIFE_EXPECTANCY).sort()
}

module.exports = {
  calculate,
  calculateBMI,
  getBMIFactor,
  getAgeFactor,
  generateHealthTips,
  getAllCities,
  getCitiesByProvince,
  getAllProvinces,
  getProvinceByCity,
  getCityBaseLifeExpectancy,
  PROVINCE_LIFE_EXPECTANCY,
  CITY_ADJUSTMENT_FACTORS,
  BLOOD_PRESSURE_FACTORS,
  DISEASE_FACTORS,
  SMOKING_FACTORS,
  DRINKING_FACTORS,
  EXERCISE_FACTORS,
  SLEEP_FACTORS,
  INDUSTRY_FACTORS,
  WORK_TIME_FACTORS,
  OVERTIME_FACTORS,
  WORK_PRESSURE_FACTORS,
  WORK_ENVIRONMENT_FACTORS
}
