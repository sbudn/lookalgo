#include <stdio.h>
#include <stdlib.h>
#include <assert.h>
/* 四个临时文件的平衡二路外归并。教学输入是一行一个 int。 */
enum { CHUNK=4 };
static FILE *temporary(void){FILE *f=tmpfile();if(!f){perror("tmpfile");exit(1);}return f;}
static int compare(const void *a,const void *b){int x=*(const int*)a,y=*(const int*)b;return(x>y)-(x<y);}
static size_t merge_run(FILE *a,FILE *b,FILE *out,size_t limit){
    int x,y,has_x=fscanf(a,"%d",&x)==1,has_y=fscanf(b,"%d",&y)==1;
    size_t na=0,nb=0,total=0;
    while(has_x || has_y){
        if(has_x && (!has_y || x<=y)){
            if(fprintf(out,"%d\n",x)<0){perror("write");exit(1);}na++;
            has_x=na<limit && fscanf(a,"%d",&x)==1;
        }else{
            if(fprintf(out,"%d\n",y)<0){perror("write");exit(1);}nb++;
            has_y=nb<limit && fscanf(b,"%d",&y)==1;
        }total++;
    }return total;
}
static FILE *external_sort(FILE *input){
    FILE *a=temporary(),*b=temporary();int chunk[CHUNK],value;size_t count=0,runs=0,n=0;
    while(fscanf(input,"%d",&value)==1){
        chunk[count++]=value;n++;
        if(count==CHUNK){qsort(chunk,count,sizeof(int),compare);FILE *out=runs++%2?b:a;
            for(size_t i=0;i<count;i++)assert(fprintf(out,"%d\n",chunk[i])>0);count=0;}
    }
    if(!feof(input) || ferror(input)){fputs("invalid input or read failure\n",stderr);exit(1);}
    if(count){qsort(chunk,count,sizeof(int),compare);FILE *out=runs++%2?b:a;
        for(size_t i=0;i<count;i++)assert(fprintf(out,"%d\n",chunk[i])>0);}
    rewind(a);rewind(b);
    for(size_t length=CHUNK;length<n;length=length>n/2?n:length*2){
        FILE *c=temporary(),*d=temporary();size_t pair=0;
        while(merge_run(a,b,pair%2?d:c,length))pair++;
        assert(!ferror(a)&&!ferror(b));fclose(a);fclose(b);a=c;b=d;rewind(a);rewind(b);
    }
    fclose(b);return a; /* 零条记录也返回空文件；调用者关闭结果。 */
}
int main(void){
    FILE *input=temporary();int values[]={9,1,5,-2,9,3,0,8,4,7,6,2};
    int n=(int)(sizeof(values)/sizeof(values[0]));
    for(int i=0;i<n;i++)assert(fprintf(input,"%d\n",values[i])>0);rewind(input);
    FILE *out=external_sort(input);fclose(input);qsort(values,n,sizeof(int),compare);
    int value,count=0;while(fscanf(out,"%d",&value)==1){assert(count<n&&value==values[count++]);printf("%d ",value);}
    assert(count==n);puts("");fclose(out);return 0;
}
