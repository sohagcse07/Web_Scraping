import requests
from bs4 import BeautifulSoup

url = "https://naturalwrite.com/"

headers = {
    "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
                  "(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
}


response = requests.get(url, headers=headers)


if response.status_code == 200:
    # Save HTML to file
    with open("home_page.html", "w", encoding="utf-8") as f:
        f.write(response.text)
    print("✅ HTML saved to daraz_product.html")

    soup = BeautifulSoup(response.text , "html.parser")
    css_links = [link['href'] for link in soup.find_all("link", rel="stylesheet") if 'href' in link.attrs]

    with open("home_page_css.txt", "w", encoding="utf-8") as f:
        for css in css_links:
            f.write(css + "\n")

    print("✅ CSS links saved to home_page_css.txt")

else:
    print("❌ Failed to fetch page. Status code:", response.status_code)

