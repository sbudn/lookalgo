/* 对应 enumeration_basics.py
 * 枚举法：圈定 2~29 的范围，用试除法逐个验证质数。
 */
#include <stdio.h>

static int is_prime(int n) {
  if (n < 2) {
    return 0;
  }
  int d = 2;
  while (d * d <= n) {
    if (n % d == 0) {
      return 0;
    }
    d += 1;
  }
  return 1;
}

int main(void) {
  printf("30 以内的质数： [");
  int first = 1;
  for (int n = 2; n < 30; n++) {
    if (is_prime(n)) {
      if (!first) printf(", ");
      printf("%d", n);
      first = 0;
    }
  }
  printf("]\n");
  return 0;
}
