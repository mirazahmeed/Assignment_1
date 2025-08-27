function formatString(a: string, b?: boolean): string {
    if (b === false) {
        return a.toLowerCase();
    } else {
        return a.toUpperCase();
    }
}
formatString("Hello");
formatString("Hello", true);
formatString("Hello", false);


function filterByRating(
    items: { title: string; rating: number }[]
): { title: string; rating: number }[] {
    return items.filter((item) => item.rating >= 4);
}

const books = [
    { title: "Book A", rating: 4.5 },
    { title: "Book B", rating: 3.2 },
    { title: "Book C", rating: 5.0 },
    { title: "Book D", rating: 2.8 },
    { title: "Book E", rating: 6.1 },
];

filterByRating(books);



function concatenateArrays<T>(...arrays: T[][]): T[] {
    return arrays.flat();
}

concatenateArrays([1, 2], [3, 4], [5]);
concatenateArrays(["a", "b"], ["c", "d"], ["e"]);


class Vehicle {
    private make: string;
    year: number;
    constructor(make: string, year: number) {
        this.make = make;
        this.year = year;
    }
    getInfo() {
        return `Make: ${this.make}, Year: ${this.year}`;
    }
}

class Car extends Vehicle {
    private model: string;
    constructor(make: string, year: number, model: string) {
        super(make, year);
        this.model = model;
    }
    getModel() {
        return `Model: ${this.model}`;
    }
}

const myCar = new Car("Toyota", 2020, "Camry");
myCar.getInfo();
myCar.getModel();



function processValue(value: string | number): number {
    if (typeof value === "string") {
        return value.length;
    } else {
        return value * 2;
    }
}

processValue("hello");
processValue(10);


interface Product {
    name: string;
    price: number;
}

function getMostExpensiveProduct(products: Product[]): Product | null {
    if (products.length === 0) {
        return null;
    } else {
        return products.reduce((prev, current) =>
            prev.price > current.price ? prev : current
        );
    }
}
const products = [
    { name: "Pen", price: 10 },
    { name: "Notebook", price: 25 },
    { name: "Bag", price: 50 },
    { name: "Shoes", price: 80 },
    { name: "Watch", price: 100 },
];

getMostExpensiveProduct(products);

enum Day {
    Monday,
    Tuesday,
    Wednesday,
    Thursday,
    Friday,
    Saturday,
    Sunday,
}

function getDayType(day: Day): string {
    if (day === Day.Saturday || day === Day.Sunday) {
        return "Weekend";
    } else {
        return "Weekday";
    }
}

getDayType(Day.Monday);
getDayType(Day.Sunday);

async function squareAsync(n: number): Promise<number> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (n >= 0) {
                resolve(n * n);
            } else {
                reject("Negative number not allowed");
                // reject(new Error("Negative number not allowed"));
            }
        }, 1000);
    });
}



squareAsync(4).then(console.log);
squareAsync(-5).catch(console.error);
