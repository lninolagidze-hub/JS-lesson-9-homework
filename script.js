//  ლექცია 7 [22] 
//  საშინაო დავალება
//  ობიექტები
// დავალება 7.1
// შექმენით ობიექტი გასაღებებით 1-დან 12-მდე და თვეების დასახელებების მნიშვნელობებით. მიღებული
// ობიექტი კონსოლზე გამოიტანეთ.

// pasukhi:
// let months={

// 1:"January",
// 2:"February",
// 3:"March",
// 4:"April",
// 5:"May",
// 6:"June",
// 7:"July",
// 8:"August",
// 9:"September",
// 10:"October",
// 11:"November",
// 12:"December"


// }

// console.log(months);


// დავალება 7.2
// შექმენით ობიექტი person, რომლის გასაღებები იქნება 'სახელი', 'გვარი' და 'გენდერი'. მათი მნიშვნელობები
// თქვენ თვითონ განსაზღვრეთ. ეკრანზე გამოიტანეთ სახელი გვარის და გენდერის მნიშვნელობები ერთ
// სტრინგში. სიტყვები ერთმანეთს დააცილეთ და გენდერი ფრჩხილებში ჩასვით.
// მაგ: 'ნატო შონია (მდედრობითი)'


// pasukhi:
// let person= {
//     "Name": "Nato",
//     "Surname": "Shonia",
//     "Gender": "Female"
// }

// console.log(person["Name"] + " " + person["Surname"] + " (" + person["Gender"] + ")");




// დავალება 7.3
// შექმენით ობიექტი date, რომლის გასაღებები იქნება day, month და year. მათ მნიშვნელობებად მიმდინარე
// თარიღი განსაზღვრეთ. ეკრანზე გამოიტანეთ ეს თარიღი.


// pasukhi:
// let date = {
//     "Day": new Date().getDate(),
//     "Month": new Date().getMonth() + 1,
//     "Year": new Date().getFullYear()
// };

// console.log(date);









// დავალება 7.4
// წარმოდგენილ კოდში აღმოაჩინეთ შეცდომა:
// let obj = {11key: 'მნიშვნელობა1', key-8: 'მნიშვნელობა2', key4: 'მნიშვნელობა3'};

// let obj = {11key: 'მნიშვნელობა1', 
//     key-8: 'მნიშვნელობა2', 
//     key4: 'მნიშვნელობა3'};

// პასუხი: 11key, key-8 უნდა იყოს ბრჭყალებში

// სწორი ჩანაწერია:

// let obj = {"11key": 'მნიშვნელობა1', 
//     "key-8": 'მნიშვნელობა2', 
//     key4: 'მნიშვნელობა3'};


// 2 | P a g e
// დავალება 7.5
// წარმოდგენი კოდში რომელ გასაღებს არ სჭირდება ბრჭყალებში ჩასმა?
// let obj = {
// '9name': 10,
// 'key7': 20,
// 'a-b': 30,
// 'city 10': 40,
// 'city10': 50
// };



// პასუხი:
// key7
// city10





// დავალება 7.6
// მოცემულია ობიექტი products. ამ ობიექტის ყველა ელემენტი, რომლის მნიშვნელობაა 'მარწყვი' შევცვალოთ
// მნშვნელობით 'ალუბალი'.


// let products = {
// pr1: 'ბანანი',
// pr2: 'მარწყვი',
// pr3: 'მსხალი',
// pr4: 'მარწყვი',
// pr5: 'ატამი',
// pr6: 'საზამთრო',
// pr7: 'მარწყვი'
// }



// pasukhi:
// let products = {
// pr1: 'ბანანი',
// pr2: 'მარწყვი',
// pr3: 'მსხალი',
// pr4: 'მარწყვი',
// pr5: 'ატამი',
// pr6: 'საზამთრო',
// pr7: 'მარწყვი'
// }



// for (let key in products) {if (products[key]==="მარწყვი") {products[key]="ალუბალი"}}
// console.log(products)









