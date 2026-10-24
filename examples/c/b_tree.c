#include <assert.h>
#include <stdbool.h>
#include <limits.h>
#include <stdio.h>
#include <stdlib.h>
/* Minimum degree 2: at most 3 keys and 4 children. */
typedef struct Node { int n,keys[3];bool leaf;struct Node *child[4]; } Node;
static Node *node(bool leaf){Node *p=calloc(1,sizeof(*p));if(!p)exit(EXIT_FAILURE);p->leaf=leaf;return p;}
static bool contains(Node *p,int key) {
    int i=0;while(i<p->n && key>p->keys[i])i++;
    if(i<p->n && key==p->keys[i])return true;
    return p->leaf?false:contains(p->child[i],key);
}
static void split(Node *parent,int i) {
    Node *old=parent->child[i],*other=node(old->leaf);int middle=old->keys[1];
    other->n=1;other->keys[0]=old->keys[2];
    if(!old->leaf){other->child[0]=old->child[2];other->child[1]=old->child[3];}
    old->n=1;
    for(int j=parent->n;j>i;j--)parent->child[j+1]=parent->child[j];
    parent->child[i+1]=other;
    for(int j=parent->n-1;j>=i;j--)parent->keys[j+1]=parent->keys[j];
    parent->keys[i]=middle;parent->n++;
}
static void nonfull(Node *p,int key) {
    int i=0;while(i<p->n && key>p->keys[i])i++;
    if(p->leaf){for(int j=p->n;j>i;j--)p->keys[j]=p->keys[j-1];p->keys[i]=key;p->n++;}
    else {if(p->child[i]->n==3){split(p,i);if(key>p->keys[i])i++;}nonfull(p->child[i],key);}
}
static Node *insert(Node *root,int key) {
    if(contains(root,key))return root;
    if(root->n==3){Node *p=node(false);p->child[0]=root;split(p,0);root=p;}
    nonfull(root,key);return root;
}
static void validate(Node *p,long long low,long long high,int depth,int *leaf_depth,bool root) {
    assert(p->n<=3 && (root || p->n>=1));
    for(int i=0;i<p->n;i++)assert((i?p->keys[i-1]:low)<p->keys[i] && p->keys[i]<high);
    if(p->leaf){if(*leaf_depth==-1)*leaf_depth=depth;assert(*leaf_depth==depth);}
    else for(int i=0;i<=p->n;i++)validate(p->child[i],i?p->keys[i-1]:low,i<p->n?p->keys[i]:high,depth+1,leaf_depth,false);
}
static void release(Node *p){if(!p->leaf)for(int i=0;i<=p->n;i++)release(p->child[i]);free(p);}
int main(void) {
    Node *root=node(true);int keys[]={10,20,5,6,12,30,7,17};
    for(int i=0;i<8;i++)root=insert(root,keys[i]);
    assert(root->n==2 && root->keys[0]==10 && root->keys[1]==20);
    printf("root: %d %d\n",root->keys[0],root->keys[1]);
    for(int i=0;i<100;i++){root=insert(root,i);int d=-1;validate(root,LLONG_MIN,LLONG_MAX,0,&d,true);}
    for(int i=0;i<100;i++)assert(contains(root,i));assert(!contains(root,101));release(root);return 0;
}
