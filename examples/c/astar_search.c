#include <assert.h>
#include <limits.h>
#include <stdio.h>
#define INF (INT_MAX/4)
static int astar(int graph[4][4],const int *h,int start,int goal,int *parent) {
    int g[4]={INF,INF,INF,INF},closed[4]={0};g[start]=0;
    for(int i=0;i<4;i++)parent[i]=-1;
    for(;;) {
        int best=-1;
        for(int v=0;v<4;v++)if(!closed[v] && g[v]<INF && (best==-1 || g[v]+h[v]<g[best]+h[best]))best=v;
        if(best==-1)return INF;
        if(best==goal)return g[best];
        closed[best]=1;
        for(int v=0;v<4;v++)if(graph[best][v]<INF) {
            assert(graph[best][v]>=0);
            int candidate=g[best]+graph[best][v];
            if(candidate<g[v]) { g[v]=candidate;parent[v]=best;closed[v]=0; }
        }
    }
}
int main(void) {
    int graph[4][4]={{INF,1,4,INF},{INF,INF,2,5},{INF,INF,INF,1},{INF,INF,INF,INF}};
    int h[]={3,2,1,0},parent[4],path[4],used=0;
    int cost=astar(graph,h,0,3,parent);assert(cost==4);
    for(int v=3;v!=-1;v=parent[v])path[used++]=v;
    printf("cost %d; path:",cost);
    for(int i=used-1;i>=0;i--)printf(" %c",'A'+path[i]);puts("");
    assert(used==4);return 0;
}
