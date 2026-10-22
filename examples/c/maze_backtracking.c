#include <stdio.h>
#include <stdbool.h>

/* 对应 maze_backtracking.py：走不通就退回来，标记防兜圈，失败恢复现场。 */

enum { ROWS = 3, COLS = 3 };

static int maze[ROWS][COLS] = {
    {1, 1, 0},
    {0, 1, 0},
    {0, 1, 1},
};

static const int dirs[2][2] = {{1, 0}, {0, 1}}; /* 先下，后右 */

static int path[ROWS * COLS][2];
static int path_len = 0;

static bool escape(int row, int col) {
    if (row < 0 || col < 0 || row >= ROWS || col >= COLS) {
        return false; /* 闸门一：越界 */
    }
    if (maze[row][col] != 1) {
        return false; /* 闸门二：墙或已走 */
    }
    path[path_len][0] = row; /* 记入路径 */
    path[path_len][1] = col;
    path_len++;
    if (row == ROWS - 1 && col == COLS - 1) {
        return true; /* 出口：True 逐层上抛，路径保留 */
    }
    maze[row][col] = 2; /* 标记已走，防止兜圈 */
    for (int d = 0; d < 2; d++) {
        if (escape(row + dirs[d][0], col + dirs[d][1])) {
            return true;
        }
    }
    maze[row][col] = 1; /* 回溯：恢复现场 */
    path_len--;         /* 路径同步弹出 */
    return false;
}

int main(void) {
    printf("能逃脱： %s\n", escape(0, 0) ? "True" : "False");
    printf("路径： [");
    for (int i = 0; i < path_len; i++) {
        printf(i == 0 ? "(%d, %d)" : ", (%d, %d)", path[i][0], path[i][1]);
    }
    printf("]\n");
    return 0;
}
