#include <stdio.h>

/* 对应 selection_sort.py:每轮选出剩余部分的最小值,与段首交换。 */

static void selection_sort(int values[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int smallest = i;
        for (int j = i + 1; j < n; j++) {
            if (values[j] < values[smallest]) {
                smallest = j;
            }
        }
        int tmp = values[i];
        values[i] = values[smallest];
        values[smallest] = tmp;
    }
}

int main(void) {
    int values[4] = {5, 1, 4, 2};
    selection_sort(values, 4);
    printf("[");
    for (int i = 0; i < 4; i++) {
        printf(i == 0 ? "%d" : ", %d", values[i]);
    }
    printf("]\n");
    return 0;
}