// დავალება 7.7
// მოცემულია ობიექტი car. კონსოლზე გამოიტანეთ ამ ობიექტის მწარმოებელი (manufacturer) და ფერი. 
//  const car = {
//  model: {
//  manufacturer: "BMW",
//  mark: "X6"
//  }
//  color: "black",
//  is_left_hand_drive: false
//  number_of_doors: 5
// };


// pasukhi:

//  const car = 
//  {
//  model: {manufacturer: "BMW", mark: "X6"},
// color: "black",
// is_left_hand_drive: "false",
// number_of_doors: 5
// }


// console.log(car.model.manufacturer + "," + car.color);





// 3 | P a g e
// დავალება 7.8
// წინა დავალებაში მოცემული car ობიექტის ფერი შეცვალეთ "white"-თი, ხოლო მარჯვენასაჭიანობა შეცვალეთ
// მარცხენასაჭიანობით.


// pasukhi:
// const car = 
// {
//  model: {manufacturer: "BMW", mark: "X6"},
// color: "black",
//  is_left_hand_drive: "false",
//  number_of_doors: 5
//  }

//  car.color="white";
// car. is_left_hand_drive="true";

// console.log(car);







// დავალება 7.9
// მოცემული ობიექტის ყველა ელემენტის მნიშვნელობა აახარისხეთ კვადრატში.
// let obj = {a: 7, b: 8, c: 9};



// pasukhi:
// let obj = {a: 7, b: 8, c: 9};


// for  (let key in obj) {obj[key]=Math.pow(obj[key],2)}

// console.log(obj);



// დავალება 7.10
// მოცემულია ობიექტი book. კონსოლზე ჯერ გამოიტანეთ ამ ობიექტის გასაღებების მასივი, შემდეგ ამ ობიექტის
// მნიშვნელობების მასივი.
// const book = { 
//  title: "JavaScript: The Definitive Guide",
//  author: "David Flanagan",
//  publisher: "O'Reilly Media"
//  year_of_publication: 2011
// };



// pasukhi:
// const book = { 
// title: "JavaScript: The Definitive Guide",
//  author: "David Flanagan",
// publisher: "O'Reilly Media",
// year_of_publication: 2011
// };




// console.log(Object.keys(book));


// console.log(Object.values(book));





// დავალება 7.11
// მოცემულია ორი ობიექტი book და year. ოპერატორი ... spread–ის საშუალებით გააერთიანეთ ეს ორი ობიექტი
// ერთ ობიექტში mergeBook –ში და გამოიტანეთ კონსოლზე.
// const book = { 
//  title: "JavaScript: The Definitive Guide",
//  author: "David Flanagan"
// };
// const year = { 
//  year_of_publication: 2011
// };


// pasukhi:
//  const book = { 
// title: "JavaScript: The Definitive Guide",

// author: "David Flanagan",}


// const year = { year_of_publication: 2011}

// const bookyear = { ...book, ...year };

// console.log(bookyear);



// 4 | P a g e
// დავალება 7.12
// მოცემულია ობიექტი user. დესტრუქტურიზაციით (destructuring of objects) გამოაცხდეთ ცვლადები username და
// password და კონსოლზე გამოიტანეთ მათი მნიშვნელობები. 
// const user = {
//  userName : "superadmin",
//  password: "Godzilla"
// }


// pasukhi:

// const user = {
//   userName: "superadmin",
//   password: "Godzilla"
// };


// const {userName:username, password } = user;

// console.log(username);
// console.log(password);







// დავალება 7.13
// დაწერეთ ისრული ფუნქცია canEnrollToCourse, რომელსაც გადაეცემა ობიექტი student, (სტუდენტის სახელი და
// გადახდილი თანხა). ფუნქციამ უნდა დააბრუნოს true თუ გადახდილი თანხა 1125 ლარის ტოლია ან მეტია. 
// წინააღმდეგ შემთხვევაში უნდა დააბრუნოს false.
// const student = {
//  studentName : "პეტრე მგელაძე",
//  paydVolum: 700
// }




