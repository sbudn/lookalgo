#include <stdio.h>

/* 对应 bubble_sort.py：相邻比较与交换，一轮把最大值送到末尾。 */
void bubble_sort(int values[], int length) {
    for (int end = length - 1; end > 0; end--) {
        int swapped = 0;
        for (int i = 0; i < end; i++) {
            if (values[i] > values[i + 1]) {
                int tmp = values[i];
                values[i] = values[i + 1];
                values[i + 1] = tmp;
                swapped = 1;
            }
        }
        if (!swapped) {
            break;
        }
    }
}

void print_array(const int values[], int length) {
    printf("[");
    for (int i = 0; i < length; i++) {
        printf("%s%d", i ? ", " : "", values[i]);
    }
    printf("]\n");
}

int main(void) {
    int values[4] = {5, 1, 4, 2};
    bubble_sort(values, 4);
    print_array(values, 4); /* [1, 2, 4, 5] */
    return 0;
}
