#include <assert.h>
#include <stdbool.h>
#include <stdio.h>
typedef struct { int from, to, weight; } Edge;
typedef struct { int to, weight, next; } Arc;
int main(void) {
    Edge edges[] = {{0,1,1},{1,2,1}};
    bool exists[4][4] = {{false}};
    int weight[4][4] = {{0}}, head[4] = {-1,-1,-1,-1};
    Arc arcs[4]; int used = 0;
    for (int i = 0; i < 2; i++) {
        int u=edges[i].from, v=edges[i].to, w=edges[i].weight;
        exists[u][v]=exists[v][u]=true;
        weight[u][v]=weight[v][u]=w;
        arcs[used]=(Arc){v,w,head[u]}; head[u]=used++;
        arcs[used]=(Arc){u,w,head[v]}; head[v]=used++;
    }
    assert(!exists[0][2] && head[3] == -1 && used == 4);
    assert(weight[0][1] == 1);
    for (int v=0;v<4;v++) {
        printf("%c:", 'A'+v);
        for(int p=head[v];p!=-1;p=arcs[p].next) printf(" %c(%d)",'A'+arcs[p].to,arcs[p].weight);
        puts("");
    }
    return 0;
}
