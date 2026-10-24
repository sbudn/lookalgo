def prefix_function(pattern):
    pi = [0] * len(pattern)
    for i in range(1,len(pattern)):
        j = pi[i-1]
        while j and pattern[i] != pattern[j]:
            j = pi[j-1]
        if pattern[i] == pattern[j]:
            j += 1
        pi[i] = j
    return pi


def kmp_find_all(text, pattern):
    if not pattern:
        return list(range(len(text)+1))
    pi, matches, j = prefix_function(pattern), [], 0
    for i,char in enumerate(text):
        while j and char != pattern[j]:
            j = pi[j-1]
        if char == pattern[j]:
            j += 1
        if j == len(pattern):
            matches.append(i-len(pattern)+1)
            j = pi[j-1]
    return matches


assert prefix_function("ababaca") == [0,0,1,2,3,0,1]
assert kmp_find_all("ababa","aba") == [0,2]
assert kmp_find_all("aaaa","aaa") == [0,1]
assert kmp_find_all("abc","") == [0,1,2,3]
assert kmp_find_all("","a") == []
print("pi：",prefix_function("aba"),"匹配：",kmp_find_all("ababa","aba"))
