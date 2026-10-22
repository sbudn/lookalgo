LANGS = ["python", "c"]

labels = "、".join(lang.upper() for lang in LANGS)
print("同一份思想的可用实现：", labels)
print("约定：只显示已提供的语言，缺语言时不渲染空标签。")
