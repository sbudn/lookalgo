#include <stdio.h>

/* 对应 complexity_basics.py：数一数基本操作的次数。 */
int main(void) {
    for (int n = 1; n <= 8; n *= 2) {
        int single = n - 1; /* 找最大值需要 n-1 次比较 */
        int double_loop = 0;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                double_loop++;
            }
        }
        printf("n=%d  单层比较 %d 次  双层累计 %d 次\n", n, single, double_loop);
    }
    return 0;
}
