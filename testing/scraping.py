import requests
import re
from bs4 import BeautifulSoup
url = "https://www.apple.com/shop/buy-giftcard/giftcard"
response = requests.get(url)
soup = BeautifulSoup(response.text, "html.parser")
pattern = re.compile(r"[A-Za-z0-9]{16}")
codes = pattern.findall(soup.get_text())
print("Codes extracted: \n")
for code in codes:
    print(code)