/* 对应 hash_table_intro.py
 * 哈希表演示：用 key % size 把键映射到桶，桶用固定容量的小数组模拟链表。
 */
#include <stdio.h>

#define SIZE 7
#define BUCKET_CAP 4

typedef struct {
  int items[BUCKET_CAP];
  int count;
} Bucket;

static void insert(Bucket table[], int key) {
  int index = key % SIZE;
  if (table[index].count < BUCKET_CAP) {
    table[index].items[table[index].count++] = key;
  }
}

int main(void) {
  Bucket table[SIZE];
  for (int i = 0; i < SIZE; i++) {
    table[i].count = 0;
  }

  int keys[] = {15, 11, 27, 8};
  for (int i = 0; i < 4; i++) {
    insert(table, keys[i]);
  }

  printf("桶分布： ");
  for (int i = 0; i < SIZE; i++) {
    printf("[");
    for (int j = 0; j < table[i].count; j++) {
      if (j > 0) printf(", ");
      printf("%d", table[i].items[j]);
    }
    printf("] ");
  }
  printf("\n");

  printf("查找 27：先算 27 %% %d = %d ，再进桶\n", SIZE, 27 % SIZE);
  return 0;
}
