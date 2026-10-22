#include <stdio.h>

/* 对应 python_control_flow.py：条件与循环，跟踪变量的变化。 */
int main(void) {
    int total = 0;
    for (int i = 1; i <= 5; i++) {
        if (i % 2 == 0) {
            printf("跳过偶数 %d\n", i);
            continue;
        }
        total += i;
    }
    printf("1..5 中奇数之和 = %d\n", total);
    return 0;
}
