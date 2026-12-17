//Create an a class and extend it - Can be anything you would like it to be! 

class Transportation {
    constructor (name, engine, steer, turnSignals) {
        this.name = name;
        this.engine = engine;
        this._steer = steer;
        this._turnSignals = turnSignals;
    }
    get steer () {
        return this._steer;
    }
    get turnSignals () {
        return this._turnSignals;
    }
    transport () {
        console.log('Taking you from point A to point B now.');
    }
    park () {
        console.log(`${this.name} is now parked.`);
    }
}

class Car extends Transportation {
    constructor (name, engine, steer, turnSignals, airConditioner) {
        super(name);
        super(engine);
        super(steer);
        super(turnSignals);
        this.airConditioner = airConditioner;
    }
    protectAgainstElements () {
        console.log('You are shielded from the rain while inside.');
    }
}

class Motorcycle extends Transportation {
    constructor (name, engine, steer, turnSignals) {
        super(name);
        super(engine);
        super(steer);
        super(turnSignals);
    }
}

let mazda = new Car('Mazda', 'motor', 'manual steering wheel', 'Left OR Right turn signal');
let harley = new Motorcycle('Harley-Davidson', 'motor', 'maual steering', 'Left OR Right turn signal');