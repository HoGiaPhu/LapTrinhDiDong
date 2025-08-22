class Rectangle{
    width: number;
    height: number;

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }
    area(): number {
        return this.width * this.height;
    }
    displayInfo(): void {
        console.log(`Width: ${this.width}, Height: ${this.height}, Area: ${this.area()}`);
    }
}