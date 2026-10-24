#include <assert.h>
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
static void bucket_sort(const double *a,int n,int b,double *out) {
    assert(b>0); if(n==0)return;
    int *start=calloc((size_t)b+1,sizeof(int)),*next=calloc((size_t)b,sizeof(int));
    if(!start || !next)exit(EXIT_FAILURE);
    for(int i=0;i<n;i++) { assert(isfinite(a[i]) && a[i]>=0 && a[i]<1); start[(int)(b*a[i])+1]++; }
    for(int k=1;k<=b;k++)start[k]+=start[k-1];
    for(int k=0;k<b;k++)next[k]=start[k];
    for(int i=0;i<n;i++)out[next[(int)(b*a[i])]++]=a[i];
    for(int k=0;k<b;k++)for(int i=start[k]+1;i<start[k+1];i++) {
        double x=out[i]; int j=i-1;
        while(j>=start[k] && out[j]>x) { out[j+1]=out[j]; j--; }
        out[j+1]=x;
    }
    free(start); free(next);
}
int main(void) {
    double a[]={.78,.17,.39,.26,.72,.94},out[6];
    bucket_sort(a,6,4,out);
    for(int i=0;i<6;i++) { if(i)assert(out[i-1]<=out[i]); printf("%.2f ",out[i]); }
    puts(""); return 0;
}
