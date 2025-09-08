
      (() => {
        const ele = document.querySelector('.lzd-nav-search');
        if(!ele) return;
        const extraParam = {
          taobao: {
            showOnlyInTaobao: true,
            onlyInTaobaoChecked: true,
          },
        }['pdp'] || {};
        window.LZD &&
          window.LZD.SearchBox &&
          window.LZD.SearchBox.init(ele, {
            lang: 'en',
            regionID: 'BD',
            submitSpm: 'gostr=/lzdpub.header.search;locaid=d_go',
            ...extraParam,
          });
      })();
    