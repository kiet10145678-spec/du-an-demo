// let arr=[1,2,3,4];
// arr.push(5,10); // them phan tu vao cuoi mang
// console.log(arr[2]);

// arr.slice(0,1,'phan tu moi');// thay the phan tu dau tien arr.slice(start, deleteCount, item1, item2, ...)
// console.log(arr);

// arr.splice(1,2); // xoa 2 phan tu bat dau tu vi tri so 1
// console.log(arr);

// const fruits = ["Banana", "Orange", "Apple", "Mango"];
// console.log(fruits.indexOf("Apple")); // tra ve vi tri cua phan tu trong mang, neu khong tim thay tra ve -1
// console.log(fruits.indexOf("Grapes"));
// console.log(fruits.includes("Mango")); // tra ve true neu tim thay phan tu trong mang, nguoc lai tra ve false

// arr.slice(2,1);
// console.log(arr);
// arr.slice(1,3);
// console.log(arr);

// let cr = {
//     firstName: "mickey",
//     lastName: "mouse",
//     age: 15,
//     height: 120,
//     weight: 35,
//     favcolor: "Hồng"
// }
// // Truy cập các thuộc tính của đối tượng

// console.log(cr.firstName);
// console.log(cr["lastName"]);
// // in ra đối tượng

// for (let key in cr){
//     console.log(key);
// }

// cr.favmovie = "Avengers"; // thêm thuộc tính mới cho đối tượng
// console.log(cr);

// if("age" in cr){
//     console.log("age is present in cr");
// }

// delete cr.weight; // xóa thuộc tính weight khỏi đối tượng
// console.log(cr);

let hocsinh = [
    {ten: "Nguyen Van A", tuoi: 15, lop:'10a2'},
    {ten: "Tran Thi B", tuoi: 16, lop:'11b1'},
    {ten: "Le Van C", tuoi: 15, lop:'10a2'}
];

hocsinh.push({ten: "Hoang Thi Dung", tuoi: 17, lop:'11a3'});
console.log(hocsinh);

hocsinh[1].tuoi = 17;

delete hocsinh[2];

console.log(hocsinh);

let access=document.getElementById('code1');
let code= access.innerHTML;
code= code+" hawai nuong mo hanh ";
alert(code);
access.innerHTML=code;