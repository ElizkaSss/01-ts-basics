const usernames: string[] = ["alice", "bob", "charlie"];

const ratings: number[] = [4.5, 3.8, 5];

type Product = {
  title: string;
  id: number;
};

const products: Product[] = [
  { id: 1, title: "Phone" },
  { id: 2, title: "Laptop" },
];

console.log("Usernames:", usernames);
console.log("Ratings:", ratings);
console.log("Products:", products);
