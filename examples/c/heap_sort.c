#include <stdio.h>

/* 对应 heap_sort.py:此处用原地版——建大顶堆,逐个把堆顶换到末尾。 */

static void sift_down(int values[], int size, int index) {
    while (1) {
        int largest = index, left = 2 * index + 1, right = 2 * index + 2;
        if (left < size && values[left] > values[largest]) {
            largest = left;
        }
        if (right < size && values[right] > values[largest]) {
            largest = right;
        }
        if (largest == index) {
            break;
        }
        int tmp = values[index]; values[index] = values[largest]; values[largest] = tmp;
        index = largest;
    }
}

static void heap_sort(int values[], int n) {
    for (int i = n / 2 - 1; i >= 0; i--) {  /* 自底向上建大顶堆 */
        sift_down(values, n, i);
    }
    for (int size = n; size > 1; size--) {
        int tmp = values[0]; values[0] = values[size - 1]; values[size - 1] = tmp;
        sift_down(values, size - 1, 0);     /* 有效区缩小一格后重新下滤 */
    }
}

int main(void) {
    int values[4] = {7, 2, 9, 4};
    heap_sort(values, 4);
    printf("[");
    for (int i = 0; i < 4; i++) {
        printf(i == 0 ? "%d" : ", %d", values[i]);
    }
    printf("]\n");
    return 0;
}
