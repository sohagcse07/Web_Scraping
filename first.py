import requests
from bs4 import BeautifulSoup
url = "https://quotes.toscrape.com/"

response = requests.get(url)

response.content
# print (response.text)


# with open ( "file.html" , "w") as f:
#     f.write(response.text)


soup = BeautifulSoup( response.content, "html.parser")


# print (soup.prettify)

# soup.title

# print ( soup.title)
# Tag

tag = soup.html

# tag = soup.p

# print(tag)
# all_p = soup.find_all("p")
# print(all_p[0].string)   # প্রথম p tag এর টেক্সট
# print(all_p[1].string)   # দ্বিতীয় p tag এর টেক্সট
# print(all_p[-1].string)  # লাস্ট p tag এর টেক্সট


# tag = soup.a

# print(tag)

# tag = soup.h1

# print(tag)

#  NavigableString

tag = soup.p.string
print(tag)