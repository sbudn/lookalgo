#include <stdio.h>

/* 对应 array_polynomial.py：系数数组表示多项式，加法与秦九韶求值。 */
#define LEN 3 /* 最高次数 + 1 */

int main(void) {
    int p[LEN] = {2, 0, 3}; /* 2 + 0x + 3x^2 */
    int q[LEN] = {1, 4, 0}; /* 1 + 4x */

    /* 加法：下标即指数，同下标相加即同类项合并 */
    int added[LEN];
    for (int i = 0; i < LEN; i++) {
        added[i] = p[i] + q[i];
    }
    printf("和的系数：");
    for (int i = 0; i < LEN; i++) {
        printf("%d ", added[i]);
    }
    printf("\n");

    /* 秦九韶算法：从最高次系数往回，每轮 result = result*x + c */
    int x = 2;
    int result = 0;
    for (int i = LEN - 1; i >= 0; i--) {
        result = result * x + p[i];
    }
    printf("p(2) = %d\n", result);
    return 0;
}
