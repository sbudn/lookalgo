"""队列存下标：过期从队首删，被支配候选从队尾删。"""
from collections import deque
def sliding_max(values, k):
    if not 1 <= k <= len(values): raise ValueError('invalid window size')
    q, out = deque(), []
    for i, value in enumerate(values):
        while q and q[0] <= i-k: q.popleft()
        while q and values[q[-1]] <= value: q.pop()
        q.append(i)
        if i >= k-1: out.append(values[q[0]])
    return out
if __name__ == '__main__':
    dq=deque([2,3]);dq.appendleft(1);dq.append(4)
    print('双端操作：',dq.popleft(),dq.pop(),list(dq))
    assert sliding_max([1,3,-1,-3,5,3,6,7],3)==[3,3,5,5,6,7]
    assert sliding_max([4,4,1,2],2)==[4,4,2]
    print(sliding_max([1,3,-1,-3,5,3,6,7],3))
