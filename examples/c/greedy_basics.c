/* 对应 greedy_basics.py
 * 贪心法：找零时每步取当前可用的最大面额。
 * 注意：面额满足「较大者是小者的整数倍」时才是最优；否则可能非最优。
 */
#include <stdio.h>

static int greedy_change(int amount) {
  int coins[] = {25, 10, 5, 1};
  int count = 0;
  for (int i = 0; i < 4; i++) {
    int take = amount / coins[i];
    count += take;
    amount -= take * coins[i];
  }
  return count;
}

int main(void) {
  printf("凑 30 分需要硬币数： %d\n", greedy_change(30));
  return 0;
}
