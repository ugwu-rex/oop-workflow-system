class Person {
    constructor(name = 'Tom', age = 20, energy = 100) {
        this.name = name;
        this.age = age;
        this.energy = energy;  
    };

    sleep() {
        this.energy += 10;
    };

    doSomethingFun() {
        this.energy -= 10;
    };

    work(){
        this.energy -= 20;
    }
};


class Worker extends Person {
    constructor( name, age, energy, xp = 0, hourlyWage = 10,) {
        super(name, age, energy);
        this.xp = xp;
        this.hourlyWage = hourlyWage;
    };

    goToWork() {
        this.xp += 10;
    };
};


function intern() {
    let intern = new Worker(name = 'Bob', age = 21, energy = 100, xp = 0, hourlyWage = 10);
    intern.goToWork();
    intern.work();
    intern.doSomethingFun();
    intern.work()
    return intern;
};


function manager() {
    let manager = new Worker(name = 'Alice', age = 30, energy = 100, xp = 100, hourlyWage = 30);
    manager.work()
    manager.doSomethingFun();
    manager.sleep();
    return manager;
};

console.log(intern());
console.log(manager());