// pasukhi:
// const student = {
//   studentName: "პეტრე მგელაძე",
//   paydVolum: 700
// };


// function canEnrollToCourse(student) {
//   return student.paydVolum >= 1125;
// }


// console.log(canEnrollToCourse(student));






// დავალება 7.14
// დაწერეთ ისრული ფუნქცია getTotalAmount, რომელსაც გადაეცემა ობიექტი purchases. ფუნქციამ უნდა
// დააბრუნოს გადახდილი თანხების ჯამი.
// const purchases = {
//  foods : ["Apples", "Bananas", "Eggs", "Cucumber", "Cheese"], 
//  amountPaid: [4, 6, 4, 12, 15],
//  date: "27/11/2021"
// };


// pasukhi:
// const purchases = {
//   foods: ["Apples", "Bananas", "Eggs", "Cucumber", "Cheese"], 
//   amountPaid: [4, 6, 4, 12, 15],
//   date: "27/11/2021"
// };

// function getTotalAmount(purchases) {return purchases.amountPaid.reduce((sum,current)=>sum+current,0)}
// console.log(getTotalAmount(purchases))





// დავალება 7.15
// დაწერეთ ისრული ფუნქცია getFullModelOfCar, რომელსაც გადაეცემა car ობიექტი და დააბრუნებს
// ავტომობილის მოდელის სრულ დასახელებას manufacturer.name-ისა და model-ის გათვალისწინებით.
// const car = {
//  manufacturer: {
//  name: "BMW",
//  location: "Munich, Germany",
//  year_of_establish: 1916
//  }
//  model: "X6"
//  color: "black",
//  is_left_hand_drive: false


// pasukhi:

// const car = 
// {
//  manufacturer: {
// name: "BMW",
// location: "Munich, Germany",
//  year_of_establish: 1916
//  },
// model: "X6",
//  color: "black",
//  is_left_hand_drive: false}

// function getFullModelOfCar(car) {
//   return car.manufacturer.name + " " + car.model;
// }

// console.log(getFullModelOfCar(car)); 






// 5 | P a g e
//  number_of_doors: 5
// };
// დავალება 7.16
// დაწერეთ ფუნქცია getTotalPrice, რომელიც დააბრუნებს ობიექტი purchases-ის საყიდლების ჯამურ ფასს.
// const purchases = [{
//  item: "hammer",
//  price: 22
// },
// {
//  item: "screwdriver",
//  price: 17
// },
// {
//  item: "nails",
//  price: 8
// }]


// pasukhi:

// const purchases = [
//   { item: "hammer", price: 22 },
//   { item: "screwdriver", price: 17 },
//   { item: "nails", price: 8 }
// ];



// function getTotalPrice(purchases) {

//   const total = purchases.reduce((sum, purchase) => sum + purchase.price, 0);
//   return total;
// }



// console.log(getTotalPrice(purchases)); 










// დავალება 7.17
// დაწერეთ ფუნქცია getAveragePrice, რომელიც დააბრუნებს ობიექტი purchases-ის (წინა დავალების მიხედვით)
// საყიდლების საშუალო ფასს.




// const purchases = [
//   { item: "hammer", price: 22 },
//   { item: "screwdriver", price: 17 },
//   { item: "nails", price: 8 }
// ];

// function getAveragePrice(purchases) {
//   const total = purchases.reduce((sum, purchase) => sum + purchase.price, 0);
//   const average = total / purchases.length;
//   return average;
// }

// console.log(getAveragePrice(purchases)); 




// დავალება 7.18
// შექმენით პროდუქტის ობიექტი product, რომელსაც ექნება შემდეგი თვისებები: weight, quantity, price, photo.
// Html დოკუმენტში დავბეჭდოთ პროდუქტის ობიექტის ყველა key.
// Html დოკუმენტში დავბეჭდოთ პროდუქტის ობიექტის ყველა value. 
// Html დოკუმენტში დავბეჭდოთ პროდუქტის ობიექტის key და value ერთად. 




