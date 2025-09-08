
    (function (w, d, t) {
        var Ajax = {
          get: function(params){
            var xhr = Ajax.createXHR();
            xhr.withCredentials = true;
            xhr.onreadystatechange = function(event){
              if (xhr.readyState == 4){
                if ((xhr.status >= 200 && xhr.status < 300) || xhr.status == 304){
                  var response = JSON.parse(xhr.responseText);
                  params.callback(response);
                } else {
                }
              }
            };
            xhr.open("get", params.url, true);
            xhr.send(null);
          },
          createXHR: function (){
            if (typeof XMLHttpRequest != "undefined"){
              return new XMLHttpRequest();
            } else if (typeof ActiveXObject != "undefined"){
              if (typeof arguments.callee.activeXString != "string"){
                var versions = ["MSXML2.XMLHttp.6.0", "MSXML2.XMLHttp.3.0",
                        "MSXML2.XMLHttp"],
                  i, len;
                for (i=0,len=versions.length; i < len; i++){
                  try {
                    new ActiveXObject(versions[i]);
                    arguments.callee.activeXString = versions[i];
                    break;
                  } catch (ex){
                    //skip
                  }
                }
              }
              return new ActiveXObject(arguments.callee.activeXString);
            } else {
              throw new Error("No XHR object available.");
            }
          }
        };
        var domainMap = {
          ID: {
            id: '360',
            lang: ['id'],
            langShort: ['id'],
            currency: 'IDR',
            domain: 'lazada.co.id',
          },
          MY: {
            id: '458',
            currency: 'MYR',
            lang: ['en-MY', 'ms'],
            langShort: ['en', 'ms'],
            domain: 'lazada.com.my',
          },
          PH: {
            id: '608',
            currency: 'PHP',
            lang: ['en-PH'],
            langShort: ['en'],
            domain: 'lazada.com.ph',
          },
          SG: {
            id: '702',
            currency: 'SGD',
            lang: ['en-SG'],
            langShort: ['en'],
            domain: 'lazada.sg',
          },
          TH: {
            id: '764',
            currency: 'THB',
            lang: ['th', 'en'],
            domain: 'lazada.co.th',
          },
          VN: {
            id: '704',
            currency: 'VND',
            lang: ['vi', 'en'],
            domain: 'lazada.vn',
          },
          BD: {
            id: '050',
            currency: 'BDT',
            lang: ['en-BD', 'bn'],
            langShort: ['en', 'bn'],
            domain: 'daraz.com.bd'
          },
          LK: {
            id: '144',
            currency: 'LKR',
            lang: ['en-LK', 'si'],
            langShort: ['en', 'si'],
            domain: 'daraz.lk'
          },
          MM: {
            id: '104',
            currency: 'MMK',
            lang: ['en-MM', 'my'],
            langShort: ['en', 'my'],
            domain: 'shop.com.mm'
          },
          NP: {
            id: '524',
            currency: 'NPR',
            lang: ['en-NP', 'ne'],
            langShort: ['en', 'ne'],
            domain: 'daraz.com.np'
          },
          PK: {
            id: '586',
            currency: 'PKR',
            lang: ['en-PK', 'ur'],
            langShort: ['en', 'ur'],
            domain: 'daraz.pk'
          }
        };
        var reqUrl = '';
        if (location.host.indexOf('test') > -1) {
            reqUrl = '//buyer.lazada.test/user/api/getContextInfo';
        } else {
            reqUrl = "//member." + domainMap[g_config.regionID].domain + '/user/api/getContextInfo';
        }
        Ajax.get({
          url: reqUrl,
          callback: function(response) {
            if (response.success) {
              var module = response.module;
              var openSid = module.openSid;
              var userId = module.userId;
              umidHandle({
                openSid: openSid,
                userId: userId
              });
            }
          }
        });
        function umidHandle(params){
            // start - Online Alipay Umid
            window.EBUCKLER_API_KEY = "lazada_voyager";
            window.EBUCKLER_TOKEN = params.openSid;
            (function () {
                var f = document.createElement('script');
                f.type = "text/javascript";
                f.async = true;
                f.src = "//as.alipayobjects.com/g/component/security-appid-entry/1.1.5/entry.js";
                var s = document.getElementsByTagName('script')[0];
                s.parentNode.insertBefore(f,s);
            })();
            // end - online
        }
    })(window, document, "script");
    