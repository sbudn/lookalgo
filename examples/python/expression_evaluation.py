import re

PRIORITY={"+":1,"-":1,"*":2,"/":2}

def calculate(a,b,op):
    if op=="+":return a+b
    if op=="-":return a-b
    if op=="*":return a*b
    if b==0:raise ZeroDivisionError("division by zero")
    # Integer division toward zero, without conversion to float.
    quotient=abs(a)//abs(b)
    return -quotient if (a<0)!=(b<0) else quotient

def number(token):
    if not re.fullmatch(r"-?[0-9]+",token):raise ValueError("integer operand required")
    return int(token)

def eval_notation(tokens,prefix=False):
    stack=[]
    for token in reversed(tokens) if prefix else tokens:
        if token not in PRIORITY:stack.append(number(token));continue
        if len(stack)<2:raise ValueError("operator needs two operands")
        first,second=stack.pop(),stack.pop()
        a,b=(first,second) if prefix else (second,first)
        stack.append(calculate(a,b,token))
    if len(stack)!=1:raise ValueError("expression must produce one result")
    return stack[0]

def eval_postfix(tokens):return eval_notation(tokens)
def eval_prefix(tokens):return eval_notation(tokens,True)

def eval_infix(expression):
    if isinstance(expression,str):
        tokens=re.findall(r"[0-9]+|[()+*/-]",expression)
        if ''.join(tokens)!=re.sub(r"\s+","",expression):raise ValueError("unsupported character")
    else:tokens=list(expression)
    values,ops=[],[]
    expect_operand=True
    def reduce_one():
        if len(values)<2:raise ValueError("missing operand")
        b,a=values.pop(),values.pop();values.append(calculate(a,b,ops.pop()))
    for token in tokens:
        if token=="(":
            if not expect_operand:raise ValueError("missing operator")
            ops.append(token)
        elif token==")":
            if expect_operand:raise ValueError("empty or incomplete parentheses")
            while ops and ops[-1]!="(":reduce_one()
            if not ops:raise ValueError("unmatched closing parenthesis")
            ops.pop();expect_operand=False
        elif token in PRIORITY:
            if expect_operand:raise ValueError("missing operand")
            while ops and ops[-1]!="(" and PRIORITY[ops[-1]]>=PRIORITY[token]:reduce_one()
            ops.append(token);expect_operand=True
        else:
            if not expect_operand:raise ValueError("missing operator")
            values.append(number(token));expect_operand=False
    if expect_operand:raise ValueError("empty or incomplete expression")
    while ops:
        if ops[-1]=="(":raise ValueError("unmatched opening parenthesis")
        reduce_one()
    if len(values)!=1:raise ValueError("invalid expression")
    return values[0]

assert eval_postfix(["3","4","2","*","+"])==11
assert eval_prefix(["+","3","*","4","2"])==11
assert eval_infix("3 + 4 * 2")==11
assert eval_infix("8-3-2")==3 and eval_infix("(3+4)*2")==14
assert eval_postfix(["-7","2","/"])==-3
for bad in ([],["3","4"],["3","+"]):
    try:eval_postfix(bad);raise AssertionError("invalid postfix accepted")
    except ValueError:pass
for bad in ("", "3+", "3 4", "(3+4", "3+*2", "3x+2"):
    try:eval_infix(bad);raise AssertionError("invalid infix accepted")
    except ValueError:pass
try:eval_infix("3/0");raise AssertionError("zero division accepted")
except ZeroDivisionError:pass
print("中序/前序/后序：",eval_infix("3+4*2"),eval_prefix(["+","3","*","4","2"]),eval_postfix(["3","4","2","*","+"]))
