const t = {};

t.loading = "加载中...";

t.userList = {}
t.userList.userInfo = "个人信息"
t.userList.editPass = "修改密码"
t.userList.deLogin = "退出登陆"

t.login = {}
t.login.title = '登录'
t.login.username = '账号'
t.login.usernameTip = '请输入账号'
t.login.password = '密码'
t.login.passwordTip = '请输入密码'
t.login.captcha = '验证码'
t.login.captchaTip = '请输入验证码'
t.login.phone = '手机号码'
t.login.phoneTip = '请输入手机号码'
t.login.register = '注册'
t.login.returnLogin = '返回登录'
t.login.sixCode = '请输入6位验证码'
t.login.codeTime = 's后重新发送'
t.login.getCode = '获取验证码'
t.login.noCode = '验证码不匹配'
t.login.codeSuccess = '注册成功'
t.login.copy = '复制'
t.login.copySuccess = '复制成功'

t.config = {}
t.config.languageData = [
    {label:'中文', value:'zh-CN'},
    {label:'英文', value:'en-US'},
    {label:'日文', value:'ja-JP'},
    {label:'繁体中文', value:'zh-TW'},
]


t.config.rightMenu = {}
t.config.rightMenu.title1 = '布局配置'
t.config.rightMenu.title2 = '五子棋'
t.config.rightMenu.title3 = '内部程序'

t.config.configDrawer = {}
t.config.configDrawer.themeTitle = '主题配置'
t.config.configDrawer.themeBackground = '主题背景'
t.config.configDrawer.isPureColor = '是否纯色主题'
t.config.configDrawer.themeColor = '背景色'
t.config.configDrawer.mouseEffectTitle = '鼠标特效'
t.config.configDrawer.isSpecialEffects = '是否开启'
t.config.configDrawer.specialEffectsColor = '特效配色'
t.config.configDrawer.specialEffectsColorSeconds1 = '添加配色,最多12种颜色'
t.config.configDrawer.specialEffectsColorSeconds2 = '减少配色,最少1种颜色'
t.config.configDrawer.progressBarTitle = '进度条'
t.config.configDrawer.isNprogress = '是否显示'
t.config.configDrawer.nprogressColor = '颜色'
t.config.configDrawer.nprogressHeight = '大小'

t.config.configDrawer.imageData = [
    {
        "type":0,
        "name":"深色",
        "children":[
            {
                "label":"星空线条",
                "value":"netsBlack"
            },
            {
                "label":"霓虹落雨",
                "value":"coolRain"
            }
        ]
    },
    {
        "type":1,
        "name":"浅色",
        "children":[
            {
                "label":"白底线条",
                "value":"netsParticle"
            },
            {
                "label":"机械线条",
                "value":"mechanicalGrass"
            }
        ]
    }
]

t.config.configDrawer.i18nTitle = '国际化'
t.config.configDrawer.language = '语言'
t.config.configDrawer.btn1 = '恢复默认'

export default t