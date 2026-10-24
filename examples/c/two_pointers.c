#include <assert.h>
#include <stdbool.h>
#include <stdio.h>
typedef struct Node { int value; struct Node *next; } Node;
static bool pair_sum(const int *a,int n,int target,int *left,int *right) {
    int l=0,r=n-1;
    while(l<r) {
        long long sum=(long long)a[l]+a[r];
        if(sum==target) { *left=l; *right=r; return true; }
        if(sum<target) l++; else r--;
    }
    return false;
}
static int deduplicate(int *a,int n) {
    int w=0;
    for(int r=0;r<n;r++) if(w==0 || a[r]!=a[w-1]) a[w++]=a[r];
    return w;
}
static Node *middle(Node *head) {
    Node *slow=head,*fast=head;
    while(fast && fast->next) { slow=slow->next; fast=fast->next->next; }
    return slow;
}
static bool has_cycle(Node *head) {
    Node *slow=head,*fast=head;
    while(fast && fast->next) {
        slow=slow->next; fast=fast->next->next;
        if(slow==fast) return true;
    }
    return false;
}
int main(void) {
    int a[]={1,2,4,7,11},l,r,b[]={1,1,2,2,3};
    assert(pair_sum(a,5,9,&l,&r) && l==1 && r==3);
    assert(deduplicate(b,5)==3 && b[2]==3);
    Node nodes[4]={{1,NULL},{1,NULL},{2,NULL},{3,NULL}};
    for(int i=0;i<3;i++) nodes[i].next=&nodes[i+1];
    assert(middle(nodes)==&nodes[2] && !has_cycle(nodes));
    nodes[3].next=&nodes[1]; assert(has_cycle(nodes));
    printf("pair indexes: %d %d; unique: 1 2 3\n",l,r);
    return 0;
}
