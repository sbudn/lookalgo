/* 对应 collision_open_addressing.py
 * 开放寻址（线性探测）：撞了就往后找下一个空位。
 */
#include <stdio.h>

#define TABLE 10
#define EMPTY -1

static int table[TABLE];

static int insert_linear(int key) {
  int index = key % TABLE;
  while (table[index] != EMPTY) {
    index = (index + 1) % TABLE;
  }
  table[index] = key;
  return index;
}

int main(void) {
  for (int i = 0; i < TABLE; i++) {
    table[i] = EMPTY;
  }

  int keys[] = {5, 15, 25};
  for (int i = 0; i < 3; i++) {
    printf("%d 落在下标 %d\n", keys[i], insert_linear(keys[i]));
  }

  printf("表内容： [");
  for (int i = 0; i < TABLE; i++) {
    if (i > 0) printf(", ");
    if (table[i] == EMPTY) {
      printf("None");
    } else {
      printf("%d", table[i]);
    }
  }
  printf("]\n");
  return 0;
}
