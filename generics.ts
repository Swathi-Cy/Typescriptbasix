    class storagecontainer<T>{
        private data: T[] = [];
    
        addItem(item: T): void {
            this.data.push(item);
        }
    
        getItem(index: number): T | undefined {
            return this.data[index];
        }
    
        getAllItems(): T[] {
            return this.data;
        }
    }

    //generics can be used for multiple data types

    const stringContainer = new storagecontainer<string>();
    stringContainer.addItem("Hello");
    stringContainer.addItem("World");

    console.log(stringContainer.getAllItems()); // Output: ["Hello", "World"]
     
    const numberContainer = new storagecontainer<number>();
    numberContainer.addItem(42); 
    numberContainer.addItem(100);

    console.log(numberContainer.getAllItems()); // Output: [42, 100]
    console.log(numberContainer.getItem(0)); // Output: 42