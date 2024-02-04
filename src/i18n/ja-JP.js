const t = {};

t.loading = "ロード中です...";

t.userList = {}
t.userList.userInfo = "個人情報です"
t.userList.editPass = "パスワードを変更します"
t.userList.deLogin = "上陸を辞退します"

t.login = {}
t.login.title = 'ログオンする'
t.login.username = 'アカウント'
t.login.usernameTip = '口座の入力をお願いします'
t.login.password = 'あんごうふごう'
t.login.passwordTip = 'パスワードをお願いします'
t.login.captcha = 'コード検証です'
t.login.captchaTip = 'コード認証をお願いします。'
t.login.phone = '電話番号です'
t.login.phoneTip = '電話番号をお願いします。'
t.login.register = '登録します'
t.login.returnLogin = '戻ってログインします'
t.login.sixCode = '6桁のcaptcha入力をお願いします。'
t.login.codeTime = 's後に再送します'
t.login.getCode = '認証コードを取得します'
t.login.noCode = 'captchaが一致しません'
t.login.codeSuccess = '登録できました'
t.login.copy = '複製'
t.login.copySuccess = '複製成功です'

t.config = {}
t.config.languageData = [
    {label:'中国語', value:'zh-CN'},
    {label:'英語', value:'en-US'},
    {label:'日本語', value:'ja-JP'},
    {label:'繁体中国語', value:'zh-TW'},
]

t.config.rightMenu = {}
t.config.rightMenu.title1 = 'レイアウト設定'
t.config.rightMenu.title2 = '五目将棋'
t.config.rightMenu.title3 = '内部プログラム'

t.config.configDrawer = {}
t.config.configDrawer.themeTitle = 'トピック構成'
t.config.configDrawer.themeBackground = 'トピックの背景'
t.config.configDrawer.isPureColor = '純色テーマかどうか'
t.config.configDrawer.themeColor = '背景色'
t.config.configDrawer.mouseEffectTitle = 'マウス効果'
t.config.configDrawer.isSpecialEffects = 'オンにするかどうか'
t.config.configDrawer.specialEffectsColor = 'エフェクトカラー'
t.config.configDrawer.specialEffectsColorSeconds1 = 'カラーを追加、最大12色'
t.config.configDrawer.specialEffectsColorSeconds2 = '最小1色の配色削減'
t.config.configDrawer.progressBarTitle = 'プログレスバー'
t.config.configDrawer.isNprogress = '表示するかどうか'
t.config.configDrawer.nprogressColor = 'カラー'
t.config.configDrawer.nprogressHeight = 'サイズ'

t.config.configDrawer.imageData = [
    {
        "type":0,
        "name":"ダークカラー",
        "children":[
            {
                "label":"星空の線",
                "value":"netsBlack"
            },
            {
                "label":"ネオン降雨",
                "value":"coolRain"
            }
        ]
    },
    {
        "type":1,
        "name":"薄い色",
        "children":[
            {
                "label":"白地の線",
                "value":"netsParticle"
            },
            {
                "label":"機械線",
                "value":"mechanicalGrass"
            }
        ]
    }
]

t.config.configDrawer.i18nTitle = '国際化'
t.config.configDrawer.language = '言語'
t.config.configDrawer.btn1 = 'デフォルトに戻す'

export default t