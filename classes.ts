class PersonClass {
  name: string;           // Property with type
  age: number;

  constructor(name: string, age: number) {  // Constructor to initialize properties
    this.name = name;
    this.age = age;
  }

  introduce(): void {     // Method of the class
    console.log(`Hi, I'm ${this.name} and I'm ${this.age} years old.`);
  }
}

const person1 = new PersonClass("Alice", 30);  // Creating an object (instance)
person1.introduce();                       // Hi, I'm Alice and I'm 30 years old.
