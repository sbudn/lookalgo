def to_postfix(tokens, *, pop_equal=True):
    output, stack = [], []
    priority = {"+": 1, "-": 1, "*": 2, "/": 2}
    for token in tokens:
        if token == "(":
            stack.append(token)
        elif token == ")":
            while stack[-1] != "(":
                output.append(stack.pop())
            stack.pop()
        elif token in priority:
            while stack and stack[-1] != "(" and (
                priority[stack[-1]] > priority[token]
                or (pop_equal and priority[stack[-1]] == priority[token])
            ):
                output.append(stack.pop())
            stack.append(token)
        else:
            output.append(token)
    while stack:
        output.append(stack.pop())
    return output

def to_prefix(tokens):
    flipped = []
    for token in reversed(tokens):
        if token == "(":
            flipped.append(")")
        elif token == ")":
            flipped.append("(")
        else:
            flipped.append(token)
    # Reverse scanning also reverses how equal-precedence operators associate.
    return list(reversed(to_postfix(flipped, pop_equal=False)))

tokens = ["(", "3", "+", "(", "4", "*", "2", ")", ")"]
print("中序：", " ".join(tokens))
print("后序：", " ".join(to_postfix(tokens)))
print("前序：", " ".join(to_prefix(tokens)))

assert to_postfix("8 - 3 - 2".split()) == "8 3 - 2 -".split()
assert to_prefix("8 - 3 - 2".split()) == "- - 8 3 2".split()
assert to_prefix("8 - ( 3 - 2 )".split()) == "- 8 - 3 2".split()
assert to_prefix("8 / 4 / 2".split()) == "/ / 8 4 2".split()
assert to_postfix("8 + 3 * 2".split()) == "8 3 2 * +".split()
assert to_postfix(["7"]) == to_prefix(["7"]) == ["7"]
assert to_postfix([]) == to_prefix([]) == []
