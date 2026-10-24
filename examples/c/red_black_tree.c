#include <assert.h>
#include <stdbool.h>
#include <limits.h>
#include <stdio.h>
#include <stdlib.h>
typedef struct Node { int key;bool red;struct Node *left,*right; } Node;
static bool red(const Node *n){return n && n->red;}
static Node *left(Node *h){Node *x=h->right;h->right=x->left;x->left=h;x->red=h->red;h->red=true;return x;}
static Node *right(Node *h){Node *x=h->left;h->left=x->right;x->right=h;x->red=h->red;h->red=true;return x;}
static Node *put(Node *h,int key) {
    if(!h){h=calloc(1,sizeof(*h));if(!h)exit(EXIT_FAILURE);h->key=key;h->red=true;return h;}
    if(key<h->key)h->left=put(h->left,key);else if(key>h->key)h->right=put(h->right,key);
    if(red(h->right) && !red(h->left))h=left(h);
    if(red(h->left) && red(h->left->left))h=right(h);
    if(red(h->left) && red(h->right)){h->red=!h->red;h->left->red=!h->left->red;h->right->red=!h->right->red;}
    return h;
}
static Node *insert(Node *root,int key){root=put(root,key);root->red=false;return root;}
static bool contains(Node *root,int key){while(root){if(root->key==key)return true;root=key<root->key?root->left:root->right;}return false;}
static int check(Node *n,long long low,long long high) {
    if(!n)return 1;
    assert(low<n->key && n->key<high && !red(n->right));
    assert(!red(n) || (!red(n->left) && !red(n->right)));
    int a=check(n->left,low,n->key),b=check(n->right,n->key,high);assert(a==b);return a+!n->red;
}
static void release(Node *n){if(n){release(n->left);release(n->right);free(n);}}
int main(void) {
    Node *root=NULL;
    for(int i=0;i<100;i++){root=insert(root,i);assert(!red(root));check(root,LLONG_MIN,LLONG_MAX);}
    root=insert(root,10);assert(contains(root,10) && !contains(root,101));
    printf("root: %d; black height: %d\n",root->key,check(root,LLONG_MIN,LLONG_MAX));release(root);return 0;
}
