//1
const helloAsync = new Promise<string>((resolve) => {
  setTimeout(() => resolve("Hello Async"), 2000);
});
//2
function getNumber(): Promise<number> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(10), 1000);
  });
}
//3
function rejectPromise(): Promise<void> {
  return new Promise((_, reject) => {
    setTimeout(() => reject(new Error("Promise Rejected")), 1500);
  });
}
//4
const randomNumberPromise = new Promise<number>((resolve) => {
    const randomNum = Math.floor(Math.random() * 100);
    resolve(randomNum);
});
randomNumberPromise.then((num) => console.log("Random Number:", num)).catch((err) => console.error(err));

//5
function simulateTask(time: number): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(`Task completed in ${time} ms`), time);
  });
}

async function demo(){
    console.log("Demo started");
    console.log("1.", await helloAsync);
    console.log("2.", await getNumber());
    try {
        await rejectPromise();
    } catch (error) {
        console.error("3. Caught error:", error);
    }
    console.log("4. Random number logged above");
    console.log("5.", await simulateTask(1200));
    //6
    const allResults = await Promise.all([
        simulateTask(500),
        simulateTask(1000),
        simulateTask(1500)
    ]);
    console.log("6. All results:", allResults);
    //7
    const firstDone = await Promise.race([
        simulateTask(700),
        simulateTask(800),
        simulateTask(900)
    ]);
    console.log("7. First done:", firstDone);
    //8
    const changeResult = await Promise.resolve(2)
    .then(num => num * num)
    .then(num => num * 2)
    .then(num => num + 5);
    console.log("8. Change result:", changeResult);
    //9
    const numberPromise = await new Promise<number[]>((resolve) => {
        setTimeout(() => resolve([1,2,3,4,5]),1000);
    });
    const evenNumbers = numberPromise.filter(num => num % 2 === 0);
    console.log("9. Change result:", evenNumbers);
    //10
    await simulateTask(1000)
    .then((msg) => {
        console.log("10. First then:", msg);
    })
    .catch((err) => console.error(err))
    .finally(() => console.log("10. Finally called"));

    console.log("Demo ended");
}