import requests
from bs4 import BeautifulSoup
import os

url = "https://www.daraz.com.bd/products/24-i293301871-s1300643140.html?c=&channelLpJumpArgs=&clickTrackInfo=query%253A%253Bnid%253A293301871%253Bsrc%253ALazadaMainSrp%253Brn%253A0df9504192839bbb8519a93325d630d0%253Bregion%253Abd%253Bsku%253A293301871_BD%253Bprice%253A1450%253Bclient%253Adesktop%253Bsupplier_id%253A700515699889%253Bbiz_source%253Ah5_external%253Bslot%253A23%253Butlog_bucket_id%253A470687%253Basc_category_id%253A1953%253Bitem_id%253A293301871%253Bsku_id%253A1300643140%253Bshop_id%253A249554%253BtemplateInfo%253A-1_A3_C%25231103_L%2523&freeshipping=0&fs_ab=1&fuse_fs=&lang=en&location=Chattogram&price=1.45E%203&priceCompare=skuId%3A1300643140%3Bsource%3Alazada-search-voucher%3Bsn%3A0df9504192839bbb8519a93325d630d0%3BoriginPrice%3A145000%3BdisplayPrice%3A145000%3BsinglePromotionId%3A-1%3BsingleToolCode%3AmockedSalePrice%3BvoucherPricePlugin%3A0%3Btimestamp%3A1756034754345&ratingscore=4.28&request_id=0df9504192839bbb8519a93325d630d0&review=25&sale=107&search=1&source=search&spm=a2a0e.searchlistcategory.list.23&stock=1"
headers = {"User-Agent": "Mozilla/5.0"}

response = requests.get(url, headers=headers)

if response.status_code == 200:
    soup = BeautifulSoup(response.text, "html.parser")

    # Make folder for saving JS
    os.makedirs("daraz_js", exist_ok=True)

    script_count = 0

    for script in soup.find_all("script"):
        if script.has_attr("src"):
            # External JS file
            js_url = script["src"]
            if js_url.startswith("//"):
                js_url = "https:" + js_url
            elif js_url.startswith("/"):
                js_url = url.split("/")[0] + "//" + url.split("/")[2] + js_url

            try:
                r = requests.get(js_url, timeout=10)
                if r.status_code == 200:
                    filename = f"daraz_js/external_{script_count}.js"
                    with open(filename, "w", encoding="utf-8") as f:
                        f.write(r.text)
                    print(f"✅ Saved external JS: {filename}")
            except Exception as e:
                print(f"⚠️ Error fetching {js_url}: {e}")

        else:
            # Inline JS code
            code = script.string
            if code:
                filename = f"daraz_js/inline_{script_count}.js"
                with open(filename, "w", encoding="utf-8") as f:
                    f.write(code)
                print(f"✅ Saved inline JS: {filename}")

        script_count += 1

else:
    print("❌ Failed to fetch page:", response.status_code)
