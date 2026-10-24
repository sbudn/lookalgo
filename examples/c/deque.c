#include <stdio.h>
#include <stdlib.h>
#include <assert.h>
/* 长度 k 的环形数组保存候选下标。每个下标入队一次、出队至多一次。 */
int sliding_max(const int *a,int n,int k,int *out){
    if(k<1 || k>n)return -1;
    int *q=malloc((size_t)k*sizeof(int));if(!q)return -1;
    int head=0,count=0,written=0;
    for(int i=0;i<n;i++){
        while(count && q[head]<=i-k){head=(head+1)%k;count--;}
        while(count && a[q[(head+count-1)%k]]<=a[i])count--;
        q[(head+count)%k]=i;count++;
        if(i>=k-1)out[written++]=a[q[head]];
    }
    free(q);return written;
}
int main(void){
    int a[]={1,3,-1,-3,5,3,6,7},out[8],want[]={3,3,5,5,6,7};
    int n=sliding_max(a,8,3,out);assert(n==6);
    for(int i=0;i<n;i++){assert(out[i]==want[i]);printf("%d ",out[i]);}puts("");
    int b[]={4,4,1,2};assert(sliding_max(b,4,2,out)==3 && out[2]==2);
    assert(sliding_max(a,8,0,out)==-1);return 0;
}
