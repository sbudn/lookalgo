#include <stdio.h>
#include <stdlib.h>

/* 对应 eight_queens.py：逐行放皇后，冲突即剪枝，回溯枚举全部解。 */

enum { N = 4 };

static int queens[N];
static int solution_count = 0;
static int first_solution[N];
static int have_first = 0;

static int safe(int row, int col) {
    for (int r = 0; r < row; r++) {
        int c = queens[r];
        if (c == col || abs(r - row) == abs(c - col)) {
            return 0; /* 同列或同对角线，剪掉 */
        }
    }
    return 1;
}

static void place(int row) {
    if (row == N) {
        if (!have_first) {
            for (int i = 0; i < N; i++) {
                first_solution[i] = queens[i];
            }
            have_first = 1;
        }
        solution_count++;
        return;
    }
    for (int col = 0; col < N; col++) {
        if (safe(row, col)) {
            queens[row] = col; /* 放置；下一轮覆盖即撤销 */
            place(row + 1);
        }
    }
}

int main(void) {
    place(0);
    printf("4 皇后解的个数： %d\n", solution_count);
    printf("第一个解（各行皇后的列号）： [");
    for (int i = 0; i < N; i++) {
        printf(i == 0 ? "%d" : ", %d", first_solution[i]);
    }
    printf("]\n");
    return 0;
}
