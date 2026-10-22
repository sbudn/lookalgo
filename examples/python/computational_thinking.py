text = "to be or not to be that is the question"
counts = {}
for word in text.split():
    counts[word] = counts.get(word, 0) + 1
top = max(counts, key=counts.get)
print("不同单词数：", len(counts))
print("出现最多的单词：", top, counts[top])
