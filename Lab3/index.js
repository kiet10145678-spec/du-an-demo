// let i = 1
// while (i <= 50) {
//     console.log(i)
//     i++
// }

// khi lập đến khi i = 15 lẻ in lẻ chẳn in chẳn
for (let i = 0; i <= 15; i++) {
    if (i % 2 === 0) {
        console.log(i + " là số chẵn");
    } else {
        console.log(i + " là số lẻ");
    }
}

// khai báo mảng giá trị
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let fruit = ["apple", "banana", "orange", "mango", "grape"];
let mixed = [1, "apple", true, 3.14, "banana"];  //mảng hỗn hợp



let danhSachHocSInh = ['Nguyễn Văn A', 'Trần Thị B', 'Lê Văn C', 'Phạm Thị D'];
for (let i = 0; i < danhSachHocSInh; i++) {
    console.log();
}

let arr = [10, 20, 30, 40, 50];
// add phan tu vao cuoi mang
arr.push(60);
console.log(arr); //Output: [10, 20, 30, 40, 50, 60]

//chanee phan tu trong mang
arr[2] = 35;
console.log(arr); //Output: [10, 20, 35, 40, 50, 60]


let person = {
    firstName: "John",
    lastName: "Doe",
    age: 30,
    job: "Developer"
};
console.log(person.firstName); // Output: John
console.log(person["age"]); // Output: 30



//truy cap vao the co id la codel
let access = document.getElementById("codel");
//lay noi dung hien tai cua the va them chuoi moi
let code = access.innerHTML;
code = code + " xin chao cac ban";
//hien thi noi dung
alert(code);
access.innerHTML = code;

let element = document.getElementsById("my Element")
element.style.color = "red";