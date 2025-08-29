"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
//1
const helloAsync = new Promise((resolve) => {
    setTimeout(() => resolve("Hello Async"), 2000);
});
//2
function getNumber() {
    return new Promise((resolve) => {
        setTimeout(() => resolve(10), 1000);
    });
}
//3
function rejectPromise() {
    return new Promise((_, reject) => {
        setTimeout(() => reject(new Error("Promise Rejected")), 1500);
    });
}
//4
const randomNumberPromise = new Promise((resolve) => {
    const randomNum = Math.floor(Math.random() * 100);
    resolve(randomNum);
});
randomNumberPromise.then((num) => console.log("Random Number:", num)).catch((err) => console.error(err));
//5
function simulateTask(time) {
    return new Promise((resolve) => {
        setTimeout(() => resolve(`Task completed in ${time} ms`), time);
    });
}
function demo() {
    return __awaiter(this, void 0, void 0, function* () {
        console.log("Demo started");
        console.log("1.", yield helloAsync);
        console.log("2.", yield getNumber());
        try {
            yield rejectPromise();
        }
        catch (error) {
            console.error("3. Caught error:", error);
        }
        console.log("4. Random number logged above");
        console.log("5.", yield simulateTask(1200));
    });
}
