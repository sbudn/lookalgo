#include <assert.h>
#include <stdio.h>
#include <stdlib.h>
static int knapsack(const int *weights,const int *values,int n,int capacity) {
    assert(capacity>=0);int *dp=calloc((size_t)capacity+1,sizeof(int));if(!dp)exit(EXIT_FAILURE);
    for(int i=0;i<n;i++) {
        assert(weights[i]>0 && values[i]>=0);
        for(int c=capacity;c>=weights[i];c--) {
            int take=dp[c-weights[i]]+values[i];if(take>dp[c])dp[c]=take;
        }
    }
    int result=dp[capacity];free(dp);return result;
}
int main(void) {
    int w[]={2,3,4},v[]={4,5,7},one_w[]={2},one_v[]={3};
    assert(knapsack(w,v,3,5)==9 && knapsack(one_w,one_v,1,4)==3);
    assert(knapsack(NULL,NULL,0,0)==0);
    printf("best value: %d\n",knapsack(w,v,3,5));return 0;
}
