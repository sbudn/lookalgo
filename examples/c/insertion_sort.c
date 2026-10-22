#include <stdio.h>

/* 对应 insertion_sort.py：维护有序区间，逐个把新元素插到正确位置。 */
void insertion_sort(int values[], int length) {
    for (int i = 1; i < length; i++) {
        int current = values[i];
        int j = i;
        while (j > 0 && values[j - 1] > current) {
            values[j] = values[j - 1];
            j--;
        }
        values[j] = current;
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
    insertion_sort(values, 4);
    print_array(values, 4); /* [1, 2, 4, 5] */
    return 0;
}
