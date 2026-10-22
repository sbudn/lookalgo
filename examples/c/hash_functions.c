/* 对应 hash_functions.py
 * 哈希函数：除留余数法 key % table_size。
 */
#include <stdio.h>

static int hash_div(int key, int table_size) {
  return key % table_size;
}

/* C 语言中负数取模结果为负，需修正到非负下标 */
static int hash_div_safe(int key, int table_size) {
  int r = key % table_size;
  return r < 0 ? r + table_size : r;
}

int main(void) {
  int keys[] = {12, 27, 40, 8};
  for (int i = 0; i < 4; i++) {
    printf("%d -> %d\n", keys[i], hash_div(keys[i], 13));
  }

  printf("负数修正： -3 %% 13 = %d ，修正后 = %d\n", -3 % 13, hash_div_safe(-3, 13));
  return 0;
}
