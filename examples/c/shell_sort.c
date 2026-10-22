#include <stdio.h>

/* 对应 shell_sort.py:增量折半的分组插入排序。 */

static void shell_sort(int values[], int n) {
    for (int gap = n / 2; gap > 0; gap /= 2) {
        for (int start = 0; start < gap; start++) {
            for (int i = start + gap; i < n; i += gap) {
                int current = values[i];
                int j = i;
                while (j >= gap && values[j - gap] > current) { /* 步长为 gap 的插入 */
                    values[j] = values[j - gap];
                    j -= gap;
                }
                values[j] = current;
            }
        }
    }
}

int main(void) {
    int values[8] = {8, 3, 7, 1, 6, 2, 5, 4};
    shell_sort(values, 8);
    printf("[");
    for (int i = 0; i < 8; i++) {
        printf(i == 0 ? "%d" : ", %d", values[i]);
    }
    printf("]\n");
    return 0;
}
