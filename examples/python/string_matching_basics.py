def naive_find_all(text, pattern):
    matches = []
    for start in range(len(text) - len(pattern) + 1):
        offset = 0
        while offset < len(pattern) and text[start + offset] == pattern[offset]:
            offset += 1
        if offset == len(pattern):
            matches.append(start)
    return matches


assert naive_find_all("ababa","aba") == [0,2]
assert naive_find_all("aaaa","aaa") == [0,1]
assert naive_find_all("abc","") == [0,1,2,3]
assert naive_find_all("","") == [0]
assert naive_find_all("","a") == naive_find_all("ab","abc") == []
assert naive_find_all("你好你好","你好") == [0,2]
print("全部匹配起点：",naive_find_all("ababa","aba"))
