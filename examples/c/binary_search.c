#include <stdio.h>

/* 对应 binary_search.py：每次比较排除一半的候选区间。 */
int binary_search(const int values[], int length, int target) {
    int left = 0, right = length - 1;
    while (left <= right) {
        int middle = left + (right - left) / 2;
        if (values[middle] == target) {
            return middle;
        }
        if (values[middle] < target) {
            left = middle + 1;
        } else {
            right = middle - 1;
        }
    }
    return -1;
}

int main(void) {
    int values[5] = {1, 3, 5, 7, 9};
    printf("查找 7 -> 索引 %d\n", binary_search(values, 5, 7));
    printf("查找 4 -> 索引 %d\n", binary_search(values, 5, 4));
    return 0;
}
