import { Person } from "./Bai01";
class Student extends Person {

  grade: number;

  constructor(name: string, age: number, grade: number) {
    super(name, age);
    this.grade = grade;
  }

  displayInfo(): void {
    console.log(`Tên: ${this.name}, Tuổi: ${this.age}, Điểm: ${this.grade}`);
  }
}

const person1 = new Person("Lê Văn A", 30);
person1.displayInfo();


