// let a: number = 25;
// let b: string = "Salom";
// let c: boolean = true;
// let d: number[] = [1, 2, 3, 4, 5];
// let e: string | number = "TypeScript";

// console.log(a);
// console.log(b);
// console.log(c);
// console.log(d);
// console.log(e);

// function qoshish(x: number, y: number): number {
//   return x + y;
// }

// console.log(qoshish(5, 3));
// console.log(qoshish(10, 20));

// type Yonalish = "yuqori" | "past" | "chap" | "ong";

// function harakat(yonalish: Yonalish): Yonalish {
//   return yonalish;
// }

// console.log(harakat("yuqori"));
// console.log(harakat("chap"));

// function chiqar(qiymat: string | number): string {
//   if (typeof qiymat === "string") {
//     return qiymat.toUpperCase();
//   } else {
//     return (qiymat * 2).toString();
//   }
// }

// console.log(chiqar("salom"));
// console.log(chiqar(10));

// interface Foydalanuvchi {
//   id: number;
//   ism: string;
//   faol: boolean;
// }

// const foydalanuvchi1: Foydalanuvchi = {
//   id: 1,
//   ism: "Ali",
//   faol: true,
// };

// const foydalanuvchi2: Foydalanuvchi = {
//   id: 2,
//   ism: "Vali",
//   faol: false,
// };

// console.log(foydalanuvchi1);
// console.log(foydalanuvchi2);

// interface Sozlama {
//   til: string;
//   tungiRejim: boolean;
//   shrift?: number;
// }

// const sozlama1: Sozlama = {
//   til: "Uzbek",
//   tungiRejim: true,
//   shrift: 18,
// };

// const sozlama2: Sozlama = {
//   til: "English",
//   tungiRejim: false,
// };

// console.log(sozlama1);
// console.log(sozlama2);

// interface Asos {
//   id: number;
//   nom: string;
// }

// interface Kengaytma extends Asos {
//   tavsif: string;
// }

// const malumot: Kengaytma = {
//   id: 1,
//   nom: "Kitob",
//   tavsif: "Qiziqarli va foydali kitob",
// };

// console.log(malumot);

// type Nuqta1 = {
//   x: number;
//   y: number;
// };

// interface Nuqta2 {
//   x: number;
//   y: number;
// }

// const nuqtaA: Nuqta1 = {
//   x: 10,
//   y: 20,
// };

// const nuqtaB: Nuqta2 = {
//   x: 30,
//   y: 40,
// };

// console.log(nuqtaA);
// console.log(nuqtaB);

// type A = {
//   p: number;
// };

// type B = {
//   q: string;
// };

// type C = A & B;

// const obyekt: C = {
//   p: 100,
//   q: "Salom",
// };

// console.log(obyekt);

// type Natija =
//   | { holat: "ok"; qiymat: number }
//   | { holat: "xato"; xabar: string };

// function tekshir(natija: Natija): string {
//   if (natija.holat === "ok") {
//     return `Qiymat: ${natija.qiymat}`;
//   } else {
//     return `Xato: ${natija.xabar}`;
//   }
// }

// console.log(tekshir({ holat: "ok", qiymat: 50 }));
// console.log(tekshir({ holat: "xato", xabar: "Noto‘g‘ri ma’lumot" }));

// type Juftlik = [string, number];

// const juft1: Juftlik = ["yosh", 25];
// const juft2: Juftlik = ["ball", 90];

// console.log(juft1[0], juft1[1]);
// console.log(juft2[0], juft2[1]);

// interface Konfig {
//   readonly kalit: string;
//   qiymat: number;
// }

// const sozlama: Konfig = {
//   kalit: "ABC123",
//   qiymat: 10,
// };

// sozlama.qiymat = 20;

// console.log(sozlama);
