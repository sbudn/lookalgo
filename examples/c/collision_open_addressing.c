#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>
#include <assert.h>
#include <stdint.h>
enum {EMPTY,FULL,DELETED};
typedef struct {int key,value,state;} Slot;
typedef struct {Slot *slots;size_t cap,size,used;} Map;
static bool init(Map *m,size_t cap){
    if(cap<2 || cap>(size_t)INT32_MAX)return false;
    m->slots=calloc(cap,sizeof(Slot));m->cap=cap;m->size=m->used=0;return m->slots!=NULL;
}
static size_t locate(Map *m,int key,bool *found){
    size_t deleted=m->cap;
    size_t start=(size_t)(((long long)key%(long long)m->cap+(long long)m->cap)%(long long)m->cap);
    *found=false;
    for(size_t step=0;step<m->cap;step++){
        size_t i=(start+step)%m->cap;Slot *s=&m->slots[i];
        if(s->state==EMPTY)return deleted<m->cap?deleted:i;
        if(s->state==DELETED){if(deleted==m->cap)deleted=i;}
        else if(s->key==key){*found=true;return i;}
    }return deleted;
}
static bool put(Map *m,int key,int value);
static bool grow(Map *m){
    Map next;if(m->cap>(size_t)INT32_MAX/2 || !init(&next,m->cap*2))return false;
    for(size_t i=0;i<m->cap;i++)if(m->slots[i].state==FULL)
        if(!put(&next,m->slots[i].key,m->slots[i].value)){free(next.slots);return false;}
    free(m->slots);*m=next;return true;
}
static bool put(Map *m,int key,int value){
    bool found;size_t i=locate(m,key,&found);
    if(found){m->slots[i].value=value;return true;}
    if(i==m->cap || (m->used+1)*10>m->cap*7){if(!grow(m))return false;i=locate(m,key,&found);}
    if(m->slots[i].state==EMPTY)m->used++;
    m->slots[i]=(Slot){key,value,FULL};m->size++;return true;
}
static bool get(Map *m,int key,int *out){bool found;size_t i=locate(m,key,&found);if(found)*out=m->slots[i].value;return found;}
static bool erase(Map *m,int key){bool found;size_t i=locate(m,key,&found);if(found){m->slots[i].state=DELETED;m->size--;}return found;}
int main(void){
    Map m;assert(init(&m,8));int out;
    assert(put(&m,5,50)&&put(&m,13,130)&&put(&m,21,210));
    assert(erase(&m,13)&&get(&m,21,&out)&&out==210);
    assert(put(&m,21,999)&&get(&m,21,&out)&&out==999);assert(put(&m,-3,7));
    for(int i=0;i<100;i++)assert(put(&m,i,i*2));
    for(int i=0;i<100;i++)assert(get(&m,i,&out)&&out==i*2);
    assert(get(&m,-3,&out)&&out==7&&!erase(&m,1000));
    printf("size=%zu capacity=%zu\n",m.size,m.cap);free(m.slots);return 0;
}
