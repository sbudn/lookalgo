#include <stdio.h>

/* 对应 quick_sort.py:分区 + 递归,这里用 Lomuto 原地分区。 */

static void quick_sort_range(int values[], int low, int high) {
    if (low >= high) {
        return;
    }
    int pivot = values[high];  /* 取末元素作基准 */
    int i = low;               /* i 指向“小于区”的下一个空位 */
    for (int j = low; j < high; j++) {
        if (values[j] <= pivot) {
            int tmp = values[i]; values[i] = values[j]; values[j] = tmp;
            i++;
        }
    }
    int tmp = values[i]; values[i] = values[high]; values[high] = tmp;
    quick_sort_range(values, low, i - 1);
    quick_sort_range(values, i + 1, high);
}

int main(void) {
    int values[5] = {6, 2, 8, 1, 5};
    quick_sort_range(values, 0, 4);
    printf("[");
    for (int i = 0; i < 5; i++) {
        printf(i == 0 ? "%d" : ", %d", values[i]);
    }
    printf("]\n");
    return 0;
}
