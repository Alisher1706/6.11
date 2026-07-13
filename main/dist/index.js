"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
function updateProduct(product, updates) {
    return { ...product, ...updates };
}
const product1 = {
    id: 1,
    name: "Noutbuk",
    price: 1500,
    description: "Zamonaviy noutbuk",
};
var MathOperations;
(function (MathOperations) {
    function add(a, b) {
        return a + b;
    }
    MathOperations.add = add;
    function subtract(a, b) {
        return a - b;
    }
    MathOperations.subtract = subtract;
    function multiply(a, b) {
        return a * b;
    }
    MathOperations.multiply = multiply;
    function divide(a, b) {
        if (b === 0) {
            throw new Error("Xatolik: nolga bo'lish mumkin emas!");
        }
        return a / b;
    }
    MathOperations.divide = divide;
})(MathOperations || (MathOperations = {}));
try {
    MathOperations.divide(10, 0);
}
catch (e) {
    console.log("divide xatosi:", e.message);
}
console.log("divide:", MathOperations.divide(10, 5));
function LogClass(constructor) {
    console.log("Class initialized");
    return constructor;
}
function LogMethod(target, propertyKey, descriptor) {
    const original = descriptor.value;
    descriptor.value = function (...args) {
        console.log(`Method "${propertyKey}" chaqirildi, argumentlar: ${JSON.stringify(args)}`);
        return original.apply(this, args);
    };
    return descriptor;
}
let Calculator = class Calculator {
    add(a, b) {
        return a + b;
    }
};
__decorate([
    LogMethod
], Calculator.prototype, "add", null);
Calculator = __decorate([
    LogClass
], Calculator);
// 4
function filterByProperty(items, key, value) {
    return items.filter((item) => item[key] === value);
}
// 5
function ValidateString(target, propertyKey, descriptor) {
    const original = descriptor.value;
    descriptor.value = function (...args) {
        if (typeof args[0] !== "string") {
            throw new Error(`Xatolik: "${propertyKey}" metodiga string kutilgan, lekin boshqa tur berildi`);
        }
        return original.apply(this, args);
    };
    return descriptor;
}
class User {
    id;
    name;
    email;
    password;
    createdAt;
    constructor(id, name, email, password) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.createdAt = new Date();
    }
    setName(name) {
        this.name = name;
    }
}
__decorate([
    ValidateString
], User.prototype, "setName", null);
function updateUser(user, updates) {
    return Object.assign(user, updates);
}
console.log("Utility Types + Decorators");
const user1 = new User(1, "Ali", "ali@mail.com", "12345");
updateUser(user1, { name: "Vali" });
console.log(user1);
try {
    user1.setName(12345);
}
catch (e) {
    console.log(e.message);
}
// 6
function doubleIfNumber(value) {
    if (typeof value === "number") {
        return value * 2;
    }
    return "Qiymat son emas, shuning uchun ko'paytirib bo'lmadi";
}
function assertNever(value) {
    throw new Error(`Kutilmagan holat: ${JSON.stringify(value)}`);
}
function getArea(shape) {
    switch (shape.kind) {
        case "circle":
            return Math.PI * shape.radius ** 2;
        case "square":
            return shape.side ** 2;
        default:
            return assertNever(shape);
    }
}
const safeUser = {
    id: 1,
    name: "Ali",
    email: "ali@mail.com",
};
console.log("\n--- 7. Custom Utility Type ---");
console.log(safeUser);
//  8
function LogAsync(target, propertyKey, descriptor) {
    const original = descriptor.value;
    descriptor.value = async function (...args) {
        console.log(`Async method "${propertyKey}" chaqirildi`);
        const result = await original.apply(this, args);
        console.log(`"${propertyKey}" natijasi:`, result);
        return result;
    };
    return descriptor;
}
class DataService {
    async fetchData() {
        return new Promise((resolve) => {
            setTimeout(() => resolve("Ma'lumot muvaffaqiyatli yuklandi"), 1000);
        });
    }
}
__decorate([
    LogAsync
], DataService.prototype, "fetchData", null);
// Ikkinchi topshiriq
// 1
function processValue(value) {
    if (typeof value === "string") {
        return `String qiymat, katta harflarda: ${value.toUpperCase()}`;
    }
    else if (typeof value === "number") {
        return `Number qiymat, 2 ga ko'paytirilgan: ${value * 2}`;
    }
    else if (Array.isArray(value)) {
        return `Array qiymat, elementlar soni: ${value.length}`;
    }
    return "Noma'lum tur";
}
// 3
function Timestamp(constructor) {
    return class extends constructor {
        createdTimestamp = new Date();
    };
}
let Account = class Account {
    username;
    constructor(username) {
        this.username = username;
    }
};
Account = __decorate([
    Timestamp
], Account);
// 4
function filterExpensive(items, minPrice) {
    return items.filter((item) => item.price > minPrice);
}
// 5
function ReadonlyProp(target, propertyKey) {
    let value;
    let isSet = false;
    Object.defineProperty(target, propertyKey, {
        get() {
            return value;
        },
        set(newValue) {
            if (isSet) {
                throw new Error(`Xatolik: "${propertyKey}" faqat o'qish uchun, uni o'zgartirib bo'lmaydi`);
            }
            value = newValue;
            isSet = true;
        },
        enumerable: true,
        configurable: true,
    });
}
class Config {
    apiUrl = "https://api.example.com";
}
__decorate([
    ReadonlyProp
], Config.prototype, "apiUrl", void 0);
console.log(processValue("salom"));
console.log(processValue(21));
console.log(processValue([1, 2, 3]));
const basicInfo = { id: 1, name: "Ali" };
console.log("Pick natijasi:", basicInfo);
const account = new Account("ali123");
console.log("Account:", account);
const config = new Config();
console.log("Config apiUrl:", config.apiUrl);
try {
    config.apiUrl = "https://boshqa-url.com";
}
catch (e) {
    console.log(e.message);
}
(async () => {
    await new DataService().fetchData();
    console.log("Barcha topshiriqlar bajarildi");
})();
//# sourceMappingURL=index.js.map