#include <stdio.h>
#include <stdlib.h>
#include <assert.h>
typedef struct {int start,end;} Activity;
static int compare(const void *a,const void *b){int x=((const Activity*)a)->end,y=((const Activity*)b)->end;return(x>y)-(x<y);}
int select_activities(Activity *a,int n,Activity *out){
    for(int i=0;i<n;i++)if(a[i].start>=a[i].end)return -1;
    qsort(a,n,sizeof(Activity),compare);int count=0;
    for(int i=0;i<n;i++)if(!count || a[i].start>=out[count-1].end)out[count++]=a[i];
    return count;
}
int main(void){
    Activity a[]={{1,4},{3,5},{0,6},{5,7},{8,9},{5,9}},out[6];
    int n=select_activities(a,6,out);assert(n==3);
    for(int i=0;i<n;i++)printf("[%d,%d) ",out[i].start,out[i].end);puts("");
    int coins[]={4,3,1},amount=6,count=0;
    for(int i=0;i<3;i++){count+=amount/coins[i];amount%=coins[i];}
    assert(count==3);puts("coins 4,3,1; amount 6: greedy 3, optimum 2");return 0;
}
