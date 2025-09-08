from bs4 import BeautifulSoup

html = "<p>Hello Sohag!</p>"
soup = BeautifulSoup(html, "html.parser")

tag = soup.p        # <p>Hello Sohag!</p>
text = tag.string   # 'Hello Sohag!'

print(type(tag))    # <class 'bs4.element.Tag'>
print(type(text))   # <class 'bs4.element.NavigableString'>