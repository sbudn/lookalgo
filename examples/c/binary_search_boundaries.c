#include <assert.h>
#include <stdio.h>
static int bound(const int *a,int n,int target,int upper) {
    int left=0,right=n;
    while(left<right) {
        int mid=left+(right-left)/2;
        if(a[mid]>target || (!upper && a[mid]==target)) right=mid;
        else left=mid+1;
    }
    return left;
}
int main(void) {
    int a[]={1,2,2,2,4};
    assert(bound(a,5,2,0)==1 && bound(a,5,2,1)==4);
    assert(bound(NULL,0,2,0)==0 && bound(a,5,5,0)==5);
    printf("equal range: [%d,%d)\n",bound(a,5,2,0),bound(a,5,2,1));
    return 0;
}
