// ==========================================
// SECTION 1: QUEUE IMPLEMENTATIONS
// ==========================================

// --- 1A. Array-based Queue (Fixed Size) ---
class ArrayQueue {
    constructor(capacity) {
        this.capacity = capacity;
        this.items = new Array(capacity);
        this.count = 0;
        this.front = 0;
        this.rear = 0;
    }

    enqueue(element) {
        if (this.count >= this.capacity) {
            console.log("Overflow: Queue is full");
            return;
        }
        this.items[this.rear] = element;
        // Circular increment to reuse space
        this.rear = (this.rear + 1) % this.capacity; 
        this.count++;
    }

    dequeue() {
        if (this.isEmpty()) {
            console.log("Underflow: Queue is empty");
            return null;
        }
        const item = this.items[this.front];
        this.items[this.front] = null; // Cleanup
        this.front = (this.front + 1) % this.capacity;
        this.count--;
        return item;
    }

    peek() {
        if (this.isEmpty()) return null;
        return this.items[this.front];
    }

    isEmpty() {
        return this.count === 0;
    }
}

// --- 1B. Linked List-based Queue (Dynamic Size) ---
class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class LinkedListQueue {
    constructor() {
        this.head = null;
        this.tail = null;
        this.size = 0;
    }

    enqueue(element) {
        const newNode = new Node(element);
        if (this.isEmpty()) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            this.tail.next = newNode;
            this.tail = newNode;
        }
        this.size++;
    }

    dequeue() {
        if (this.isEmpty()) return null;
        
        const value = this.head.value;
        this.head = this.head.next;
        this.size--;

        if (this.isEmpty()) {
            this.tail = null; // If list is empty, tail should also be null
        }
        return value;
    }

    peek() {
        if (this.isEmpty()) return null;
        return this.head.value;
    }

    isEmpty() {
        return this.size === 0;
    }
}

// ==========================================
// SECTION 2: PRIORITY QUEUE IMPLEMENTATIONS
// ==========================================

// --- 2A. Min-Heap Priority Queue ---
// Uses a binary heap array where parent is always smaller than children.
class MinHeapPQ {
    constructor() {
        this.heap = [];
    }

    insert(element) {
        this.heap.push(element);
        this.bubbleUp(this.heap.length - 1);
    }

    extractMin() {
        if (this.isEmpty()) return null;
        const min = this.heap[0];
        const last = this.heap.pop();
        
        if (this.heap.length > 0) {
            this.heap[0] = last;
            this.sinkDown(0);
        }
        return min;
    }

    peekMin() {
        return this.isEmpty() ? null : this.heap[0];
    }

    isEmpty() {
        return this.heap.length === 0;
    }

    // Helper: Move a small element up to its correct spot
    bubbleUp(index) {
        while (index > 0) {
            let parentIdx = Math.floor((index - 1) / 2);
            if (this.heap[index] >= this.heap[parentIdx]) break;
            
            // Swap
            [this.heap[index], this.heap[parentIdx]] = [this.heap[parentIdx], this.heap[index]];
            index = parentIdx;
        }
    }

    // Helper: Move a large element down to its correct spot
    sinkDown(index) {
        let length = this.heap.length;
        
        while (true) {
            let leftIdx = 2 * index + 1;
            let rightIdx = 2 * index + 2;
            let smallest = index;

            if (leftIdx < length && this.heap[leftIdx] < this.heap[smallest]) {
                smallest = leftIdx;
            }
            if (rightIdx < length && this.heap[rightIdx] < this.heap[smallest]) {
                smallest = rightIdx;
            }

            if (smallest === index) break;

            [this.heap[index], this.heap[smallest]] = [this.heap[smallest], this.heap[index]];
            index = smallest;
        }
    }
}

// --- 2B. Ordered Array Priority Queue ---
// Keeps the array always sorted.
// Insert is slow O(N), Extract is fast O(1) (if we pop from end).
// To make extractMin simple for this demo, I will sort Descending [5, 4, 3, 2, 1] 
// so the 'Min' is at the end and we can just .pop().
class OrderedArrayPQ {
    constructor() {
        this.items = [];
    }

    insert(element) {
        // Find correct position to keep it sorted Descending
        let added = false;
        for (let i = 0; i < this.items.length; i++) {
            if (element > this.items[i]) {
                this.items.splice(i, 0, element);
                added = true;
                break;
            }
        }
        if (!added) {
            this.items.push(element);
        }
    }

    extractMin() {
        if (this.isEmpty()) return null;
        return this.items.pop(); // Min is at the end
    }

    peekMin() {
        if (this.isEmpty()) return null;
        return this.items[this.items.length - 1];
    }

    isEmpty() {
        return this.items.length === 0;
    }
}


// ==========================================
// SECTION 3: TESTING (Proof of Work)
// ==========================================

console.log("--- 1. Testing Array Queue ---");
const q1 = new ArrayQueue(3);
q1.enqueue(10);
q1.enqueue(20);
q1.enqueue(30);
q1.enqueue(40); // Should trigger overflow
console.log("Dequeued:", q1.dequeue()); // 10
console.log("Peek:", q1.peek());       // 20
console.log("");

console.log("--- 2. Testing Linked List Queue ---");
const q2 = new LinkedListQueue();
q2.enqueue("A");
q2.enqueue("B");
console.log("Dequeued:", q2.dequeue()); // A
console.log("Peek:", q2.peek());       // B
console.log("");

console.log("--- 3. Testing Min-Heap PQ ---");
const pq1 = new MinHeapPQ();
pq1.insert(50);
pq1.insert(10);
pq1.insert(30);
console.log("Min is:", pq1.extractMin()); // 10
console.log("Next Min:", pq1.peekMin());  // 30
console.log("");

console.log("--- 4. Testing Ordered Array PQ ---");
const pq2 = new OrderedArrayPQ();
pq2.insert(50);
pq2.insert(10);
pq2.insert(30);
console.log("Min is:", pq2.extractMin()); // 10
console.log("Next Min:", pq2.peekMin());  // 30