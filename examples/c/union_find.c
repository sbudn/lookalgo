#include <assert.h>
#include <stdbool.h>
#include <stdio.h>
typedef struct { int parent[5],size[5],components; } UnionFind;
static void init(UnionFind *u) {
    u->components=5;
    for(int i=0;i<5;i++){u->parent[i]=i;u->size[i]=1;}
}
static int find(UnionFind *u,int x) {
    assert(x>=0 && x<5);
    while(u->parent[x]!=x) { u->parent[x]=u->parent[u->parent[x]]; x=u->parent[x]; }
    return x;
}
static bool join(UnionFind *u,int a,int b) {
    a=find(u,a);b=find(u,b); if(a==b)return false;
    if(u->size[a]<u->size[b]) {int t=a;a=b;b=t;}
    u->parent[b]=a;u->size[a]+=u->size[b];u->components--;return true;
}
int main(void) {
    UnionFind u;init(&u);
    assert(join(&u,0,1) && join(&u,1,2) && join(&u,3,4));
    assert(u.components==2 && join(&u,2,4));
    assert(!join(&u,0,4) && u.components==1);
    printf("components: %d\n",u.components);return 0;
}
