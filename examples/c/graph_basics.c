#include <stdio.h>

/* 对应 graph_basics.py：邻接矩阵表示无向图，1 表示有边。 */
int main(void) {
    int matrix[5][5] = {
        {0, 1, 1, 0, 0}, /* A */
        {1, 0, 0, 1, 0}, /* B */
        {1, 0, 0, 1, 0}, /* C */
        {0, 1, 1, 0, 0}, /* D */
        {0, 0, 0, 0, 0}, /* E */
    };
    char names[5] = {'A', 'B', 'C', 'D', 'E'};
    for (int i = 0; i < 5; i++) {
        printf("%c -> [", names[i]);
        int first = 1;
        for (int j = 0; j < 5; j++) {
            if (matrix[i][j]) {
                printf("%s%c", first ? "" : " ", names[j]);
                first = 0;
            }
        }
        printf("]\n");
    }
    return 0;
}
