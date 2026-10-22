#include <stdio.h>

/* 对应 hanoi_tower.py：三柱汉诺塔，想动最大盘，先让上面 n-1 层整体让路。 */

static int move_count = 0;
static int first_two[2][3]; /* 记录前两步：盘号、源柱、目标柱 */

static void hanoi(int n, char source, char target, char spare) {
    if (n == 0) {
        return; /* 基例：0 层什么都不做 */
    }
    hanoi(n - 1, source, spare, target); /* 上面 n-1 层让路 */
    if (move_count < 2) {
        first_two[move_count][0] = n;
        first_two[move_count][1] = source;
        first_two[move_count][2] = target;
    }
    move_count++;                        /* 最大盘一步到位 */
    hanoi(n - 1, spare, target, source); /* n-1 层压上来 */
}

int main(void) {
    hanoi(3, 'A', 'C', 'B');
    printf("3 层移动次数： %d\n", move_count);
    printf("前两步： [(%d, %c, %c), (%d, %c, %c)]\n",
           first_two[0][0], first_two[0][1], first_two[0][2],
           first_two[1][0], first_two[1][1], first_two[1][2]);
    return 0;
}
