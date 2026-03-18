
//OOP's Concept
//Single Inheritance
// class Car{
//     constructor(colour,wheels,seats)
//     {
//         this.colour = colour
//         this.wheels = wheels
//         this.seats = seats
//     }

//     display()
//     {
//         console.log(this.colour,this.wheels,this.seats)
//     }
// }

// let car1 = new Car("red","4","5")
// car1.display()

//Super Keyword
// class Parent{
//    constructor(fname,famount)
//    {
//         this.fname = fname
//         this.famount = famount
//    }

//    displayParent()
//    {
//     console.log(`${this.fname} has ${this.famount}`)
//    }
// }

// class Child extends Parent{
//    constructor(fname,famount,cname,camount)
//    {
//         super(fname,famount)
//         this.cname = cname
//         this.camount = camount
//    }

//    displayChild()
//    {
//     console.log(`${this.fname} has ${this.famount} and his ${this.cname} has ${this.camount}`)
//    }

//    totalAssest()
//    {
//     console.log(`${this.fname} and ${this.cname} has a total assest of Rs.${Number(this.famount)+Number(this.camount)}`)
//    }
// }

// let child1 = new Child("Kannan",1000,"Mahes",100)
// child1.displayParent()
// child1.displayChild()
// child1.totalAssest()

//Hierarchial Inheritance
// class Meta
// {
//     constructor(fname,famount)
//     {
//         this.fname = fname
//         this.famount = famount
//     }

//     displayParent()
//     {
//         console.log(`${this.fname} holds the Rs.${this.famount}`)
//     }
// }

// class Meta
// {
//     #fname;
//     #famount;

//     constructor(fname,famount)
//     {
//         this.#fname = fname
//         this.#famount = famount
//     }

//     displayParent()
//     {
//         console.log(`${this.#fname} holds the Rs.${this.#famount}`)
//     }

//     getParentData()
//     {
//         return{
//             fname: this.#fname,
//             famount: this.#famount
//         }
//     }
// }

// class WhatsApp extends Meta
// {
//     constructor(cname,camount,fname,famount)
//     {
//         super(fname,famount)
//         this.cname = cname
//         this.camount = camount
//     }

//     displayChild()
//     {
//         console.log(`${this.cname} holds the Rs.${this.camount}`)
//     }

//     totalAssests()
//     {
//         console.log(`${this.fname} and ${this.cname} holds the total amount of Rs.${Number(this.famount)+Number(this.camount)}`)
//     }
// }

// class FaceBook extends Meta
// {
//     constructor(cname,camount,fname,famount)
//     {
//         super(fname,famount)
//         this.cname = cname
//         this.camount = camount
//     }

//     displayChild()
//     {
//         console.log(`${this.cname} holds the Rs.${this.camount}`)
//     }

//     totalAssests()
//     {
//         console.log(`${this.fname} and ${this.cname} holds the total amount of Rs.${Number(this.famount)+Number(this.camount)}`)
//     }
// }

// let whatsapp = new WhatsApp("WhatsApp","5000","Meta","10000")
// whatsapp.displayParent()
// whatsapp.displayChild()
// whatsapp.totalAssests()

// let facebook = new FaceBook("FaceBook","10000","Meta","20000")
// facebook.displayParent()
// facebook.displayChild()
// facebook.totalAssests()


// function loopThroughJSON(obj)
// {
//     for(let key in obj)
//     {
//         if(typeof(obj[key]) === 'object')
//         {
//             if(Array.isArray(obj[key]))
//             {
//                 console.log(key)

//                 for(let i = 0;i<obj[key].length;i++)
//                 {
//                     if(typeof(obj[key]) === "string" | typeof(obj[key]) === "number" | typeof(obj[key]) === "boolean")
//                     {
//                         console.log(obj[key][i])
//                     }
//                     else
//                     {
//                         loopThroughJSON(obj[key][i])
//                     }
//                 }
//             }
//             else
//             {
//                 console.log(key)
//                 loopThroughJSON(obj[key])
//             }
//         }

//         else
//         {
//             console.log(key+" : "+obj[key])
//         }
//     }
// }

// let resume = {
//     "name":"Mahes",
//     "age":21,
//     "address":{
//         "street":"Thirumal Nagar",
//         "city":"Chennai",
//         "state":"Tamilnadu",
//         "zip":"600056"
//     },
//     "phoneNumber":[
//         {
//             "type":"home",
//             "number":"9629252211"
//         },
//         {
//             "type":"Office",
//             "number":"9942414399"
//         }
//     ]
// }

// loopThroughJSON(resume)