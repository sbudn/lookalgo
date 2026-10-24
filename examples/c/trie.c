#include <assert.h>
#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>
#define MAX_NODES 256
typedef struct { int children[26]; bool end; } Node;
static Node nodes[MAX_NODES];static int used=1;
static int letter(char c) { assert(c>='a' && c<='z'); return c-'a'; }
static void insert(const char *word) {
    int current=0;
    for(int i=0;word[i];i++) {
        int k=letter(word[i]);
        if(!nodes[current].children[k]) {
            if(used==MAX_NODES)exit(EXIT_FAILURE);
            nodes[current].children[k]=used++;
        }
        current=nodes[current].children[k];
    }
    nodes[current].end=true;
}
static int walk(const char *prefix) {
    int current=0;
    for(int i=0;prefix[i];i++){current=nodes[current].children[letter(prefix[i])];if(!current)return -1;}
    return current;
}
static bool search(const char *word){int node=walk(word);return node>=0 && nodes[node].end;}
int main(void) {
    insert("to");insert("tea");insert("ten");insert("in");
    assert(!search("te") && walk("te")>=0 && search("tea"));
    assert(!search("") && walk("")==0);insert("");assert(search(""));
    printf("te: word=%d prefix=%d\n",search("te"),walk("te")>=0);return 0;
}
