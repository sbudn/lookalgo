/* 对应 sequential_search.py
 * 顺序查找：从第一个元素开始逐个比较，找到返回下标，否则返回 -1。
 */
#include <stdio.h>

static int sequential_search(const int values[], int n, int target) {
  for (int i = 0; i < n; i++) {
    if (values[i] == target) {
      return i;
    }
  }
  return -1;
}

int main(void) {
  int values[] = {4, 8, 15, 16};
  int n = (int)(sizeof(values) / sizeof(values[0]));

  printf("%d\n", sequential_search(values, n, 15));
  printf("%d\n", sequential_search(values, n, 99));
  return 0;
}
