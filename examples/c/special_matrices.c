#include <stdio.h>

/* 对应 special_matrices.py：稀疏矩阵三元组压缩与上三角计数、压缩映射。 */
#define N 3

int main(void) {
    int matrix[N][N] = {{0, 0, 5}, {0, 8, 0}, {3, 0, 0}};

    /* 扫描加登记：只存非零项的 (行, 列, 值) */
    int rows[N * N], cols[N * N], values[N * N];
    int t = 0;
    for (int i = 0; i < N; i++) {
        for (int j = 0; j < N; j++) {
            if (matrix[i][j] != 0) {
                rows[t] = i;
                cols[t] = j;
                values[t] = matrix[i][j];
                t++;
            }
        }
    }
    printf("非零三元组：");
    for (int i = 0; i < t; i++) {
        printf("(%d, %d, %d)", rows[i], cols[i], values[i]);
        if (i < t - 1) printf(", ");
    }
    printf("\n压缩后只存 %d 项（原 %d 格）\n", t, N * N);

    /* 上三角（含对角线）有效格数：n + (n-1) + ... + 1 */
    int upper = 0;
    for (int i = 0; i < N; i++) {
        upper += N - i;
    }
    printf("3 阶上三角元素个数： %d\n", upper);

    /* 上三角压缩映射：k = i*n - i*(i-1)/2 + (j-i)，j >= i 才有效 */
    int upper_matrix[N][N] = {{1, 2, 3}, {0, 4, 5}, {0, 0, 6}};
    int flat[N * (N + 1) / 2];
    for (int i = 0; i < N; i++) {
        for (int j = i; j < N; j++) {
            flat[i * N - i * (i - 1) / 2 + (j - i)] = upper_matrix[i][j];
        }
    }
    printf("上三角压缩到一维：");
    for (int k = 0; k < N * (N + 1) / 2; k++) {
        printf("%d ", flat[k]);
    }
    printf("\n");
    return 0;
}
