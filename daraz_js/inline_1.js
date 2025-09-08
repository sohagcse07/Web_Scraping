
    var timings = {
      start: Date.now(),
    };
    var dataLayer = window.dataLayer || [];
    var pdpTrackingData = "{\"pdt_category\":[\"Bags and Travel\",\"Luggage\"],\"pagetype\":\"pdp\",\"pdt_discount\":\"\",\"pdt_photo\":\"https://static-01.daraz.com.bd/p/4a36bff1b0541136ce45af4298b5ccbe.jpg\",\"v_voya\":1,\"brand_name\":\"No Brand\",\"brand_id\":\"39704\",\"pdt_sku\":293301871,\"core\":{\"country\":\"BD\",\"layoutType\":\"desktop\",\"language\":\"en\",\"currencyCode\":\"BDT\"},\"seller_name\":\"\",\"pdt_simplesku\":1300643140,\"pdt_name\":\"Family size trolley bag luggage. Big size 24\\\" trolley luggage bag\",\"page\":{\"regCategoryId\":\"126000000109\",\"xParams\":\"_p_typ=pdp&_p_ispdp=1&_p_item=293301871_BD-1300643140&_p_prod=293301871&_p_sku=1300643140&_p_slr=\"},\"supplier_id\":\"\",\"pdt_price\":\"৳ 2,200\",\"extraInfo\":{\"supportPcRevamp\":\"0\",\"traceId\":\"21010b7817569558154977698e5e9d\"}}";
    try {
      pdpTrackingData = JSON.parse(pdpTrackingData);
      pdpTrackingData.v_voya = false;
      dataLayer.push(pdpTrackingData);
      dataLayer.push({
        gtm_enable: true, 
        v_voya: false
      });
    } catch (e) {
      if (window.console) {
        console.log(e);
      }
    }
    /**
     * 支持beacon aplus script
     */
    var siteNameForApluPluginLoader = "Daraz";

  