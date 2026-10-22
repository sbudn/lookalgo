#include <stdio.h>

/* 对应 divide_and_conquer.py：分治求最大值 + 快速幂，分解、解决、合并三步走。 */

static int max_of(const int *values, int n) {
    if (n == 1) {
        return values[0]; /* 基例：单元素直接返回 */
    }
    int middle = n / 2;
    int left = max_of(values, middle);           /* 解决左段 */
    int right = max_of(values + middle, n - middle); /* 指针偏移代替切片 */
    return left > right ? left : right;          /* 合并：取较大者 */
}

static int power(int base, int exponent) {
    if (exponent == 0) {
        return 1; /* 基例 */
    }
    int half = power(base, exponent / 2);
    int square = half * half;
    return exponent % 2 ? square * base : square; /* 奇数补乘底数 */
}

int main(void) {
    int values[] = {3, 7, 1, 9, 4};
    printf("最大值： %d\n", max_of(values, 5));
    printf("2^10 = %d\n", power(2, 10));
    return 0;
}
