const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));


const sleep = (ms) => {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
};

const cookDinner = async () => {

  
  
  console.log('Включаю плиту...');
  await wait(1000);
  
  //  const isGasOn = false;

  // if (isGasOn === false) {
  //  throw new Error('Газовая плита не вкл');
  // }

  try {
    const isGasOn = true;
    // если газа нету (!isGasonOn), то ошибка, тоесть не true в скобках, а наоборот falst. У нас как раз таки false
    if(!isGasOn) throw new Error('Газовая плита выкл');
  } catch (err) {
    console.log('Ошибка:', err.message);
    return;
  };

  
  console.log('Режу овощи...');
  await wait(2000);

  console.log('Варю суп...');
  await wait(3000);

  console.log('Ужин готов');



};

cookDinner();