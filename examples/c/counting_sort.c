#include <assert.h>
#include <stdio.h>
#include <stdlib.h>
typedef struct { int key; char label; } Record;
static void counting_sort(const Record *a,int n,Record *out) {
    if(n==0) return;
    int low=a[0].key,high=low;
    for(int i=1;i<n;i++) { if(a[i].key<low)low=a[i].key; if(a[i].key>high)high=a[i].key; }
    long long span=(long long)high-low+1;
    assert(span<=1000000);
    int *count=calloc((size_t)span,sizeof(*count)); if(!count)exit(EXIT_FAILURE);
    for(int i=0;i<n;i++) count[(long long)a[i].key-low]++;
    for(int k=1;k<span;k++)count[k]+=count[k-1];
    for(int i=n-1;i>=0;i--) { int k=(int)((long long)a[i].key-low); out[--count[k]]=a[i]; }
    free(count);
}
int main(void) {
    Record a[]={{-1,'A'},{2,'B'},{-1,'C'},{0,'D'}},out[4];
    counting_sort(a,4,out);
    assert(out[0].label=='A' && out[1].label=='C' && out[3].key==2);
    for(int i=0;i<4;i++)printf("(%d,%c) ",out[i].key,out[i].label);
    puts(""); return 0;
}
