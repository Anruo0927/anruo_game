import request from "@/utils/request";
import { getToken } from "@/utils/cookiesToken";
// 获取列表
export const getBookList = (params) => {
  return request({
    url: "/system/book/list",
    method: "get",
    params,
  });
};

// 书籍添加点击量
export const addHits = (id) => {
  return request({
    url: "/system/book/addHits",
    method: "post",
    params: {
      id,
    },
  });
};

// 书籍详情
export const getBookDetail = (id) => {
  return request({
    url: "/system/book/" + id,
    method: "get",
  });
};

// 书籍目录
export const getBookListChapter = (params) => {
  return request({
    url: "/system/content/listChapterAll",
    method: "get",
    params,
  });
};

// 关注、书架、购买
export const addBook = (type, id) => {
  let data = {
    bookshelfBookid: "",//添加到我的书架     
    purchasedBookid: "",//购买     
    followBookid: "",//添加到我的关注 
  };
  if (type === "bookshelf") {
    data = {
      bookshelfBookid: id,
      purchasedBookid: "",
      followBookid: "",
    };
  } else if (type === "purchased") {
    data = {
      bookshelfBookid: "",
      purchasedBookid: id,
      followBookid: "",
    };
  } else if (type === "follow") {
    data = {
      bookshelfBookid: "",
      purchasedBookid: "",
      followBookid: id,
    };
  }
  return request({
    url: "/system/bookshelf/add",
    method: "post",
    data,
  });
};

// 消费星途币
export const useCoin = (data) => {
  return request({
    url: "/system/money/add",
    method: "post",
    data,
  });
};



// 目录详情
export const getBookDirectory = (id) => {
  return request({
    // url: getToken() ? "/system/content/contentByDirectoryIdLogin" : "/system/content/contentByDirectoryId",
    url:'/system/content/'+id,
    method: "get",
    // params:{
    //   id
    // },
  });
};

// 查询上次阅读的章节
export const getRecord = (id) => {
  return request({
    url: "/system/record/"+id,
    method: "get",
  });
};


export const addRecord = (data) =>{
  return request({
    url: "/system/record/add",
    method: "post",
    data
  });
}

// 购买章节
export const buyRecord = (data) =>{
  return request({
    url: "/system/buy/add",
    method: "post",
    data
  });
}
