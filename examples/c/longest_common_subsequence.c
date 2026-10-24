#include <assert.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
static int lcs(const char *a,const char *b,char *out) {
    int n=(int)strlen(a),m=(int)strlen(b);
    int *dp=calloc((size_t)(n+1)*(m+1),sizeof(int));if(!dp)exit(EXIT_FAILURE);
    #define D(i,j) dp[(i)*(m+1)+(j)]
    for(int i=1;i<=n;i++)for(int j=1;j<=m;j++) {
        if(a[i-1]==b[j-1])D(i,j)=D(i-1,j-1)+1;
        else D(i,j)=D(i-1,j)>D(i,j-1)?D(i-1,j):D(i,j-1);
    }
    int length=D(n,m),i=n,j=m,k=length;out[k]='\0';
    while(i && j) {
        if(a[i-1]==b[j-1]){out[--k]=a[i-1];i--;j--;}
        else if(D(i-1,j)>=D(i,j-1))i--;else j--;
    }
    free(dp);return length;
    #undef D
}
int main(void) {
    char out[8];assert(lcs("ABCBDAB","BDCABA",out)==4);
    printf("LCS: %s\n",out);
    assert(lcs("","abc",out)==0 && out[0]=='\0');return 0;
}
