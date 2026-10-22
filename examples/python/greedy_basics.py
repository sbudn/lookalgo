coins = [25, 10, 5, 1]

def greedy_change(amount):
    count = 0
    for coin in coins:
        take = amount // coin
        count += take
        amount -= take * coin
    return count

print("凑 30 分需要硬币数：", greedy_change(30))
