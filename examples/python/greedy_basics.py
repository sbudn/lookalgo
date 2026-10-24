"""活动选择可用交换论证证明；任意币值不能直接套零钱贪心。"""
def greedy_change(amount,coins=(25,10,5,1)):
    if amount<0 or any(c<=0 for c in coins):raise ValueError('invalid amount or denomination')
    count=0
    for coin in sorted(set(coins),reverse=True):
        take,amount=divmod(amount,coin);count+=take
    return count if amount==0 else None
def select_activities(activities):
    if any(start>=end for start,end in activities):raise ValueError('positive duration required')
    chosen=[];last_end=float('-inf')
    for start,end in sorted(activities,key=lambda x:x[1]):
        if start>=last_end:chosen.append((start,end));last_end=end
    return chosen
if __name__=='__main__':
    answer=select_activities([(1,4),(3,5),(0,6),(5,7),(8,9),(5,9)])
    assert len(answer)==3;print('活动选择：',answer)
    assert greedy_change(6,(4,3,1))==3 # 4+1+1；最优是 3+3，只需两枚
    assert greedy_change(3,(2,)) is None
    print('零钱反例：贪心 3 枚，最优 2 枚')
