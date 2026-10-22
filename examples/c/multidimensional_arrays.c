#include <stdio.h>

/* 对应 multidimensional_arrays.py：嵌套循环逐层访问二维与三维数组。 */
int main(void) {
    int grid[2][3] = {{1, 2, 3}, {4, 5, 6}};
    printf("行数 × 列数： %d %d\n", 2, 3);

    /* 外层管行，内层管列，逐个累加 */
    int total = 0;
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) {
            total += grid[i][j];
        }
    }
    printf("全部元素和： %d\n", total);

    /* i 选层、j 选行、k 选行内的位置 */
    int cube[2][2][2] = {{{0, 1}, {2, 3}}, {{4, 5}, {6, 7}}};
    printf("cube[1][0][1] = %d\n", cube[1][0][1]);
    return 0;
}
