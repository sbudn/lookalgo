#include <assert.h>
#include <stdio.h>
static long long max_fixed_sum(const int *a,int n,int k) {
    assert(k>=1 && k<=n);
    long long current=0;
    for(int i=0;i<k;i++) current+=a[i];
    long long best=current;
    for(int r=k;r<n;r++) {
        current+=(long long)a[r]-a[r-k];
        if(current>best) best=current;
    }
    return best;
}
static int min_window(const int *a,int n,int target) {
    assert(target>0);
    int left=0,best=n+1; long long current=0;
    for(int right=0;right<n;right++) {
        assert(a[right]>0); current+=a[right];
        while(current>=target) {
            if(right-left+1<best) best=right-left+1;
            current-=a[left++];
        }
    }
    return best==n+1 ? 0 : best;
}
int main(void) {
    int a[]={2,1,3,2,4};
    assert(max_fixed_sum(a,5,3)==9 && min_window(a,5,7)==3);
    assert(min_window(NULL,0,7)==0);
    printf("fixed: %lld; shortest: %d\n",max_fixed_sum(a,5,3),min_window(a,5,7));
    return 0;
}
