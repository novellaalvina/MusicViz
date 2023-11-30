import numpy as np
import matplotlib.pyplot as plt
import pandas as pd
from collections import defaultdict
import json

yearLyrics = ...  

wordDictionary = {
    "decade": 0,
    "word": "",
    "count": 0,
    "radius": 0
}

wordDictionary = {
    1950: defaultdict(int),
    1960: defaultdict(int),
    1970: defaultdict(int),
    1980: defaultdict(int),
    1990: defaultdict(int),
    2000: defaultdict(int),
    2010: defaultdict(int)
}
    
musicData = 'Data/tcc_ceds_music.csv'
dfMusic = pd.read_csv(musicData)
yearLyrics = dfMusic.iloc[:, [3, 5]].values

for line in yearLyrics:
    decade = line[0] - line[0] % 10
    words = line[1].split()
    for word in words:
        wordDictionary[decade][word] += 1

for key in wordDictionary:
    topWordsCount = int (len(wordDictionary[key]) / 100)
    topWordsCount = int (topWordsCount - topWordsCount % 5)
    wordDictionary[key] = dict(sorted(wordDictionary[key].items(), key=lambda item: item[1], reverse = True)[:topWordsCount])
    largestRadius = int (topWordsCount / 5)

    count = 0
    for words in wordDictionary[key]:
        wordDictionary[key][words] = [wordDictionary[key][words], largestRadius]
        count += 1
        largestRadius, count = (largestRadius - 1, 0) if count == 5 else (largestRadius, count)

with open("Data/wordDistribution.json", "w") as outfile: 
    outfile.write(json.dumps(wordDictionary, indent=4))

print(0)