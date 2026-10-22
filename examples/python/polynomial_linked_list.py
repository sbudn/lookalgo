class Term:
    def __init__(self, coef, exp, next=None):
        self.coef, self.exp, self.next = coef, exp, next

def build(terms):
    head = None
    for coef, exp in reversed(terms):
        head = Term(coef, exp, head)
    return head

def to_list(head):
    out, node = [], head
    while node:
        out.append((node.coef, node.exp))
        node = node.next
    return out

def add(p, q):
    head = tail = None
    while p or q:
        if p and (not q or p.exp > q.exp):
            term = Term(p.coef, p.exp); p = p.next
        elif q and (not p or q.exp > p.exp):
            term = Term(q.coef, q.exp); q = q.next
        else:
            term = Term(p.coef + q.coef, p.exp); p, q = p.next, q.next
        if term.coef == 0:
            continue
        if tail:
            tail.next = term; tail = term
        else:
            head = tail = term
    return head

p = build([(2, 2), (3, 0)])   # 2x^2 + 3，按指数降序传入
q = build([(4, 2), (1, 1)])   # 4x^2 + x
print("p+q 的项（系数, 指数）：", to_list(add(p, q)))
