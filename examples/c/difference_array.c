#include <assert.h>
#include <stdio.h>
static void range_add(long long *diff,int n,int l,int r,long long value) {
    assert(0<=l && l<=r && r<=n); diff[l]+=value; diff[r]-=value;
}
int main(void) {
    long long diff[6]={0},current=0,expected[]={0,3,5,5,2};
    range_add(diff,5,1,4,3); range_add(diff,5,2,5,2);
    range_add(diff,5,2,2,100); /* Empty interval cancels. */
    for(int i=0;i<5;i++) { current+=diff[i]; assert(current==expected[i]); printf("%lld ",current); }
    puts(""); return 0;
}
