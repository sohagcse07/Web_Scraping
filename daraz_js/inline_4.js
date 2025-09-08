
    try {
      if (typeof window === 'object') {
        window.CROSSIMAGE_GRAYSCALE_RULE = { "bd-live-01.slatic.net": "bd-test-11.slatic.net", "bd-live-02.slatic.net": "bd-test-11.slatic.net", "bd-live-03.slatic.net": "bd-test-11.slatic.net", "bd-live.slatic.net": "bd-test-11.slatic.net" };
        window.crossimageConfig = {
          quality: 'q80'
        }
      }
    } catch (error) {
      console.log('CROSSIMAGE CONFIG ERROR');
    }
  