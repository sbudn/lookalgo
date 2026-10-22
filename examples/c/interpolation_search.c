/* 对应 interpolation_search.py
 * 插值查找：在近似均匀分布的有序数组中，按数值比例估算探测位置。
 */
#include <stdio.h>

static int interpolation_search(const int values[], int n, int target) {
  int low = 0, high = n - 1;
  while (low <= high && values[low] <= target && target <= values[high]) {
    if (values[high] == values[low]) {
      break; /* 区间内所有值相同，无法插值 */
    }
    int pos = low + (target - values[low]) * (high - low) / (values[high] - values[low]);
    if (values[pos] == target) {
      return pos;
    }
    if (values[pos] < target) {
      low = pos + 1;
    } else {
      high = pos - 1;
    }
  }
  return -1;
}

int main(void) {
  int data[] = {10, 20, 30, 40, 50};
  int n = (int)(sizeof(data) / sizeof(data[0]));

  printf("找 40： %d\n", interpolation_search(data, n, 40));
  printf("找 35： %d\n", interpolation_search(data, n, 35));
  return 0;
}
