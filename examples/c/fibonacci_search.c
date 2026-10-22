/* 对应 fibonacci_search.py
 * 斐波那契查找：用黄金分割（斐波那契数）切分区间，切点只做加减。
 */
#include <stdio.h>

static int fibonacci_search(const int values[], int n, int target) {
  if (n == 0) {
    return -1;
  }
  int fibs[64];
  fibs[0] = 1;
  fibs[1] = 1;
  int count = 2;
  while (fibs[count - 1] < n) {
    fibs[count] = fibs[count - 1] + fibs[count - 2];
    count++;
  }

  int offset = -1;
  int k = count - 1;
  while (k > 0) {
    int index = offset + fibs[k - 1];
    if (index > n - 1) {
      index = n - 1;
    }
    if (values[index] < target) {
      offset = index;
      k -= 2;
    } else if (values[index] > target) {
      k -= 1;
    } else {
      return index;
    }
  }
  return -1;
}

int main(void) {
  int data[] = {10, 20, 30, 40, 50, 60, 70, 80};
  int n = (int)(sizeof(data) / sizeof(data[0]));

  printf("找 60： %d\n", fibonacci_search(data, n, 60));
  printf("找 10： %d\n", fibonacci_search(data, n, 10));
  printf("找 100： %d\n", fibonacci_search(data, n, 100));
  return 0;
}
