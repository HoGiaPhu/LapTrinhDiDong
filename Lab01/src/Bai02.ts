
class Person {
  name: string;
  age: number;

//   /**
//    * Hàm khởi tạo (constructor) của lớp Person.
//    * @param name Tên của người.
//    * @param age Tuổi của người.
//    */
  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  displayInfo(): void {
    console.log(`Tên: ${this.name}, Tuổi: ${this.age}`);
  }
}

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

const person2 = new Person("Nguyễn Thị B", 25);
person2.displayInfo();

const student1 = new Student("Trần Văn C", 20, 8.5);
student1.displayInfo();

