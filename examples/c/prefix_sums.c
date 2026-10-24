#include <assert.h>
#include <stdio.h>
static void build_prefix(const int *a,int n,long long *p) {
    p[0]=0;
    for(int i=0;i<n;i++) p[i+1]=p[i]+a[i];
}
static long long range_sum(const long long *p,int n,int l,int r) {
    assert(0<=l && l<=r && r<=n); return p[r]-p[l];
}
int main(void) {
    int a[]={2,1,3,2,4}; long long p[6]; build_prefix(a,5,p);
    for(int l=0;l<=5;l++) for(int r=l;r<=5;r++) {
        long long direct=0; for(int i=l;i<r;i++) direct+=a[i];
        assert(range_sum(p,5,l,r)==direct);
    }
    printf("[1,4): %lld\n",range_sum(p,5,1,4));
    return 0;
}
