"use strict";
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    displayInfo() {
        console.log(`Tên: ${this.name}, Tuổi: ${this.age}`);
    }
}
const person1 = new Person("hgv", 22);
person1.displayInfo();
