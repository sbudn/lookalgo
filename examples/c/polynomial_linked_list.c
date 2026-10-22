#include <stdio.h>
#include <stdlib.h>

/* 对应 polynomial_linked_list.py：(coef, exp) 节点存多项式，双游标归并相加。 */
typedef struct Term {
    int coef;
    int exp;
    struct Term *next;
} Term;

/* 按传入顺序建链（调用方保证指数降序） */
static Term *build(const int coef[], const int exp[], int n) {
    Term *head = NULL;
    for (int i = n - 1; i >= 0; i--) {
        Term *t = malloc(sizeof(Term));
        t->coef = coef[i];
        t->exp = exp[i];
        t->next = head;
        head = t;
    }
    return head;
}

static void print_terms(const char *label, Term *head) {
    printf("%s：", label);
    for (Term *t = head; t != NULL; t = t->next) {
        printf("(%d, %d)", t->coef, t->exp);
        if (t->next) printf(" ");
    }
    printf("\n");
}

static Term *add(Term *p, Term *q) {
    Term *head = NULL, *tail = NULL;
    while (p != NULL || q != NULL) {
        Term *t = malloc(sizeof(Term));
        t->next = NULL;
        if (p != NULL && (q == NULL || p->exp > q->exp)) {
            t->coef = p->coef;
            t->exp = p->exp;
            p = p->next;
        } else if (q != NULL && (p == NULL || q->exp > p->exp)) {
            t->coef = q->coef;
            t->exp = q->exp;
            q = q->next;
        } else {
            t->coef = p->coef + q->coef;
            t->exp = p->exp;
            p = p->next;
            q = q->next;
        }
        if (t->coef == 0) {
            free(t); /* 弃零：系数抵消的项不进结果链 */
            continue;
        }
        if (tail != NULL) {
            tail->next = t;
            tail = t;
        } else {
            head = tail = t;
        }
    }
    return head;
}

int main(void) {
    int pc[2] = {2, 3}, pe[2] = {2, 0}; /* 2x^2 + 3，指数降序 */
    int qc[2] = {4, 1}, qe[2] = {2, 1}; /* 4x^2 + x */
    Term *p = build(pc, pe, 2);
    Term *q = build(qc, qe, 2);

    Term *sum = add(p, q);
    print_terms("p+q 的项（系数, 指数）", sum);

    while (p != NULL) {
        Term *next = p->next;
        free(p);
        p = next;
    }
    while (q != NULL) {
        Term *next = q->next;
        free(q);
        q = next;
    }
    while (sum != NULL) {
        Term *next = sum->next;
        free(sum);
        sum = next;
    }
    return 0;
}
