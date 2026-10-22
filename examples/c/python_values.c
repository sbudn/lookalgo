#include <stdio.h>

/* 对应 python_values.py：给数据起名字、按索引读写。 */
int main(void) {
    int scores[3] = {60, 80, 90};
    scores[1] = 85;
    printf("scores = [%d, %d, %d]\n", scores[0], scores[1], scores[2]);
    printf("scores[1] 从 80 变为 85\n");
    return 0;
}
