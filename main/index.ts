// 1

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}

type UpdatableProduct = Partial<Product>;

type ReadonlyProductType = Readonly<Product>;

function updateProduct(product: Product, updates: UpdatableProduct): Product {
  return { ...product, ...updates };
}

const product1: ReadonlyProductType = {
  id: 1,
  name: "Noutbuk",
  price: 1500,
  description: "Zamonaviy noutbuk",
};

// 2

namespace MathOperations {
  export function add(a: number, b: number): number {
    return a + b;
  }
  export function subtract(a: number, b: number): number {
    return a - b;
  }
  export function multiply(a: number, b: number): number {
    return a * b;
  }
  export function divide(a: number, b: number): number {
    if (b === 0) {
      throw new Error("Xatolik: nolga bo'lish mumkin emas!");
    }
    return a / b;
  }
}

try {
  MathOperations.divide(10, 0);
} catch (e) {
  console.log("divide xatosi:", (e as Error).message);
}
console.log("divide:", MathOperations.divide(10, 5));

// 3

function LogClass<T extends { new (...args: any[]): {} }>(constructor: T) {
  console.log("Class initialized");
  return constructor;
}

function LogMethod(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor,
) {
  const original = descriptor.value;
  descriptor.value = function (...args: any[]) {
    console.log(
      `Method "${propertyKey}" chaqirildi, argumentlar: ${JSON.stringify(args)}`,
    );
    return original.apply(this, args);
  };
  return descriptor;
}

@LogClass
class Calculator {
  @LogMethod
  add(a: number, b: number): number {
    return a + b;
  }
}

// 4

function filterByProperty<T, K extends keyof T>(
  items: T[],
  key: K,
  value: T[K],
): T[] {
  return items.filter((item) => item[key] === value);
}

// 5

function ValidateString(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor,
) {
  const original = descriptor.value;
  descriptor.value = function (...args: any[]) {
    if (typeof args[0] !== "string") {
      throw new Error(
        `Xatolik: "${propertyKey}" metodiga string kutilgan, lekin boshqa tur berildi`,
      );
    }
    return original.apply(this, args);
  };
  return descriptor;
}

class User {
  id: number;
  name: string;
  email: string;
  password: string;
  createdAt: Date;

  constructor(id: number, name: string, email: string, password: string) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.createdAt = new Date();
  }

  @ValidateString
  setName(name: string): void {
    this.name = name;
  }
}

function updateUser(user: User, updates: Partial<User>): User {
  return Object.assign(user, updates);
}

console.log("Utility Types + Decorators");
const user1 = new User(1, "Ali", "ali@mail.com", "12345");
updateUser(user1, { name: "Vali" });
console.log(user1);
try {
  user1.setName(12345 as any);
} catch (e) {
  console.log((e as Error).message);
}

// 6

function doubleIfNumber(value: unknown): number | string {
  if (typeof value === "number") {
    return value * 2;
  }
  return "Qiymat son emas, shuning uchun ko'paytirib bo'lmadi";
}

// never
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number };

function assertNever(value: never): never {
  throw new Error(`Kutilmagan holat: ${JSON.stringify(value)}`);
}

function getArea(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "square":
      return shape.side ** 2;
    default:
      return assertNever(shape);
  }
}

// 7
type ExcludeKeys<T, K extends keyof T> = {
  [P in keyof T as P extends K ? never : P]: T[P];
};

interface UserShape {
  id: number;
  name: string;
  email: string;
  password: string;
}

type UserWithoutPassword = ExcludeKeys<UserShape, "password">;

const safeUser: UserWithoutPassword = {
  id: 1,
  name: "Ali",
  email: "ali@mail.com",
};

console.log("\n--- 7. Custom Utility Type ---");
console.log(safeUser);

//  8

function LogAsync(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor,
) {
  const original = descriptor.value;
  descriptor.value = async function (...args: any[]) {
    console.log(`Async method "${propertyKey}" chaqirildi`);
    const result = await original.apply(this, args);
    console.log(`"${propertyKey}" natijasi:`, result);
    return result;
  };
  return descriptor;
}

class DataService {
  @LogAsync
  async fetchData(): Promise<string> {
    return new Promise((resolve) => {
      setTimeout(() => resolve("Ma'lumot muvaffaqiyatli yuklandi"), 1000);
    });
  }
}

// Ikkinchi topshiriq

// 1
function processValue(value: unknown): string {
  if (typeof value === "string") {
    return `String qiymat, katta harflarda: ${value.toUpperCase()}`;
  } else if (typeof value === "number") {
    return `Number qiymat, 2 ga ko'paytirilgan: ${value * 2}`;
  } else if (Array.isArray(value)) {
    return `Array qiymat, elementlar soni: ${value.length}`;
  }
  return "Noma'lum tur";
}

// 2
type UserBasicInfo = Pick<UserShape, "id" | "name">;

// 3
function Timestamp<T extends { new (...args: any[]): {} }>(constructor: T) {
  return class extends constructor {
    createdTimestamp: Date = new Date();
  };
}

@Timestamp
class Account {
  constructor(public username: string) {}
}

// 4
function filterExpensive<T extends { price: number }>(
  items: T[],
  minPrice: number,
): T[] {
  return items.filter((item) => item.price > minPrice);
}

// 5
function ReadonlyProp(target: any, propertyKey: string) {
  let value: any;
  let isSet = false;
  Object.defineProperty(target, propertyKey, {
    get() {
      return value;
    },
    set(newValue: any) {
      if (isSet) {
        throw new Error(
          `Xatolik: "${propertyKey}" faqat o'qish uchun, uni o'zgartirib bo'lmaydi`,
        );
      }
      value = newValue;
      isSet = true;
    },
    enumerable: true,
    configurable: true,
  });
}

class Config {
  @ReadonlyProp
  apiUrl: string = "https://api.example.com";
}

console.log(processValue("salom"));
console.log(processValue(21));
console.log(processValue([1, 2, 3]));

const basicInfo: UserBasicInfo = { id: 1, name: "Ali" };
console.log("Pick natijasi:", basicInfo);

const account = new Account("ali123");
console.log("Account:", account);

const config = new Config();
console.log("Config apiUrl:", config.apiUrl);
try {
  config.apiUrl = "https://boshqa-url.com";
} catch (e) {
  console.log((e as Error).message);
}

(async () => {
  await new DataService().fetchData();
  console.log("Barcha topshiriqlar bajarildi");
})();
