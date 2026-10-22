#include <stdio.h>

/* 对应 merge_sort.py：合并两个有序子数组，是归并排序的核心一步。 */
void merge(const int left[], int left_len, const int right[], int right_len, int out[]) {
    int i = 0, j = 0, k = 0;
    while (i < left_len && j < right_len) {
        if (left[i] <= right[j]) {
            out[k++] = left[i++];
        } else {
            out[k++] = right[j++];
        }
    }
    while (i < left_len) out[k++] = left[i++];
    while (j < right_len) out[k++] = right[j++];
}

void print_array(const int values[], int length) {
    printf("[");
    for (int i = 0; i < length; i++) {
        printf("%s%d", i ? ", " : "", values[i]);
    }
    printf("]\n");
}

int main(void) {
    int left[2] = {1, 3};
    int right[2] = {2, 4};
    int out[4];
    merge(left, 2, right, 2, out);
    print_array(out, 4); /* [1, 2, 3, 4] */
    return 0;
}
