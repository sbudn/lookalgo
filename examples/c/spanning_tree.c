#include <stdio.h>

/* 对应 spanning_tree.py:DFS 顺手记录生成树的 n-1 条边。 */

enum { V = 4, MAXE = 8 };

static const char *names[V] = {"A", "B", "C", "D"};
static const int adj[V][V] = {
    /* A  B  C  D */
    {0, 1, 1, 0},
    {1, 0, 0, 1},
    {1, 0, 0, 1},
    {0, 1, 1, 0},
};

static int seen[V];
static int stack[V];
static int eu[MAXE], ev[MAXE];
static int edge_count = 0;

int main(void) {
    int top = 0;
    stack[top++] = 0;
    seen[0] = 1;

    while (top > 0) {
        int node = stack[--top];
        for (int v = 0; v < V; v++) {
            if (adj[node][v] && !seen[v]) {
                seen[v] = 1;
                eu[edge_count] = node;
                ev[edge_count] = v;
                edge_count++;
                stack[top++] = v;
            }
        }
    }

    printf("生成树边： [");
    for (int i = 0; i < edge_count; i++) {
        printf("%s(%s, %s)", i == 0 ? "" : ", ", names[eu[i]], names[ev[i]]);
    }
    printf("]\n");
    printf("边数 = %d （顶点数 − 1）\n", edge_count);
    return 0;
}
