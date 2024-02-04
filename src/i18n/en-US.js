const t = {};

t.loading = "loading...";

t.userList = {}
t.userList.userInfo = "personal details"
t.userList.editPass = "change password"
t.userList.deLogin = "Log out"

t.login = {}
t.login.title = 'log in'
t.login.username = 'user name'
t.login.usernameTip = 'Please enter your user name'
t.login.password = 'password'
t.login.passwordTip = 'Please enter your password'
t.login.captcha = 'verification code'
t.login.captchaTip = 'Please enter your verification code'
t.login.phone = 'telephone number'
t.login.phoneTip = 'Please enter your telephone number'
t.login.register = 'register'
t.login.returnLogin = 'Return'
t.login.sixCode = 'Please enter a 6-digit verification code'
t.login.codeTime = 'resend'
t.login.getCode = 'get code'
t.login.noCode = 'The verification code does not match'
t.login.codeSuccess = 'registered successfully'
t.login.copy = 'copy'
t.login.copySuccess = 'copy Success'


t.config = {}
t.config.languageData = [
    {label:'Chinese', value:'zh-CN'},
    {label:'English', value:'en-US'},
    {label:'Japanese', value:'ja-JP'},
    {label:'Chinese Traditional', value:'zh-TW'},
]
t.config.rightMenu = {}
t.config.rightMenu.title1 = 'Layout configuration'
t.config.rightMenu.title2 = 'Gomoku'
t.config.rightMenu.title3 = 'Internal program'

t.config.configDrawer = {}
t.config.configDrawer.themeTitle = 'Theme'
t.config.configDrawer.themeBackground = 'Background'
t.config.configDrawer.isPureColor = 'Whether solid color theme'
t.config.configDrawer.themeColor = 'Background color'
t.config.configDrawer.mouseEffectTitle = 'Mouse effect'
t.config.configDrawer.isSpecialEffects = 'Enable or not'
t.config.configDrawer.specialEffectsColor = 'Special effect color matching'
t.config.configDrawer.specialEffectsColorSeconds1 = 'Add color matching, up to 12 colors'
t.config.configDrawer.specialEffectsColorSeconds2 = 'Reduce the color scheme to at least 1 color'
t.config.configDrawer.progressBarTitle = 'Progress bar'
t.config.configDrawer.isNprogress = 'Show or not'
t.config.configDrawer.nprogressColor = 'colour'
t.config.configDrawer.nprogressHeight = 'size'

t.config.configDrawer.imageData = [
    {
        "type":0,
        "name":"dark color",
        "children":[
            {
                "label":"Star line",
                "value":"netsBlack"
            },
            {
                "label":"The neon rain",
                "value":"coolRain"
            }
        ]
    },
    {
        "type":1,
        "name":"light color",
        "children":[
            {
                "label":"White line",
                "value":"netsParticle"
            },
            {
                "label":"Mechanical line",
                "value":"mechanicalGrass"
            }
        ]
    }
]

t.config.configDrawer.i18nTitle = 'Internationalization'
t.config.configDrawer.language = 'Language'
t.config.configDrawer.btn1 = 'Restore default'

export default t