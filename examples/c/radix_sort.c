#include <stdio.h>

/* 对应 radix_sort.py:从低位到高位,每轮稳定分桶收集。 */

static void radix_sort(int values[], int n) {
    int max = 0;
    for (int i = 0; i < n; i++) {
        if (values[i] > max) {
            max = values[i];
        }
    }

    int buffer[8];
    for (int place = 1; place <= max && place > 0; place *= 10) {
        int count[10] = {0};
        for (int i = 0; i < n; i++) {          /* 统计每位出现次数 */
            count[values[i] / place % 10]++;
        }
        for (int d = 1; d < 10; d++) {          /* 前缀和:确定各桶起始位置 */
            count[d] += count[d - 1];
        }
        for (int i = n - 1; i >= 0; i--) {      /* 倒序放入 buffer 保证稳定 */
            int digit = values[i] / place % 10;
            buffer[--count[digit]] = values[i];
        }
        for (int i = 0; i < n; i++) {
            values[i] = buffer[i];
        }
    }
}

int main(void) {
    int values[8] = {170, 45, 75, 90, 802, 24, 2, 66};
    radix_sort(values, 8);
    printf("[");
    for (int i = 0; i < 8; i++) {
        printf(i == 0 ? "%d" : ", %d", values[i]);
    }
    printf("]\n");
    return 0;
}
