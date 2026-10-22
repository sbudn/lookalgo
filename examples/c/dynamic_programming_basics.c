/* 对应 dynamic_programming_basics.py
 * 动态规划入门：用表格保存子问题答案（斐波那契），并逐行推出帕斯卡三角形。
 */
#include <stdio.h>

static void fib_table(int n, long *table) {
  for (int i = 0; i <= n; i++) {
    table[i] = 0;
  }
  if (n >= 1) {
    table[1] = 1;
  }
  for (int i = 2; i <= n; i++) {
    table[i] = table[i - 1] + table[i - 2];
  }
}

int main(void) {
  long table[11];
  fib_table(10, table);
  printf("斐波那契表： [");
  for (int i = 0; i <= 10; i++) {
    if (i > 0) printf(", ");
    printf("%ld", table[i]);
  }
  printf("]\n");

  /* 帕斯卡三角形：从 [1] 起逐行推出第 5 行 */
  int row[16], next[16];
  int len = 1;
  row[0] = 1;
  for (int step = 0; step < 4; step++) {
    next[0] = 1;
    for (int i = 0; i < len - 1; i++) {
      next[i + 1] = row[i] + row[i + 1];
    }
    next[len] = 1;
    len++;
    for (int i = 0; i < len; i++) {
      row[i] = next[i];
    }
  }
  printf("帕斯卡三角形第 5 行： [");
  for (int i = 0; i < len; i++) {
    if (i > 0) printf(", ");
    printf("%d", row[i]);
  }
  printf("]\n");
  return 0;
}
