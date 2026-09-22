class Node:
    def __init__(self, value, next_node=None):
        self.value = value
        self.next = next_node


def insert_after(previous, value):
    # @anchor list.new
    new_node = Node(value, previous.next)
    # @anchor list.link
    previous.next = new_node
    return new_node


def insert_head(head, value):
    # @anchor list.head-new
    new_node = Node(value, head)
    # @anchor list.head-link
    head = new_node
    return head


def delete_node(head, previous):
    """previous 是前驱；None 表示删头，返回新 head。"""
    # @anchor list.select
    target = head if previous is None else previous.next
    if target is None:
        return head
    if previous is None:
        # @anchor list.head-remove
        head = target.next
    else:
        # @anchor list.remove
        previous.next = target.next
    return head


def to_list(head):
    """输入为无环链表；返回用于展示的新列表。"""
    result = []
    current = head
    while current is not None:
        result.append(current.value)
        current = current.next
    return result


head = Node(10, Node(20, Node(30)))
inserted = insert_after(head, 15)
print(to_list(head))  # [10, 15, 20, 30]
assert to_list(head) == [10, 15, 20, 30]
head = delete_node(head, inserted)
print(to_list(head))  # [10, 15, 30]
assert to_list(head) == [10, 15, 30]
head = delete_node(head, None)
assert to_list(head) == [15, 30]
tail = insert_after(head.next, 40)
assert to_list(head) == [15, 30, 40]
assert delete_node(head, tail) is head
head = delete_node(head, head.next)
assert to_list(head) == [15, 30]
head = insert_head(head, 5)
assert to_list(head) == [5, 15, 30]
empty = insert_head(None, 7)
assert to_list(empty) == [7]
assert delete_node(empty, None) is None
assert delete_node(None, None) is None
