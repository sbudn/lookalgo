#include <assert.h>
#include <limits.h>
#include <stdio.h>
int main(void) {
    int blocked[3][3]={{0,0,0},{0,1,0},{0,0,0}},ways[3][3]={{0}};
    int grid[3][3]={{1,3,1},{1,5,1},{4,2,1}},cost[3][3],pr[3][3],pc[3][3];
    for(int i=0;i<3;i++)for(int j=0;j<3;j++) {
        if(!blocked[i][j])ways[i][j]=(i==0 && j==0)?1:(i?ways[i-1][j]:0)+(j?ways[i][j-1]:0);
        pr[i][j]=pc[i][j]=-1;
        if(i==0 && j==0)cost[i][j]=grid[i][j];
        else {
            int best=INT_MAX;
            if(i && cost[i-1][j]<best){best=cost[i-1][j];pr[i][j]=i-1;pc[i][j]=j;}
            if(j && cost[i][j-1]<best){best=cost[i][j-1];pr[i][j]=i;pc[i][j]=j-1;}
            cost[i][j]=best+grid[i][j];
        }
    }
    assert(ways[2][2]==2 && cost[2][2]==7);
    int rows[5],cols[5],used=0,r=2,c=2;
    while(r!=-1) {rows[used]=r;cols[used++]=c;int old=r;r=pr[old][c];c=pc[old][c];}
    printf("cost: %d; path:",cost[2][2]);
    for(int i=used-1;i>=0;i--)printf(" (%d,%d)",rows[i],cols[i]);
    puts("");return 0;
}
