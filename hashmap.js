import { LinkedList } from "./linked-list.js"

class HashMap {
  constructor(loadFactor = 0.75) {
    this.loadFactor = loadFactor;
    this.capacity = 16;
    this.buckets = new Array(16);
  }

  grow() {
    if((this.length() / this.capacity) > this.loadFactor) {
      let entries = this.entries();
      this.capacity *= 2;
      this.buckets = new Array(this.capacity);

      for(let i = 0; i < entries.length; i++) {
        this.set(entries[i][0], entries[i][1]);
      }
    }
  }

  hash(key) {
    let hashCode = 0;

    const primeNumber = 31;
    for(let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }

    return hashCode;
  }

  set(key, value) {
    let hashCode = this.hash(key);
    let currentBucket = this.buckets[hashCode];

    if(!currentBucket) {
      let linkedList = new LinkedList();
      linkedList.append([key, value]);
      this.buckets[hashCode] = linkedList;
    } else {
      for(let i = 0; i < currentBucket.size(); i++) {
        if(currentBucket.at(i).value[0] == key) {
          currentBucket.at(i).value[1] = value; 
          return;
        }
      }
      currentBucket.append([key, value]);
    }
    this.grow();
  }

  get(key) {
    let hashCode = this.hash(key);
    let currentBucket = this.buckets[hashCode];

    if(!currentBucket) {
      return null;
    } else {
      for(let i = 0; i < currentBucket.size(); i++) {
        if(currentBucket.at(i).value[0] == key) {
          return currentBucket.at(i).value[1];
        }
      }
      return null;
    }
  }

  has(key) {
    if(this.get(key)) return true;
    return false;
  }

  remove(key) {
    let hashCode = this.hash(key);
    let currentBucket = this.buckets[hashCode];

    if(!currentBucket) {
      return false;
    } else {
      for(let i = 0; i < currentBucket.size(); i++) {
        if(currentBucket.at(i).value[0] == key) {
          currentBucket.removeAt(i);
          if(!currentBucket.head()) this.buckets[hashCode] = undefined;
          return true;
        }
      }
      return false;
    }
  }

  length() {
    let length = 0;

    for(let i = 0; i < this.buckets.length; i++) {
      if(this.buckets[i]) length += this.buckets[i].size();
    }

    return length;
  }

  clear() {
    this.buckets.fill(undefined);
    this.capacity = 16;
  }

  keys() {
    let keys = [];

    for(let i = 0; i < this.buckets.length; i++) {
      if(this.buckets[i]) {
        for(let j = 0; j < this.buckets[i].size(); j++) {
          keys.push(this.buckets[i].at(j).value[0]);
        }
      }
    }

    return keys;
  }

  values() {
    let values = [];
    let keys = this.keys();

    for(let key of keys) {
      values.push(this.get(key));
    }

    return values;
  }

  entries() {
    let values = this.values();
    let keys = this.keys();
    let entries = [];

    for(let i = 0; i < keys.length; i++) {
      entries.push([keys[i], values[i]]);
    }
    
    return entries;
  }
}

export { HashMap }