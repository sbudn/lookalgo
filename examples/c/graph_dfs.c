#include <stdio.h>

/* 对应 graph_dfs.py：用递归（隐式调用栈）深入，走不通再回退。 */
int adjacency[4][2] = {
    {1, 2}, /* A -> B, C */
    {0, 3}, /* B -> A, D */
    {0, 3}, /* C -> A, D */
    {1, 2}, /* D -> B, C */
};
char names[4] = {'A', 'B', 'C', 'D'};
int visited[4];

void dfs(int node) {
    if (visited[node]) {
        return;
    }
    visited[node] = 1;
    printf(" %c", names[node]);
    for (int i = 0; i < 2; i++) {
        dfs(adjacency[node][i]);
    }
}

int main(void) {
    printf("DFS 访问顺序：");
    dfs(0);
    printf("\n");
    return 0;
}