// let product = {
//   weight: 5,
//   quantity: 1,
//   price: 500,
//   photo: "product.png"
// };

// document.getElementById("image").innerHTML =
//   `<img src="${product.photo}" width="200">`;


// document.getElementById("keys").innerHTML =
//   Object.keys(product).join("<br>");


// document.getElementById("values").innerHTML =
//   Object.values(product).join("<br>");


// document.getElementById("keysandvalue").innerHTML =
//   Object.entries(product)
//     .map(([key, value]) => key + " : " + value)
//     .join("<br>");



// დავალება 7.19
// მოცცმულია ობიექტი person. გადაწერეთ ეს ობიექტი და დაუმატეთ მეთოდი sayHello, რომელიც ეკრანზე
// გამოიტანს სტრინგს 'გამარჯობა X', სადაც X წარმოადგენს ობიექტი person–ის სახელს. 
// let person = {
//  firstName: "ნათია",
//  age: 30,
// };


// let person = {
//   firstName: "Mirian",
//   age: 33,
//   sayHello: function() {
//     console.log("Hello " + this.firstName);
//   }
// };

// person.sayHello(); 



// 6 | P a g e
// დავალება 7.20
// შექმენით პროდუქტის ობიექტი product, რომელსაც ექნება შემდეგი თვისებები: weight, quantity, price, photo და
// მეთოდი (ფუნქცია) onstock, რომელიც დაადგენს არის თუ არა მარაგში პროდუქტი – თუ რაოდენობა (quantity) 
// უდრის 0, მაშინ Html დოკუმენტში დაბეჭდეთ 'მარაგი ამოიწურა', თუ მეტია 0–ზე, Html დოკუმენტში დავბეჭდოთ
// 'მარაგში არის X პროდუქტი', სადაც X არის პროდუქტის რაოდენობა.
// მოცემული ინფორმაცია გამოიტანეთ html ში bootstrap card მეშვეობით

    const product = {
      name: "ვაშლი",
      weight: 150,
      quantity: 5,
      price: 2.5,
      photo: "product.png",
      onstock: function() {
        const stockInfo = document.getElementById('productStock');
        if (this.quantity === 0) {
          stockInfo.textContent = 'მარაგი ამოიწურა';
          stockInfo.classList.remove('text-success');
          stockInfo.classList.add('text-danger');
        } else {
          stockInfo.textContent = `მარაგში არის ${this.quantity} პროდუქტი`;
          stockInfo.classList.remove('text-danger');
          stockInfo.classList.add('text-success');
        }
      }
    };

    // პროდუქტის ინფორმაციის გამოჩენა HTML-ში
    document.getElementById('productPhoto').src = product.photo;
    document.getElementById('productName').textContent = product.name;
    document.getElementById('productPrice').textContent = product.price;
    document.getElementById('productWeight').textContent = product.weight;
    product.onstock();











// დავალება 7.21
// შევქმნათ ფუნქცია changeProperty(key, value, obj), რომელიც ჩაანაცვლებს student ობიექტის რაიმე თვისების
// მნიშვნელობას ახალი მნიშვნელობით.
// const student = {
//  studentName : "პეტრე მგელაძე",
//  paydVolum: 700
// }
// გამოიძახეთ ეს ფუნქცია ორჯერ:
// changeProperty('studentName', 'როინი ვეკუა', student);
// changeProperty('paydVolum', 900, student);
// შემდეგ კონსოლზე გამოიტანეთ ობიექტი student-ი



// const student = {
//   studentName: "პეტრე მგელაძე",
//   paydVolum: 700
// };


// function changeProperty(key, value, obj) {
//   obj[key] = value;
// }


// changeProperty('studentName', 'როინი ვეკუა', student);
// changeProperty('paydVolum', 900, student);


// console.log(student);