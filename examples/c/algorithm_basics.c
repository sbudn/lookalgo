#include <stdio.h>
#include <stdbool.h>

/* 对应 algorithm_basics.py：空输入没有最大值，用 ok 表达 None 的含义。 */
bool find_max(const int *values, int length, int *largest) {
    if (length <= 0) {
        return false;
    }
    *largest = values[0];
    for (int i = 1; i < length; i++) {
        if (values[i] > *largest) {
            *largest = values[i];
        }
    }
    return true;
}

int main(void) {
    int values[2] = {-3, -1};
    int largest = 0;
    if (find_max(values, 2, &largest)) {
        printf("max([-3, -1]) = %d\n", largest);
    }
    if (!find_max(values, 0, &largest)) {
        printf("空输入：没有最大值（对应 Python 的 None）\n");
    }
    return 0;
}
