class Person {
    constructor (name) {
        this.name = name;
    }
    getInformation() {
        console.log(`This person is ${this.name}`);
    }
}

//child class
class Professor extends Person {
    constructor(name, teaches) {
        super(name);
        this.teaches = teaches;
    }
    introduceSelf() {
        console.log(
            `My name is ${this.name}, and i will be your ${this.teaches} professor`
        );
    }
}

const unul = new Professor ("unul", "math");
console.log(unul.getInformation());
console.log(unul.introduceSelf());

