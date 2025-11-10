/**
 * 16进制颜色判断色系
 * @param {*} color 16进制的颜色
 * @returns true 浅色系、false深色系
 */
export const isLightColor = (color) => {
  // 判断入参是否为十六进制颜色
  if (color.startsWith('#')) {
    color = color.substring(1); // 移除 # 号
    color = expandHex(color);
    var rgb = parseInt(color, 16); // 转换为十进制
    var r = (rgb >> 16) & 0xff;
    var g = (rgb >> 8) & 0xff;
    var b = (rgb >> 0) & 0xff;
  } else {
    // 如果不是十六进制颜色，假设为 RGB 颜色
    var rgbArr = color.substring(color.indexOf('(') + 1, color.length - 1).split(',');
    var r = parseInt(rgbArr[0]);
    var g = parseInt(rgbArr[1]);
    var b = parseInt(rgbArr[2]);
  }

  // 计算亮度
  var brightness = (r * 299 + g * 587 + b * 114) / 1000;

  // 根据亮度判断颜色系
  return brightness > 128;
};

/**
 * rgb转16进制
 * @param {*} r 红
 * @param {*} g 绿
 * @param {*} b 蓝
 * @returns 16进制颜色
 */
export const rgbToHex = (r, g, b) => {
  // 将每个分量转换为十六进制，并确保它们都有两位
  var red = r.toString(16).padStart(2, "0");
  var green = g.toString(16).padStart(2, "0");
  var blue = b.toString(16).padStart(2, "0");

  // 拼接成十六进制颜色值
  return "#" + red + green + blue;
};

/**
 * 16进制转rgb
 * @param {*} hex 16进制颜色
 * @returns rgb格式颜色
 */
export const hexToRgb = (hex) => {
  // 移除 # 号（如果有的话）
  hex = hex.replace(/^#/, "");
  
  hex = expandHex(hex);

  // 提取红、绿、蓝分量
  var r = parseInt(hex.substring(0, 2), 16);
  var g = parseInt(hex.substring(2, 4), 16);
  var b = parseInt(hex.substring(4, 6), 16);

  // 返回RGB颜色值
  return { r, g, b };
};

/**
 * 将#333转换成#333333
 * @param {*} hex 16进制颜色
 * @returns 16进制颜色
 */
export const expandHex = (hex) => {
  return hex.length === 4
    ? hex
        .split("")
        .map(function (x) {
          return x + x;
        })
        .join("")
    : hex;
};
