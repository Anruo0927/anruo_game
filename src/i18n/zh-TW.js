const t = {};

t.loading = "加載中...";

t.userList = {}
t.userList.userInfo = "個人資訊"
t.userList.editPass = "修改密碼"
t.userList.deLogin = "退出登陸"

t.login = {}
t.login.title = '登錄'
t.login.username = '賬號'
t.login.usernameTip = '请输入賬號'
t.login.password = '密碼'
t.login.passwordTip = '请输入密碼'
t.login.captcha = '驗證碼'
t.login.captchaTip = '請輸入驗證碼'
t.login.phone = '請輸入手機號碼'
t.login.phoneTip = '請輸入手機號碼'
t.login.register = '註冊'
t.login.returnLogin = '返回登陸'
t.login.sixCode = '請輸入6位驗證碼'
t.login.codeTime = 's後重新發送'
t.login.getCode = '獲取驗證碼'
t.login.noCode = '驗證碼不匹配'
t.login.codeSuccess = '註冊成功'
t.login.copy = '複製'
t.login.copySuccess = '複製成功'

t.config = {}
t.config.languageData = [
    {label:'中文', value:'zh-CN'},
    {label:'英文', value:'en-US'},
    {label:'日文', value:'ja-JP'},
    {label:'繁體中文', value:'zh-TW'},
]

t.config.rightMenu = {}
t.config.rightMenu.title1 = '佈局設定'
t.config.rightMenu.title2 = '五子棋'
t.config.rightMenu.title3 = '内部程式'

t.config.configDrawer = {}
t.config.configDrawer.themeTitle = '主題設定'
t.config.configDrawer.themeBackground = '主題背景'
t.config.configDrawer.isPureColor = '是否純色主題'
t.config.configDrawer.themeColor = '背景色'
t.config.configDrawer.mouseEffectTitle = '滑鼠特效'
t.config.configDrawer.isSpecialEffects = '是否開啟'
t.config.configDrawer.specialEffectsColor = '特效配色'
t.config.configDrawer.specialEffectsColorSeconds1 = '添加配色，最多12種顏色'
t.config.configDrawer.specialEffectsColorSeconds2 = '减少配色，最少1種顏色'
t.config.configDrawer.progressBarTitle = '進度條'
t.config.configDrawer.isNprogress = '是否顯示'
t.config.configDrawer.nprogressColor = '顏色'
t.config.configDrawer.nprogressHeight = '大小'

t.config.configDrawer.imageData = [
    {
        "type":0,
        "name":"深色",
        "children":[
            {
                "label":"星空線條",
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
        "name":"淺色",
        "children":[
            {
                "label":"白底線條",
                "value":"netsParticle"
            },
            {
                "label":"機械線條",
                "value":"mechanicalGrass"
            }
        ]
    }
]

t.config.configDrawer.i18nTitle = '國際化'
t.config.configDrawer.language = '語言'
t.config.configDrawer.btn1 = '恢復默認'

export default t