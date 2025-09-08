
    var paths = {};
    var maps = {
      "ReactDOM": {
        "root": "react-dom",
        "umd": "//g.lazcdn.com/g/lzd/assets/1.2.13/react-dom/16.8.0/react-dom.production.min"
      },
      "React": {
        "root": "react",
        "umd": "//g.lazcdn.com/g/lzd/assets/1.2.13/react/16.8.0/react.production.min"
      },
      "Env": {
        "root": "@ali/lzd-h5-utils-env",
        "umd": "//g.lazcdn.com/g/code/npm/@ali/lzd-h5-utils-env/2.2.0/index"
      },
      "Cookie": {
        "root": "@ali/lzd-h5-utils-cookie",
        "umd": "//g.lazcdn.com/g/code/npm/@ali/lzd-h5-utils-cookie/2.1.0/index"
      },
      "Logger": {
        "root": "@ali/lzd-h5-utils-logger",
        "umd": "//g.lazcdn.com/g/code/npm/@ali/lzd-h5-utils-logger/2.2.0/index"
      },
      "Mtop": {
        "root": "@ali/lzd-h5-utils-mtop",
        "umd": "//g.lazcdn.com/g/code/npm/@ali/lzd-h5-utils-mtop/2.2.2/index"
      },
      "Icon": {
        "root": "@ali/lzd-h5-utils-icon",
        "umd": "//g.lazcdn.com/g/code/npm/@ali/lzd-h5-utils-icon/1.0.12/index"
      }
    };
    
    maps["Next"] = {
        "root": "@alife/next",
        "umd": "//g.lazcdn.com/g/lzd/assets/1.2.13/next/0.19.21/next.min"
    };
    
    var key;
    for (key in maps) {
      if (maps.hasOwnProperty(key)) {
        if (window[key]) {
          define(maps[key].root, [], (function (key) {
            return window[key];
          })(key));
        }
        else {
          paths[maps[key].root] = maps[key].umd;
        }
      }
    }
    require.config({
      paths: paths,
      waitSeconds: 0
    });
