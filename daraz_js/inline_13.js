
    window.baxiaCommon && window.baxiaCommon.init({
      appendTo: "header",
      umOptions: {
        serviceLocation: "lazada"
      },
      mergeApiPath: true,
      checkApiPath: function(url){
        var apis = [
          "mtop.lazada.member.user.biz.sendVerificationEmailCode",
          "mtop.lazada.member.user.sendConfirmationMessage",
          "mtop.lazada.member.user.loginByToken",
          "mtop.lazada.member.biz.verifyuseridentity",
          "mtop.lazada.member.user.biz.verifyPhoneCode",
          "mtop.lazada.member.user.biz.verifyEmailCode",
          "mtop.lazada.member.user.biz.sendVerificationSms",
          "mtop.lazada.member.user.verificationToken",
          "/user/api/loginByToken",
          "/user/api/login",
          "/user/api/register",
          "/user/api/verifyPhoneCode",
          "/user/api/loginByOAuthCode",
          "/user/api/loginByQuickToken"
        ];
        for (var i = 0; i < apis.length; i ++) {
          if (url.indexOf(apis[i]) > -1) {
            return true;
          }
        }
        return false;
      }
    });
    