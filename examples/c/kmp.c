#include <assert.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
static int find_all(const char *text,const char *pattern,int *out) {
    int n=(int)strlen(text),m=(int)strlen(pattern),count=0;
    if(m==0) { for(int i=0;i<=n;i++)out[count++]=i; return count; }
    int *pi=calloc((size_t)m,sizeof(int)); if(!pi)exit(EXIT_FAILURE);
    for(int i=1;i<m;i++) {
        int j=pi[i-1];
        while(j && pattern[i]!=pattern[j])j=pi[j-1];
        if(pattern[i]==pattern[j])j++;
        pi[i]=j;
    }
    int j=0;
    for(int i=0;i<n;i++) {
        while(j && text[i]!=pattern[j])j=pi[j-1];
        if(text[i]==pattern[j])j++;
        if(j==m) { out[count++]=i-m+1; j=pi[j-1]; }
    }
    free(pi); return count;
}
int main(void) {
    int out[10];
    assert(find_all("ababa","aba",out)==2 && out[1]==2);
    assert(find_all("aaaa","aaa",out)==2 && out[1]==1);
    assert(find_all("abc","",out)==4 && out[3]==3);
    puts("KMP matches: 0 2"); return 0;
}
