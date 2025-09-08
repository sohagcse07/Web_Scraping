import os
import time
import requests
from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.common.by import By
from webdriver_manager.chrome import ChromeDriverManager

# Google Play Event URL
url = "https://play.google.com/store/apps/eventdetails/4832165313174789277?hl=en"

# Setup Chrome (headless)
options = webdriver.ChromeOptions()
options.add_argument("--headless")
driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=options)

driver.get(url)
time.sleep(5)  # wait for page load

# ---- Extract Game Title ----
game_title = driver.title.strip()
game_name = ""
try:
    h1_elem = driver.find_element(By.TAG_NAME, "h1")
    game_name = h1_elem.text.strip()
except:
    pass

# ---- Save game info into txt file ----
with open("game_info.txt", "w", encoding="utf-8") as f:
    f.write(f"Page Title: {game_title}\n")
    f.write(f"Game Name: {game_name}\n")

print("✅ Saved game info in game_info.txt")

# ---- Extract only screenshots (ignore icons/logos) ----
imgs = driver.find_elements(By.TAG_NAME, "img")
screenshot_urls = []
for img in imgs:
    src = img.get_attribute("src")
    # filter: keep large screenshot images only, ignore icons/logos (usually small size)
    if src and "https://" in src and ("=w" in src or "=h" in src):  # google play uses =w/h params for ss
        if "icon" not in src.lower() and "logo" not in src.lower():
            screenshot_urls.append(src)

driver.quit()

# ---- Save screenshots in folder ----
folder_name = "screenshots"
os.makedirs(folder_name, exist_ok=True)

for i, img_url in enumerate(screenshot_urls, start=1):
    try:
        resp = requests.get(img_url, timeout=10)
        if resp.status_code == 200:
            fname = os.path.join(folder_name, f"screenshot_{i}.jpg")
            with open(fname, "wb") as f:
                f.write(resp.content)
            print(f"✅ Saved {fname}")
    except Exception as e:
        print(f"❌ Error saving {img_url}: {e}")

print(f"\nTotal {len(screenshot_urls)} screenshots downloaded in '{folder_name}' folder.")
