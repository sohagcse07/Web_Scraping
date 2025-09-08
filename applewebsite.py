import os
import time
import requests
from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.common.by import By
from webdriver_manager.chrome import ChromeDriverManager


url = "https://www.apple.com/ipad-air/"

options = webdriver.ChromeOptions()
options.add_argument("--headless")
driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=options)

driver.get(url)
time.sleep(5)  

# ---- Extract image URLs ----
images = []
img_elements = driver.find_elements(By.TAG_NAME, "img")
for img in img_elements:
    src = img.get_attribute("src")
    if src and src.startswith("https"):
        images.append(src)

# ---- Extract headings ----
headings = []
for tag in ["h1", "h2", "h3"]:
    elems = driver.find_elements(By.TAG_NAME, tag)
    for e in elems:
        text = e.text.strip()
        if text:
            headings.append(text)

driver.quit()

# ---- Save images in folder ----
folder_name = "apple_images"
os.makedirs(folder_name, exist_ok=True)

for i, img_url in enumerate(images, start=1):
    try:
        img_data = requests.get(img_url).content
        file_path = os.path.join(folder_name, f"image_{i}.jpg")
        with open(file_path, "wb") as f:
            f.write(img_data)
        print(f"✅ Saved {file_path}")
    except Exception as e:
        print(f"❌ Failed to save {img_url}: {e}")

# ---- Print headings ----
print("\n📝 Headings Found:")
for h in headings:
    print("-", h)

print(f"\nTotal {len(images)} images downloaded in '{folder_name}' folder.")
