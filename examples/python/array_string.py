def count_twos(values):
    count = 0
    for value in values:
        if value == 2:
            count += 1
    return count


print(count_twos([2, 1, 2]))  # 2
word = "cat"
for index in range(len(word)):
    print(index, word[index])
# 0 c
# 1 a
# 2 t


def find_first(values, target):
    """返回首个匹配索引或 -1，不修改输入。"""
    for index in range(len(values)):
        if values[index] == target:
            return index
    return -1


def is_palindrome(text):
    """按原样比较两端字符；空串和单字符为回文。"""
    left, right = 0, len(text) - 1
    while left < right:
        if text[left] != text[right]:
            return False
        left += 1
        right -= 1
    return True


print(find_first([4, 2, 4], 4))  # 0
print(is_palindrome("level"), is_palindrome("abca"))  # True False
assert count_twos([2, 1, 2]) == 2
assert count_twos([]) == 0
data = [4, 2, 4]
assert find_first(data, 4) == 0 and data == [4, 2, 4]
assert find_first(data, 9) == -1 and find_first([], 4) == -1
for text in ("", "a", "aa", "level"):
    assert is_palindrome(text)
for text in ("ab", "abca", "Aa"):
    assert not is_palindrome(text)
