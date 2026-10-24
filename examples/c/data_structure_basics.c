#include <assert.h>
#include <stdio.h>
typedef struct { char key; int count; } Record;
int main(void) {
    Record input[] = {{'A',2},{'B',1},{'A',3}};
    Record map[3]; int used = 0;
    for (int i = 0; i < 3; i++) {
        int j = 0;
        while (j < used && map[j].key != input[i].key) j++;
        if (j == used) map[used++] = (Record){input[i].key,0};
        map[j].count += input[i].count;
    }
    assert(used == 2 && map[0].count == 5 && map[1].count == 1);
    printf("sequence: A B A; distinct keys: %d; A=%d B=%d\n",used,map[0].count,map[1].count);
    return 0;
}
