interface UserInfo{
    name: string;
    age?: number;
    email?: string;
}

const user: UserInfo = {
    name: "Alice",
}
if(!user.age){
    console.log(`User's age is Not Provided`);
}
else{
    console.log(`User's age is ${user.age}`);
}
