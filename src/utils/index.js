export function preProcessData(formData) {
  Object.keys(formData).forEach((item) => {
    if (isEmpty(formData[item])) {
      delete formData[item];
    }
  });
  return formData;
}

// 判断当前值为空
export function isEmpty(obj) {
  if (typeof obj === "undefined" || obj === null || obj === "") return true;
  return false;
}


// 根据权限筛选路由
export function filterTreeArray(tree, bList) {
  return tree.filter(item => {
    return bList.indexOf(item.id) > -1
  }).map(item => {
    item = Object.assign({}, item)
    if (item.children && item.children.length) {
      item.children = filterTreeArray(item.children, bList)
    }
    return item
  })
}

// 生成一个包含不重复索引的数组
export function getRandomIndexes(max, count) {
  const indexes = [];
  while (indexes.length < count) {
    const randomIndex = Math.floor(Math.random() * max);
    if (!indexes.includes(randomIndex)) {
      indexes.push(randomIndex);
    }
  }
  return indexes;
}

// 字典转换文字
export function getDictName(data, val) {
  if (!val) {
    return;
  }
  let arr = val.split(",");
  let value = "";
  for (let item of arr) {
    value += data.find((v) => v.dictValue == item)?.dictLabel + ",";
  }
  value = value.slice(0, -1);
  return value;
}

// 字数转换
export function numComputed(number) {
  if (typeof number === 'string') {
    number = Number(number)
  }
  if (number >= 10000) {
    return (number / 10000).toFixed(1) + '万';
  } else {
    return number.toString();
  }
}