#include <stdio.h>

/* 对应 matrix_operations.py：相加、转置与相乘的下标规律。 */
#define N 2

static void print_matrix(const char *name, int m[N][N]) {
    printf("%s：", name);
    for (int i = 0; i < N; i++) {
        printf("[");
        for (int j = 0; j < N; j++) {
            printf("%d", m[i][j]);
            if (j < N - 1) printf(", ");
        }
        printf("]%s", i < N - 1 ? " " : "\n");
    }
}

int main(void) {
    int a[N][N] = {{1, 2}, {3, 4}};
    int b[N][N] = {{5, 6}, {7, 8}};
    int added[N][N];
    int transposed[N][N];
    int product[N][N];

    /* 加法：位置对位置 */
    for (int i = 0; i < N; i++) {
        for (int j = 0; j < N; j++) {
            added[i][j] = a[i][j] + b[i][j];
        }
    }

    /* 转置：下标互换 */
    for (int i = 0; i < N; i++) {
        for (int j = 0; j < N; j++) {
            transposed[j][i] = a[i][j];
        }
    }

    /* 乘法：A 的行与 B 的列配对求内积，三重循环 */
    for (int i = 0; i < N; i++) {
        for (int j = 0; j < N; j++) {
            int sum = 0;
            for (int k = 0; k < N; k++) {
                sum += a[i][k] * b[k][j];
            }
            product[i][j] = sum;
        }
    }

    print_matrix("相加", added);
    print_matrix("转置", transposed);
    print_matrix("相乘", product);
    return 0;
}
