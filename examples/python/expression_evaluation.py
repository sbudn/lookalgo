def eval_postfix(tokens):
    stack = []
    for token in tokens:
        if token in ("+", "-", "*"):
            b, a = stack.pop(), stack.pop()
            stack.append(a + b if token == "+" else a - b if token == "-" else a * b)
        else:
            stack.append(int(token))
    return stack[0]

def eval_prefix(tokens):
    stack = []
    for token in reversed(tokens):
        if token in ("+", "-", "*"):
            a, b = stack.pop(), stack.pop()
            stack.append(a + b if token == "+" else a - b if token == "-" else a * b)
        else:
            stack.append(int(token))
    return stack[0]

print("后序 3 4 2 * + =", eval_postfix(["3", "4", "2", "*", "+"]))
print("前序 + 3 * 4 2 =", eval_prefix(["+", "3", "*", "4", "2"]))
