
    require(['//o.alicdn.com/lzdfe/lzd-h5-itrace/index.js'], function(iLogger) {
      try {
        window.iLogger = iLogger;
        window.__wpk = iLogger.iLoggerIntegrate({
          pid: 'ntccikh9-c1mxofok',
          cid: 'pdp-pc-revamp-daraz',
          rel:  '',
          cluster: 'intl',
        });
      } catch (e) {
        console.error('init wpkReporter fail', e);
      }
      return null;
    });
  