#include <assert.h>
#include <stdbool.h>
#include <errno.h>
#include <limits.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#define CAP 128
static bool isop(const char *s){return strlen(s)==1 && strchr("+-*/",s[0]);}
static int priority(char c){return c=='+' || c=='-'?1:2;}
static bool number(const char *s,long long *out){char *end;errno=0;*out=strtoll(s,&end,10);return end!=s && !*end && errno!=ERANGE;}
static bool calculate(long long a,long long b,char op,long long *out){
    if(op=='+'){if((b>0 && a>LLONG_MAX-b)||(b<0 && a<LLONG_MIN-b))return false;*out=a+b;}
    else if(op=='-'){if((b>0 && a<LLONG_MIN+b)||(b<0 && a>LLONG_MAX+b))return false;*out=a-b;}
    else if(op=='*'){
        if((a>0 && b>0 && a>LLONG_MAX/b)||(a>0 && b<0 && b<LLONG_MIN/a)||(a<0 && b>0 && a<LLONG_MIN/b)||(a<0 && b<0 && a<LLONG_MAX/b))return false;
        *out=a*b;
    }else{if(b==0 || (a==LLONG_MIN && b==-1))return false;*out=a/b;}return true;
}
static bool notation(const char **tokens,int n,bool prefix,long long *out){
    if(n<=0 || n>CAP)return false;long long stack[CAP];int top=0;
    for(int step=0;step<n;step++){
        const char *token=tokens[prefix?n-1-step:step];long long value;
        if(!isop(token)){if(!number(token,&value))return false;stack[top++]=value;continue;}
        if(top<2)return false;long long first=stack[--top],second=stack[--top];
        if(!calculate(prefix?first:second,prefix?second:first,token[0],&value))return false;stack[top++]=value;
    }
    if(top!=1)return false;*out=stack[0];return true;
}
static bool reduce(long long *values,int *nv,char *ops,int *no){
    if(*nv<2 || *no<1)return false;long long b=values[--*nv],a=values[--*nv],value;
    if(!calculate(a,b,ops[--*no],&value))return false;values[(*nv)++]=value;return true;
}
static bool infix(const char **tokens,int n,long long *out){
    if(n<=0 || n>CAP)return false;long long values[CAP];char ops[CAP];int nv=0,no=0;bool expect=true;
    for(int i=0;i<n;i++){
        const char *token=tokens[i];
        if(strcmp(token,"(")==0){if(!expect)return false;ops[no++]='(';}
        else if(strcmp(token,")")==0){
            if(expect)return false;while(no && ops[no-1]!='(')if(!reduce(values,&nv,ops,&no))return false;
            if(!no)return false;no--;expect=false;
        }else if(isop(token)){
            if(expect)return false;
            while(no && ops[no-1]!='(' && priority(ops[no-1])>=priority(token[0]))if(!reduce(values,&nv,ops,&no))return false;
            ops[no++]=token[0];expect=true;
        }else{if(!expect || !number(token,&values[nv]))return false;nv++;expect=false;}
    }
    if(expect)return false;while(no){if(ops[no-1]=='(' || !reduce(values,&nv,ops,&no))return false;}
    if(nv!=1)return false;*out=values[0];return true;
}
int main(void){
    long long out;const char *a[]={"8","-","3","-","2"},*b[]={"10","4","-"},*c[]={"-","10","4"};
    assert(infix(a,5,&out) && out==3);assert(notation(b,3,false,&out) && out==6);assert(notation(c,3,true,&out) && out==6);
    const char *zero[]={"3","0","/"},*extra[]={"3","4"},*overflow[]={"9223372036854775807","1","+"};
    assert(!notation(zero,3,false,&out) && !notation(extra,2,false,&out) && !notation(overflow,3,false,&out));
    const char *div[]={"-7","2","/"};assert(notation(div,3,false,&out) && out==-3);
    printf("integer division toward zero: %lld\n",out);return 0;
}
