#include <assert.h>
#include <stdio.h>
#include <string.h>
/* ASCII example: indexes count bytes. out has room for strlen(text)+1. */
static int find_all(const char *text,const char *pattern,int *out) {
    int n=(int)strlen(text),m=(int)strlen(pattern),count=0;
    for(int i=0;i<=n-m;i++) {
        int j=0; while(j<m && text[i+j]==pattern[j])j++;
        if(j==m)out[count++]=i;
    }
    return count;
}
int main(void) {
    int out[10];
    assert(find_all("ababa","aba",out)==2 && out[0]==0 && out[1]==2);
    assert(find_all("abc","",out)==4 && out[3]==3);
    assert(find_all("ab","abc",out)==0);
    puts("matches: 0 2"); return 0;
}
