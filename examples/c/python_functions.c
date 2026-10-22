#include <stdio.h>

/* 对应 python_functions.py：函数、参数与返回值。 */
int add(int a, int b) {
    return a + b;
}

int main(void) {
    int result = add(3, 4);
    printf("add(3, 4) 返回 %d\n", result);
    return 0;
}
