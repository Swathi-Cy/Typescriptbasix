interface Human{
    name: string;
    age: number;
}
interface Animal{
    name: string;
    breed: string;
}
type Gorilla=Human & Animal;
let harambe: Gorilla={
    name: "Harambe",
    age: 17,
    breed: "Silverback"
}

console.log(harambe.age +` `+ harambe.breed);