#include <assert.h>
#include <limits.h>
#include <stdio.h>
#include <stdlib.h>
typedef struct Node{int value,height;struct Node *left,*right;}Node;
static int height(Node *p){return p?p->height:0;}
static int max(int a,int b){return a>b?a:b;}
static void update(Node *p){p->height=1+max(height(p->left),height(p->right));}
static int bf(Node *p){return height(p->left)-height(p->right);}
static Node *right(Node *y){Node *x=y->left;y->left=x->right;x->right=y;update(y);update(x);return x;}
static Node *left(Node *x){Node *y=x->right;x->right=y->left;y->left=x;update(x);update(y);return y;}
static Node *rebalance(Node *p){
    if(!p)return p;update(p);
    if(bf(p)>1){if(bf(p->left)<0)p->left=left(p->left);return right(p);}
    if(bf(p)<-1){if(bf(p->right)>0)p->right=right(p->right);return left(p);}return p;
}
static Node *insert(Node *p,int key){
    if(!p){p=calloc(1,sizeof(*p));if(!p)exit(EXIT_FAILURE);p->value=key;p->height=1;return p;}
    if(key<p->value)p->left=insert(p->left,key);else if(key>p->value)p->right=insert(p->right,key);else return p;
    return rebalance(p);
}
static Node *delete_key(Node *p,int key){
    if(!p)return NULL;
    if(key<p->value)p->left=delete_key(p->left,key);else if(key>p->value)p->right=delete_key(p->right,key);
    else{
        if(!p->left || !p->right){Node *child=p->left?p->left:p->right;free(p);return child;}
        Node *q=p->right;while(q->left)q=q->left;p->value=q->value;p->right=delete_key(p->right,q->value);
    }
    return rebalance(p);
}
static int validate(Node *p,long long low,long long high){
    if(!p)return 0;assert(low<p->value && p->value<high);
    int a=validate(p->left,low,p->value),b=validate(p->right,p->value,high);
    assert(abs(a-b)<=1 && p->height==1+max(a,b));return p->height;
}
int main(void){
    Node *root=NULL;
    for(int i=0;i<100;i++){root=insert(root,i);validate(root,LLONG_MIN,LLONG_MAX);}
    printf("AVL root: %d; height: %d\n",root->value,root->height);
    for(int i=0;i<100;i++){root=delete_key(root,i);validate(root,LLONG_MIN,LLONG_MAX);}assert(!root);return 0;
}
