#include <stdio.h>

/* 对应 recursion_basics.py：数到 0 到达出口，再逐层返回。 */
int countdown_sum(int n) {
    if (n == 0) {
        printf("出口：n=0，返回 0\n");
        return 0;
    }
    printf("调用 n=%d\n", n);
    int rest = countdown_sum(n - 1);
    printf("返回：n=%d 的结果 = %d\n", n, n + rest);
    return n + rest;
}

int main(void) {
    printf("countdown_sum(3) = %d\n", countdown_sum(3));
    return 0;
}
