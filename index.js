const globalVar = 'global';

function myFunc() {
  const localVar = 'local';
  console.log(globalVar);
}
myFunc();
  if (true) {
      const blockVar = 'inside block';
    }
