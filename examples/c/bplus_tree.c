#include <assert.h>
#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>
#define MAX_KEYS 3
#define POOL 512
typedef struct Node {bool leaf;int n,key[4],value[4];struct Node *child[5],*next;} Node;
typedef struct {bool valid;int key;Node *right;} Split;
static Node pool[POOL];static int used;
static Node *node(bool leaf){if(used==POOL)exit(EXIT_FAILURE);Node *p=&pool[used++];p->leaf=leaf;return p;}
static int position(Node *p,int key,bool upper){int i=0;while(i<p->n && (p->key[i]<key || (upper && p->key[i]==key)))i++;return i;}
static Node *leaf_for(Node *p,int key){while(!p->leaf)p=p->child[position(p,key,true)];return p;}
static bool get(Node *root,int key,int *out){Node *p=leaf_for(root,key);int i=position(p,key,false);if(i==p->n || p->key[i]!=key)return false;*out=p->value[i];return true;}
static Split put(Node *p,int key,int value) {
    int i=position(p,key,!p->leaf);
    if(p->leaf) {
        if(i<p->n && p->key[i]==key){p->value[i]=value;return (Split){false,0,NULL};}
        for(int j=p->n;j>i;j--){p->key[j]=p->key[j-1];p->value[j]=p->value[j-1];}
        p->key[i]=key;p->value[i]=value;p->n++;
        if(p->n<=MAX_KEYS)return (Split){false,0,NULL};
        Node *q=node(true);int middle=p->n/2;q->n=p->n-middle;
        for(int j=0;j<q->n;j++){q->key[j]=p->key[middle+j];q->value[j]=p->value[middle+j];}
        p->n=middle;q->next=p->next;p->next=q;return (Split){true,q->key[0],q};
    }
    Split child=put(p->child[i],key,value);if(!child.valid)return child;
    for(int j=p->n;j>i;j--)p->key[j]=p->key[j-1];
    for(int j=p->n+1;j>i+1;j--)p->child[j]=p->child[j-1];
    p->key[i]=child.key;p->child[i+1]=child.right;p->n++;
    if(p->n<=MAX_KEYS)return (Split){false,0,NULL};
    int middle=p->n/2,separator=p->key[middle];Node *q=node(false);q->n=p->n-middle-1;
    for(int j=0;j<q->n;j++)q->key[j]=p->key[middle+1+j];
    for(int j=0;j<=q->n;j++)q->child[j]=p->child[middle+1+j];
    p->n=middle;return (Split){true,separator,q};
}
static Node *insert(Node *root,int key,int value) {
    Split s=put(root,key,value);if(!s.valid)return root;
    Node *p=node(false);p->n=1;p->key[0]=s.key;p->child[0]=root;p->child[1]=s.right;return p;
}
static int range_keys(Node *root,int low,int high,int *out,int capacity) {
    assert(low<=high);Node *p=leaf_for(root,low);int i=position(p,low,false),count=0;
    while(p){for(;i<p->n;i++){if(p->key[i]>=high)return count;assert(count<capacity);out[count++]=p->key[i];}p=p->next;i=0;}return count;
}
static int validate(Node *p,int depth,int *leaf_depth,bool root) {
    assert(p->n<=3);for(int i=1;i<p->n;i++)assert(p->key[i-1]<p->key[i]);
    if(p->leaf){assert(root || p->n>=2);if(*leaf_depth==-1)*leaf_depth=depth;assert(*leaf_depth==depth);return p->n?p->key[0]:0;}
    assert(p->n>=1);int minimum=validate(p->child[0],depth+1,leaf_depth,false);
    for(int i=1;i<=p->n;i++)assert(validate(p->child[i],depth+1,leaf_depth,false)==p->key[i-1]);return minimum;
}
int main(void) {
    Node *root=node(true);int keys[]={10,20,5,6,12,30,7,17},out[128],value;
    for(int i=0;i<8;i++)root=insert(root,keys[i],keys[i]*10);
    int count=range_keys(root,6,21,out,128),expected[]={6,7,10,12,17,20};assert(count==6);
    for(int i=0;i<count;i++){assert(out[i]==expected[i]);printf("%d ",out[i]);}puts("");
    for(int i=0;i<100;i++){root=insert(root,i,i*10);int depth=-1;validate(root,0,&depth,true);}
    assert(range_keys(root,0,100,out,128)==100);for(int i=0;i<100;i++)assert(out[i]==i && get(root,i,&value) && value==i*10);
    root=insert(root,10,101);assert(get(root,10,&value) && value==101);return 0;
}
