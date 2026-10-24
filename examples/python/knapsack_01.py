def validate(weights, values, capacity):
    if len(weights)!=len(values) or capacity<0 or any(w<=0 for w in weights) or any(v<0 for v in values):
        raise ValueError("matching arrays, positive weights, nonnegative values/capacity required")


def knapsack_table(weights, values, capacity):
    validate(weights,values,capacity)
    dp=[[0]*(capacity+1) for _ in range(len(weights)+1)]
    for i,(weight,value) in enumerate(zip(weights,values),1):
        for c in range(capacity+1):
            dp[i][c]=dp[i-1][c]
            if weight<=c:
                dp[i][c]=max(dp[i][c],dp[i-1][c-weight]+value)
    return dp[-1][-1]


def knapsack(weights, values, capacity):
    validate(weights,values,capacity)
    dp=[0]*(capacity+1)
    for weight,value in zip(weights,values):
        for c in range(capacity,weight-1,-1):
            dp[c]=max(dp[c],dp[c-weight]+value)
    return dp[capacity]


assert knapsack([2,3,4],[4,5,7],5)==9
assert knapsack([2],[3],4)==3
assert knapsack([],[],0)==0
for cap in range(9):
    weights,values=[2,3,4],[4,5,7]
    best=max(sum(values[i] for i in range(3) if mask>>i&1) for mask in range(8) if sum(weights[i] for i in range(3) if mask>>i&1)<=cap)
    assert knapsack(weights,values,cap)==knapsack_table(weights,values,cap)==best
print("0/1 背包最大价值：",knapsack([2,3,4],[4,5,7],5))
