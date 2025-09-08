
        (function (win,lib) {
            // 公共头尾添加
            function darazReplatformMiddleware(next) {
                if(!this.params) this.params = {};
                const headers = (this.params.ext_headers || (this.params.ext_headers = {}));
                if(!headers['traffic']) {
                    headers['traffic'] = 'drz-replatform';
                }
            next()
            }
            if(lib.mtop) {
                // 如果当前 lib-mtop 已经加载，直接添加 middleware
                lib.mtop.middlewares.push(darazReplatformMiddleware);
            } else if(window.Proxy && !lib.mtop) {
                // 如果当前脚本在 lib-mtop.js 之前被加载，则尝试劫持 window.lib.mtop set
                // https://code.alibaba-inc.com/mtb/lib-mtop/blob/master/src/core.js
                // 由于 middlewares 的赋值在 mtop 之后，所以需要二次劫持
                const middlewaresProxyHandler = {
                    set: function(target, key, value, receiver) {
                        if(key === 'middlewares') {
                            value.push(darazReplatformMiddleware);
                        }
                        return Reflect.set(target, key, value, receiver);
                    }
                }
                const mtopProxyHandler = {
                    set: function(target, key, value, receiver) {
                        if(key === 'mtop') {
                            value = new Proxy(value, middlewaresProxyHandler);
                            return Reflect.set(target, key, value, receiver);
                        }
                        return Reflect.set(target, key, value, receiver);
                    }
                }
                window.lib = new Proxy(lib, mtopProxyHandler);
            } else {
                // 浏览器不支持，需要手动将当前脚本的加载顺序放在 lib-mtop 加载之后
                throw new Error('Please load lib-mtop.js first!');
            }
        })(window, window.lib || (window.lib = {}));
    