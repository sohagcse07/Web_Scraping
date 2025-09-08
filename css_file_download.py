import requests

# Read extracted CSS links from file
with open("daraz_css_links.txt", "r", encoding="utf-8") as f:
    css_links = f.read().splitlines()

for url in css_links:
    # If link starts with // add https:
    if url.startswith("//"):
        url = "https:" + url

    filename = url.split("/")[-1].split("?")[0]  # clean filename

    try:
        response = requests.get(url, timeout=10)
        if response.status_code == 200:
            with open(filename, "w", encoding="utf-8") as f:
                f.write(response.text)
            print(f"✅ Saved: {filename}")
        else:
            print(f"❌ Failed: {url}")
    except Exception as e:
        print(f"⚠️ Error downloading {url}: {e}")


# if i want a single line of url css 
# import requests

# css_url = "https://laz-img-cdn.alicdn.com/tfs/TB1.css"
# filename = css_url.split("/")[-1]

# response = requests.get(css_url)

# if response.status_code == 200:
#     with open(filename, "w", encoding="utf-8") as f:
#         f.write(response.text)
#     print(f"✅ Saved: {filename}")

