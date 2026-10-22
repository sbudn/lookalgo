/* 对应 collision_chaining.py
 * 链表法：每个桶挂一条链，碰撞的键排在同一桶里。
 */
#include <stdio.h>
#include <stdlib.h>

#define TABLE 5

typedef struct Node {
  int key;
  struct Node *next;
} Node;

static Node *buckets[TABLE];

static void insert(int key) {
  int index = key % TABLE;
  Node *node = (Node *)malloc(sizeof(Node));
  node->key = key;
  node->next = NULL;
  if (buckets[index] == NULL) {
    buckets[index] = node;
    return;
  }
  Node *p = buckets[index];
  while (p->next != NULL) {
    p = p->next;
  }
  p->next = node;
}

/* 返回该键在桶内是第几个被比较的节点（从 1 开始），找不到返回 0 */
static int chain_steps(int key) {
  int index = key % TABLE;
  int steps = 0;
  for (Node *p = buckets[index]; p != NULL; p = p->next) {
    steps++;
    if (p->key == key) {
      return steps;
    }
  }
  return 0;
}

int main(void) {
  for (int i = 0; i < TABLE; i++) {
    buckets[i] = NULL;
  }

  int keys[] = {7, 12, 17, 3};
  for (int i = 0; i < 4; i++) {
    insert(keys[i]);
  }

  printf("桶内容： [");
  for (int i = 0; i < TABLE; i++) {
    printf("[");
    int first = 1;
    for (Node *p = buckets[i]; p != NULL; p = p->next) {
      if (!first) printf(", ");
      printf("%d", p->key);
      first = 0;
    }
    printf("]");
    if (i < TABLE - 1) printf(", ");
  }
  printf("]\n");

  printf("12 在第 %d 桶，桶内比较 %d 次\n", 12 % TABLE, chain_steps(12));
  return 0;
}
