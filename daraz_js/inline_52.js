
  if ('serviceWorker' in navigator) {
    const enanbleSW = true;
    const isDaraz = true;
    if (enanbleSW && !isDaraz) {
      
      navigator.serviceWorker.register('/products/sw.js', {scope: '/products/'}).then(function (registration) {
        console.log('ServiceWorker registration successful with scope: ', registration.scope);
      }, function (err) {
        console.log('ServiceWorker registration failed: ', err);
      });
      
    } else {
      navigator.serviceWorker.getRegistrations().then(function(registrations) {
        registrations.forEach(sw => sw.unregister());
      });
    }
  }
