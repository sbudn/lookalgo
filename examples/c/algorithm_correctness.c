#include <assert.h>
#include <stdbool.h>
#include <stdio.h>
static bool maximum(const int *a, int n, int *out) {
    if (n == 0) return false;
    int largest = a[0];
    for (int i = 1; i < n; i++) if (a[i] > largest) largest = a[i];
    *out = largest; return true;
}
int main(void) {
    int a[] = {-3,-1,-8}, answer = 0;
    assert(maximum(a,3,&answer) && answer == -1);
    assert(!maximum(NULL,0,&answer));
    printf("maximum: %d\n",answer);
    return 0;
}
