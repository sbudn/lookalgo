#include <assert.h>
#include <stdbool.h>
#include <stdio.h>
#define INF 1000000000000LL
typedef struct { int from,to,weight; } Edge;
static bool bellman_ford(const Edge *edges,int count,int n,int start,long long *dist,int *parent) {
    for(int v=0;v<n;v++){dist[v]=INF;parent[v]=-1;}dist[start]=0;
    for(int round=0;round<n-1;round++) {
        long long next[n];for(int v=0;v<n;v++)next[v]=dist[v];bool changed=false;
        for(int i=0;i<count;i++) {
            Edge e=edges[i];
            if(dist[e.from]!=INF && dist[e.from]+e.weight<next[e.to]) {
                next[e.to]=dist[e.from]+e.weight;parent[e.to]=e.from;changed=true;
            }
        }
        for(int v=0;v<n;v++)dist[v]=next[v];if(!changed)break;
    }
    for(int i=0;i<count;i++){Edge e=edges[i];if(dist[e.from]!=INF && dist[e.from]+e.weight<dist[e.to])return false;}
    return true;
}
int main(void) {
    Edge edges[]={{0,1,4},{0,2,5},{1,2,-2},{2,1,1}};
    long long dist[3];int parent[3];
    assert(bellman_ford(edges,3,3,0,dist,parent) && dist[2]==2);
    printf("distance to B: %lld\n",dist[2]);
    assert(!bellman_ford(edges,4,3,0,dist,parent));return 0;
}
