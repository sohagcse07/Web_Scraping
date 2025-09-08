
  if (window.baxiaCommon) {
    var checkApiList = [
      "mtop.lazada.promotion.voucher.spread",
      "mtop.lazada.member.user.biz.sendVerificationEmailCode",
      "mtop.lazada.member.user.sendConfirmationMessage",
      "mtop.lazada.member.user.loginByToken",
      "mtop.lazada.member.biz.verifyuseridentity",
      "mtop.lazada.member.user.biz.verifyPhoneCode",
      "mtop.lazada.member.user.biz.verifyEmailCode",
      "mtop.lazada.member.user.biz.sendVerificationEmailCode",
      "mtop.lazada.member.user.biz.sendVerificationSms",
      "mtop.lazada.member.user.sendConfirmationMessage",
      "mtop.lazada.member.user.verificationToken",
      "/user/api/loginByToken",
      "/user/api/login",
      "/user/api/register",
      "/user/api/verifyPhoneCode",
      "/user/api/loginByOAuthCode",
      "/user/api/loginByQuickToken"
    ]
    baxiaCommon.init({
      appendTo: "header",
      umOptions: {
        serviceLocation: "lazada"
      },
      checkApiPath: url => {
        return checkApiList.filter(item => url.indexOf(item) > -1).length > 0;
      }
    });
  }
